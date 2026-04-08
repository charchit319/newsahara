import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const questions = [
  {
    q: "What kind of support are you looking for?",
    options: ["Daily Living", "Community Access", "Plan Management", "Specialist Care"],
  },
  {
    q: "Who is the support for?",
    options: ["Myself", "A Family Member", "Someone I Care For"],
  },
  {
    q: "When do you need support?",
    options: ["As soon as possible", "Within a month", "Just exploring options"],
  },
];

const results: Record<string, string> = {
  "Daily Living": "Our Home Care team can support personal care, meal prep, and household tasks — tailored to your routine.",
  "Community Access": "Our Community Participation program helps build social connections through meaningful activities.",
  "Plan Management": "Our Support Coordinators will help you navigate and maximise your NDIS plan.",
  "Specialist Care": "Our Specialist Disability team delivers complex, high-intensity support from trained professionals.",
};

const ServiceFinder = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleSelect = (option: string) => {
    const next = [...answers, option];
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
  };

  const done = step >= questions.length;

  return (
    <section className="py-24 md:py-32 sahara-gradient">
      <div className="container max-w-2xl text-center">
        <span className="text-sm font-body font-semibold tracking-wide uppercase text-accent">
          Find Your Path
        </span>
        <h2 className="font-heading text-3xl md:text-4xl mt-3 mb-12 text-foreground">
          Interactive Service Finder
        </h2>

        <div className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-lg min-h-[280px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-xs font-body text-muted-foreground mb-2">
                  Question {step + 1} of {questions.length}
                </p>
                <h3 className="font-heading text-xl md:text-2xl text-foreground mb-8">
                  {questions[step].q}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {questions[step].options.map((o) => (
                    <button
                      key={o}
                      onClick={() => handleSelect(o)}
                      className="rounded-xl border border-border px-5 py-4 text-sm font-body font-medium text-foreground hover:border-primary hover:bg-sahara-teal-light transition-all text-left"
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="font-heading text-xl md:text-2xl text-foreground mb-4">
                  We Recommend
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  {results[answers[0]] || results["Daily Living"]}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold px-6">
                    Book a Consultation <ArrowRight size={16} className="ml-2" />
                  </Button>
                  <Button variant="outline" className="rounded-full font-body" onClick={reset}>
                    <RotateCcw size={16} className="mr-2" /> Start Again
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ServiceFinder;
