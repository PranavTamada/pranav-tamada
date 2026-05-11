import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink, Github, Shield, Leaf, BookOpen } from "lucide-react";

const projects = [
  {
    icon: BookOpen,
    title: "Gita Wisdom Guide",
    description:
      "Hybrid RAG reasoning system over a 657-verse corpus with a multi-signal scoring pipeline and structured intent routing.",
    tech: ["Node.js", "Gemini API", "RAG", "Serverless", "Vanilla JS"],
    metrics: ["90%+ retrieval relevance", "60% fewer API calls", "Sub-300ms cold start"],
    links: {
      live: "https://gitaguide.netlify.app/",
      github: "https://github.com/PHANTOM-SRI/Bhagavad-Gita",
    },
  },
  {
    icon: Shield,
    title: "LinkGuard",
    description:
      "AI security agent for real-time URL analysis with LLM-driven semantic checks, Firestore caching, and Chrome extension delivery.",
    tech: ["Python", "Flask", "GCP", "Gemini API", "Chrome Extension"],
    metrics: ["90% latency reduction", "~210ms avg", "Tool-calling pipeline"],
    links: {
      live: "https://linkguard-agent-576726211741.asia-south1.run.app/",
      github: "https://github.com/PranavTamada/LinkGuard",
    },
  },
  {
    icon: Leaf,
    title: "Biomass Estimation",
    description:
      "ML pipeline combining CNN regression with engineered features and ensemble models for improved prediction stability.",
    tech: ["Python", "PyTorch", "ResNet18", "XGBoost", "Scikit-learn"],
    metrics: ["MSE: 117.83", "MAE: 8.12", "22% error reduction"],
    links: {
      live: "https://www.kaggle.com/code/pranavtamada/biomassml2",
      github: "",
    },
  },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">06.</span> Projects
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="glass-card p-6 flex flex-col hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <p.icon className="text-primary" size={24} />
                </div>
                <div className="flex gap-3">
                  {p.links?.github && (
                    <a
                      href={p.links.github}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {p.links?.live && (
                    <a
                      href={p.links.live}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {p.metrics.map((m) => (
                  <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                    {m}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-border/30">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
