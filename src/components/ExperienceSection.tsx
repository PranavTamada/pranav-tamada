import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GitPullRequest, TestTube, Bug, Users, Shield } from "lucide-react";

const items = [
  { icon: GitPullRequest, text: "Contributed to open-source repositories by fixing bugs and submitting structured pull requests" },
  { icon: TestTube, text: "Designed and validated test cases for Dijkstra's Algorithm" },
  { icon: Bug, text: "Debugged applications using logs and systematic testing approaches" },
  { icon: Users, text: "Participated in code reviews and collaborative development workflows" },
  { icon: Shield, text: "Improved system reliability through root-cause analysis" },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading">
          <span className="section-number">04.</span> Experience
        </h2>
        <div className="w-16 h-0.5 bg-primary mb-8" />

        <div className="glass-card p-6 md:p-8">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
            Software Development & Collaboration
          </h3>
          <div className="space-y-5">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 group"
              >
                <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors shrink-0">
                  <item.icon className="text-primary" size={18} />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
