import { useEffect, useState } from "react";
import avatar from "@/assets/avatar.png";

const titles = [
  "Aspiring Software Engineer",
  "AI & Backend Developer",
  "Problem Solver",
];

const highlights = [
  { label: "LeetCode Knight", value: "1868" },
  { label: "RAG EM Gain", value: "+3.9" },
  { label: "Latency Reduction", value: "-90%" },
];

const HeroSection = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const speed = deleting ? 40 : 80;

    if (!deleting && text === current) {
      const timeout = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, titleIndex]);

  return (
    <section className="min-h-screen pt-20 md:pt-24 flex items-center justify-center relative overflow-hidden px-6">
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: Math.random() * 4 + 1 + "px",
              height: Math.random() * 4 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 animate-in">
        <div className="mb-8 flex justify-center">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-primary/50 p-1 animate-pulse-glow">
            <img
              src={avatar}
              alt="Pranav Siddhartha Tamada"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        <p className="text-primary font-medium mb-4 tracking-wider text-sm">Hi, my name is</p>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
          Pranav Siddhartha{" "}
          <span className="gradient-text">Tamada</span>
        </h1>

        <div className="h-10 md:h-12 flex items-center justify-center mb-6">
          <span className="font-heading text-xl md:text-2xl text-muted-foreground">
            {text}
            <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-sm text-foreground"
            >
              <span className="text-primary font-semibold">{item.value}</span> {item.label}
            </div>
          ))}
        </div>

        <p className="text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed">
          Building scalable systems, intelligent applications, and reliable software through
          strong fundamentals and measurable impact.
        </p>
        <p className="text-sm text-primary/80 mb-10">
          Open to internships and full-time roles in AI/ML and Backend Engineering.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="gradient-btn">
            View Projects
          </a>
          <a href="#contact" className="outline-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
