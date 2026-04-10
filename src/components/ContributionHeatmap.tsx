import { useMemo } from "react";
import type { ContributionDay } from "@/hooks/useGitHubStats";

interface Props {
  data: ContributionDay[];
  colorClass?: string; // "github" | "leetcode"
}

const GITHUB_COLORS = [
  "hsl(220, 20%, 14%)",       // level 0 - muted
  "hsl(166, 100%, 70%, 0.25)",
  "hsl(166, 100%, 70%, 0.5)",
  "hsl(166, 100%, 70%, 0.75)",
  "hsl(166, 100%, 70%, 1)",
];

const LEETCODE_COLORS = [
  "hsl(220, 20%, 14%)",
  "hsl(40, 100%, 60%, 0.3)",
  "hsl(40, 100%, 60%, 0.5)",
  "hsl(40, 100%, 60%, 0.75)",
  "hsl(40, 100%, 60%, 1)",
];

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

const ContributionHeatmap = ({ data, colorClass = "github" }: Props) => {
  const colors = colorClass === "leetcode" ? LEETCODE_COLORS : GITHUB_COLORS;

  const { weeks, monthLabels } = useMemo(() => {
    if (!data.length) return { weeks: [], monthLabels: [] };

    // Group by week
    const sorted = [...data].sort((a, b) => a.date.localeCompare(b.date));
    const weeks: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    // Pad first week
    const firstDay = new Date(sorted[0].date).getDay();
    for (let i = 0; i < firstDay; i++) {
      currentWeek.push({ date: "", count: 0, level: 0 });
    }

    sorted.forEach((day) => {
      const d = new Date(day.date).getDay();
      if (d === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    });
    if (currentWeek.length) weeks.push(currentWeek);

    // Month labels
    const monthLabels: { label: string; col: number }[] = [];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const validDay = week.find((d) => d.date);
      if (validDay) {
        const m = new Date(validDay.date).getMonth();
        if (m !== lastMonth) {
          monthLabels.push({ label: months[m], col: wi });
          lastMonth = m;
        }
      }
    });

    return { weeks, monthLabels };
  }, [data]);

  if (!weeks.length) return null;

  const cellSize = 12;
  const gap = 2;
  const leftPad = 28;
  const topPad = 18;
  const svgW = leftPad + weeks.length * (cellSize + gap);
  const svgH = topPad + 7 * (cellSize + gap);

  return (
    <div className="overflow-x-auto">
      <svg width={svgW} height={svgH} className="block">
        {/* Month labels */}
        {monthLabels.map(({ label, col }) => (
          <text
            key={`${label}-${col}`}
            x={leftPad + col * (cellSize + gap)}
            y={12}
            className="fill-muted-foreground"
            fontSize={10}
          >
            {label}
          </text>
        ))}
        {/* Day labels */}
        {DAY_LABELS.map((label, i) =>
          label ? (
            <text
              key={i}
              x={0}
              y={topPad + i * (cellSize + gap) + cellSize - 2}
              className="fill-muted-foreground"
              fontSize={9}
            >
              {label}
            </text>
          ) : null
        )}
        {/* Cells */}
        {weeks.map((week, wi) =>
          week.map((day, di) => (
            <rect
              key={`${wi}-${di}`}
              x={leftPad + wi * (cellSize + gap)}
              y={topPad + di * (cellSize + gap)}
              width={cellSize}
              height={cellSize}
              rx={2}
              fill={day.date ? colors[Math.min(day.level, 4)] : "transparent"}
            >
              {day.date && (
                <title>{`${day.date}: ${day.count} contribution${day.count !== 1 ? "s" : ""}`}</title>
              )}
            </rect>
          ))
        )}
      </svg>
    </div>
  );
};

export default ContributionHeatmap;
