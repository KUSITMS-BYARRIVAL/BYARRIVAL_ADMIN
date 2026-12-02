"use client";

import { useSearchParams } from "next/navigation";

import { Card } from "@/components/card/card";
import { Tooltip } from "@/components/tooltip/tooltip";
import { useGetMetricEngagement } from "@/hooks/queries/use-get-metric-engagement";
import type { MetricEngagement } from "@/types/metric/metric.types";
import { getMetricsRange, toPeriodDays } from "@/utils/get-metrics-range";

import { BarList } from "../../_components/bar-list";
import { ComingSoonCard } from "../../_components/coming-soon-card";
import { MetricsState } from "../../_components/metrics-state";
import { MetricsToolbar } from "../../_components/metrics-toolbar";
import { StackedBar } from "../../_components/stacked-bar";
import { StatTile } from "../../_components/stat-tile";
import { UpdatedAt } from "../../_components/updated-at";
import { PERMISSION_SOURCE_LABEL, PUSH_TYPE_LABEL } from "../../_constants";

const percentOf = (value: number, total: number) =>
  total ? Math.round((value / total) * 100) : 0;

function toReactionTiles({ contentReactions: r }: MetricEngagement) {
  const n = (value: number) => value.toLocaleString();
  const topErrors = r.errorCodes
    .slice(0, 2)
    .map(({ code, count }) => `${code} ${n(count)}`)
    .join(" · ");
  return [
    {
      label: "기사 저장",
      value: n(r.articleSave),
      note: `스몰토크 저장 ${n(r.smalltalkSave)} 별도`,
    },
    {
      label: "스몰토크 카드 클릭",
      value: n(r.smalltalkCardClick.home + r.smalltalkCardClick.list),
      note: `홈 ${n(r.smalltalkCardClick.home)} · 목록 ${n(r.smalltalkCardClick.list)}`,
    },
    {
      label: "공유 버튼 클릭",
      value: n(r.shareClick.linkCopy + r.shareClick.arrivalCard),
      note: `링크 복사 ${n(r.shareClick.linkCopy)} · 도착 카드 ${n(r.shareClick.arrivalCard)}`,
    },
    {
      label: "오류 노출",
      value: n(r.errorView),
      note: topErrors || "오류 코드 없음",
    },
  ];
}

// ADM-S08-4 알림 · 콘텐츠 (사람 수가 아니라 이벤트 수)
export function ContentView() {
  const days = toPeriodDays(useSearchParams().get("period"));
  const engagement = useGetMetricEngagement(getMetricsRange(days, new Date()));
  const { data } = engagement;

  if (!data) {
    return (
      <>
        <MetricsToolbar />
        <MetricsState
          isPending={engagement.isPending}
          onRetry={() => engagement.refetch()}
        />
      </>
    );
  }

  return (
    <>
      <MetricsToolbar>
        <UpdatedAt iso={data.updatedAt} />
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
          <BarList
            items={data.pushClicks.map(({ pushType, clicks }) => ({
              label: PUSH_TYPE_LABEL[pushType] ?? pushType,
              value: clicks,
            }))}
          />
          <p className="text-[11px] font-medium text-secondary">
            알림함 항목 클릭 {data.notificationItemClicks.toLocaleString()}
          </p>
        </Card>

        <Card title="알림 권한 결과" description="권한 요청 팝업 결과, 화면별">
          {data.pushPermission.length === 0 && (
            <p className="text-[12px] text-tertiary">아직 데이터가 없어요</p>
          )}
          {data.pushPermission.map(({ source, allow, deny, skip }) => {
            const total = allow + deny + skip;
            return (
              <StackedBar
                key={source}
                label={PERMISSION_SOURCE_LABEL[source] ?? source}
                segments={[
                  {
                    label: "허용",
                    percent: percentOf(allow, total),
                    className: "bg-green-500",
                  },
                  {
                    label: "거부",
                    percent: percentOf(deny, total),
                    className: "bg-red-500",
                  },
                  {
                    label: "건너뜀",
                    percent: percentOf(skip, total),
                    className: "bg-grey-300",
                  },
                ]}
              />
            );
          })}
        </Card>

        <Card
          title="카테고리별 카드 담기 수"
          description="담기 − 빼기를 반영한 순 담기 수"
        >
          <BarList
            items={data.categoryCardAdds.map(({ name, adds }) => ({
              label: name,
              value: adds,
            }))}
          />
        </Card>

        <Card title="콘텐츠 반응 · 오류">
          <div className="grid grid-cols-2 gap-3">
            {toReactionTiles(data).map(({ label, value, note }) => (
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
