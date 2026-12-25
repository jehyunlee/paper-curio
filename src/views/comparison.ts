import { DialogHelper, FilePickerHelper } from "zotero-plugin-toolkit"
import { getSelectedRegularItems } from "../apis/zotero/item"
import { groupClaims, isKorean } from "../core/claimSections"
import { providerSelection } from "../core/providerSelection"
import { buildComparisonRequest } from "../core/comparison"
import { resolveOutputTarget } from "../core/pc-discovery"
import { featureViaBridge } from "../extract/pybridge"
import { extractTextCached } from "../extract/text"
import { featureReportHtml } from "../render/featureReport"
import { writeText } from "../utils/fs"
import { getString } from "../utils/locale"
import { getPrefStr } from "../utils/prefs"

// Window lifetimes can be shorter than a provider request.
const inFlight = new Set<string>()

const css = `
#pc-comparison {
  color-scheme: light dark; color: CanvasText; background: Canvas;
  box-sizing: border-box; width: 100%; max-height: 96vh; overflow: auto;
  font: 14px/1.55 system-ui,sans-serif; padding: 20px 24px;
  --line: color-mix(in srgb, CanvasText 16%, transparent);
  --muted: color-mix(in srgb, CanvasText 73%, Canvas);
  --accent: light-dark(#086d64,#7ddace); overflow-wrap: anywhere;
}
#pc-comparison [hidden] {display:none}
#pc-comparison h1 {margin:0; font:600 20px/1.35 system-ui}
#pc-comparison ol {padding:0; margin:14px 0 12px; list-style:none; counter-reset:paper;
  max-height:38vh; overflow:auto; border-block:1px solid var(--line)}
#pc-comparison li {display:flex; align-items:baseline; gap:11px; padding:10px 0; font-weight:500}
#pc-comparison li + li, #pc-comparison article + article {border-top:1px solid var(--line)}
#pc-comparison li::before {counter-increment:paper; content:counter(paper); text-align:center;
  flex:0 0 23px; border-radius:6px; font-size:12px; line-height:23px; color:var(--accent);
  background:color-mix(in srgb, var(--accent) 10%, Canvas)}
#pc-comparison footer {display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:14px}
#pc-comparison .message {flex:1 1 235px; color:var(--muted); font-size:13px; margin:0}
#pc-comparison .error {color:light-dark(#9b3916,#ffaf8a)}
#pc-comparison button {cursor:pointer; padding:9px 18px; border:0; border-radius:8px;
  background:#086d64; color:white; font:600 14px system-ui; margin-left:auto}
#pc-comparison button:enabled:hover {background:#05564f}
#pc-comparison button:disabled {opacity:.54; cursor:default}
#pc-comparison article {padding:14px 0; white-space:pre-wrap}
#pc-comparison h3 {margin:22px 0 4px; padding:5px 10px; font:600 15px/1.4 system-ui;
  border-left:4px solid var(--accent); background:color-mix(in srgb, var(--accent) 9%, Canvas)}
#pc-comparison h3 + article {border-top:0}
#pc-comparison summary {cursor:pointer; font-size:13px; color:var(--accent); margin-top:7px}
#pc-comparison blockquote {margin:8px 0 0; padding:0 12px; border-left:3px solid var(--line); color:var(--muted)}
`

const t = (key: string, args?: Record<string, unknown>) =>
  getString("comparison-" + key, { args })

function failure(status?: string) {
  switch (status) {
    case "needs-runtime":
      return getString("feature-runtime-needed")
    case "needs-key":
      return t("key")
    case "needs-login":
      return getString("review-error-needs-login")
    case "insufficient-data":
      return t("insufficient")
    case "budget-exceeded":
    case "budget-unavailable":
      return t("budget")
    default:
      return t("failed")
  }
}

/** Capture the selection at menu time. Only the button may execute the planned request. */
export function openComparison(): void {
  const items = getSelectedRegularItems()
  const papers = items.map((item, i) => ({
    item,
    id: "P" + (i + 1),
    title: item.getDisplayTitle().trim() || t("untitled", { n: i + 1 }),
  }))
  const selection = JSON.stringify(
    items.map((item) => [item.libraryID, item.key]).sort(),
  )
  const dialog = new DialogHelper(1, 1)
  dialog.addCell(0, 0, { tag: "div", namespace: "html", id: "pc-comparison" })
  let closed = false
  dialog.setDialogData({
    unloadCallback: () => {
      closed = true
    },
    loadCallback: () => {
      const doc = dialog.window.document
      const panel = doc.getElementById(
        "pc-comparison",
      ) as unknown as HTMLElement
      const add = (parent: HTMLElement, tag: string, text = "") => {
        const node = doc.createElementNS(
          "http://www.w3.org/1999/xhtml",
          tag,
        ) as HTMLElement
        node.textContent = text
        parent.append(node)
        return node
      }
      add(panel, "style", css)
      const heading = add(panel, "h1", t("heading", { n: papers.length }))
      const list = add(panel, "ol")
      for (const paper of papers) add(list, "li", paper.title)
      list.hidden = !papers.length
      const footer = add(panel, "footer")
      const note = add(footer, "p")
      note.setAttribute("role", "status")
      const button = add(footer, "button", t("start")) as HTMLButtonElement
      button.disabled = true
      const body = add(panel, "section")
      function message(text: string, error = false) {
        note.className = error ? "message error" : "message"
        note.textContent = text
      }
      if (papers.length < 2) {
        message(getString("toast-compare-need-two"))
        return
      }

      function present(result: Record<string, any>) {
        const claims: { text: string; quote: string; source_id: string }[] =
          Array.isArray(result.data?.claims) ? result.data.claims : []
        const titles = new Map(papers.map((p) => [p.id, p.title]))
        const covered = new Set(claims.map((c) => c?.source_id)).size
        if (
          covered < 2 ||
          claims.some(
            (c) =>
              !titles.has(c?.source_id) ||
              typeof c.text !== "string" ||
              !c.text.trim() ||
              typeof c.quote !== "string" ||
              !c.quote.trim(),
          )
        ) {
          message(t("insufficient"), true)
          button.hidden = true
          return
        }
        heading.textContent = t("result")
        list.hidden = true
        const coverage = t("coverage", { n: covered, total: papers.length })
        message(coverage, covered < papers.length)
        const sections = groupClaims(
          claims,
          isKorean(claims.map((claim) => claim.text)),
        )
        const headed = sections.length > 1 || sections[0]?.key !== "overview"
        for (const section of sections) {
          if (headed) add(body, "h3", section.title)
          for (const { claim, body: text, tag } of section.claims) {
            const article = add(
              body,
              "article",
              tag ? `[${tag}] ${text}` : text,
            )
            const details = add(article, "details")
            add(
              details,
              "summary",
              t("source", { title: titles.get(claim.source_id) }),
            )
            add(details, "blockquote", claim.quote)
          }
        }
        button.textContent = t("save")
        button.disabled = false
        button.onclick = async () => {
          if (button.disabled) return
          button.disabled = true
          try {
            const path = await new FilePickerHelper(
              t("save"),
              "save",
              [["HTML", "*.html"]],
              "comparison.html",
            ).open()
            if (!path) return
            const data = {
              claims: claims.map((c) => ({
                ...c,
                source_id: titles.get(c.source_id),
              })),
            }
            await writeText(
              String(path),
              featureReportHtml(t("result") + " · " + coverage, {
                ...result,
                data,
              }),
            )
            message(t("saved") + " " + coverage, covered < papers.length)
          } catch {
            message(t("save-error"), true)
          } finally {
            button.disabled = false
          }
        }
        panel.scrollTop = 0
      }

      async function prepare() {
        let selected
        try {
          selected = providerSelection()
        } catch {
          message(t("key"), true)
          return
        }
        const provider = selected.provider
        const target = await resolveOutputTarget()
        if (closed) return
        const sources = []
        for (const { item, id, title } of papers) {
          message(t("reading", { n: sources.length + 1, total: papers.length }))
          const extracted = await extractTextCached(item).catch(() => undefined)
          if (closed) return
          if (!extracted?.text?.trim()) {
            message(t("unreadable", { title }), true)
            return
          }
          sources.push({ id, title, text: extracted.text })
        }
        let prepared
        try {
          prepared = buildComparisonRequest(
            sources,
            provider,
            getPrefStr("CHAT_LANG") !== "en",
            selected.subscription ? selected.credential_ref : undefined,
          )
        } catch {
          message(t("selection"), true)
          return
        }
        const { request, excerpted } = prepared
        message(t("checking"))
        const plan = await featureViaBridge(target.root, request)
        if (closed) return
        if (plan.status !== "ready" || plan.provider !== provider) {
          message(failure(plan.status), true)
          return
        }
        const destination = (
          {
            anthropic: "Anthropic",
            openai: "OpenAI",
            google: "Google",
          } as Record<string, string>
        )[provider]
        message(
          t(
            (selected.subscription ? "notice-subscription" : "notice") +
              (excerpted ? "-excerpts" : ""),
            { provider: destination },
          ),
        )
        button.disabled = false
        button.onclick = async () => {
          if (closed || button.disabled) return
          if (inFlight.has(selection)) {
            message(t("already-running"))
            button.hidden = true
            return
          }
          inFlight.add(selection)
          button.disabled = true
          button.textContent = t("running")
          message(t("analyzing"))
          try {
            const result = await featureViaBridge(target.root, request, true)
            if (closed) return
            if (result.status === "completed") {
              present(result)
              return
            }
            message(failure(result.status), true)
          } catch {
            if (!closed) message(t("failed"), true)
          } finally {
            inFlight.delete(selection)
          }
          button.hidden = true
        }
      }
      message(t("checking"))
      void prepare().catch(() => {
        if (!closed) message(getString("feature-runtime-needed"), true)
      })
    },
  })
  dialog.open("Paper Curio · " + t("window"), {
    width: 590,
    height: Math.min(520, 232 + 48 * papers.length),
    resizable: true,
    centerscreen: true,
  })
}
