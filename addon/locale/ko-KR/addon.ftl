# 우클릭 메뉴
review-error-no-selection = PDF 첨부만이 아닌 논문 항목을 Zotero에서 선택하고 모듈 창을 다시 여세요.
feature-review-selected = 선택 논문 리뷰…
review-error-needs-pdf = 선택한 논문에 접근 가능한 로컬 PDF를 첨부하세요.
review-error-needs-key = 선택한 리뷰 제공자의 키를 공통 OS 키 저장소 또는 환경변수에 설정하세요.
review-error-needs-login = Claude 구독 로그인이 필요합니다. paper-curation의 scripts/claude_review_login.command를 실행해 개인 구독 계정으로 로그인하세요.
review-error-needs-runtime = paper-curation 경로, Python 3.12와 선택한 제공자의 의존성을 확인하세요.
review-error-insufficient-data = PDF가 없거나 읽을 수 없거나 선택한 논문 메타데이터와 일치하지 않습니다.
review-error-budget-exceeded = 리뷰 예상비용이 설정한 상한을 초과했습니다. 모델은 호출하지 않았습니다.
review-error-budget-unavailable = 비용 상한 검사에 필요한 제공자 단가를 확인하세요.
review-error-failed = 리뷰 요청에 실패했습니다. 다른 제공자로 자동 전송하지 않았습니다.
review-error-corpus-busy = 다른 코퍼스 작업이나 예약이 진행 중입니다. 완료 후 다시 시도하세요.
review-error-corpus-invalid-slug = 코퍼스의 폴더 이름 검증에 실패했습니다. 백엔드 버전과 폴더 이름 검증을 확인하세요.
review-error-corpus-invalid-index = 논문 인덱스 형식이 잘못됐습니다. 인덱스를 복구한 뒤 리뷰하세요.
review-error-corpus-identity-conflict = 기존 코퍼스와 Zotero 논문 식별정보가 충돌합니다. 덮어쓰기 전에 메타데이터를 확인하세요.
review-error-corpus-filesystem-error = 코퍼스를 읽거나 쓰지 못했습니다. 경로와 접근 권한을 확인하세요.
review-error-corpus-invalid-request = 코퍼스 예약 또는 등록 요청이 거부됐습니다. 공통 백엔드 버전과 요청 계약을 확인하세요.
credential-save = OS 키 저장소에 저장 (빈 값은 삭제)
credential-saved = OS 키 저장소 갱신 완료. 설정에는 참조만 저장합니다.
credential-runtime-needed = 먼저 paper-curation과 Python keyring 환경을 연결하세요.
credential-save-failed = OS 키 저장 실패. 평문 설정에는 저장하지 않았습니다.
feature-menu = (adv.) run Paper Curation modules
feature-route-reading = 읽기 / 내보내기
feature-route-ai = 논문 AI
feature-route-collection = 컬렉션 관리
feature-route-optional = 선택 기능
feature-intro = 작업을 선택하고 요구사항·실행 계획을 확인한 뒤 실행하세요. 기존 문서 열람은 키가 필요 없고, 생성형 답변은 선택한 제공자만 사용합니다.
feature-budget-cap = 비용 상한 (USD, 선택)
feature-input-rate = 입력 100만 토큰당 USD
feature-output-rate = 출력 100만 토큰당 USD
feature-plan = 실행 계획 확인
feature-execute = 선택 작업 실행
feature-export = 결과 JSON 내보내기
feature-export-html = 공유용 HTML 보고서 내보내기
feature-selected-sources = 선택한 PDF 본문 사용
feature-sources-ready = 선택한 근거 자료 준비 완료. 실행 전 계획을 확인하세요.
feature-source-failed = 자료 준비 실패. 로컬 PDF 선택과 기능별 입력을 확인하세요.
feature-use-review = 선택한 Zotero 항목과 설정의 리뷰 제공자·예산을 사용합니다. 각 리뷰는 실행 전 해당 계획을 확인합니다.
feature-invalid-request = 입력 또는 공통 런타임을 확인하세요. 작업은 실행하지 않았습니다.
feature-confirm = 아래 제공자·전송 대상·예상비용을 확인하고 이 작업만 실행할까요?
feature-execution-failed = 작업 실패 또는 런타임 미설정. 다른 모듈은 시작하지 않았습니다.
feature-runtime-needed = 최신 paper-curation 경로와 Python 3.12를 연결해야 공통 모듈 화면을 열 수 있습니다.
itemmenu-review = paper-curation Review 생성
itemmenu-comparison = paper-curation Comparison
itemmenu-chat = paper-curation AI Chat — single (selected only ?⃝)
itemmenu-open-review = paper-curation Review HTML 열기

# 토스트 — 비교
toast-compare-need-two = 비교하려면 논문을 2편 이상 선택하세요.
toast-compare-too-many = 논문이 너무 많습니다 — 최대 { $max }편까지.
toast-compare-prereview = 리뷰 없는 논문 { $n }편을 먼저 생성합니다… (편당 수 분)
toast-compare-prereview-fail = 리뷰 생성 실패로 비교를 중단합니다: { $title } — { $err }
toast-compare-running = 논문 { $n }편 비교 중… (다이어그램 포함 2~5분 소요)
toast-compare-done = 비교 완료 — 브라우저에서 엽니다
toast-compare-fail = 비교 실패: { $err }

# 토스트 — 가드
toast-no-items = 선택된 논문(regular item)이 없습니다.
toast-no-provider = LLM API key가 설정되지 않았습니다. Settings → Paper Curio에서 Anthropic / OpenAI / Gemini 중 하나를 입력하세요.

# 토스트 — 단일
review-needs-pdf = 리뷰 생성 전에 로컬 논문 PDF를 첨부하세요.
review-running-title = 리뷰 생성 중
review-running-choice = 선택한 논문은 이미 리뷰 대기열에 있습니다: { $title }. 처음부터 다시 만들까요, 기다릴까요? 다시 만들기는 현재 처리 단계가 안전하게 끝난 뒤 이 논문을 재생성합니다. 이미 발생한 API 비용은 환불되지 않습니다. 등록까지 끝난 논문은 다시 만들지 않습니다.
review-restart = 다시 만들기
review-wait = 생성 기다리기
review-preflight-failed = 리뷰에는 paper-curation, Python 3.12와 선택한 제공자의 API 자격증명이 필요합니다.
review-execution-failed = 리뷰 실행 실패. 다른 제공자는 호출하지 않았습니다.

review-bookkeeping-failed = 리뷰 파일은 완성됐지만 목록·마커·서지 DB 갱신에 실패했습니다. HTML 직접 열기:
review-connections-failed = 리뷰는 저장됐지만 관련 논문 처리가 끝나지 않았습니다. 덮어쓰기를 끄고 Review Generation을 다시 실행하면 리뷰를 재생성하지 않고 재시도합니다. HTML 열기:
review-partial-saved = 리뷰 텍스트는 보존했지만 HTML 묶음은 게시하지 못했습니다. 보존된 리뷰:
toast-skipped = 건너뜀(이미 review 있음): { $title } — 덮어쓰려면 설정에서 'Overwrite existing' 활성화
toast-fail = 실패: { $title } — { $err }

# 토스트 — 일괄
toast-done-line = 리뷰 완료: { $title } ({ $score })

# 컬렉션 메뉴 — 웹 배포
collectionmenu-deploy = 이 컬렉션 웹 배포 (Cloudflare)
toast-deploy-no-collection = 컬렉션을 먼저 선택하세요.
toast-deploy-running = 웹 배포 중: { $topic } … (1~2분 소요)
toast-deploy-done = 웹 배포 완료: { $topic }
toast-deploy-fail = 웹 배포 실패: { $topic } — { $err }
toast-deploy-no-cf = Cloudflare 자격증명이 없습니다. config.json의 cloudflare.api_token / cloudflare.account_id 를 추가하거나 CF_API_TOKEN·CLOUDFLARE_ACCOUNT_ID 환경변수를 설정하세요.

# 컬렉션 메뉴 — 전체 처리 (run_full)
collectionmenu-runfull = 이 컬렉션 전체 처리 (리뷰·주제분류·타임라인)
toast-runfull-env = py312 환경 확인 중: { $topic } … (최초 1회 설치 시 수 분 소요)
toast-runfull-running = 전체 파이프라인 실행 중: { $topic } … (리뷰·주제분류·타임라인, 배포 제외)
toast-runfull-done = 전체 처리 완료: { $topic }
toast-runfull-fail = 전체 처리 실패: { $topic } — { $err }
toast-runfull-no-python = Python 을 찾을 수 없습니다 — Python 3.12 를 설치하거나 Settings → Paper Curio 의 Python path 를 지정하세요.
toast-runfull-register-fail = 컬렉션 등록 실패: { $name } — { $err }
runfull-alias-title = 새 컬렉션 등록
runfull-alias-msg = '{ $name }' 은(는) paper-curation 에 등록되지 않은 컬렉션입니다. 처리할 topic alias 를 입력하세요 (영문 소문자·하이픈 권장):

# 토스트 — Review HTML 열기
toast-open-review-opened = Review HTML { $opened }개 열었습니다 (없음 { $missing })
toast-open-review-none = 생성된 Review HTML이 없습니다 — 먼저 'paper-curation Review 생성'을 실행하세요.

# AI 대화 (PDF Q&A)
toast-chat-extracting = PDF 텍스트 추출 중: { $title }
toast-chat-ready = PDF 준비 완료 — { $chars }자 / { $pages }p
toast-chat-no-pdf = PDF 텍스트를 찾지 못했습니다 — 메타데이터로만 대화합니다.
chat-title = AI 대화 — { $title }
chat-model-label = 모델
chat-input-placeholder = 이 논문에 대해 질문하세요… (Enter 전송, Shift+Enter 줄바꿈)
chat-send = 보내기
chat-close = 닫기
chat-thinking = 생성 중…
chat-empty-reply = (빈 응답)
chat-greeting = 논문 "{ $title }"에 대해 무엇이든 물어보세요 — PDF 전문을 컨텍스트로 답합니다. (유료 API 호출이며, 상단에 예상 비용이 누적 표시됩니다.)
chat-no-pdf-note = PDF 텍스트를 추출하지 못했습니다 — 메타데이터만으로 답합니다.
chat-cost = 유료 API · 예상 ${ $cost } · in { $in } / out { $out } tok
chat-cost-title = 모델 공시 단가 기반 추정치입니다. 실제 청구액과 다를 수 있습니다.

# Comparative Chat(이미 연결된 관련 연구) + 다중 논문 대화
itemmenu-comparative-study = paper-curation AI Chat — multiple (with connections ?⃝)
chat-title-multi = AI 대화 — 논문 { $n }편
chat-greeting-multi = 선택한 { $n }편의 논문에 대해 무엇이든 물어보세요 — 각 PDF 전문을 컨텍스트로 답합니다. (유료 API 호출이며, 상단에 예상 비용이 누적 표시됩니다.)
toast-chat-ready-multi = 논문 { $n }편 준비 완료 — 총 { $chars }자
toast-compare-gather-related = 이미 연결된 관련 연구를 불러오는 중…
toast-compare-related-found = 연결된 관련 연구 { $n }편 로드
compare-title = Comparative Chat — 논문 { $n }편
compare-seed-single = 이 논문의 독창성, 한계, 학문적 의의를 분석해줘. 이미 연결된 관련 연구(있는 경우)와 비교해 무엇이 진짜 새롭고 무엇이 부족한지, 이 연구가 관련 문헌들 사이에서 어떤 위치에 있는지 구체적 근거와 함께 짚어줘.
compare-seed-multi = 선택한 논문들을 서로 비교하고(공통점·차이점, 그리고 상호 관계: 누가 무엇을 발전/대체/보완하는지), 각 논문에 이미 연결된 관련 연구(있는 경우)와 함께 놓고 독창성, 한계, 학문적 의의를 분석해줘. 핵심 비교는 표로 정리해줘.

# 대화 내보내기 (.md / .html / Obsidian)
chat-export-md = 대화를 Markdown(.md)으로 내보내기
chat-export-html = 대화를 HTML(.html)로 내보내기
chat-export-obsidian = 대화를 Obsidian 볼트로 내보내기
chat-export-save = 대화 저장
chat-export-empty = 내보낼 내용이 없습니다 — 먼저 질문하세요.
chat-export-done = 저장됨: { $path }
chat-export-obsidian-done = Obsidian 볼트에 저장됨: { $path }
chat-export-fail = 내보내기 실패: { $err }
chat-lang-title = 답변 언어 — 클릭하여 EN / KO 전환

# Light/Enhanced 티어 (paper-curation 선택 연동)
toast-need-pc = 이 기능은 paper-curation(또는 fallback 출력 경로)이 필요합니다. Settings → Paper Curio에서 경로를 지정하세요 — AI Chat / Comparative Chat은 경로 없이도 동작합니다.
toast-compare-light = 경량 모드: 선택 논문끼리만 비교합니다 — paper-curation을 연동하면 연관논문 분석·그림 표시가 추가됩니다.
chat-export-need-pc = Obsidian 내보내기는 paper-curation(또는 fallback) 경로가 필요합니다 — Settings → Paper Curio에서 지정하세요.
pc-status-ok = ✓ paper-curation 연동됨: { $path } — 연관논문 분석·리뷰 생성·그림 표시가 활성화되어 있습니다.
pc-status-missing = paper-curation 미연동 — AI Chat / Comparative Chat은 그대로 동작합니다. 아래에 경로를 지정하면 연관논문 분석·리뷰 생성·그림 표시가 활성화됩니다.
itemmenu-chat-tip = Chat with the selection only
itemmenu-comparative-study-tip = Semantic-connected papers are engaged in comparison

# ── Citedby (인용논문 분석) ──
itemmenu-citedby = paper-curation Citedby — 이 논문을 인용한 논문 분석
itemmenu-citedby-tip = Find and analyze papers citing this one
citedby-topic-title = Citedby — 주제 필터
citedby-topic-msg = 인용논문을 걸러낼 주제를 입력하세요.\n\n· 입력하면 — LLM 이 관련 논문만 추려 5W1H 요약을 만듭니다 ("내 관심 주제로 인용한 건?")\n· 비우면 — 인용논문을 자동 군집화해 주제별 연도 흐름표를 만듭니다 ("이 논문이 어떤 갈래로 퍼졌나?")
citedby-register-title = Citedby — Zotero 등록
citedby-register-msg = 분석된 인용논문 { $n }편을 Zotero 에 등록할까요? 컬렉션에 넣지 않고 라이브러리 루트(Unfiled)에 둡니다 — 분류는 직접 하세요. 이미 있는 논문(DOI·arXiv·제목 기준)은 건너뜁니다.
toast-citedby-select-one = 논문을 한 편만 선택하세요.
toast-citedby-no-doi = DOI 가 없어 인용논문을 조회할 수 없습니다: { $title }
toast-citedby-running = 인용논문 분석 중: { $doi } … (소스 수집·분석에 수 분 소요)
toast-citedby-done = Citedby 완료 — 인용논문 { $total }편 중 { $matched }편 리포트 ({ $sec }초). 브라우저에서 엽니다
toast-citedby-fail = Citedby 실패: { $err }
toast-citedby-register-running = Zotero 등록 중… { $done }/{ $total }
toast-citedby-register-done = Zotero 등록 완료 — 추가 { $added } / 중복 { $skipped } / 실패 { $failed }
toast-citedby-register-fail = Zotero 등록 실패: { $err }
citedby-pdf-title = Citedby — PDF 내려받기
citedby-pdf-msg = 새로 등록한 { $n }편의 PDF 를 찾아 첨부할까요? Zotero 의 'Find Available PDF'(DOI → URL → Unpaywall)를 사용합니다. 유료 논문은 PDF 가 없을 수 있고, 편당 약 1초가 걸립니다.
toast-citedby-pdf-running = PDF 찾는 중… { $done }/{ $total } (첨부 { $attached })
toast-citedby-pdf-done = PDF 완료 — 첨부 { $attached } / 없음(유료·미공개) { $missing } / 오류 { $failed }
toast-citedby-pdf-fail = PDF 첨부 실패: { $err }
itemmenu-institutions = paper-curation 연구기관 정보 보기
itemmenu-institutions-tip = 서지 DB의 소속기관·상위기관·도시·국가와 저자별 소속
toast-institutions-fail = 연구기관 정보를 읽지 못했습니다 ({ $err })

# Review queue — title-bar status
review-queue-added = 리뷰 대기열에 { $n }편을 추가했습니다(전체 { $total }편, 최대 3편 동시 진행). Zotero 상단의 상태 표시를 누르면 진행 상황을 볼 수 있습니다.
review-status-running = 리뷰 생성 중 { $done }/{ $total }
review-status-connecting = 관련 논문 연결 { $done }/{ $total }
review-status-views = 토픽 페이지 갱신 중({ $total }편)
review-status-finished = 리뷰 완료 { $ok }/{ $total }
review-status-failed = · 실패 { $fail }
review-status-tip = 클릭하면 논문별 진행 상황을 엽니다. 끝난 묶음은 클릭하면 사라집니다.
review-job-queued = 대기: { $title }
review-job-reviewing = 리뷰 작성 중: { $title }
review-job-registered = 리뷰 등록됨, 관련 논문 대기: { $title }
review-job-connecting = 관련 논문·페이지 갱신 중: { $title }
review-job-cancelled = 중단됨: { $title }
review-views-failed = 리뷰와 관련 논문은 저장됐지만 토픽 페이지 갱신이 끝나지 않았습니다. HTML 열기:

# Comparison
comparison-window = 논문 비교
comparison-heading = 선택한 논문 { $n }편
comparison-open = 선택한 논문 비교
comparison-start = 비교 시작
comparison-reading = 논문을 읽고 있습니다… { $n } / { $total }
comparison-checking = 비교를 준비하고 있습니다…
comparison-notice = 비교를 시작하면 논문 제목과 본문을 { $provider }에 보냅니다. API 사용료가 발생할 수 있습니다.
comparison-notice-excerpts = 비교를 시작하면 논문 제목과 본문 발췌를 { $provider }에 보냅니다. API 사용료가 발생할 수 있습니다.
comparison-notice-subscription = 비교를 시작하면 논문 제목과 본문을 Claude 구독(Claude Code 로그인)으로 Anthropic에 보냅니다. API 사용료 대신 구독 사용량이 차감됩니다.
comparison-notice-subscription-excerpts = 비교를 시작하면 논문 제목과 본문 발췌를 Claude 구독(Claude Code 로그인)으로 Anthropic에 보냅니다. API 사용료 대신 구독 사용량이 차감됩니다.
comparison-running = 비교 중…
comparison-analyzing = 연구 방법과 결과를 비교하고 인용문을 확인하고 있습니다.
comparison-result = 비교 결과
comparison-coverage = 선택한 { $total }편 중 { $n }편에서 근거를 확인했습니다.
comparison-source = 인용 원문 · { $title }
comparison-save = HTML 저장
comparison-saved = 비교 결과를 저장했습니다.
comparison-save-error = 저장할 수 없습니다. 다른 폴더를 선택해 주세요.
comparison-untitled = 제목 없는 논문 { $n }
comparison-unreadable = ‘{ $title }’의 본문을 읽지 못했습니다. PDF를 확인한 뒤 다시 열어 주세요.
comparison-key = Paper Curio 설정에서 리뷰 제공자의 API 키를 확인해 주세요.
comparison-budget = 비교 비용 한도를 확인할 수 없거나 한도를 초과했습니다.
comparison-insufficient = 원문에서 비교에 필요한 근거를 충분히 찾지 못했습니다.
comparison-failed = 비교를 완료하지 못했습니다. 연결 상태와 모델 설정을 확인해 주세요.
comparison-selection = 선택한 논문을 함께 처리할 수 없습니다. 논문 수를 줄여 다시 시도해 주세요.
comparison-already-running = 같은 논문을 이미 비교하고 있습니다. 추가로 요청하지 않았습니다.
