export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the Act app",
    "ko": "Act 앱 먼저 체험하기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Walk through the Act app, site and pitch end to end.",
      "Note what the agent-first communication app promises users."
    ],
    "stepsKo": [
      "Act 앱과 사이트, 소개 자료를 처음부터 끝까지 살펴봅니다.",
      "에이전트 중심 커뮤니케이션 앱이 사용자에게 약속하는 바를 적어 둡니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline-metrics",
    "phase": 0,
    "start": 2,
    "end": 9,
    "kind": "analytics",
    "en": "Build the group KPI baseline",
    "ko": "그룹 KPI 기준선 정리",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "List active metrics, owners and data gaps.",
      "Agree which numbers define progress next quarter."
    ],
    "stepsKo": [
      "현재 지표와 담당자, 데이터 공백을 한 장에 정리합니다.",
      "다음 분기 진척을 판단할 핵심 숫자를 하나로 합의합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "stakeholder-interviews",
    "phase": 0,
    "start": 8,
    "end": 16,
    "kind": "research",
    "en": "Interview business owners",
    "ko": "사업 오너 인터뷰 진행",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Interview each business owner about goals and blockers.",
      "Write one page of recurring problems and quick wins."
    ],
    "stepsKo": [
      "각 사업 오너를 만나 목표와 막힌 지점을 묻습니다.",
      "반복되는 문제와 빠른 성과를 한 장으로 정리합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "priority-map"
    ]
  },
  {
    "id": "priority-map",
    "phase": 0,
    "start": 2,
    "end": 10,
    "kind": "planning",
    "en": "Map Group priorities and owners",
    "ko": "그룹 우선순위와 오너 정리",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "List this quarter's Group priorities with one owner each.",
      "Flag priorities without a clear owner or deadline."
    ],
    "stepsKo": [
      "이번 분기 그룹 우선순위를 오너 한 명씩 지정해 정리합니다.",
      "오너나 기한이 불명확한 항목에 표시를 달아 둡니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "decision-log",
    "phase": 0,
    "start": 3,
    "end": 7,
    "kind": "documentation",
    "en": "Set up the decision log",
    "ko": "의사결정 기록장 만들기",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Open one shared log for priorities, decisions and owners.",
      "Add a weekly update habit so entries stay current."
    ],
    "stepsKo": [
      "우선순위와 결정, 오너를 한 공유 기록장에 모읍니다.",
      "매주 갱신하는 짧은 습관을 붙여 기록이 살아 있게 합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "market-scan",
    "phase": 1,
    "start": 10,
    "end": 22,
    "kind": "research",
    "en": "Size priority markets",
    "ko": "우선 시장 규모 분석",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Estimate user, revenue and demand size for three markets.",
      "Turn findings into a ranked market entry shortlist."
    ],
    "stepsKo": [
      "세 개 시장의 사용자 규모와 매출, 수요를 추정합니다.",
      "조사 결과를 진입 우선순위 목록으로 바꿉니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "priority-map",
      "baseline-metrics"
    ]
  },
  {
    "id": "video-demo",
    "phase": 1,
    "start": 20,
    "end": 34,
    "kind": "video",
    "en": "Produce a 60-second demo",
    "ko": "60초 데모 영상 제작",
    "channels": [
      "youtube",
      "x"
    ],
    "steps": [
      "Cut a 60-second demo of the Act app experience.",
      "Post it on the Act site and social profiles."
    ],
    "stepsKo": [
      "Act 앱 경험을 60초로 보여 주는 데모를 만듭니다.",
      "홈페이지와 소셜 채널에 같은 영상을 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "stakeholder-interviews"
    ]
  },
  {
    "id": "launch-waitlist",
    "phase": 1,
    "start": 14,
    "end": 24,
    "kind": "conversion",
    "en": "Launch the waitlist page",
    "ko": "웨이트리스트 페이지 출시",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Ship a one-page waitlist site with a single sign-up field.",
      "Track visits, sign-ups and source for every entry."
    ],
    "stepsKo": [
      "가입 칸 하나만 있는 원페이지 웨이트리스트를 공개합니다.",
      "방문과 가입, 유입 경로를 모두 기록합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics",
      "stakeholder-interviews"
    ]
  },
  {
    "id": "channel-tests",
    "phase": 1,
    "start": 22,
    "end": 44,
    "kind": "experiment",
    "en": "Test three acquisition channels",
    "ko": "유입 채널 세 개 실험",
    "channels": [
      "googleads",
      "x",
      "analytics"
    ],
    "steps": [
      "Run small paid and organic tests on three channels.",
      "Compare cost per sign-up and keep the best channel."
    ],
    "stepsKo": [
      "세 채널에서 작은 유료와 무료 테스트를 돌립니다.",
      "가입당 비용을 비교해 가장 좋은 채널만 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-waitlist",
      "video-demo"
    ]
  },
  {
    "id": "pricing-options",
    "phase": 2,
    "start": 20,
    "end": 34,
    "kind": "planning",
    "en": "Draft early pricing options",
    "ko": "초기 가격 옵션 초안 작성",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Draft three pricing options with unit economics for each.",
      "Pressure-test each option against competitor pricing."
    ],
    "stepsKo": [
      "수익 구조를 붙인 가격안 세 가지를 초안으로 만듭니다.",
      "경쟁 앱 가격과 비교해 각 안을 검증합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "stakeholder-interviews",
      "market-scan"
    ]
  },
  {
    "id": "faq-docs",
    "phase": 2,
    "start": 36,
    "end": 50,
    "kind": "documentation",
    "en": "Publish help and FAQ docs",
    "ko": "도움말 FAQ 문서 게시",
    "channels": [
      "docs"
    ],
    "steps": [
      "Write short help docs for the top ten user questions.",
      "Publish them on the site and link from onboarding."
    ],
    "stepsKo": [
      "사용자 질문 상위 열 가지를 짧은 도움말로 씁니다.",
      "웹사이트에 게시하고 온보딩에서 바로 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow",
      "product-preview"
    ]
  },
  {
    "id": "onboarding-flow",
    "phase": 2,
    "start": 28,
    "end": 44,
    "kind": "conversion",
    "en": "Design the invite onboarding flow",
    "ko": "초대 온보딩 흐름 설계",
    "channels": [
      "product",
      "analytics",
      "docs"
    ],
    "steps": [
      "Map every step from waitlist invite to first message.",
      "Remove steps that delay the first successful conversation."
    ],
    "stepsKo": [
      "웨이트리스트 초대부터 첫 메시지까지 단계를 그려 봅니다.",
      "첫 대화를 늦추는 단계는 덜어 냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-waitlist",
      "pricing-options"
    ]
  },
  {
    "id": "activation-test",
    "phase": 2,
    "start": 36,
    "end": 54,
    "kind": "testing",
    "en": "A/B test the first prompt",
    "ko": "첫 프롬프트 A/B 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "A/B test two first-run prompt styles for seven days.",
      "Measure how many new users send a first message."
    ],
    "stepsKo": [
      "첫 실행 프롬프트 두 가지를 7일 동안 나눠 테스트합니다.",
      "신규 사용자가 첫 메시지를 보내는 비율을 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow"
    ]
  },
  {
    "id": "referral-loop",
    "phase": 2,
    "start": 48,
    "end": 66,
    "kind": "growth",
    "en": "Build the invite referral loop",
    "ko": "초대 추천 루프 구축",
    "channels": [
      "product",
      "analytics",
      "gmail"
    ],
    "steps": [
      "Add a simple invite flow that rewards both sides.",
      "Track invites sent, accepted and activated weekly."
    ],
    "stepsKo": [
      "보낸 사람과 받은 사람 모두 혜택을 받는 초대 흐름을 붙입니다.",
      "보낸 초대와 수락, 활성화를 매주 추적합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow",
      "activation-test"
    ]
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 5,
    "end": 86,
    "kind": "monitoring",
    "en": "Run the weekly priority review",
    "ko": "주간 우선순위 리뷰 진행",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Review open priorities, blockers and owners every Monday.",
      "Send a short written follow-up to owners after each review."
    ],
    "stepsKo": [
      "매주 월요일 열린 우선순위와 막힌 지점, 오너를 점검합니다.",
      "리뷰 뒤에는 오너들에게 짧은 서면 후속 메일을 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "repeatEvery": 7,
    "dependsOn": [
      "referral-loop"
    ]
  },
  {
    "id": "partner-pilots",
    "phase": 3,
    "start": 48,
    "end": 70,
    "kind": "partner",
    "en": "Close three pilot partners",
    "ko": "파일럿 파트너 3곳 확보",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Shortlist and contact ten target partners for pilots.",
      "Run discovery calls and sign three pilot agreements."
    ],
    "stepsKo": [
      "파일럿 후보 파트너 열 곳을 추려 직접 연락합니다.",
      "미팅을 진행하고 세 곳과 파일럿 협약을 맺습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "market-scan",
      "pricing-options"
    ]
  },
  {
    "id": "monthly-business-review",
    "phase": 3,
    "start": 12,
    "end": 88,
    "kind": "monitoring",
    "en": "Run the monthly business review",
    "ko": "월간 사업 리뷰 운영",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Hold a monthly performance review per business.",
      "Record decisions and assign follow-up actions."
    ],
    "stepsKo": [
      "사업별 성과를 매달 한 자리에서 비교해 점검합니다.",
      "결정 사항을 기록하고 후속 조치를 오너에게 배정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics"
    ],
    "repeatEvery": 30
  },
  {
    "id": "quarter-retro",
    "phase": 3,
    "start": 78,
    "end": 90,
    "kind": "event",
    "en": "Run the 90-day retro",
    "ko": "90일 회고 진행",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Review the quarter's targets, misses and lessons together.",
      "Agree the next quarter's top three priorities."
    ],
    "stepsKo": [
      "분기 목표와 미달 항목, 배운 점을 함께 되돌아봅니다.",
      "다음 분기 최우선 과제 세 가지를 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-review",
      "monthly-business-review",
      "expansion-brief"
    ]
  },
  {
    "id": "expansion-brief",
    "phase": 3,
    "start": 62,
    "end": 80,
    "kind": "research",
    "en": "Write the market expansion brief",
    "ko": "시장 확장 검토 보고서 작성",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Write a one-page brief on the next market to enter.",
      "Include size, entry cost, risks and a go/no-go ask."
    ],
    "stepsKo": [
      "다음 진입 시장에 대한 한 장 보고서를 씁니다.",
      "시장 규모와 진입 비용, 위험, 의사결정 요청을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "market-scan",
      "partner-pilots",
      "pricing-options"
    ]
  },
  {
    "id": "kpi-dashboard",
    "phase": 3,
    "start": 18,
    "end": 30,
    "kind": "analytics",
    "en": "Ship the group KPI dashboard",
    "ko": "그룹 KPI 대시보드 구축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Build one dashboard with the agreed baseline metrics.",
      "Share the link with owners and set a refresh day."
    ],
    "stepsKo": [
      "합의한 기준 지표를 한 대시보드에 모아 만듭니다.",
      "오너들에게 링크를 공유하고 갱신 요일을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics"
    ]
  }
];

const roadmapVersion = "20261229-act-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'act-growth-strategy-v1';
    const revisionKey = 'act-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Walk through the Act app, the public site and the pitch end to end so every later task starts from the same picture of the product.",
    "briefKo": "Act 앱과 공개 웹사이트, 소개 자료를 끝까지 살펴보고 이후 모든 작업이 같은 그림에서 출발하게 합니다.",
    "kpi": "Orientation completed with a written list of open questions.",
    "kpiKo": "오리엔테이션 완료 및 미해결 질문 목록 작성.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline-metrics": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull the numbers Act already tracks across the portfolio, note who owns each one and where data is missing, then agree the baseline later targets build on.",
    "briefKo": "포트폴리오 전반에서 이미 추적 중인 숫자와 담당자, 비어 있는 데이터를 정리하고 이후 목표의 기준이 될 기준선을 합의합니다.",
    "kpi": "One baseline sheet covering every active business with an owner per metric.",
    "kpiKo": "사업별 지표와 담당자를 담은 기준선 시트 한 장 완성.",
    "gate": "Signed off by the CEO office before targets are set.",
    "gateKo": "목표 설정 전 CEO 오피스 승인 필요.",
    "url": "/"
  },
  "stakeholder-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Meet each business and function owner for thirty minutes to hear their goals, blockers and where ownership is unclear.",
    "briefKo": "각 사업·기능 오너를 30분씩 만나 목표와 막힌 지점, 오너십이 불분명한 영역을 듣습니다.",
    "kpi": "Interviews done across product, technology, finance, people and operations owners.",
    "kpiKo": "제품·기술·재무·인사·운영 오너 인터뷰 완료.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "priority-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn Act's Group priorities into one list where every item has an owner, a due date and a definition of done.",
    "briefKo": "Act의 그룹 우선순위를 오너와 기한, 완료 기준이 붙은 하나의 목록으로 정리합니다.",
    "kpi": "Priority list with every item assigned an owner and deadline.",
    "kpiKo": "모든 항목에 오너와 기한이 지정된 우선순위 목록.",
    "gate": "Reviewed with the CEO in week two.",
    "gateKo": "2주 차에 CEO와 검토.",
    "url": "/"
  },
  "decision-log": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create a single log where priorities, decisions and owners are recorded so follow-through can be checked every week.",
    "briefKo": "우선순위와 결정, 오너를 한 기록장에 남겨 매주 이행 여부를 확인할 수 있게 합니다.",
    "kpi": "Every decision from weekly reviews logged within 24 hours.",
    "kpiKo": "주간 리뷰 결정 사항 24시간 내 기록.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "market-scan": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Size the next markets for an agent-first communication app using public data, then rank them by demand and entry cost.",
    "briefKo": "에이전트 중심 커뮤니케이션 앱의 다음 시장을 공개 데이터로 추정하고 수요와 진입 비용 순으로 줄 세웁니다.",
    "kpi": "Three markets sized and ranked with a source for every figure.",
    "kpiKo": "근거를 붙여 세 개 시장 규모 추정 및 순위화.",
    "gate": "Reviewed in the monthly business review.",
    "gateKo": "월간 사업 리뷰에서 검토.",
    "url": "/market-research/opportunities"
  },
  "video-demo": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Cut a 60-second demo that shows how the Act app turns everyday conversations into organised tasks with minimal prompting.",
    "briefKo": "일상 대화가 최소한의 프롬프트로 정리되는 Act 앱 경험을 60초 데모로 담습니다.",
    "kpi": "Demo published on the site and social profiles with play and completion measured.",
    "kpiKo": "사이트·소셜 게시 및 재생·완주 측정.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "launch-waitlist": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship a one-page waitlist site with one email field so interest in the proactive AI app can be captured and measured before launch.",
    "briefKo": "출시 전 관심을 모으고 측정할 수 있도록 이메일 칸 하나짜리 웨이트리스트 원페이지를 공개합니다.",
    "kpi": "Waitlist page live with visits and sign-up events tracked by source.",
    "kpiKo": "웨이트리스트 공개 및 유입 경로별 방문·가입 이벤트 추적.",
    "gate": "Legal review of privacy and SMS terms before collecting emails.",
    "gateKo": "이메일 수집 전 개인정보·SMS 약관 검토.",
    "url": "/"
  },
  "channel-tests": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run small time-boxed tests on three acquisition channels and keep only the channel with the lowest cost per waitlist sign-up.",
    "briefKo": "세 유입 채널에서 기간을 정한 작은 실험을 돌리고 가입당 비용이 가장 낮은 채널만 남깁니다.",
    "kpi": "Cost per waitlist sign-up and sign-ups per channel after 14 days.",
    "kpiKo": "14일 후 채널별 가입당 비용과 가입 수.",
    "gate": "Stop any channel that exceeds the agreed cost cap.",
    "gateKo": "합의한 비용 상한을 넘는 채널은 중단.",
    "url": "/market-research/channels"
  },
  "pricing-options": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Draft three early pricing options with unit economics and compare them against how comparable AI assistant apps charge.",
    "briefKo": "초기 가격안 세 가지를 수익 구조와 함께 만들고 비슷한 AI 어시스턴트 앱의 과금 방식과 비교합니다.",
    "kpi": "Three costed pricing options ready for a leadership decision.",
    "kpiKo": "의사결정 가능한 가격안 세 가지와 원가 산출 완료.",
    "gate": "Decision needed from leadership before any price is shown publicly.",
    "gateKo": "가격 공개 전 리더십 결정 필요.",
    "url": "/market-research/competitors"
  },
  "faq-docs": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write short help and FAQ articles for the ten most common user questions and link them from the onboarding flow.",
    "briefKo": "사용자 질문 상위 열 가지를 짧은 도움말로 쓰고 온보딩 흐름에서 연결합니다.",
    "kpi": "Ten help articles published and help_doc_view tracked.",
    "kpiKo": "도움말 10건 게시 및 열람 이벤트 추적.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "onboarding-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map the path from waitlist invite to the first successful conversation and remove steps that delay that first message.",
    "briefKo": "웨이트리스트 초대에서 첫 대화 성공까지의 경로를 그리고 첫 메시지를 늦추는 단계를 덜어 냅니다.",
    "kpi": "Onboarding funnel instrumented with step-by-step conversion.",
    "kpiKo": "단계별 전환율이 계측된 온보딩 퍼널.",
    "gate": "Engineering sign-off on the flow before build.",
    "gateKo": "개발 착수 전 엔지니어링 승인.",
    "url": "/"
  },
  "activation-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a seven-day A/B test of two first-run prompt styles and measure how many new users send a first message.",
    "briefKo": "첫 실행 프롬프트 두 가지를 7일간 A/B 테스트하고 신규 사용자의 첫 메시지 전송률을 측정합니다.",
    "kpi": "First-message rate for each variant after seven full days.",
    "kpiKo": "7일 경과 후 변형별 첫 메시지 전송률.",
    "gate": "Stop the test early if crash rate or support tickets rise.",
    "gateKo": "오류율·문의 증가 시 조기 중단.",
    "url": "/"
  },
  "referral-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add a simple invite loop where both sender and recipient get a benefit, and track invites sent, accepted and activated every week.",
    "briefKo": "보낸 사람과 받은 사람 모두 혜택을 받는 초대 루프를 붙이고 보낸·수락·활성화를 매주 추적합니다.",
    "kpi": "Invite acceptance rate and activated users from invites.",
    "kpiKo": "초대 수락률과 초대로 활성화된 사용자 수.",
    "gate": "Anti-abuse check with engineering before launch.",
    "gateKo": "출시 전 악용 방지 점검.",
    "url": "/"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 45-minute weekly review of open priorities, blockers and owners, followed by a short written follow-up so nothing silently drops.",
    "briefKo": "열린 우선순위와 막힌 지점, 오너를 매주 45분간 점검하고 짧은 서면 후속 조치로 이어 가는 리뷰입니다.",
    "kpi": "Weekly review held 12 of 13 weeks with follow-up notes sent same day.",
    "kpiKo": "13주 중 12주 리뷰 진행, 당일 후속 노트 발송.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "partner-pilots": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Shortlist ten target partners, run discovery calls and sign three pilots that give Act real usage outside its own channels.",
    "briefKo": "파트너 후보 열 곳을 추리고 미팅을 거쳐 Act의 실제 사용 사례를 만들어 줄 파일럿 세 곳과 협약합니다.",
    "kpi": "Three signed pilots with named owners and start dates.",
    "kpiKo": "오너와 시작일이 정해진 파일럿 3건 체결.",
    "gate": "Contract review before signature.",
    "gateKo": "서명 전 계약 검토.",
    "url": "/"
  },
  "monthly-business-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Once a month compare actual performance against each business plan, record decisions and assign follow-up actions to owners.",
    "briefKo": "한 달에 한 번 사업별 계획 대비 실적을 비교하고 결정과 후속 조치를 기록합니다.",
    "kpi": "Monthly review held three times in the quarter, each with dated action items.",
    "kpiKo": "분기 중 월간 리뷰 3회 진행 및 기한 있는 후속 과제 기록.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "quarter-retro": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close the quarter with a written retro on targets, misses and lessons, then agree the next quarter's top three priorities.",
    "briefKo": "분기 목표와 미달 항목, 배운 점을 서면 회고로 정리하고 다음 분기 최우선 과제 세 가지를 합의합니다.",
    "kpi": "Retro document published and next-quarter priorities signed off.",
    "kpiKo": "회고 문서 게시 및 다음 분기 우선순위 승인.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "expansion-brief": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the market scan and pilot learnings into a one-page brief with size, entry cost, risks and a clear go or no-go ask.",
    "briefKo": "시장 조사와 파일럿 학습을 한 장 보고서로 묶어 규모, 진입 비용, 위험, 진행 여부 요청을 담습니다.",
    "kpi": "Brief delivered to leadership with a dated decision.",
    "kpiKo": "기한 있는 의사결정 요청과 함께 보고서 제출.",
    "gate": "Go or no-go decision from leadership.",
    "gateKo": "리더십의 진행/보류 결정.",
    "url": "/market-research/opportunities"
  },
  "kpi-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build one group dashboard on the agreed baseline so owners and the CEO office look at the same numbers every week.",
    "briefKo": "합의한 기준선으로 그룹 대시보드 하나를 만들어 오너와 CEO 오피스가 같은 숫자를 보게 합니다.",
    "kpi": "Dashboard live with every baseline metric refreshed weekly.",
    "kpiKo": "기준 지표 전부를 주간 갱신하는 대시보드 가동.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
