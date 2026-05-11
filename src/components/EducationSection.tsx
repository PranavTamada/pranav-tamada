import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const coursework = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "OOP (Java)",
  "Database Systems",
  "Web Technologies",
];

const EducationSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="py-24 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="section-heading">
          <span className="section-number">02.</span> Education
        </h2>
        <div className="w-16 h-0.5 bg-primary mb-8" />

        <div className="glass-card p-6 md:p-8 relative border-l-2 border-primary">
          <div className="absolute -left-2 top-8 w-3 h-3 rounded-full bg-primary" />
          <h3 className="font-heading font-semibold text-xl text-foreground">
            Bachelor of Technology in Computer Science
          </h3>
          <p className="text-primary text-sm mt-1">2023 – 2027</p>
          <p className="text-muted-foreground mt-1">
            Mahatma Gandhi Institute of Technology, Hyderabad
          </p>
          <p className="text-foreground font-medium mt-2">CGPA: 9.12</p>

          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">Relevant Coursework:</p>
            <div className="flex flex-wrap gap-2">
              {coursework.map((c) => (
                <span key={c} className="text-xs px-3 py-1 rounded-full bg-secondary text-primary border border-primary/20">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
