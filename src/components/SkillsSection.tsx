import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code, Cpu, Wrench, Globe, Brain } from "lucide-react";

const categories = [
  {
    icon: Code,
    title: "Programming Languages",
    skills: ["Java", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    icon: Cpu,
    title: "Core Skills",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Debugging & Testing", "Unit Testing"],
  },
  {
    icon: Wrench,
    title: "Tools & Technologies",
    skills: ["Git & GitHub", "Postman", "VS Code", "Version Control"],
  },
  {
    icon: Globe,
    title: "Backend & APIs",
    skills: ["REST APIs", "Node.js", "Express.js", "MongoDB", "Next.js"],
  },
  {
    icon: Brain,
    title: "Concepts",
    skills: ["SDLC", "Verification & Validation", "Software Debugging"],
  },
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">04.</span> Skills
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className="glass-card p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <cat.icon className="text-primary" size={20} />
                </div>
                <h3 className="font-heading font-semibold text-sm text-foreground">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground hover:text-primary hover:border-primary/30 border border-transparent transition-colors cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
