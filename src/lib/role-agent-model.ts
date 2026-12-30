type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "weekly-cadence",
    "name": [
      "Weekly operating cadence",
      "주간 운영 리듬"
    ],
    "steps": [
      "Each Monday pull the group dashboard, list open priorities with owners and blockers, agree the week's top three moves and send a written follow-up to owners.",
      "매주 월요일 그룹 대시보드를 열어 오너와 막힌 지점을 목록으로 정리하고, 이번 주 최우선 과제 세 가지를 정한 뒤 오너에게 서면 후속 노트를 보냅니다."
    ],
    "measurement": [
      "Weekly reviews held and share of logged decisions closed on time.",
      "주간 리뷰 개최 횟수와 기록된 결정의 기한 내 종결 비율."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  {
    "id": "business-review",
    "name": [
      "Monthly business review",
      "월간 사업 리뷰"
    ],
    "steps": [
      "Each month compare plan versus actuals per business, talk to owners about the gaps and write decisions with owners and dates.",
      "매달 사업별 계획과 실적을 비교하고, 격차에 대해 오너와 이야기한 뒤 오너와 기한이 붙은 결정을 기록합니다."
    ],
    "measurement": [
      "Businesses reviewed on schedule and action items closed before the next review.",
      "예정대로 검토한 사업 수와 다음 리뷰 전 종결된 후속 과제 수."
    ],
    "channels": [
      "analytics",
      "docs",
      "gmail"
    ]
  },
  {
    "id": "market-expansion",
    "name": [
      "Market and expansion scan",
      "시장·확장 검토"
    ],
    "steps": [
      "Scan public market data and partner signals for the next market, score options by demand, cost and fit, and write a one-page go or no-go brief.",
      "다음 시장에 대한 공개 시장 데이터와 파트너 신호를 훑고 수요·비용·적합도로 점수를 매겨 한 장짜리 진행 여부 보고서를 씁니다."
    ],
    "measurement": [
      "Markets scanned per quarter and briefs taken to a leadership decision.",
      "분기별 검토 시장 수와 리더십 결정까지 간 보고서 수."
    ],
    "channels": [
      "docs",
      "analytics"
    ]
  },
  {
    "id": "funnel-experiment",
    "name": [
      "Funnel experiment loop",
      "퍼널 실험 루프"
    ],
    "steps": [
      "Pick one funnel drop-off from the event data, write a hypothesis, run a time-boxed A/B test and keep or kill the change by its guardrail.",
      "이벤트 데이터에서 떨어지는 지점 하나를 고르고 가설을 세운 뒤, 기간을 정한 A/B 테스트를 돌리고 가드레일 기준으로 채택 여부를 정합니다."
    ],
    "measurement": [
      "Experiment velocity and win rate, with lift per activated user.",
      "실험 속도와 승률, 활성화 사용자당 상승분."
    ],
    "channels": [
      "analytics",
      "product",
      "experiment"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "weekly-cadence",
  "baseline-metrics": "weekly-cadence",
  "priority-map": "weekly-cadence",
  "decision-log": "weekly-cadence",
  "weekly-review": "weekly-cadence",
  "kpi-dashboard": "weekly-cadence",
  "stakeholder-interviews": "business-review",
  "monthly-business-review": "business-review",
  "quarter-retro": "business-review",
  "market-scan": "market-expansion",
  "pricing-options": "market-expansion",
  "partner-pilots": "market-expansion",
  "expansion-brief": "market-expansion",
  "launch-waitlist": "funnel-experiment",
  "video-demo": "funnel-experiment",
  "channel-tests": "funnel-experiment",
  "onboarding-flow": "funnel-experiment",
  "activation-test": "funnel-experiment",
  "faq-docs": "funnel-experiment",
  "referral-loop": "funnel-experiment"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
