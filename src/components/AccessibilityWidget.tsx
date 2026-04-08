import { useState } from "react";
import { Accessibility, Plus, Minus, Contrast } from "lucide-react";

const AccessibilityWidget = () => {
  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);

  const changeFontSize = (delta: number) => {
    const next = Math.min(150, Math.max(80, fontSize + delta));
    setFontSize(next);
    document.documentElement.style.fontSize = `${next}%`;
  };

  const toggleContrast = () => {
    setHighContrast(!highContrast);
    document.documentElement.classList.toggle("high-contrast");
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {open && (
        <div className="mb-3 bg-card rounded-xl shadow-2xl border border-border p-5 w-56 animate-fade-in-up">
          <p className="font-body text-sm font-semibold text-foreground mb-4">Accessibility</p>

          <div className="flex items-center justify-between mb-3">
            <span className="font-body text-xs text-muted-foreground">Font Size</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeFontSize(-10)}
                className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Decrease font size"
              >
                <Minus size={14} />
              </button>
              <span className="font-body text-xs w-8 text-center text-foreground">{fontSize}%</span>
              <button
                onClick={() => changeFontSize(10)}
                className="w-7 h-7 rounded-md border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Increase font size"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <button
            onClick={toggleContrast}
            className={`w-full flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-body transition-colors ${
              highContrast
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            <Contrast size={14} />
            High Contrast
          </button>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
        aria-label="Accessibility options"
      >
        <Accessibility size={22} />
      </button>
    </div>
  );
};

export default AccessibilityWidget;
