# Paper Curio

[한국어](README.md) | **English**

## Minimal reviews and shared modules

Connect an updated paper-curation checkout and Python 3.12, then store **the selected review provider's key** in the OS keyring. Anthropic Sonnet 5.5 is the default; OpenAI and Google are explicit alternatives. Review Generation runs **extraction → review → HTML + bibliography.json → registration → related-paper retrieval and ranking** without an initial confirmation. Clicking again while active offers **Start over / Wait for completion**. Start over waits for the current stage and reservation cleanup to finish safely, then regenerates the same paper without the saved review cache. Already incurred API charges are not refunded. Reviews have **no monetary ceiling**; readiness and review credential checks remain.

Review failures do not trigger another provider. Related-paper processing selects the reviewed paper's neighbours with local embeddings + BM25; Anthropic Sonnet 5 then compares each selected pair's summaries (title, year, authors, classification, essence, originality) and explains the field, research problem and method differences. No original text is sent (about 2k input tokens per pair); the step needs an Anthropic key. Pairs whose explanation fails validation are left out. It does not refit categories, rebuild search, generate timelines or deploy. If it fails, Curio reports **review saved / connections incomplete** and preserves the review. Run the same Curio review again with overwrite disabled to reuse it and retry connections. The nonmodal progress window remains until processing ends without blocking other papers or imports. Once the review is registered in the corpus, the paper's author affiliations go straight into the bibliography DB with name, parent, city and country settled (offline; the Zotero-attached PDF and the sidecar only). If that step fails, the review is kept and Curio reports a failed index, marker or bibliography DB update.

The **Paper Curation modules** context menu uses the same registry, plans and results as the CLI. Start with reading/export, paper AI or collection management; select audio, timelines, publication and email separately. Grounded summaries/chat also support the `local` provider (oMLX `Qwen3.8-Flash-Next-oQ4e-mtp` on this computer, no cloud API key), rejecting answers without valid source quotations.

Select at least two Zotero papers and right-click **Comparison**. Check the titles and click **Compare** to send their titles and text to your configured review provider. Long papers use excerpts from several sections. API charges may apply. Expand the quotes to inspect the evidence or save the comparison as HTML.

Settings retain only `credential:<provider>` references; values live in the OS keyring. Environment overrides remain available for automation and are never copied into plaintext settings. Old plaintext key preferences are no longer read: save each key to the OS store again. Review ceiling and rate inputs have been removed. Shared corpus reservation/registration/cancellation and operation locks coordinate concurrent writes. Direct debugging scripts must not bypass the shared execution boundary.

Local reviews currently require macOS/Linux with `fcntl` locking. Windows local reviews are not supported yet; existing document browsing and chat are separate features.

A Zotero 9 / 10 plugin for **chatting directly with paper PDFs (AI Chat), comparing multiple papers (Comparative Chat), and processing entire Zotero collections as paper-curation topics.** AI Chat works immediately after installation with just one LLM API key (Anthropic, OpenAI, or Gemini).

Connecting [**paper-curation**](https://github.com/jehyunlee/paper-curation) enables **shared reviews, grounded comparisons/summaries, OS credential storage, related-paper analysis, inline figures, optional modules and full collection processing**. Full processing and image generation remain separate tasks, not automatic post-review steps. All entry points are in the context menu.

## Two modes

|                                                                      | **Light (default)**     | **Enhanced (paper-curation integration)**                                               |
| -------------------------------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------- |
| Requirements                                                         | Zotero + an LLM API key | Also requires the paper-curation path in Settings                                       |
| AI Chat — multi-turn PDF conversations (streaming, equations, EN/KO) | Supported               | Supported; prefers corpus `text.md` for **faster preparation**                          |
| Comparative Chat — compare papers                                    | Selected papers         | Selected papers plus **already-linked related research**                                |
| **Citedby** — analyze papers citing the selected paper               | Not available           | HTML report (PDF printing and Zotero links) + bulk import into Zotero                   |
| **Inline figures** from papers in answers                            | Not available           | Supported                                                                               |
| Export conversations as .md / .html                                  | Supported               | Supported, including embedded figures                                                   |
| Export conversations to **Obsidian** (wikilinks)                     | Not available           | Supported                                                                               |
| Review generation, grounded comparison, full collection processing   | Not available           | Shared Python executor; comparison HTML export and collection alias registration |

Light mode caches PDF text locally for instant reopening. Enhanced mode first reads the `text.md` and `figures/` already extracted by paper-curation, reducing preparation time for the first response.

## Five-minute start — where each setting lives

![Three usage paths](https://raw.githubusercontent.com/jehyunlee/paper-curation/master/usage_workflow.en.png)

| Step | Where                                                 | What                                                                                                                                                                                     |
| ---- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Terminal                                              | Clone [paper-curation](https://github.com/jehyunlee/paper-curation) → `conda` `py312` → `pip install -r requirements.txt` → `python pipeline/setup.py` (no key needed)                   |
| 2    | Zotero → Tools → Plugins                              | Install `paper-curio.xpi` as described under **Installation** below                                                                                                                      |
| 3    | Zotero → Settings → Paper Curio → **Output Location** | Set **paper-curation root** to the folder from step 1 (leave **Python path** empty for `py312`)                                                                                          |
| 4    | Zotero → Settings → Paper Curio → **API Keys**        | Pick a **Review provider** → paste the key → **Save to OS keyring**. Related-paper explanations need an Anthropic key. |
| 5    | Right-click a paper item in the library               | **paper-curation Review generation** starts immediately. Click again while active to choose Start over / Wait. |
| 6    | Right-click → **Paper Curation modules**              | Summary/chat (Paper AI), indexes/metrics/bibliography (Collection), audio/timelines/publish/email (Optional features), each card via **Inspect plan → Execute selected task** |

Screen fields, output locations and the meaning of status messages (`needs-key`, `busy`,
…) are in the
📘 **[User Guide](https://github.com/jehyunlee/paper-curation/blob/master/docs/user-guide.en.md)**.

## Installation

### Users — install from a release (recommended)

Every release ships **one XPI per Zotero major version**. Pick the file that matches your Zotero (**Help → About Zotero**). Both are built from the same source with the same features; only the Zotero compatibility range differs.

| Your Zotero | Download | Notes |
|---|---|---|
| **10.x** | **[`paper-curio-zotero10.xpi`](https://github.com/jehyunlee/paper-curio/releases/latest/download/paper-curio-zotero10.xpi)** | Available from v0.11.0 |
| **9.x** (also 7 / 8) | **[`paper-curio-zotero9.xpi`](https://github.com/jehyunlee/paper-curio/releases/latest/download/paper-curio-zotero9.xpi)** | v0.10.0 and earlier shipped a single `paper-curio.xpi` (Zotero 9 only) |

1. Download the XPI for your version from the table above. Older versions are listed under [Releases](https://github.com/jehyunlee/paper-curio/releases) with the same file names.
2. In Zotero, choose **Tools → Plugins → gear menu (upper right) → Install Plugin From File…**, then select the downloaded XPI.
3. Subsequent updates are **automatic**: `update.json` carries one entry per Zotero major, so Zotero 9 only receives the 9 build and Zotero 10 only receives the 10 build.

> After upgrading Zotero from 9 to 10, the Zotero 9 plugin is disabled as "incompatible". Install `paper-curio-zotero10.xpi` once by hand; automatic updates then follow the Zotero 10 line. Preferences and API-key references are preserved.

> Installation and one API key are enough to start using **AI Chat / Comparative Chat immediately** (Light mode). Enhanced features such as review generation, figure extraction, related-paper analysis, and full collection processing require paper-curation and the py312 bridge described under **Optional dependency** below.

### Developers — build from source

```bash
npm install
npm run build          # → build/paper-curio-zotero9.xpi + build/paper-curio-zotero10.xpi + build/update.json
npm run build-only 10  # one target only (no merged update.json)
```

One source tree produces one XPI per Zotero major. `strict_min/max_version` in `addon/manifest.json` are filled at build time from the target table in `scripts/targets.mjs`; supporting a new Zotero major means adding a row there. Install a built XPI using the same procedure above.

Release procedure — both XPIs **always ship together**:

```bash
# bump package.json version and commit, then
npm run build && npm test && npm run release
```

`npm run release` attaches both XPIs to the `v<version>` release and refreshes `update.json` on the `release` tag with the merged per-version entries. It refuses to overwrite an existing tag.

## Optional dependency: [paper-curation](https://github.com/jehyunlee/paper-curation) (Enhanced mode)

This plugin invokes the paper-curation pipeline's **original Python functions** (`extract_text`, `extract_figures`, `write_review`, etc.) through subprocesses. Full functionality therefore requires:

| Requirement                                                                | Purpose                                          | Without it                                                                                         |
| -------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| [paper-curation](https://github.com/jehyunlee/paper-curation) installation | Shared review executor and `docs/papers/` output | Chat remains available; reviews report a missing runtime                                           |
| **Python 3.12** + paper-curation requirements                              | Bridge interpreter (`PYTHON_PATH` preference)    | Reviews report a missing runtime. Only full collection processing bootstraps a managed environment |
| (Optional) Java + `opendataloader-pdf`                                     | Structured text extraction                       | Automatically falls back to PyMuPDF text                                                           |

paper-curation normally runs in a **py312 environment**. Set that interpreter under **Settings → Paper Curio → Python path**. Minimal reviews check installed Python and report a missing runtime without installing anything. Managed venv creation and relocatable Python downloads belong only to full collection processing.

## How outputs are generated

| Output                       | Generation method            | Original function                                                                                                                                                              |
| ---------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `text.md`                    | Original Python function     | `run_update_force.extract_text`                                                                                                                                                |
| `figures/figN.png`           | Original Python function     | `run_update_force.extract_figures` (PyMuPDF)                                                                                                                                   |
| `review.md`                  | Shared local review executor | `run_update_force.write_review` (`claude-sonnet-5-5`)                                                                                                                            |
| `originality.md`             | Original Python function     | `originality_extractor._extract_rule_based`                                                                                                                                    |
| Related papers (connections) | Shared `related-papers` capability | After registration, `refresh_paper_connections.py` retrieves and ranks only the source paper using local embeddings + BM25, explains each pair from both papers' summaries with Anthropic, then updates bidirectional connections and HTML |
| `index.html`                 | Shared Python executor       | Initial review HTML is followed by connection-stage rendering of the source and its neighbors |
| `_papers_index.json`         | Shared corpus registration   | Topic comes from the Zotero collection; missing categories do not exclude a paper from related-paper retrieval |
| Topic index / timelines      | Original Python pipeline     | Collection context menu invokes `run_full.py --mode curate --source zotero --images changed` → `index.html`, `_category_*`, `research_timeline.png`, `category_timeline_*.png` |

> Originality and topic outputs belong to full collection processing. After review registration, the shared `related-papers` stage also includes papers without category assignments. Enrichment failure does not undo review registration. Chat retains its existing pdf.js extraction path.

## API keys

Precedence: **environment variables → shared OS keyring**. Reviews, summaries, grounded chat and comparisons require explicit provider selection and never fall back to another company. The OS key save button requires paper-curation's Python keyring runtime. Standalone Light chat works with an injected environment credential.

| Provider  | Environment variable                   | Review model (same as paper-curation)  |
| --------- | -------------------------------------- | -------------------------------------- |
| Anthropic | `ANTHROPIC_API_KEY`                    | `claude-sonnet-5-5`                    |
| OpenAI    | `OPENAI_API_KEY`                       | `gpt-5`                                |
| Gemini    | `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) | `gemini-4-neon`                        |

> Reviews default to Anthropic `claude-sonnet-5-5` (Sonnet 5.5). Curio rejects a review whose model differs from this table, so update paper-curation and Curio together. macOS GUI apps do not automatically inherit shell variables; use the shared OS keyring or inject environment credentials through a LaunchAgent. Keys are never stored in plaintext preferences, review request JSON or command-line arguments.

## Output location

The root is resolved in this order:

1. The paper-curation root path in preferences.
2. The `PAPER_CURATION_DIR` / `PAPER_CURATION_ROOT` environment variables.
3. Automatic discovery (candidates such as `~/Documents/.../paper-curation`).
4. A fallback output path supports browsing existing files. New reviews require a paper-curation installation containing the shared executor.

A root is recognized by the presence of `<root>/docs/papers/`. Reviews are generated in `docs/papers/{NNN}_{slug}/`.

## Existing reviews

Papers that already have reviews are **skipped by default** (non-destructive). Enable **Settings → Overwrite existing** to overwrite them; classification metadata is preserved even then. Reviews created by Paper Curio itself are always regenerated.

## Feature scope (v0.10.0)

- Single/multiple-item processing from the context menu, with a progress window.
- **Open paper-curation Review HTML** in the context menu opens an existing review (`index.html`) directly in the browser without generating a new one.
- **Review Generation is a queue**: select several papers, or add more while reviews run; up to three are reviewed at once. Once all are registered, related papers and topic pages are refreshed in one pass, so new papers can be each other's related papers. Progress stays in a badge in the Zotero title bar (it does not vanish on other actions); click it for per-paper status. A finished batch clears once opened.
- **View Research Institute Info** in the context menu reads the paper's institutions from the bibliography DB (institution, parent, city, country, ROR link, source) and each author's affiliation, and shows them as tables (HTML) in a separate window, several papers in one window (read-only; a paper without a review or not yet in the DB says so).
- **paper-curation AI Chat (PDF Q&A)** in the context menu provides multi-turn Q&A using the paper PDF as context, with GPT, Anthropic, and Gemini model selection at the top.
- **paper-curation Citedby** in the context menu collects citing papers from OpenAlex, Scopus, S2, and arXiv using the selected paper's DOI, extracts originality, and—when a topic is entered—applies an LLM filter and produces 5W1H summaries. It opens a **self-contained HTML report** in the browser. The report's **Print PDF** button creates a PDF with working links. Papers already in your library open directly through `zotero://open-pdf` (or their bibliographic record when no PDF is available). Citing papers can then be **bulk-imported into Zotero**, automatically skipping DOI, arXiv, and title duplicates, ready for `run_full --mode curate --source zotero`.
- Reviews generate and register **text, figures, review, HTML and bibliography.json**, then automatically run shared connection processing.
- **Process entire collection** in the collection context menu prompts for an alias for a new collection and registers it in `config.json`, then runs Zotero sync → reviews → topic classification → narrative/main and category timelines → topic index. Cloudflare deployment is excluded.
- Full collection processing prepares py312 automatically: it prefers the specified Python interpreter, otherwise bootstrapping a managed venv or relocatable Python.
- Shared `related-papers` retrieval and ranking use local embeddings + BM25, pair explanations use an Anthropic summary comparison, and the stage distinguishes unprocessed papers from a successful zero-related-papers result.
- `index.html`, topic bookkeeping, non-destructive overwrite handling, and Korean/English locales. Minimal review HTML does not embed operator keys.
- GitHub releases and an automatic-update manifest.

## License

AGPL-3.0-or-later
