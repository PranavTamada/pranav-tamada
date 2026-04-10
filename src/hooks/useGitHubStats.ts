import { useState, useEffect } from "react";

export interface GitHubProfile {
  login: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  name: string | null;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: number; // 0-4
}

export interface GitHubStats {
  profile: GitHubProfile | null;
  contributions: ContributionDay[];
  totalContributions: number;
  loading: boolean;
  error: string | null;
}

const USERNAME = "PranavTamada";

export function useGitHubStats(): GitHubStats {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalContributions, setTotalContributions] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [profileRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`),
        ]);

        if (profileRes.ok) {
          setProfile(await profileRes.json());
        }

        if (contribRes.ok) {
          const data = await contribRes.json();
          const days: ContributionDay[] = (data.contributions || []).map(
            (c: { date: string; count: number; level: number }) => ({
              date: c.date,
              count: c.count,
              level: c.level,
            })
          );
          setContributions(days);
          setTotalContributions(data.total?.lastYear ?? days.reduce((s: number, d: ContributionDay) => s + d.count, 0));
        }
      } catch (e: any) {
        setError(e.message || "Failed to fetch GitHub data");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  return { profile, contributions, totalContributions, loading, error };
}
