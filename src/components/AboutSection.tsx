import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GraduationCap, Bug, GitBranch } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "9.12 CGPA" },
  { icon: Bug, label: "Strong debugging & systems thinking" },
  { icon: GitBranch, label: "Open-source contributor mindset" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading">
          <span className="section-number">01.</span> About Me
        </h2>
        <div className="w-16 h-0.5 bg-primary mb-8" />

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Second-year B.Tech Computer Science student with a strong foundation in{" "}
              <span className="text-primary">Data Structures</span>,{" "}
              <span className="text-primary">Backend Development</span>, and{" "}
              <span className="text-primary">Machine Learning</span>. Passionate about building
              scalable applications, debugging complex systems, and applying AI to real-world
              problems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Experienced in developing full-stack projects, browser extensions, and ML pipelines,
              with a focus on clean architecture and reliability.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((h) => (
              <div key={h.label} className="glass-card p-4 flex items-center gap-3 hover:border-primary/50 transition-colors">
                <h.icon className="text-primary shrink-0" size={20} />
                <span className="text-sm text-foreground">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
