import { useGitHubStats } from "@/hooks/useGitHubStats";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import { Github, ExternalLink, Users, BookOpen, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const GitHubSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { profile, contributions, totalContributions, loading, error } = useGitHubStats();

  return (
    <section id="github" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">06.</span> GitHub
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : error ? (
          <p className="text-center text-muted-foreground">Unable to load GitHub data.</p>
        ) : (
          <div className="space-y-8">
            {/* Profile Card */}
            {profile && (
              <div className="glass-card p-6 flex flex-col sm:flex-row items-center gap-6">
                <img
                  src={profile.avatar_url}
                  alt={profile.name || profile.login}
                  className="w-20 h-20 rounded-full border-2 border-primary/50"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {profile.name || profile.login}
                  </h3>
                  {profile.bio && (
                    <p className="text-muted-foreground text-sm mt-1">{profile.bio}</p>
                  )}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-3">
                    <StatChip icon={BookOpen} label="Repos" value={profile.public_repos} />
                    <StatChip icon={Users} label="Followers" value={profile.followers} />
                    <StatChip icon={Users} label="Following" value={profile.following} />
                    <StatChip icon={Star} label="Contributions" value={totalContributions} />
                  </div>
                </div>
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="outline-btn flex items-center gap-2 text-sm"
                >
                  <Github size={16} /> Profile <ExternalLink size={14} />
                </a>
              </div>
            )}

            {/* Heatmap */}
            <div className="glass-card p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                Contribution Activity
              </h3>
              <ContributionHeatmap data={contributions} colorClass="github" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const StatChip = ({ icon: Icon, label, value }: { icon: any; label: string; value: number }) => (
  <div className="flex items-center gap-1.5 text-sm">
    <Icon size={14} className="text-primary" />
    <span className="text-muted-foreground">{label}:</span>
    <span className="text-foreground font-medium">{value}</span>
  </div>
);

export default GitHubSection;
