// Offline Zotero host. Build the fixture with test/buildFeaturePreview.mjs first.
// Run with Playwright on NODE_PATH and the generated bundle as the first argument.
const { chromium } = require("playwright")
const assert = require("node:assert/strict")
const { readFileSync } = require("node:fs")
const { resolve } = require("node:path")
const fixture = resolve(process.argv[2])
const labels = (locale) =>
  Object.fromEntries(
    readFileSync("addon/locale/" + locale + "/addon.ftl", "utf8")
      .split(/\r?\n/)
      .map((s) => s.match(/^([\w-]+) = (.+)$/))
      .filter(Boolean)
      .map(([, k, v]) => [k, v]),
  )
;(async () => {
  const browser = await chromium.launch({ headless: true })
  try {
    const pg = await browser.newPage({ viewport: { width: 590, height: 405 } })
    const errs = []
    pg.setDefaultTimeout(4500)
    pg.on("pageerror", (e) => errs.push(e.message))
    const start = async ({
      n = 2,
      missing = false,
      mode = "ready",
      locale = "ko-KR",
      advanced = false,
    } = {}) => {
      await pg.goto("about:blank")
      await pg.addScriptTag({ path: fixture })
      await pg.evaluate(
        ({ n, missing, mode, strings, advanced }) => {
          window.fixtureLocale = (id, { args } = {}) =>
            (strings[id] || id).replace(
              /\{\s*\$(\w+)\s*\}/g,
              (_, k) => args?.[k] ?? "",
            )
          window.fixtureSelectedItems = Array.from({ length: n }, (_, i) => ({
            key: "ITEM" + i,
            getDisplayTitle: () =>
              [
                "Discovery of materials using Bayesian optimization",
                "Active learning for autonomous synthesis",
              ][i],
            text:
              missing && i === 1
                ? ""
                : "Using experimental data. ".repeat(1000),
          }))
          window.fixtureCalls = []
          window.fixturePrefs = { REVIEW_PROVIDER: "google", CHAT_LANG: "ko" }
          window.fixtureReply = async (request, execute) => {
            if (!execute) return { status: mode, provider: request.provider }
            return {
              status: "completed",
              provider: "google",
              model: "fixture",
              data: {
                claims: [
                  {
                    text: "첫 번째 논문은 다음 실험을 고르는 기준에 초점을 맞췄습니다.",
                    source_id: "P1",
                    quote: "Using experimental data.",
                  },
                  {
                    text: "두 번째 논문은 실험 결과를 다음 합성에 반영했습니다.",
                    source_id: "P2",
                    quote: "<img src=x onerror=alert(1)>",
                  },
                ],
              },
            }
          }
          window.fixturePath = "/fixture/test.html"
          return window.FeatureUI.openFeaturePanel(
            advanced ? undefined : "comparison",
          )
        },
        { n, missing, mode, advanced, strings: labels(locale) },
      )
    }
    const panel = pg.locator("#pc-comparison"),
      click = panel.locator("button")
    await start()
    await pg.waitForSelector("#pc-comparison button:enabled")
    assert.equal(await panel.locator("select,input,textarea,pre").count(), 0)
    assert.equal(await panel.locator("li").count(), 2)
    assert.equal(await click.innerText(), "비교 시작")
    assert.match(await panel.innerText(), /본문 발췌.*Google/)
    assert.doesNotMatch(
      await panel.innerText(),
      /schema_version|params|JSON|budget|P1|P2|credential_ref/,
    )
    assert.equal(await pg.evaluate(() => window.fixtureCalls.length), 1)
    assert.equal(await pg.evaluate(() => window.fixtureCalls[0].execute), false)
    if (process.argv[3])
      await pg.screenshot({ path: process.argv[3] + "/initial.png" })
    await pg.evaluate(() => {
      window.fixtureSelectedItems = []
      document.querySelector("#pc-comparison button").click()
      document.querySelector("#pc-comparison button").click()
    })
    await pg.waitForSelector("#pc-comparison article")
    const calls = await pg.evaluate(() => window.fixtureCalls)
    assert.deepEqual(
      calls.map((c) => c.execute),
      [false, true],
    )
    assert.deepEqual(calls[0].request, calls[1].request)
    assert.equal(calls[1].request.params.sources.length, 2)
    assert.equal(await panel.locator("img").count(), 0)
    await panel.locator("summary").first().click()
    if (process.argv[3])
      await pg.screenshot({ path: process.argv[3] + "/result.png" })
    await click.click()
    const html = await pg.evaluate(() => window.fixtureExport.text)
    assert.match(html, /Discovery of materials/)
    assert.doesNotMatch(html, /<img|schema_version/)
    assert.match(html, /선택한 2편 중 2편/)
    await start()
    await pg.waitForSelector("#pc-comparison button:enabled")
    await pg.evaluate(() => {
      const reply = window.fixtureReply
      window.fixtureReply = async (req, exec) => {
        const result = await reply(req, exec)
        if (exec) result.data.claims.pop()
        return result
      }
    })
    await click.click()
    await pg.waitForSelector("#pc-comparison button", { state: "hidden" })
    assert.match(await panel.innerText(), /근거를 충분히/)
    assert.equal(await panel.locator("article").count(), 0)
    await start()
    await pg.waitForSelector("#pc-comparison button:enabled")
    await pg.evaluate(async () => {
      const reply = window.fixtureReply
      window.fixtureReply = async (req, exec) => {
        if (exec)
          await new Promise((resolve) => {
            window.endExecution = resolve
          })
        return reply(req, exec)
      }
      document.querySelector("#pc-comparison button").click()
      document.querySelector("#pc-comparison").id = "other-dialog"
      window.fixtureSelectedItems.reverse()
      await window.FeatureUI.openFeaturePanel("comparison")
    })
    await pg.waitForSelector("#pc-comparison button:enabled")
    await click.click()
    assert.match(await panel.innerText(), /이미 비교/)
    assert.equal(
      await pg.evaluate(
        () => window.fixtureCalls.filter((c) => c.execute).length,
      ),
      1,
    )
    await pg.evaluate(() => window.endExecution())
    await pg.waitForSelector("#other-dialog article")
    for (const options of [
      { n: 0 },
      { n: 1 },
      { missing: true },
      { mode: "needs-key" },
    ]) {
      await start(options)
      await pg.waitForSelector("#pc-comparison .message")
      assert.equal(await click.isDisabled(), true)
      assert.equal(
        await pg.evaluate(() => window.fixtureCalls.some((c) => c.execute)),
        false,
      )
      assert.match(
        await panel.innerText(),
        options.missing
          ? /Active learning.*본문을 읽지/
          : options.mode
            ? /API 키/
            : /2편 이상/,
      )
    }
    await start({ locale: "en-US" })
    await pg.waitForSelector("#pc-comparison button:enabled")
    assert.equal(await click.innerText(), "Compare")
    await start({ advanced: true })
    await pg.evaluate(() =>
      document.querySelector("#pc-features nav button:nth-child(2)").click(),
    )
    const card = pg
      .locator("#pc-features details")
      .filter({ hasText: "근거 기반 비교" })
    await card.locator("summary").click()
    assert.equal(await card.locator("pre,textarea,select,input").count(), 0)
    await card.locator("button").click()
    await pg.waitForSelector("#pc-comparison button:enabled")
    assert.deepEqual(errs, [])
    console.log(
      "Comparison dialog passed: selection, excerpts, automatic plan, one execution, readable evidence, HTML, input failures, English, module shortcut",
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
