/** 지표 공통 조회 조건. KST 날짜(yyyy-MM-dd), 둘 다 포함. 없으면 서버가 최근 30일 */
export type MetricPeriod = { from?: string; to?: string };

export type MetricCondition = "SUNNY" | "NORMAL" | "CLOUDY" | "RAINY";

type MetricBase = {
  /** 서버가 PostHog에서 가져온 시각 (1시간 캐시) */
  updatedAt: string;
  from: string;
  to: string;
};

/** previous: 앞 기간 데이터가 다 모이지 않았으면 null */
export type CountKpi = { value: number; previous: number | null };

export type MetricOverview = MetricBase & {
  kpis: {
    newSignups: CountKpi;
    weeklyActiveUsers: CountKpi;
    onboarding: {
      completed: number;
      entered: number;
      previousCompleted: number | null;
      previousEntered: number | null;
    };
    routeCompletion: {
      completed: number;
      started: number;
      previousCompleted: number | null;
      previousStarted: number | null;
    };
  };
  dailyActiveUsers: {
    interval: "DAY" | "WEEK";
    points: { date: string; users: number }[];
  };
  conditions: { condition: MetricCondition; users: number }[];
};

export type FunnelType = "ROUTE" | "ONBOARDING";

export type FunnelStepName =
  | "ROUTE_CANDIDATES_VIEW"
  | "CARD_ADD"
  | "ROUTE_START"
  | "ROUTE_COMPLETE"
  | "QUIZ_ENTER"
  | "QUIZ_COMPLETE"
  | "ONBOARDING_NICKNAME"
  | "ONBOARDING_TRAVEL_TYPE"
  | "ONBOARDING_COMMUTE_START"
  | "ONBOARDING_COMMUTE_TIME"
  | "ONBOARDING_CATEGORY"
  | "ONBOARDING_JOB"
  | "ONBOARDING_REGION"
  | "ONBOARDING_COMPLETE";

export type MetricFunnelRequest = MetricPeriod & {
  type: FunnelType;
  condition: MetricCondition | "ALL";
};

export type MetricFunnel = MetricBase & {
  type: FunnelType;
  condition: MetricCondition | "ALL";
  steps: { step: FunnelStepName; users: number }[];
  conditionCompletion: {
    condition: MetricCondition;
    started: number;
    completed: number;
  }[];
};

export type RetentionGroupBy = "SIGNUP_WEEK" | "JOB" | "COMPLETION";
export type RetentionActivity = "APP_OPEN" | "ROUTE_START";

export type MetricRetentionRequest = MetricPeriod & {
  groupBy: RetentionGroupBy;
  activity: RetentionActivity;
};

/** eligible: 그 주가 끝난 사람 수 (분모). 아직 아무도 그 주가 안 끝났으면 0 */
export type RetentionCell = { week: number; eligible: number; active: number };

export type RetentionRow = {
  key: string;
  label: string;
  size: number;
  weeks: RetentionCell[];
};

export type CompletionRetention = { size: number; retainedWeek1: number };

export type MetricRetention = MetricBase & {
  groupBy: RetentionGroupBy;
  activity: RetentionActivity;
  rows: RetentionRow[];
  completionComparison: {
    completed: CompletionRetention;
    notCompleted: CompletionRetention;
  };
};

/** 사람 수가 아니라 이벤트 수 */
export type MetricEngagement = MetricBase & {
  pushClicks: { pushType: string; clicks: number }[];
  notificationItemClicks: number;
  pushPermission: {
    source: string;
    allow: number;
    deny: number;
    skip: number;
  }[];
  categoryCardAdds: { categoryId: number; name: string; adds: number }[];
  contentReactions: {
    articleSave: number;
    smalltalkSave: number;
    smalltalkCardClick: { home: number; list: number };
    shareClick: { linkCopy: number; arrivalCard: number };
    errorView: number;
    errorCodes: { code: string; count: number }[];
  };
};
