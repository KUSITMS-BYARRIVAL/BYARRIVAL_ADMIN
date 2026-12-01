import { Card } from "@/components/card/card";
import { Tooltip } from "@/components/tooltip/tooltip";
import {
  CATEGORY_CARD_ADDS,
  CONTENT_REACTIONS,
  NOTIFICATION_ITEM_CLICKS,
  PUSH_CLICKS,
  PUSH_PERMISSIONS,
  UPDATED_AT,
} from "@/mocks/metrics";

import { BarList } from "../_components/bar-list";
import { ComingSoonCard } from "../_components/coming-soon-card";
import { MetricsToolbar } from "../_components/metrics-toolbar";
import { StackedBar } from "../_components/stacked-bar";
import { StatTile } from "../_components/stat-tile";

// ADM-S08-4 알림 · 콘텐츠
// shortcut: 목데이터라 기간을 바꿔도 값이 그대로다. 카드별 로딩 · 실패 · 데이터 없음은 API 연동 때 붙인다
export default function MetricsContentPage() {
  return (
    <>
      <MetricsToolbar>
        <p className="text-[11px] text-tertiary">{UPDATED_AT}</p>
      </MetricsToolbar>

      <div className="grid grid-cols-2 items-start gap-4">
        <Card
          title="푸시 유형별 클릭 수"
          description="앱이 꺼져 있거나 백그라운드일 때 클릭 기준"
          action={
            <Tooltip
              content={
                <span>
                  앱을 보고 있을 때 온 푸시는 기록되지 않아 발송 수 대비
                  클릭률은 볼 수 없어요
                </span>
              }
            >
              <button
                type="button"
                aria-label="푸시 지표 안내"
                className="text-[14px] text-tertiary"
              >
                ⓘ
              </button>
            </Tooltip>
          }
        >
          <BarList items={PUSH_CLICKS} />
          <p className="text-[11px] font-medium text-secondary">
            알림함 항목 클릭 {NOTIFICATION_ITEM_CLICKS.toLocaleString()}
          </p>
        </Card>

        <Card title="알림 권한 결과" description="권한 요청 팝업 결과, 화면별">
          {PUSH_PERMISSIONS.map(({ label, allow, deny, skip }) => (
            <StackedBar
              key={label}
              label={label}
              segments={[
                { label: "허용", percent: allow, className: "bg-green-500" },
                { label: "거부", percent: deny, className: "bg-red-500" },
                { label: "건너뜀", percent: skip, className: "bg-grey-300" },
              ]}
            />
          ))}
        </Card>

        <Card
          title="카테고리별 카드 담기 수"
          description="담기 − 빼기를 반영한 순 담기 수"
        >
          <BarList items={CATEGORY_CARD_ADDS} />
        </Card>

        <Card title="콘텐츠 반응 · 오류">
          <div className="grid grid-cols-2 gap-3">
            {CONTENT_REACTIONS.map(({ label, value, note }) => (
              <StatTile key={label} label={label} value={value} note={note} />
            ))}
          </div>
          <ComingSoonCard
            title="도움돼요 비율 · 만족도"
            description="앱 화면이 준비되면 표시돼요 (article_feedback, satisfaction_submit)"
          />
        </Card>
      </div>
    </>
  );
}
