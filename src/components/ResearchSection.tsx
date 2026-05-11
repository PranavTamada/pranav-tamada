import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Microscope, Route } from "lucide-react";

const researchInterests = [
  "Retrieval-Augmented Generation",
  "Adaptive Inference in LLM Systems",
  "Interpretable NLP",
  "Modular and Updatable Knowledge Representations",
];

const researchHighlights = [
  {
    icon: Route,
    title: "GeoRoute-RAG",
    period: "2025 - Present",
    subtitle: "Geometry-Aware Adaptive Routing for RAG",
    tech: "Python, Contriever, GPT-3.5-turbo, PyTorch",
    bullets: [
      "Uses retrieval geometry signals (CDV, ICS, NDS) to predict query difficulty before any LLM call.",
      "Lightweight router (<=50K params) assigns queries to single-hop, multi-hop, or abstention strategies.",
      "Early results on a 500-query Natural Questions subset: +3.9 EM and ~58% fewer LLM calls.",
    ],
    metrics: ["+3.9 EM", "~58% fewer LLM calls", "~4ms router latency"],
    target: "Target: EMNLP Findings / NAACL 2026",
  },
];

const ResearchSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="research" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">03.</span> Research
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Microscope className="text-primary" size={20} />
              </div>
              <h3 className="font-heading font-semibold text-sm text-foreground">Research Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground border border-primary/20"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-2">
            {researchHighlights.map((item) => (
              <div key={item.title}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs text-primary font-medium">{item.period}</span>
                </div>

                <p className="text-xs text-muted-foreground mb-3">{item.tech}</p>
                <p className="text-xs text-primary/80 mb-4">{item.target}</p>

                <ul className="space-y-2 mb-4">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm text-muted-foreground leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.metrics.map((metric) => (
                    <span key={metric} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
