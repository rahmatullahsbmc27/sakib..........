import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight, ChevronLeft, Play, Sparkles, Target, Zap } from "lucide-react";

interface Step {
  title: string;
  description: string;
  targetId: string;
  icon: ReactNode;
}

const steps: Step[] = [
  {
    title: "MT Smart Calculator",
    description: "Welcome to MT Smart Calculator by @TraderMahi. Let's take a quick tour to master our AI-powered tools.",
    targetId: "analysis-section",
    icon: <Sparkles className="text-gold" size={32} />
  },
  {
    title: "Live Analysis Terminal",
    description: "Track Bitcoin, Forex, and Gold in real-time with our integrated TradingView terminal.",
    targetId: "live-analysis",
    icon: <Target className="text-trade-green" size={32} />
  },
  {
    title: "AI Smart Calculator",
    description: "Calculate your position size and potential profit in 4 simple steps to protect your capital.",
    targetId: "smart-calculator-section",
    icon: <Zap className="text-trade-blue" size={32} />
  },
  {
    title: "VIP Portal",
    description: "Access exclusive mentorship and binary signals from @TraderMahi using your activation key.",
    targetId: "membership",
    icon: <Sparkles className="text-gold" size={32} />
  }
];

export default function Onboarding() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem("trader-mahi-tutorial");
    if (!hasSeenTutorial) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const nextIdx = currentStep + 1;
      setCurrentStep(nextIdx);
      document.getElementById(steps[nextIdx].targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      finish();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prevIdx = currentStep - 1;
      setCurrentStep(prevIdx);
      document.getElementById(steps[prevIdx].targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const finish = () => {
    localStorage.setItem("trader-mahi-tutorial", "true");
    setIsVisible(false);
  };

  const skip = () => {
    finish();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center p-4">
          {/* Backdrop mask effect - simplified for this env */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-trade-bg/60 backdrop-blur-sm pointer-events-auto"
            onClick={skip}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-trade-secondary border border-trade-border rounded-2xl p-8 shadow-[0_0_50px_rgba(240,185,11,0.15)] pointer-events-auto relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-trade-bg">
              <motion.div 
                className="h-full bg-gold"
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>

            <button 
              onClick={skip}
              className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="p-4 bg-trade-bg rounded-2xl border border-trade-border">
                {steps[currentStep].icon}
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white tracking-tighter mb-3">
                  {steps[currentStep].title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {steps[currentStep].description}
                </p>
              </div>

              <div className="flex w-full gap-3 pt-4">
                {currentStep > 0 && (
                  <button 
                    onClick={handleBack}
                    className="flex-1 py-3 px-4 rounded-xl border border-trade-border text-white font-bold hover:bg-trade-bg transition-all flex items-center justify-center gap-2"
                  >
                    <ChevronLeft size={18} />
                    Back
                  </button>
                )}
                <button 
                  onClick={handleNext}
                  className="flex-[2] py-3 px-6 bg-gold text-trade-bg font-bold rounded-xl hover:bg-[#D4A30B] transition-all flex items-center justify-center gap-2"
                >
                  {currentStep === steps.length - 1 ? "Start Trading" : "Next Step"}
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      i === currentStep ? "bg-gold w-4" : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>
            </div>

            {currentStep === 0 && (
              <div className="mt-8 pt-6 border-t border-trade-border flex items-center justify-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                <Play size={12} className="text-gold" />
                Press Next to Start Tour
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
