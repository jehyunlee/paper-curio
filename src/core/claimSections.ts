/**
 * Group evidence claims into fixed sections (overview, question, subject,
 * methods, results, limitations) by the label a claim starts with
 * ("방법론: …", "Results: …"). Comparison prompts require these labels; claims
 * without one, as in summaries, stay in the overview section in model order.
 */
export type SectionKey =
  | "overview"
  | "question"
  | "subject"
  | "methods"
  | "results"
  | "limitations"

export const SECTION_LABELS: Record<SectionKey, { ko: string; en: string }> = {
  overview: { ko: "연구 개요", en: "Overview" },
  question: { ko: "연구 질문", en: "Research question" },
  subject: { ko: "연구 대상", en: "Subject and data" },
  methods: { ko: "방법론", en: "Methods" },
  results: { ko: "결과", en: "Results" },
  limitations: { ko: "한계", en: "Limitations" },
}

const ORDER = Object.keys(SECTION_LABELS) as SectionKey[]

// Checked in this order: "결과 비교의 한계" is a limitation, "평가 방법" a method.
const KEYWORDS: [SectionKey, RegExp][] = [
  ["limitations", /한계|제약|limitation|caveat|weakness/i],
  ["results", /결과|성과|성능|발견|result|finding|performance|outcome/i],
  [
    "methods",
    /방법|기법|접근|설계|실험|평가 방식|method|approach|design|experiment|technique/i,
  ],
  [
    "subject",
    /대상|데이터|자료|표본|과제|subject|data|sample|population|task|domain/i,
  ],
  [
    "question",
    /질문|문제의식|목표|목적|공통점|차이점|question|aim|goal|motivation|similarit|difference/i,
  ],
  ["overview", /개요|요약|소개|overview|summary|background/i],
]

// A short leading label ended by a colon; longer text is a sentence, not a label.
const LABEL = /^\s*(?:\*\*)?([^:：\n]{1,24}?)(?:\*\*)?\s*[:：]\s*(?:\*\*)?\s*/

export interface SectionedClaim<T> {
  claim: T
  /** Claim text without its section label. */
  body: string
  /** The model's own label when it says more than the section title. */
  tag: string
}

export interface ClaimSection<T> {
  key: SectionKey
  title: string
  claims: SectionedClaim<T>[]
}

function sectionOf(label: string): SectionKey | null {
  for (const [key, pattern] of KEYWORDS) if (pattern.test(label)) return key
  return null
}

export function groupClaims<T extends { text: string }>(
  claims: T[],
  korean: boolean,
): ClaimSection<T>[] {
  const groups = new Map<SectionKey, SectionedClaim<T>[]>()
  for (const claim of claims) {
    const text = String(claim.text ?? "")
    const match = LABEL.exec(text)
    const label = match?.[1].trim() ?? ""
    const key = (label && sectionOf(label)) || "overview"
    const recognized = !!label && sectionOf(label) !== null
    const body = recognized ? text.slice(match![0].length).trim() : text.trim()
    const title = SECTION_LABELS[key]
    // "방법 비교" under 방법론 repeats the heading; "연구 질문의 공통점" does not.
    const tag =
      recognized &&
      label !== title.ko &&
      label.toLowerCase() !== title.en.toLowerCase() &&
      !/^\S+\s*(?:비교|comparison)$/i.test(label)
        ? label
        : ""
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push({ claim, body, tag })
  }
  return ORDER.filter((key) => groups.has(key)).map((key) => ({
    key,
    title: SECTION_LABELS[key][korean ? "ko" : "en"],
    claims: groups.get(key)!,
  }))
}

export function isKorean(texts: string[]): boolean {
  return texts.some((text) => /[가-힣]/.test(text))
}
