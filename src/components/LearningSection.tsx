import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Zap } from "lucide-react";

const items = ["Dynamic Programming", "AI Engineering", "Backend Scaling"];

const LearningSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-muted-foreground text-sm mb-4 flex items-center justify-center gap-2">
          <Zap className="text-primary" size={16} /> Currently Learning
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {items.map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-colors"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
