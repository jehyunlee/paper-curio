import assert from "node:assert/strict"
import { build } from "esbuild"

const { outputFiles } = await build({
  entryPoints: ["src/core/comparison.ts"],
  bundle: true,
  format: "esm",
  write: false,
})
const { buildComparisonRequest: compare } = await import(
  "data:text/javascript;base64," +
    Buffer.from(outputFiles[0].contents).toString("base64")
)

// Match text_task.py's Unicode character limit, including source boundaries.
const length = (text) => Array.from(text).length
function joinedSize(sources) {
  return length(
    sources
      .map(({ id, title, text }) => `[${id}] ${title}\n${text}`)
      .join("\n\n"),
  )
}

const a = Object.freeze({
  id: "A",
  title: "First",
  text: "  Exact first passage.\n",
})
const b = Object.freeze({
  id: "둘",
  title: "논문 🧪",
  text: "두 번째 연구의 결과.",
})
const pair = Object.freeze([a, b])
for (const provider of ["anthropic", "openai", "google"]) {
  const { request, excerpted } = compare(pair, provider, true)
  assert.equal(excerpted, false)
  assert.deepEqual(Object.keys(request).sort(), [
    "feature",
    "params",
    "provider",
    "schema_version",
  ])
  assert.equal(request.schema_version, 1)
  assert.equal(request.feature, "comparison")
  assert.equal(request.provider, provider)
  assert.deepEqual(request.params.sources, pair)
  assert.equal(request.params.max_input_chars, 30000)
  assert.ok(Number.isInteger(request.params.max_output_tokens))
  assert.ok(
    request.params.max_output_tokens > 1000 &&
      request.params.max_output_tokens <= 32000,
  )
  // A measured two-paper Korean comparison needed 2,743 output tokens.
  assert.ok(request.params.max_output_tokens >= 2 * 2743)
  for (const word of [
    "한국어",
    "공통점",
    "차이점",
    "방법",
    "결과",
    "한계",
    "원문",
    "source_id",
    "insufficient-data",
  ])
    assert.ok(request.params.question.includes(word))
}

const english = compare([{ ...a, extra: "discard" }, b], "openai", false)
assert.deepEqual(english.request.params.sources, pair)
for (const word of [
  "English",
  "similarities",
  "differences",
  "methods",
  "results",
  "limitations",
  "verbatim",
  "quote",
  "source_id",
  "insufficient-data",
])
  assert.ok(english.request.params.question.includes(word))

const exact = { ...a, text: "" }
exact.text = "🧪".repeat(30000 - joinedSize([exact, b]))
const boundary = compare([exact, b], "google", true)
assert.equal(boundary.excerpted, false)
assert.equal(joinedSize(boundary.request.params.sources), 30000)
assert.equal(boundary.request.params.sources[0].text, exact.text)
const over = compare([{ ...exact, text: exact.text + "x" }, b], "google", true)
assert.equal(over.excerpted, true)
assert.equal(joinedSize(over.request.params.sources), 30000)
assert.ok(over.request.params.sources[0].text.endsWith("x"))

function longPaper(id, char) {
  const run = char.repeat(20000)
  return Object.freeze({
    id,
    title: "Long paper " + id,
    text: "BEGIN" + run + "MIDDLE" + run + "END",
  })
}

const long = longPaper("C", "🧠")
const another = longPaper("D", "가")
const padded = { ...a, text: " ".repeat(16000) + "Quoted text" }
const sparse = compare([long, padded], "google", false)
assert.equal(sparse.request.params.sources[1].text, "Quoted text")
assert.equal(joinedSize(sparse.request.params.sources), 30000)
const selection = Object.freeze([another, b, long, a])
const { request, excerpted } = compare(selection, "anthropic", true)
const result = request.params.sources
assert.equal(excerpted, true)
assert.equal(joinedSize(result), 30000)
assert.deepEqual(
  result.map((p) => p.id),
  selection.map((p) => p.id),
)
assert.deepEqual(result[1], b)
assert.deepEqual(result[3], a)
assert.ok(Math.abs(length(result[0].text) - length(result[2].text)) <= 1)
for (const i of [0, 2]) {
  assert.ok(
    length(result[i].text) > 14000,
    "unused space must be redistributed",
  )
  assert.ok(result[i].text.startsWith("BEGIN"))
  assert.ok(result[i].text.includes("MIDDLE"))
  assert.ok(result[i].text.endsWith("END"))
  for (const span of result[i].text.split("\n[…]\n")) {
    assert.ok(
      span && selection[i].text.includes(span),
      "every excerpt is verbatim",
    )
    assert.equal(
      Buffer.from(span).toString(),
      span,
      "do not split surrogate pairs",
    )
  }
}
assert.ok(
  request.params.max_output_tokens >= english.request.params.max_output_tokens,
)

const many = Array.from({ length: 50 }, (_, i) => ({ ...long, id: String(i) }))
const batch = compare(many, "openai", false)
assert.equal(batch.request.params.sources.length, many.length)
assert.equal(joinedSize(batch.request.params.sources), 30000)
assert.ok(batch.request.params.max_output_tokens <= 32000)

for (const provider of ["", "local", "other", "toString"])
  assert.throws(() => compare(pair, provider, true))
for (const invalid of [
  [],
  [a],
  [a, a],
  [a, { ...b, id: " A " }],
  [a, { ...b, text: " \t\n" }],
  [a, { ...b, text: undefined }],
  [a, { ...b, id: "" }],
  [a, { ...b, title: " " }],
  [a, { ...b, title: "x".repeat(30000) }],
])
  assert.throws(() => compare(invalid, "google", false))

// The Claude subscription is an Anthropic credential reference, sent only when chosen.
const subscribed = compare(
  [a, b],
  "anthropic",
  true,
  "credential:claude-subscription",
).request
assert.equal(subscribed.provider, "anthropic")
assert.equal(subscribed.credential_ref, "credential:claude-subscription")
assert.ok(!("credential_ref" in compare([a, b], "anthropic", true).request))

console.log("comparison requests passed")
