import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Lock, Smartphone, Timer, ArrowRight, ShieldCheck } from "lucide-react";

export default function ActivationPortal() {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-trade-secondary border border-trade-border rounded-2xl p-8 relative overflow-hidden group">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-trade-green/5 blur-3xl rounded-full" />
      
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-trade-bg rounded-md border border-trade-border text-[10px] font-bold text-trade-green mb-4">
            <Lock size={12} />
            SECURE ACCESS PORTAL
          </div>
          <h3 className="text-3xl font-bold text-white mb-4 tracking-tighter">Enter Activation Key</h3>
          <p className="text-text-muted text-sm mb-6 leading-relaxed">
            Please enter your unique membership key to unlock advanced AI calculators and sub-second binary signals.
          </p>
          
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="XXXX-XXXX-XXXX-XXXX"
                className="w-full bg-trade-bg border border-trade-border rounded-lg px-4 py-4 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-trade-green focus:ring-1 focus:ring-trade-green/20 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-trade-green text-trade-bg font-bold rounded-md hover:bg-[#00A364] transition-all flex items-center gap-2">
                Unlock
                <ArrowRight size={16} />
              </button>
            </div>
            
            <div className="flex items-center justify-between text-[10px] font-bold text-text-muted uppercase tracking-widest px-1">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-trade-green" />
                256-bit AES Encrypted
              </div>
              <div className="flex items-center gap-2">
                <Smartphone size={14} />
                Device Bound
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-64 flex flex-col items-center justify-center p-6 bg-trade-bg rounded-2xl border border-trade-border">
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-3">Session Expires In</div>
          <div className="text-4xl font-mono font-black text-trade-green flex items-center gap-2">
            <Timer size={32} className="text-trade-green animate-pulse" />
            {formatTime(timeLeft)}
          </div>
          <div className="mt-4 w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
             <motion.div 
              className="h-full bg-trade-green"
              animate={{ width: `${(timeLeft / 7200) * 100}%` }}
              transition={{ duration: 1, ease: "linear" }}
             />
          </div>
          <p className="mt-4 text-[10px] text-center text-text-muted">
            Lost your key? <span className="text-trade-blue cursor-pointer hover:underline">Contact Support</span>
          </p>
        </div>
      </div>
    </div>
  );
}
