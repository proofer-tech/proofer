// AX 자가진단의 문항, 단계, 비교 숫자, 추천, 채점.
// 문항 정본: 팀 프루퍼 WS `프로젝트/AX서비스/AX자가진단_문항_프루퍼톤_v0.2_20261130.md`.
// 문면을 바꿀 때는 정본 문서도 같이 고친다.
// 구조는 4영역 x 3문항, 4지선다 1~4점이다.
// 가중치 없이 합계를 100점으로 환산한다.

export type AreaKey = "direction" | "people" | "system" | "use";
/** 업종 구분은 비교 자료의 업종별 평균(기술서비스업, 제조업, 기타)과 같다 */
export type Industry = "manufacturing" | "techService" | "other";

export interface Area {
  key: AreaKey;
  label: string;
}

export const AREAS: Area[] = [
  { key: "direction", label: "방향" },
  { key: "people", label: "사람과 예산" },
  { key: "system", label: "시스템과 데이터" },
  { key: "use", label: "실제 활용" },
];

export interface Question {
  id: string;
  area: AreaKey;
  /** 결과 화면에서 쓰는 짧은 이름 */
  short: string;
  prompt: string;
  /** 1점부터 4점까지 순서대로 */
  options: [string, string, string, string];
  hint?: string;
}

/** Q7 은 제조업과 그 밖의 업종에서 문장이 갈린다. 점수와 영역은 같다 */
const Q7: Record<"general" | "manufacturing", Question> = {
  general: {
    id: "Q7",
    area: "system",
    short: "업무 흐름",
    prompt: "회사 일은 어디서 처리되고, 다음 단계로 어떻게 넘어가나요?",
    options: [
      "대부분 문서, 엑셀, 메신저로 처리하고 주고받아요",
      "회계나 인사처럼 일부 업무에만 전용 시스템을 써요",
      "주요 업무마다 시스템이 있지만, 시스템 사이는 사람이 옮겨 적거나 파일로 넘겨요",
      "주요 시스템이 서로 연동돼서, 한 곳에 입력하면 다음 단계로 자동으로 넘어가요",
    ],
    hint: "예를 들어 계약이 등록되면 청구서가 만들어지고, 문의가 들어오면 고객 기록에 쌓이는 상태가 4번이에요.",
  },
  manufacturing: {
    id: "Q7",
    area: "system",
    short: "생산 현장 정보",
    prompt: "생산 현장의 정보는 어떻게 모이고 쓰이나요?",
    options: [
      "생산 실적은 종이나 엑셀로 따로 기록해요 (스마트공장 미구축)",
      "ERP 같은 시스템에 생산·재고를 입력하지만, 사람이 직접 넣어요 (스마트공장 기초)",
      "일부 라인은 설비·센서 데이터가 자동으로 모이지만, 시스템끼리 따로 놀아요 (스마트공장 중간1)",
      "설비부터 ERP까지 연결돼서 생산 현황을 실시간으로 보고 조정해요 (스마트공장 중간2 이상)",
    ],
  },
};

const BASE: Question[] = [
  {
    id: "Q1",
    area: "direction",
    short: "AI 목표와 계획",
    prompt: "AI로 무엇을 바꿀지, 회사에 정해둔 게 있나요?",
    options: [
      "아직 따로 정한 건 없어요",
      "해야 한다는 건 아는데, 계획은 아직이에요",
      "목표는 있는데, 누가 언제 할지는 정하지 못했어요",
      "목표와 일정이 있고, 진행 상황을 정기적으로 점검해요",
    ],
  },
  {
    id: "Q2",
    area: "direction",
    short: "팀의 반응",
    prompt: "“AI 한번 써보자”는 말에 팀은 어떻게 반응하나요?",
    options: [
      "대표부터 실무자까지 아직 잘 모르겠다는 분위기예요",
      "대표만 적극적이고, 팀은 지켜보는 편이에요",
      "대표와 팀장은 적극적인데, 실무자는 아직 조심스러워요",
      "대표부터 실무자까지 다 같이 써보고 있어요",
    ],
  },
  {
    id: "Q3",
    area: "direction",
    short: "맡은 사람",
    prompt: "AI 도입을 맡아서 끌고 가는 사람이나 팀이 있나요?",
    options: [
      "따로 맡은 사람이 없어요",
      "누군가 다른 일과 겸해서 보는데, 어디까지 결정할 수 있는지는 애매해요",
      "전담 팀이나 담당자는 있지만, 다른 팀과 손발이 잘 맞지 않아요",
      "전담 팀이 있고, 현업 팀과 같이 일하는 방식이 자리 잡았어요",
    ],
  },
  {
    id: "Q4",
    area: "people",
    short: "AI 예산",
    prompt:
      "AI에 돈을 쓰고 있나요? 구독료, 소프트웨어, 서버까지 모두 포함해서요.",
    options: [
      "쓰지 않고 있고, 계획도 없어요",
      "써볼지 알아보는 중이에요",
      "쓰고 있지만, 더 늘릴 계획은 없어요",
      "쓰고 있고, 앞으로도 계속 늘릴 거예요",
    ],
  },
  {
    id: "Q5",
    area: "people",
    short: "팀원 역량",
    prompt: "팀원들은 AI와 데이터를 어느 정도 다룰 수 있나요?",
    options: [
      "거의 다뤄본 적이 없어요",
      "엑셀로 숫자를 모으고 정리하는 정도예요",
      "대부분 ChatGPT, Claude 같은 AI 도구를 업무에 쓸 줄 알아요",
      "여러 명이 업무 자동화나 AI 기능을 직접 만들 수 있어요",
    ],
  },
  {
    id: "Q6",
    area: "people",
    short: "AI 교육",
    prompt: "외부 강의나 유료 과정으로 AI 교육을 받은 팀원은 얼마나 되나요?",
    options: [
      "아직 한 명도 없어요",
      "전체 인원의 5%가 안 돼요",
      "5% 이상, 20%보다는 적어요",
      "20% 이상이에요",
    ],
    hint: "10명 회사라면 2명이 들었을 때 20%예요.",
  },
  // Q7 은 업종에 따라 questionsFor() 에서 끼운다
  {
    id: "Q8",
    area: "system",
    short: "데이터 상태",
    prompt: "쌓여 있는 회사 데이터는 AI에 바로 넣을 수 있는 상태인가요?",
    options: [
      "데이터를 따로 모으고 있지 않아요",
      "파일로 남아는 있는데, 형식이 사람마다 제각각이에요",
      "형식은 정리돼 있는데, 부서마다 따로 흩어져 있어요",
      "한곳에 모여 있어서, 필요하면 바로 AI에 넣을 수 있어요",
    ],
  },
  {
    id: "Q9",
    area: "system",
    short: "데이터로 결정하기",
    prompt: "중요한 결정을 내릴 때 데이터를 얼마나 보나요?",
    options: [
      "대부분 경험과 감으로 정해요",
      "매출 합계나 평균 같은 기본 숫자는 봐요",
      "정기적으로 분석 리포트를 보지만, AI는 아직 안 써요",
      "AI가 바로바로 분석해준 결과를 보고 정해요",
    ],
  },
  {
    id: "Q10",
    area: "use",
    short: "AI 도구 활용",
    prompt: "업무에 AI 도구를 어떻게 쓰고 있나요?",
    options: [
      "쓰지 않고, 쓸 계획도 없어요",
      "몇몇이 ChatGPT 같은 도구를 개인적으로 써요",
      "회사 차원에서 AI 도구를 들였지만, 우리 업무에 맞게 고쳐 쓰지는 못해요",
      "AI 도구를 적극적으로 쓰고, 필요한 기능은 직접 만들어요",
    ],
  },
  {
    id: "Q11",
    area: "use",
    short: "AI로 달라진 것",
    prompt: "AI를 쓰고 나서 일이 얼마나 달라졌나요?",
    options: [
      "달라진 게 없거나, 잴 방법이 없어요",
      "몇몇 업무가 빨라졌어요 (업무 기여 10% 미만)",
      "시간 절감, 품질 개선처럼 숫자로 보이는 변화가 있어요 (10~30%)",
      "매출이나 이익이 느는 데 직접 보탬이 됐어요 (30% 이상)",
    ],
  },
  {
    id: "Q12",
    area: "use",
    short: "AI 사용 규칙",
    prompt: "AI를 안전하게 쓰는 규칙이 있고, 회사 전체로 퍼지고 있나요?",
    options: [
      "규칙도, 넓힐 계획도 아직 없어요",
      "일반 보안 규칙은 있지만, AI에 맞춘 기준은 없어요",
      "AI 사용 가이드를 만들었고, 일부 팀부터 넓히는 중이에요",
      "기준이 분명하고, 회사 전체가 같은 기준으로 써요",
    ],
  },
];

/** 업종에 맞춘 12문항 */
export function questionsFor(industry: Industry): Question[] {
  const list = [...BASE];
  list.splice(
    6,
    0,
    Q7[industry === "manufacturing" ? "manufacturing" : "general"],
  );
  return list;
}

export const QUESTION_COUNT = 12;

export interface Stage {
  key: string;
  label: string;
  min: number;
  max: number;
  desc: string;
}

/** 다섯 단계와 점수 구간 */
export const STAGES: Stage[] = [
  {
    key: "basic",
    label: "기초",
    min: 0,
    max: 20,
    desc: "AI를 업무에 거의 쓰지 않는 단계입니다. 무엇을 바꿀지보다 왜 바꿔야 하는지를 먼저 맞추면 됩니다.",
  },
  {
    key: "ready",
    label: "준비",
    min: 20,
    max: 40,
    desc: "필요하다는 건 알고, 계획과 도구를 알아보는 단계입니다. 먼저 바꿀 업무 하나를 정하면 속도가 붙습니다.",
  },
  {
    key: "build",
    label: "구축",
    min: 40,
    max: 60,
    desc: "핵심 업무 몇 곳에 AI를 붙이고, 회사 자료와 사람을 정리하는 단계입니다.",
  },
  {
    key: "expand",
    label: "확산",
    min: 60,
    max: 80,
    desc: "AI 활용이 회사 전체로 퍼지고, 효과를 숫자로 관리하는 단계입니다.",
  },
  {
    key: "lead",
    label: "선도",
    min: 80,
    max: 100,
    desc: "AI가 회사 경쟁력의 중심에서 일하는 단계입니다.",
  },
];

/**
 * 비교 평균의 출처: 공공데이터포털 파일데이터 15159533 (https://www.data.go.kr/data/15159533/fileData.do),
 * 2026년 4월 발간 보고서. 2026-03-04~03-20 이메일 설문, 38,411곳 중 437곳 유효 응답.
 * 전체 평균 48.0, 업종별 평균 기술서비스업 58.9, 제조업 39.3, 기타 47.1 (2026-11-30 원문 대조).
 * 업종별 평균은 아래 INDUSTRIES 에 있다.
 * 화면에는 기관 이름을 쓰지 않는다.
 */
export const BENCHMARK = {
  sourceLabel:
    "공공데이터포털에 공개된 중소·벤처기업 AX 실태분석 자료(2026년 4월, 437곳)",
  sourceUrl: "https://www.data.go.kr/data/15159533/fileData.do",
  all: 48.0,
};

export interface IndustryOption {
  key: Industry;
  /** 업종 질문의 선택지 */
  option: string;
  /** 비교 카드의 막대 이름 */
  avgLabel: string;
  avg: number;
}

export const INDUSTRIES: IndustryOption[] = [
  {
    key: "manufacturing",
    option: "제품을 직접 만들어요 (제조업)",
    avgLabel: "제조업 평균",
    avg: 39.3,
  },
  {
    key: "techService",
    option: "IT, 소프트웨어, 연구개발처럼 기술로 서비스를 해요",
    avgLabel: "기술서비스업 평균",
    avg: 58.9,
  },
  {
    key: "other",
    option: "유통, 도소매, 그 밖의 일을 해요",
    avgLabel: "그 밖의 업종 평균",
    avg: 47.1,
  },
];

export const industryOf = (key: Industry): IndustryOption =>
  INDUSTRIES.find((i) => i.key === key) ?? INDUSTRIES[2];

export interface Recommendation {
  /** ax.proofer.tech 에서 쓰는 상품 이름 */
  service: string;
  why: string;
}

/** 점수가 낮은 문항마다 이어 붙일 다음 할 일 */
export const RECOMMEND: Record<string, Recommendation> = {
  Q1: {
    service: "AX 진단과 컨설팅",
    why: "지금 업무와 수익 구조를 보고 AI로 먼저 바꿀 일을 고른 뒤, 파일럿으로 효과를 확인합니다.",
  },
  Q2: {
    service: "직무별 AI 실무 전환",
    why: "임원과 팀장이 먼저 방향을 정하고, 직원들은 자기 업무를 AI로 처리하는 방식을 익힙니다.",
  },
  Q3: {
    service: "AI Native 조직 설계",
    why: "AI 도입을 누가 맡고 어디까지 정하는지, 역할과 평가 기준부터 바로잡습니다.",
  },
  Q4: {
    service: "AX 진단과 컨설팅",
    why: "어디에 먼저 돈을 써야 효과가 나는지 우선순위를 정하고, 바우처로 덮을 수 있는 범위도 같이 봅니다.",
  },
  Q5: {
    service: "직무별 AI 실무 전환",
    why: "팀원이 자기 업무 자료로 프롬프트와 자동화 워크플로를 직접 만들어 봅니다.",
  },
  Q6: {
    service: "직무별 AI 실무 전환",
    why: "분반마다 기술튜터가 붙는 실습형 교육으로, 교육을 받은 사람의 비율부터 올립니다.",
  },
  Q7: {
    service: "AI 업무환경 구축",
    why: "이미 쓰는 Slack, 드라이브, 메일, 그룹웨어를 사내 정책 안에서 AI와 연결해 옮겨 적는 일을 줄입니다.",
  },
  Q8: {
    service: "AI 업무환경 구축",
    why: "흩어진 회사 자료와 용어를 정리해 AI가 회사 사정을 알고 일하게 만듭니다.",
  },
  Q9: {
    service: "AI 업무환경 구축",
    why: "회사 데이터를 AI가 바로 읽게 연결해, 결정할 때 필요한 숫자를 바로 꺼내 보게 합니다.",
  },
  Q10: {
    service: "사내 AI 해커톤",
    why: "팀이 자기 업무를 들고 와서 실제로 돌아가는 도구를 만들고, 뽑힌 결과물은 사내 배포까지 갑니다.",
  },
  Q11: {
    service: "AX 진단과 컨설팅",
    why: "줄어든 시간과 늘어난 매출을 잴 기준을 먼저 세우고, 숫자가 바뀌는지 함께 확인합니다.",
  },
  Q12: {
    service: "AI Native 조직 설계",
    why: "회사에 맞는 AI 사용 기준을 만들고, 채용과 평가 기준에도 반영합니다.",
  },
};

export type Answers = Record<string, number>;

const toScore = (sum: number, n: number) =>
  Math.round(((sum - n) / (3 * n)) * 100);

/** 종합 점수(0~100). 합계 12~48 을 100점으로 환산한다 */
export function totalScore(answers: Answers): number {
  const vals = Object.values(answers);
  const sum = vals.reduce((a, b) => a + b, 0);
  return toScore(sum, vals.length);
}

/** 영역별 점수(0~100). 영역마다 3문항 */
export function areaScores(
  questions: Question[],
  answers: Answers,
): Record<AreaKey, number> {
  const out = {} as Record<AreaKey, number>;
  for (const a of AREAS) {
    const qs = questions.filter((q) => q.area === a.key);
    const sum = qs.reduce((acc, q) => acc + (answers[q.id] ?? 1), 0);
    out[a.key] = toScore(sum, qs.length);
  }
  return out;
}

export function stageOf(score: number): Stage {
  return STAGES.find((s) => score < s.max) ?? STAGES[STAGES.length - 1];
}

/** 단계 안에서 앞쪽인지 뒤쪽인지 */
export function stagePosition(score: number): "초입" | "후반" {
  const s = stageOf(score);
  return score < (s.min + s.max) / 2 ? "초입" : "후반";
}

/** 점수가 가장 낮은 문항 최대 3개. 4점(최고)은 빼고, 같은 점수는 문항 순서대로 */
export function weakest(questions: Question[], answers: Answers): Question[] {
  return questions
    .filter((q) => (answers[q.id] ?? 4) < 4)
    .map((q, i) => ({ q, i, v: answers[q.id] }))
    .sort((a, b) => a.v - b.v || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.q);
}
