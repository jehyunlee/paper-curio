import assert from "node:assert/strict"
import { build } from "esbuild"
const bundled = await build({
  entryPoints: ["src/render/featureReport.ts"],
  bundle: true,
  format: "esm",
  write: false,
})
const code = bundled.outputFiles[0].text
const { featureReportHtml } = await import(
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
)
const html = featureReportHtml("Comparison", {
  provider: "anthropic",
  model: "claude-sonnet-5",
  outputs: ["/Users/private/work/review.md"],
  data: {
    claims: [
      {
        text: "<img src=x onerror=alert(1)> A result",
        source_id: "paper-1",
        quote:
          "Source quote /Users/private/source.pdf sk-ant-example-secret123",
      },
    ],
  },
})
assert.match(html, /<!doctype html>/)
assert.match(html, /<p class="source">paper-1<\/p>/)
assert.doesNotMatch(html, /<h2>/, "Unlabeled claims need no section heading")
assert.match(html, /Source quote/)
assert.doesNotMatch(
  html,
  /<img|onerror=alert\(1\)>|\/Users\/private|sk-ant-example-secret123/,
)
assert.match(html, /&lt;img/)
assert.match(html, /\[local path removed\]/)
assert.match(html, /\[credential removed\]/)
assert.doesNotMatch(html, /<script/)
// Comparison claims are grouped by their leading label, in a fixed order.
const claim = (text, source_id) => ({ text, source_id, quote: "q" })
const grouped = featureReportHtml("Comparison", {
  data: {
    claims: [
      claim("P1(HLE)은 지식 벤치마크다.", "HLE"),
      claim("결과 비교: P2는 Pass율 24.0을 기록했다.", "ALE"),
      claim("방법 비교: P1은 전문가 패널이 등급을 매긴다.", "HLE"),
      claim("연구 질문의 공통점: 둘 다 한계를 측정한다.", "PLE"),
      claim("방법론: P4는 루브릭으로 채점한다.", "PLE"),
      claim("연구 대상: P4는 85개 공학 과제를 다룬다.", "PLE"),
      claim("한계: 실험실 데이터가 없는 모델이 있다.", "ASLE"),
    ],
  },
})
const headings = [...grouped.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1])
assert.deepEqual(headings, [
  "연구 개요",
  "연구 질문",
  "연구 대상",
  "방법론",
  "결과",
  "한계",
])
const methods = grouped.split("<h2>방법론</h2>")[1].split("<h2>")[0]
assert.match(methods, /P1은 전문가 패널이 등급을 매긴다/)
assert.match(methods, /P4는 루브릭으로 채점한다/)
assert.doesNotMatch(methods, /class="tag"/, "A label that only repeats the section is dropped")
assert.doesNotMatch(
  methods,
  /방법 비교: |방법론: /,
  "Labels move to the section",
)
assert.match(grouped, /<span class="tag">연구 질문의 공통점<\/span>/)
assert.match(grouped, /<html lang="ko">/)
console.log(
  "PASS: portable grounded report preserves quotes, escapes HTML and excludes private paths/credentials",
)
console.log(
  "PASS: comparison claims are grouped into labelled sections in a fixed order",
)
