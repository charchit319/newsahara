import { useEffect, useRef, useState } from "react";
import { Users, Award, Calendar } from "lucide-react";

const stats = [
  { icon: Users, end: 500, suffix: "+", label: "Customers Supported" },
  { icon: Award, end: 120, suffix: "+", label: "Qualified Caregivers" },
  { icon: Calendar, end: 12, suffix: "", label: "Years of Excellence" },
];

const AnimatedNumber = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = Math.ceil(end / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= end) {
              current = end;
              clearInterval(timer);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="font-heading text-4xl md:text-5xl text-primary">
      {count}
      {suffix}
    </div>
  );
};

const ImpactCounters = () => (
  <section className="relative -mt-16 z-20">
    <div className="container">
      <div className="bg-card rounded-2xl shadow-xl border border-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center text-center py-10 px-6 gap-3">
            <s.icon size={32} className="text-accent" />
            <AnimatedNumber end={s.end} suffix={s.suffix} />
            <p className="font-body text-sm font-medium text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactCounters;
