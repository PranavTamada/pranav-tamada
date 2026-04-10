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
    const fetchAll = async () => {
      try {
        const [profileRes, contestRes] = await Promise.all([
          fetch(`${API}/${USERNAME}`),
          fetch(`${API}/${USERNAME}/contest`),
        ]);

        const profile = profileRes.ok ? await profileRes.json() : {};
        const contest = contestRes.ok ? await contestRes.json() : {};

        // Parse submission calendar
        let submissionCalendar: Record<string, number> = {};
        if (profile.submissionCalendar) {
          try {
            submissionCalendar = typeof profile.submissionCalendar === "string"
              ? JSON.parse(profile.submissionCalendar)
              : profile.submissionCalendar;
          } catch { /* ignore */ }
        }

        setStats({
          totalSolved: profile.totalSolved ?? 0,
          easySolved: profile.easySolved ?? 0,
          mediumSolved: profile.mediumSolved ?? 0,
          hardSolved: profile.hardSolved ?? 0,
          totalEasy: profile.totalEasy ?? 0,
          totalMedium: profile.totalMedium ?? 0,
          totalHard: profile.totalHard ?? 0,
          totalQuestions: profile.totalQuestions ?? 0,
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
