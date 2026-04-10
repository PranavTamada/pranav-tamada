import { useState, useEffect } from "react";

const USERNAME = "pranav_leet-5";
const API = "https://alfa-leetcode-api.onrender.com";

export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  totalQuestions: number;
  ranking: number;
  contestRating: number;
  contestRanking: number;
  contestAttend: number;
  contestHistory: { contestName: string; rating: number; ranking: number }[];
  submissionCalendar: Record<string, number>;
  loading: boolean;
  error: string | null;
}

export function useLeetCodeStats(): LeetCodeStats {
  const [stats, setStats] = useState<LeetCodeStats>({
    totalSolved: 0, easySolved: 0, mediumSolved: 0, hardSolved: 0,
    totalEasy: 0, totalMedium: 0, totalHard: 0, totalQuestions: 0,
    ranking: 0, contestRating: 0, contestRanking: 0, contestAttend: 0,
    contestHistory: [], submissionCalendar: {},
    loading: true, error: null,
  });

  useEffect(() => {
    const pickDifficultyCount = (arr: any[], difficulty: "EASY" | "MEDIUM" | "HARD") => {
      if (!Array.isArray(arr)) return 0;
      const item = arr.find((x: any) => String(x?.difficulty).toUpperCase() === difficulty);
      return Number(item?.count ?? 0);
    };

    const fetchAll = async () => {
      try {
        const [profileRes, contestRes, solvedRes, calendarRes, progressRes] = await Promise.all([
          fetch(`${API}/${USERNAME}`),
          fetch(`${API}/${USERNAME}/contest`),
          fetch(`${API}/${USERNAME}/solved`),
          fetch(`${API}/${USERNAME}/calendar`),
          fetch(`${API}/${USERNAME}/progress`),
        ]);

        const profile = profileRes.ok ? await profileRes.json() : {};
        const contest = contestRes.ok ? await contestRes.json() : {};
        const solved = solvedRes.ok ? await solvedRes.json() : {};
        const calendar = calendarRes.ok ? await calendarRes.json() : {};
        const progress = progressRes.ok ? await progressRes.json() : {};

        // Parse submission calendar
        let submissionCalendar: Record<string, number> = {};
        const rawCalendar = calendar?.submissionCalendar ?? profile?.submissionCalendar;
        if (rawCalendar) {
          try {
            submissionCalendar = typeof rawCalendar === "string"
              ? JSON.parse(rawCalendar)
              : rawCalendar;
          } catch { /* ignore */ }
        }

        const progressStats = progress?.numAcceptedQuestions ?? {};
        const accepted = progressStats?.numAcceptedQuestions ?? [];
        const failed = progressStats?.numFailedQuestions ?? [];
        const untouched = progressStats?.numUntouchedQuestions ?? [];

        const totalEasyFromProgress =
          pickDifficultyCount(accepted, "EASY") +
          pickDifficultyCount(failed, "EASY") +
          pickDifficultyCount(untouched, "EASY");
        const totalMediumFromProgress =
          pickDifficultyCount(accepted, "MEDIUM") +
          pickDifficultyCount(failed, "MEDIUM") +
          pickDifficultyCount(untouched, "MEDIUM");
        const totalHardFromProgress =
          pickDifficultyCount(accepted, "HARD") +
          pickDifficultyCount(failed, "HARD") +
          pickDifficultyCount(untouched, "HARD");

        const totalEasy = Number(profile.totalEasy ?? totalEasyFromProgress ?? 0);
        const totalMedium = Number(profile.totalMedium ?? totalMediumFromProgress ?? 0);
        const totalHard = Number(profile.totalHard ?? totalHardFromProgress ?? 0);
        const totalQuestions = Number(profile.totalQuestions ?? (totalEasy + totalMedium + totalHard));

        setStats({
          totalSolved: Number(solved.solvedProblem ?? solved.totalSolved ?? profile.totalSolved ?? 0),
          easySolved: Number(solved.easySolved ?? profile.easySolved ?? 0),
          mediumSolved: Number(solved.mediumSolved ?? profile.mediumSolved ?? 0),
          hardSolved: Number(solved.hardSolved ?? profile.hardSolved ?? 0),
          totalEasy,
          totalMedium,
          totalHard,
          totalQuestions,
          ranking: profile.ranking ?? 0,
          contestRating: Math.round(contest.contestRating ?? 0),
          contestRanking: contest.contestGlobalRanking ?? 0,
          contestAttend: contest.contestAttend ?? 0,
          contestHistory: (contest.contestHistory || [])
            .slice(-20)
            .map((c: any) => ({
              contestName: c.contest?.title ?? "",
              rating: Math.round(c.rating ?? 0),
              ranking: c.ranking ?? 0,
            })),
          submissionCalendar,
          loading: false,
          error: null,
        });
      } catch (e: any) {
        setStats((s) => ({ ...s, loading: false, error: e.message }));
      }
    };

    fetchAll();
  }, []);

  return stats;
}
