import { groupClaims, isKorean } from "../core/claimSections"

/** A portable report contains generated claims, not local runtime output paths. */
export function featureReportHtml(
  label: string,
  result: Record<string, any>,
): string {
  const clean = (value: unknown) =>
    String(value ?? "")
      .replace(
        /(?:\/Users\/|\/home\/|\/private\/|[A-Za-z]:\\Users\\)[^\s<>"']+/g,
        "[local path removed]",
      )
      .replace(
        /(?:sk-ant-|sk-proj-)[A-Za-z0-9_-]+|AIza[A-Za-z0-9_-]{10,}/g,
        "[credential removed]",
      )
  const escape = (value: unknown) =>
    clean(value).replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch]!,
    )
  const claims: { text: string; quote: unknown; source_id: unknown }[] =
    Array.isArray(result.data?.claims) ? result.data.claims : []
  const korean = isKorean(claims.map((claim) => String(claim.text ?? "")))
  const sections = groupClaims(claims, korean)
  // One unlabeled section (a summary) needs no heading.
  const headed = sections.length > 1 || sections[0]?.key !== "overview"
  const body = claims.length
    ? sections
        .map(
          (section) =>
            `<section class="group">${headed ? `<h2>${escape(section.title)}</h2>` : ""}${section.claims
              .map(
                ({ claim, body, tag }) =>
                  `<article><p class="source">${tag ? `<span class="tag">${escape(tag)}</span>` : ""}${escape(claim.source_id)}</p><p>${escape(body)}</p><blockquote>${escape(claim.quote)}</blockquote></article>`,
              )
              .join("")}</section>`,
        )
        .join("\n")
    : `<pre>${escape(result.text || result.status || "")}</pre>`
  return `<!doctype html><html lang="${korean ? "ko" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(label)}</title><style>body{max-width:850px;margin:40px auto;padding:0 20px;font:16px/1.65 system-ui,sans-serif;color:#222}h2{margin:36px 0 12px;padding:6px 0 6px 12px;border-left:5px solid #2f5d8a;background:#eef3f8;font-size:19px}article{border:1px solid #d8dde3;border-radius:6px;padding:10px 16px;margin:10px 0;background:#fcfcfd}article p{margin:6px 0}blockquote{margin:8px 0;border-left:3px solid #bbb;padding-left:14px;color:#555;font-size:14px}.source{font-size:13px;font-weight:600;color:#2f5d8a}.tag{display:inline-block;margin-right:8px;padding:0 7px;border-radius:9px;background:#e3e8ee;color:#333;font-weight:500}footer{margin-top:32px;font-size:13px;color:#666}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body><h1>${escape(label)}</h1><p>Provider: ${escape(result.provider)} · Model: ${escape(result.model)}</p>${body}<footer>AI-generated analysis. Quotations identify supporting source text; they do not establish that every inference is correct. Source copyright remains with its owner.</footer></body></html>`
}
