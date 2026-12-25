# Right-click menu
review-error-no-selection = Select a paper item in Zotero, not only its PDF attachment, then reopen Modules.
feature-review-selected = Review selected papers…
review-error-needs-pdf = Attach an accessible local PDF to the selected paper.
review-error-needs-key = Configure the selected review provider's credential in the shared OS keyring or environment.
review-error-needs-login = Claude subscription login is required. Run paper-curation's scripts/claude_review_login.command and sign in with your personal Claude plan.
review-error-needs-runtime = Check the paper-curation checkout, Python 3.12 and the selected provider's dependencies.
review-error-insufficient-data = The PDF is missing, unreadable, or does not match the selected paper metadata.
review-error-budget-exceeded = The review estimate exceeds the configured cost ceiling. No model call was made.
review-error-budget-unavailable = The configured cost ceiling requires valid provider rates.
review-error-failed = The review request failed. No alternative provider was called.
review-error-corpus-busy = Another corpus writer or reservation is active. Retry after it finishes.
review-error-corpus-invalid-slug = The corpus contains a rejected directory name. Check the backend version and corpus naming validation.
review-error-corpus-invalid-index = The paper index is invalid. Repair the index before generating a review.
review-error-corpus-identity-conflict = The existing corpus identity conflicts with this Zotero record. Resolve the metadata conflict before overwriting.
review-error-corpus-filesystem-error = The corpus could not be read or written. Check its path and permissions.
review-error-corpus-invalid-request = Corpus reservation or registration was rejected. Check the shared backend version and request contract.
credential-save = Save to OS keyring (empty removes)
credential-saved = OS keyring updated. Only the reference is stored in settings.
credential-runtime-needed = Configure paper-curation and its Python keyring runtime first.
credential-save-failed = OS keyring failed. Nothing was saved to plaintext settings.
feature-menu = (adv.) run Paper Curation modules
feature-route-reading = Read / export
feature-route-ai = Paper AI
feature-route-collection = Collection
feature-route-optional = Optional features
feature-intro = Select a task. Inspect its requirements and execution plan before authorizing work. Existing document reading needs no key. Generated answers require only the selected provider.
feature-budget-cap = Maximum cost (USD; optional)
feature-input-rate = Input USD / million tokens
feature-output-rate = Output USD / million tokens
feature-plan = Inspect plan
feature-execute = Execute selected task
feature-export = Export result JSON
feature-export-html = Export portable HTML report
feature-selected-sources = Use selected PDF texts
feature-sources-ready = Selected sources are ready. Inspect the plan before executing.
feature-source-failed = Could not prepare sources. Select local PDFs and check the capability inputs.
feature-use-review = Uses the selected Zotero items and the review provider/budget configured in Settings. Each review shows that exact plan before execution.
feature-invalid-request = Invalid inputs or unavailable shared runtime. Check the fields; no task was executed.
feature-confirm = Execute only this planned task? Check the provider, destinations and estimated cost below.
feature-execution-failed = Task failed or the runtime is unavailable. Other modules were not started.
feature-runtime-needed = Configure an updated paper-curation checkout and Python 3.12 to open the shared module screen.
itemmenu-review = paper-curation Review generation
itemmenu-comparison = paper-curation Comparison
itemmenu-chat = paper-curation AI Chat — single (selected only ?⃝)
itemmenu-open-review = Open paper-curation Review HTML

# Toasts — comparison
toast-compare-need-two = Select 2 or more papers to compare.
toast-compare-too-many = Too many papers — select up to { $max }.
toast-compare-prereview = Reviewing { $n } paper(s) without a review first… (minutes each)
toast-compare-prereview-fail = Comparison aborted — review failed: { $title } — { $err }
toast-compare-running = Comparing { $n } papers… (takes 2-5 min incl. diagram)
toast-compare-done = Comparison ready — opening in browser
toast-compare-fail = Comparison failed: { $err }

# Toasts — guards
toast-no-items = No regular items selected.
toast-no-provider = No LLM API key configured. Set one in Settings → Paper Curio (Anthropic / OpenAI / Gemini).

# Toasts — single
review-needs-pdf = Attach a local paper PDF before generating a review.
review-running-title = Review generation in progress
review-running-choice = These papers are already in the review queue: { $title }. Start over or wait? Restart stops after the current processing stage safely finishes, then regenerates the paper. Already incurred API charges are not refunded. Papers already registered are not restarted.
review-restart = Start over
review-wait = Wait for completion
review-preflight-failed = Review requires paper-curation, Python 3.12 and the selected provider's API credential.
review-execution-failed = Review failed; no other provider was called.

review-bookkeeping-failed = Review files are ready, but the local index, marker or bibliography DB update failed. Open HTML directly:
review-connections-failed = Review saved, but related-paper processing is incomplete. Run Review Generation again with overwrite disabled to retry without regenerating the review. Open HTML:
review-partial-saved = Review text is preserved, but the HTML bundle was not published. Saved review:
toast-skipped = Skipped (review exists): { $title } — enable 'Overwrite existing' in Settings to replace
toast-fail = Failed: { $title } — { $err }

# Toasts — batch
toast-done-line = Review ready: { $title } ({ $score })

# Collection menu — web deploy
collectionmenu-deploy = Web deploy this collection (Cloudflare)
toast-deploy-no-collection = Select a collection first.
toast-deploy-running = Deploying to web: { $topic } … (takes 1-2 min)
toast-deploy-done = Web deploy complete: { $topic }
toast-deploy-fail = Web deploy failed: { $topic } — { $err }
toast-deploy-no-cf = No Cloudflare credentials. Add cloudflare.api_token / cloudflare.account_id to config.json, or set CF_API_TOKEN / CLOUDFLARE_ACCOUNT_ID env vars.

# Collection menu — full processing (run_full)
collectionmenu-runfull = Process this collection (review · classify · timelines)
toast-runfull-env = Preparing py312 env: { $topic } … (first run may install for a few minutes)
toast-runfull-running = Running full pipeline: { $topic } … (review · classify · timelines; no deploy)
toast-runfull-done = Full processing complete: { $topic }
toast-runfull-fail = Full processing failed: { $topic } — { $err }
toast-runfull-no-python = No Python found — install Python 3.12 or set the Python path in Settings → Paper Curio.
toast-runfull-register-fail = Failed to register collection: { $name } — { $err }
runfull-alias-title = Register new collection
runfull-alias-msg = '{ $name }' is not registered in paper-curation. Enter a topic alias to process it as (lowercase / hyphens recommended):

# Toasts — open review HTML
toast-open-review-opened = Opened { $opened } review HTML file(s) ({ $missing } missing)
toast-open-review-none = No generated review HTML found — run 'paper-curation Review generation' first.

# AI chat (PDF Q&A)
toast-chat-extracting = Extracting PDF text: { $title }
toast-chat-ready = PDF ready — { $chars } chars / { $pages }p
toast-chat-no-pdf = No PDF text found — chatting from metadata only.
chat-title = AI Chat — { $title }
chat-model-label = Model
chat-input-placeholder = Ask about this paper… (Enter to send, Shift+Enter for newline)
chat-send = Send
chat-close = Close
chat-thinking = Thinking…
chat-empty-reply = (empty reply)
chat-greeting = Ask anything about "{ $title }" — answers use the full PDF as context. (Paid API calls; an estimated running cost is shown above.)
chat-no-pdf-note = Could not extract PDF text — answering from metadata only.
chat-cost = Paid API · est. ${ $cost } · in { $in } / out { $out } tok
chat-cost-title = Rough estimate from list prices; actual billing may differ.

# Comparative Chat (already-connected related papers) + multi-paper chat
itemmenu-comparative-study = paper-curation AI Chat — multiple (with connections ?⃝)
chat-title-multi = AI Chat — { $n } papers
chat-greeting-multi = Ask anything about the { $n } selected papers — answers use their full PDFs as context. (Paid API calls; an estimated running cost is shown above.)
toast-chat-ready-multi = { $n } papers ready — { $chars } chars total
toast-compare-gather-related = Loading already-connected related papers…
toast-compare-related-found = { $n } connected related paper(s) loaded
compare-title = Comparative Chat — { $n } paper(s)
compare-seed-single = Analyze this paper's originality, limitations, and scholarly significance. Compare it against the already-connected related papers (if any): what is genuinely new, what falls short, and where this work sits within the related literature. Be specific and state the basis.
compare-seed-multi = Compare the selected papers with each other (commonalities, differences, and how they relate — who extends, replaces, or complements whom), then situate them against each paper's already-connected related papers to analyze originality, limitations, and scholarly significance. Summarize the core comparison as a table.

# Chat export (.md / .html / Obsidian)
chat-export-md = Export chat as Markdown (.md)
chat-export-html = Export chat as HTML (.html)
chat-export-obsidian = Export chat to Obsidian vault
chat-export-save = Save chat
chat-export-empty = Nothing to export yet — ask something first.
chat-export-done = Saved: { $path }
chat-export-obsidian-done = Saved to Obsidian vault: { $path }
chat-export-fail = Export failed: { $err }
chat-lang-title = Answer language — click to toggle EN / KO

# Light/Enhanced tiers (paper-curation optional)
toast-need-pc = This feature needs paper-curation (or a fallback output dir). Set the path in Settings → Paper Curio — AI Chat / Comparative Chat work without it.
toast-compare-light = Light mode: comparing the selected papers only — connect paper-curation to add related-paper analysis & inline figures.
chat-export-need-pc = Obsidian export needs a paper-curation (or fallback) path — set it in Settings → Paper Curio.
pc-status-ok = ✓ paper-curation connected: { $path } — related-paper analysis, review generation, and inline figures are active.
pc-status-missing = paper-curation not connected — AI Chat / Comparative Chat work as-is. Set a path below to unlock related-paper analysis, review generation, and inline figures.
itemmenu-chat-tip = Chat with the selection only
itemmenu-comparative-study-tip = Semantic-connected papers are engaged in comparison

# ── Citedby ──
itemmenu-citedby = paper-curation Citedby — analyze citing papers
itemmenu-citedby-tip = Find and analyze papers citing this one
citedby-topic-title = Citedby — topic filter
citedby-topic-msg = Enter a topic to filter citing papers.\n\n· With a topic — an LLM selects relevant papers and writes 5W1H summaries.\n· Leave empty — citing papers are clustered automatically into a theme x year table.
citedby-register-title = Citedby — register in Zotero
citedby-register-msg = Register { $n } citing papers into Zotero? They go to the library root (Unfiled), not into any collection — file them yourself. Existing items (matched by DOI / arXiv / title) are skipped.
toast-citedby-select-one = Select exactly one paper.
toast-citedby-no-doi = No DOI — citing lookup is not possible: { $title }
toast-citedby-running = Analyzing citing papers: { $doi } … (may take several minutes)
toast-citedby-done = Citedby done — { $matched } of { $total } citing papers reported ({ $sec }s). Opening in browser
toast-citedby-fail = Citedby failed: { $err }
toast-citedby-register-running = Registering in Zotero… { $done }/{ $total }
toast-citedby-register-done = Zotero registration done — added { $added } / duplicate { $skipped } / failed { $failed }
toast-citedby-register-fail = Zotero registration failed: { $err }
citedby-pdf-title = Citedby — download PDFs
citedby-pdf-msg = Find and attach PDFs for the { $n } newly added items? Uses Zotero's 'Find Available PDF' (DOI → URL → Unpaywall). Paywalled papers may have none; expect ~1s per item.
toast-citedby-pdf-running = Finding PDFs… { $done }/{ $total } (attached { $attached })
toast-citedby-pdf-done = PDFs done — attached { $attached } / unavailable { $missing } / errors { $failed }
toast-citedby-pdf-fail = PDF attachment failed: { $err }
itemmenu-institutions = View Research Institute Info
itemmenu-institutions-tip = Institution, parent, city and country from the bibliography DB, and each author's affiliation
toast-institutions-fail = Could not read research institute info ({ $err })

# Review queue — title-bar status
review-queue-added = Added { $n } paper(s) to the review queue ({ $total } in total, up to 3 at a time). Click the status badge at the top of Zotero to see progress.
review-status-running = Reviewing { $done }/{ $total }
review-status-connecting = Related papers { $done }/{ $total }
review-status-views = Refreshing topic pages ({ $total })
review-status-finished = Reviews done { $ok }/{ $total }
review-status-failed = · { $fail } failed
review-status-tip = Click for per-paper progress. A finished batch disappears once opened.
review-job-queued = Queued: { $title }
review-job-reviewing = Writing review: { $title }
review-job-registered = Review registered, waiting for related papers: { $title }
review-job-connecting = Related papers and pages: { $title }
review-job-cancelled = Cancelled: { $title }
review-views-failed = Review and related papers are saved, but the topic page refresh did not finish. Open HTML:

# Comparison
comparison-window = Comparison
comparison-heading = Selected papers ({ $n })
comparison-open = Compare selected papers
comparison-start = Compare
comparison-reading = Reading papers… { $n } / { $total }
comparison-checking = Preparing comparison…
comparison-notice = Comparing sends titles and text to { $provider }. API charges may apply.
comparison-notice-excerpts = Comparing sends titles and selected passages to { $provider }. API charges may apply.
comparison-notice-subscription = Comparing sends titles and text to Anthropic through your Claude subscription (Claude Code login). Plan usage applies instead of API charges.
comparison-notice-subscription-excerpts = Comparing sends titles and selected passages to Anthropic through your Claude subscription (Claude Code login). Plan usage applies instead of API charges.
comparison-running = Comparing…
comparison-analyzing = Comparing methods and findings and checking quotes.
comparison-result = Comparison results
comparison-coverage = Evidence verified for { $n } of { $total } papers.
comparison-source = View quote · { $title }
comparison-save = Save HTML
comparison-saved = Comparison saved.
comparison-save-error = Could not save the comparison. Try a different folder.
comparison-untitled = Untitled paper { $n }
comparison-unreadable = Could not read “{ $title }”. Check the PDF and reopen Comparison.
comparison-key = Check the review provider’s API key in Paper Curio settings.
comparison-budget = The cost limit could not be verified or was exceeded.
comparison-insufficient = The papers did not provide enough verifiable evidence to compare.
comparison-failed = Comparison could not finish. Check your connection and model settings.
comparison-selection = These papers cannot be processed together. Try selecting fewer papers.
comparison-already-running = These papers are already being compared. No additional request was sent.
