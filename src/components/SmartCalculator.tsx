import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp,
  RefreshCcw,
  Target,
  Info
} from "lucide-react";

interface TooltipProps {
  children: ReactNode;
  content: string;
}

function Tooltip({ children, content }: TooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative inline-flex items-center group ml-1.5 align-middle">
      <div 
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="cursor-help text-text-muted hover:text-white transition-colors"
      >
        <Info size={14} />
      </div>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 5 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-trade-bg border border-trade-border rounded-lg shadow-xl z-50 pointer-events-none"
          >
            <p className="text-[10px] leading-relaxed text-text-primary text-center">
              {content}
            </p>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-trade-border"></div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-7 border-transparent border-t-trade-bg mt-[-1px]"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FormData {
  currency: string;
  capital: number;
  riskPercent: number;
  stopLoss: number;
  profitTarget: number;
  compounding: boolean;
}

export default function SmartCalculator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    currency: "USD",
    capital: 1000,
    riskPercent: 1,
    stopLoss: 20,
    profitTarget: 2,
    compounding: false
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (name: keyof FormData, value: any) => {
    let error = "";
    switch (name) {
      case "capital":
        if (value <= 0) error = "Amount must be positive";
        break;
      case "riskPercent":
        if (value < 0.1 || value > 10) error = "Risk must be 0.1% - 10%";
        break;
      case "stopLoss":
        if (value <= 0) error = "Pips must be positive";
        if (!Number.isInteger(value)) error = "Pips must be an integer";
        break;
      case "profitTarget":
        if (value <= 0) error = "Target must be positive";
        break;
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const nextStep = () => {
    if (isStepInvalid()) return;
    setStep(s => Math.min(s + 1, 4));
  };
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => {
      const next = { ...prev, ...data };
      Object.keys(data).forEach(key => {
        validate(key as keyof FormData, next[key as keyof FormData]);
      });
      return next;
    });
  };

  const isStepInvalid = () => {
    if (step === 1) return !!errors.capital || formData.capital <= 0;
    if (step === 2) return !!errors.riskPercent || !!errors.stopLoss || formData.stopLoss <= 0;
    if (step === 3) return !!errors.profitTarget || formData.profitTarget <= 0;
    return false;
  };

  const calculateResults = () => {
    const riskAmount = formData.capital * (formData.riskPercent / 100);
    const positionSize = riskAmount / formData.stopLoss;
    const potentialProfit = formData.capital * (formData.profitTarget / 100);
    const growth = formData.compounding 
      ? formData.capital * Math.pow(1 + (formData.profitTarget / 100), 10) - formData.capital 
      : potentialProfit * 10; // Simplified 10-trade growth

    return {
      riskAmount: riskAmount.toFixed(2),
      positionSize: positionSize.toFixed(2),
      potentialProfit: potentialProfit.toFixed(2),
      growth: growth.toFixed(2)
    };
  };

  const results = calculateResults();

  return (
    <div className="w-full bg-trade-secondary border border-trade-border rounded-2xl overflow-hidden shadow-2xl">
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-trade-bg flex">
        {[1, 2, 3, 4].map((i) => (
          <div 
            key={i} 
            className={`flex-1 transition-all duration-500 ${
              i <= step ? "bg-trade-green" : "bg-transparent"
            }`}
          />
        ))}
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-trade-green/10 flex items-center justify-center text-trade-green">
                  <DollarSign size={18} />
                </div>
                <h3 className="text-xl font-bold text-white">Step 1: Basic Setup</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">Configure your Trading Currency and Initial Capital.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">
                    Trading Currency
                    <Tooltip content="Choose your base account currency for calculations." children={null} />
                  </label>
                  <select 
                    value={formData.currency}
                    onChange={(e) => updateFormData({ currency: e.target.value })}
                    className="w-full bg-trade-bg border border-trade-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-trade-green transition-all appearance-none"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="BTC">BTC - Bitcoin</option>
                    <option value="ETH">ETH - Ethereum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">
                    Initial Capital ({formData.currency})
                    <Tooltip content="Your total trading balance. This is the foundation for all risk calculations." children={null} />
                  </label>
                  <input 
                    type="number"
                    value={formData.capital}
                    onChange={(e) => updateFormData({ capital: Number(e.target.value) })}
                    className={`w-full bg-trade-bg border rounded-lg px-4 py-3 text-white focus:outline-none transition-all ${
                      errors.capital ? "border-trade-red ring-1 ring-trade-red/20" : "border-trade-border focus:border-trade-green"
                    }`}
                  />
                  {errors.capital && (
                    <p className="text-[10px] text-trade-red font-bold uppercase mt-1 flex items-center gap-1">
                      <AlertTriangle size={10} />
                      {errors.capital}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-trade-green/10 flex items-center justify-center text-trade-green">
                  <AlertTriangle size={18} />
                </div>
                <h3 className="text-xl font-bold text-white">Step 2: Risk Parameters</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">Define Risk % and Stop Loss to protect your equity.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">
                    Risk Percentage (%)
                    <Tooltip content="The maximum percentage of your capital you're willing to lose on this specific trade." children={null} />
                  </label>
                  <input 
                    type="range"
                    min="0.1"
                    max="10"
                    step="0.1"
                    value={formData.riskPercent}
                    onChange={(e) => updateFormData({ riskPercent: Number(e.target.value) })}
                    className="w-full accent-trade-green mb-2"
                  />
                  <div className="flex justify-between text-xs font-mono text-trade-green">
                    <span>{formData.riskPercent}%</span>
                    <span>Risk Amount: {formData.currency} {((formData.capital * formData.riskPercent) / 100).toFixed(2)}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">
                    Stop Loss (Pips)
                    <Tooltip content="The number of pips away from entry where the trade will automatically close to limit loss." children={null} />
                  </label>
                  <input 
                    type="number"
                    value={formData.stopLoss}
                    onChange={(e) => updateFormData({ stopLoss: Number(e.target.value) })}
                    className={`w-full bg-trade-bg border rounded-lg px-4 py-3 text-white focus:outline-none transition-all ${
                      errors.stopLoss ? "border-trade-red ring-1 ring-trade-red/20" : "border-trade-border focus:border-trade-green"
                    }`}
                  />
                  {errors.stopLoss && (
                    <p className="text-[10px] text-trade-red font-bold uppercase mt-1 flex items-center gap-1">
                      <AlertTriangle size={10} />
                      {errors.stopLoss}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-trade-green/10 flex items-center justify-center text-trade-green">
                  <Target size={18} />
                </div>
                <h3 className="text-xl font-bold text-white">Step 3: Profit Analysis</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">Set Profit Targets and Advanced Options (Compounding).</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-widest mb-2">
                    Profit Target (%)
                    <Tooltip content="The percentage of growth you aim to achieve from a winning trade." children={null} />
                  </label>
                  <input 
                    type="number"
                    value={formData.profitTarget}
                    onChange={(e) => updateFormData({ profitTarget: Number(e.target.value) })}
                    className={`w-full bg-trade-bg border rounded-lg px-4 py-3 text-white focus:outline-none transition-all ${
                      errors.profitTarget ? "border-trade-red ring-1 ring-trade-red/20" : "border-trade-border focus:border-trade-green"
                    }`}
                  />
                  {errors.profitTarget && (
                    <p className="text-[10px] text-trade-red font-bold uppercase mt-1 flex items-center gap-1">
                      <AlertTriangle size={10} />
                      {errors.profitTarget}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between p-4 bg-trade-bg rounded-lg border border-trade-border">
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Compound Interest
                      <Tooltip content="When enabled, profits are added back to capital for subsequent trade projections." children={null} />
                    </h4>
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mt-1">Reinvest profits</p>
                  </div>
                  <button 
                    onClick={() => updateFormData({ compounding: !formData.compounding })}
                    className={`w-12 h-6 rounded-full transition-all relative ${
                      formData.compounding ? "bg-trade-green" : "bg-gray-700"
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      formData.compounding ? "right-1" : "left-1"
                    }`} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-trade-green/10 flex items-center justify-center text-trade-green">
                  <CheckCircle2 size={18} />
                </div>
                <h3 className="text-xl font-bold text-white">Step 4: Final Report</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">Recommended Position Size and Account Growth Projection.</p>
              
              <div className="grid gap-4">
                <div className="p-4 bg-trade-bg border border-trade-border rounded-xl">
                  <p className="text-[10px] text-text-muted uppercase font-bold tracking-[0.2em] mb-1">Recommended Position Size</p>
                  <p className="text-2xl font-bold text-trade-green">{results.positionSize} Units</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-trade-bg border border-trade-border rounded-xl">
                    <p className="text-[10px] text-text-muted uppercase font-bold tracking-[0.2em] mb-1">Potential Profit</p>
                    <p className="text-lg font-bold text-white">{formData.currency} {results.potentialProfit}</p>
                  </div>
                  <div className="p-4 bg-trade-bg border border-trade-border rounded-xl">
                    <p className="text-[10px] text-text-muted uppercase font-bold tracking-[0.2em] mb-1">Account Growth (10 Trades)</p>
                    <p className="text-lg font-bold text-trade-blue">+{formData.currency} {results.growth}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 bg-trade-accent border border-trade-border rounded-lg text-white font-bold hover:bg-trade-border transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCcw size={18} />
                  Reset
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-10 pt-6 border-t border-trade-border">
          <button 
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
              step === 1 ? "opacity-30 cursor-not-allowed" : "text-text-muted hover:text-white"
            }`}
          >
            <ArrowLeft size={16} />
            Back
          </button>
          
          {step < 4 && (
            <button 
              onClick={nextStep}
              className={`flex items-center gap-2 text-sm font-bold bg-trade-green text-trade-bg uppercase tracking-widest px-6 py-2 rounded-lg transition-all ${
                isStepInvalid() ? "opacity-50 cursor-not-allowed grayscale" : "hover:shadow-[0_0_15px_rgba(0,192,118,0.3)]"
              }`}
              disabled={isStepInvalid()}
            >
              Next
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
