import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award } from "lucide-react";

const certs = [
  "IBM SkillsBuild – AI Fundamentals",
  "Simplilearn – Introduction to SQL",
  "Postman – API Testing and Fundamentals",
];

const CertificationsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading text-center">
          <span className="section-number">09.</span> Certifications
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-12" />

        <div className="flex flex-wrap justify-center gap-4">
          {certs.map((c) => (
            <div
              key={c}
              className="glass-card px-5 py-3 flex items-center gap-3 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <Award className="text-primary shrink-0" size={18} />
              <span className="text-sm text-foreground">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
