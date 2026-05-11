import { useMemo } from "react";
import { useLeetCodeStats } from "@/hooks/useLeetCodeStats";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import { ExternalLink, Trophy, Target, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { ContributionDay } from "@/hooks/useGitHubStats";

const LEETCODE_URL = "https://leetcode.com/u/pranav_leet-5";

const LeetCodeSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const stats = useLeetCodeStats();

  // Convert submission calendar to ContributionDay[]
  const calendarDays: ContributionDay[] = useMemo(() => {
    const entries = Object.entries(stats.submissionCalendar);
    if (!entries.length) return [];

    const days = entries
      .map(([ts, count]) => {
        const numericTs = Number(ts);
        if (!Number.isFinite(numericTs)) return null;

        // Calendar keys are usually unix seconds; handle milliseconds defensively.
        const millis = numericTs > 1e12 ? numericTs : numericTs * 1000;
        const date = new Date(millis);
        if (Number.isNaN(date.getTime())) return null;

        const solvedCount = Number(count) || 0;
        const dateStr = date.toISOString().split("T")[0];
        const level = solvedCount === 0 ? 0 : solvedCount <= 2 ? 1 : solvedCount <= 5 ? 2 : solvedCount <= 10 ? 3 : 4;
        return { date: dateStr, count: solvedCount, level };
      })
      .filter((d): d is ContributionDay => Boolean(d));

    if (!days.length) return [];

    // Only last year
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    const lastYearDays = days
      .filter((d) => new Date(d.date) >= oneYearAgo)
      .sort((a, b) => a.date.localeCompare(b.date));

    // Fallback: if last-year filter removes everything, still show recent history.
    if (lastYearDays.length > 0) return lastYearDays;

    return days
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-365);
  }, [stats.submissionCalendar]);

  return (
    <section id="leetcode" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">08.</span> LeetCode
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        {stats.loading ? (
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : stats.error ? (
          <p className="text-center text-muted-foreground">Unable to load LeetCode data.</p>
        ) : (
          <div className="space-y-8">
            {/* Top row: donut + contest */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Donut chart */}
              <div className="glass-card p-6 flex flex-col items-center">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-4 w-full">
                  Problems Solved
                </h3>
                <DonutChart
                  easy={stats.easySolved}
                  medium={stats.mediumSolved}
                  hard={stats.hardSolved}
                  total={stats.totalSolved}
                />
                <div className="flex gap-6 mt-4">
                  <DiffLabel color="hsl(142, 71%, 45%)" label="Easy" solved={stats.easySolved} total={stats.totalEasy} />
                  <DiffLabel color="hsl(40, 100%, 60%)" label="Medium" solved={stats.mediumSolved} total={stats.totalMedium} />
                  <DiffLabel color="hsl(0, 84%, 60%)" label="Hard" solved={stats.hardSolved} total={stats.totalHard} />
                </div>
              </div>

              {/* Contest stats */}
              <div className="glass-card p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                  Contest Stats
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <ContestStat icon={Trophy} label="Rating" value={stats.contestRating || "N/A"} />
                  <ContestStat icon={Target} label="Ranking" value={stats.contestRanking ? `#${stats.contestRanking.toLocaleString()}` : "N/A"} />
                  <ContestStat icon={TrendingUp} label="Contests" value={stats.contestAttend} />
                  <ContestStat icon={Target} label="Global Rank" value={stats.ranking ? `#${stats.ranking.toLocaleString()}` : "N/A"} />
                </div>

                {/* Mini rating chart */}
                {stats.contestHistory.length > 1 && (
                  <RatingChart data={stats.contestHistory} />
                )}

                <a
                  href={LEETCODE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="outline-btn flex items-center gap-2 text-sm mt-4 w-fit"
                >
                  View Profile <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Submission heatmap */}
            <div className="glass-card p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                Submission Activity
              </h3>
              {calendarDays.length > 0 ? (
                <ContributionHeatmap data={calendarDays} colorClass="leetcode" />
              ) : (
                <p className="text-sm text-muted-foreground">Submission activity is temporarily unavailable.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* Donut Chart */
const DonutChart = ({ easy, medium, hard, total }: { easy: number; medium: number; hard: number; total: number }) => {
  const r = 60;
  const stroke = 14;
  const circ = 2 * Math.PI * r;
  const sum = easy + medium + hard || 1;

  const easyPct = easy / sum;
  const medPct = medium / sum;
  const hardPct = hard / sum;

  const easyLen = circ * easyPct;
  const medLen = circ * medPct;
  const hardLen = circ * hardPct;

  return (
    <svg width={160} height={160} viewBox="0 0 160 160">
      <circle cx={80} cy={80} r={r} fill="none" stroke="hsl(220, 20%, 14%)" strokeWidth={stroke} />
      <circle
        cx={80} cy={80} r={r} fill="none"
        stroke="hsl(142, 71%, 45%)" strokeWidth={stroke}
        strokeDasharray={`${easyLen} ${circ - easyLen}`}
        strokeDashoffset={0}
        transform="rotate(-90 80 80)"
        strokeLinecap="round"
      />
      <circle
        cx={80} cy={80} r={r} fill="none"
        stroke="hsl(40, 100%, 60%)" strokeWidth={stroke}
        strokeDasharray={`${medLen} ${circ - medLen}`}
        strokeDashoffset={-easyLen}
        transform="rotate(-90 80 80)"
        strokeLinecap="round"
      />
      <circle
        cx={80} cy={80} r={r} fill="none"
        stroke="hsl(0, 84%, 60%)" strokeWidth={stroke}
        strokeDasharray={`${hardLen} ${circ - hardLen}`}
        strokeDashoffset={-(easyLen + medLen)}
        transform="rotate(-90 80 80)"
        strokeLinecap="round"
      />
      <text x={80} y={75} textAnchor="middle" className="fill-foreground font-heading text-2xl font-bold" fontSize={28}>
        {total}
      </text>
      <text x={80} y={95} textAnchor="middle" className="fill-muted-foreground" fontSize={11}>
        Solved
      </text>
    </svg>
  );
};

const DiffLabel = ({ color, label, solved, total }: { color: string; label: string; solved: number; total: number }) => (
  <div className="flex items-center gap-2 text-sm">
    <span className="w-3 h-3 rounded-sm" style={{ background: color }} />
    <span className="text-muted-foreground">{label}</span>
    <span className="text-foreground font-medium">{solved}/{total}</span>
  </div>
);

const ContestStat = ({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) => (
  <div className="glass-card p-3 text-center">
    <Icon size={16} className="text-primary mx-auto mb-1" />
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className="text-foreground font-semibold text-sm">{value}</p>
  </div>
);

/* Mini line chart */
const RatingChart = ({ data }: { data: { contestName: string; rating: number }[] }) => {
  const ratings = data.map((d) => d.rating);
  const min = Math.min(...ratings);
  const max = Math.max(...ratings);
  const range = max - min || 1;
  const w = 300;
  const h = 80;
  const pad = 4;

  const points = data
    .map((d, i) => {
      const x = pad + (i / (data.length - 1)) * (w - pad * 2);
      const y = h - pad - ((d.rating - min) / range) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div>
      <p className="text-xs text-muted-foreground mb-2">Rating History</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ maxWidth: 300 }}>
        <polyline
          points={points}
          fill="none"
          stroke="hsl(166, 100%, 70%)"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {data.map((d, i) => {
          const x = pad + (i / (data.length - 1)) * (w - pad * 2);
          const y = h - pad - ((d.rating - min) / range) * (h - pad * 2);
          return (
            <circle key={i} cx={x} cy={y} r={2.5} fill="hsl(166, 100%, 70%)">
              <title>{`${d.contestName}: ${d.rating}`}</title>
            </circle>
          );
        })}
      </svg>
    </div>
  );
};

export default LeetCodeSection;
