"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type DailyActiveChartProps = {
  /** date는 축에 그대로 보인다 (예: 11.01) */
  data: { date: string; users: number }[];
};

const AXIS_TICK = { fontSize: 10, fill: "var(--text-color-tertiary)" };

// Figma 일별 활성 사용자: 면 채운 선 차트, 점에 올리면 날짜 · 인원
export function DailyActiveChart({ data }: DailyActiveChartProps) {
  return (
    <div className="h-[233px] w-full">
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{ top: 8, right: 4, left: -12, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-grey-200)" />
          <XAxis
            dataKey="date"
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
            minTickGap={40}
          />
          <YAxis
            tick={AXIS_TICK}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: number) =>
              value >= 1000 ? `${value / 1000}k` : String(value)
            }
          />
          <Tooltip
            formatter={(value) => [
              `${Number(value).toLocaleString()}명`,
              "활성 사용자",
            ]}
            contentStyle={{
              borderRadius: 16,
              border: "1px solid var(--color-grey-200)",
              fontSize: 12,
            }}
          />
          <Area
            type="monotone"
            dataKey="users"
            stroke="var(--color-green-500)"
            strokeWidth={2.5}
            fill="var(--color-green-opacity-100)"
            // 기간을 바꿀 때마다 다시 그려지며 깜빡이지 않게 등장 애니메이션을 끈다
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
