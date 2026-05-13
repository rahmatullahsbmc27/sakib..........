import { motion } from "motion/react";
import { 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Send, 
  Menu, 
  X, 
  ArrowUpRight,
  BarChart3,
  Globe,
  Lock,
  Calculator,
  BrainCircuit,
  LineChart,
  Target,
  PieChart,
  Activity,
  Star,
  Quote
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

import SmartCalculator from "@/src/components/SmartCalculator";
import TradingViewWidget from "@/src/components/TradingViewWidget";
import ActivationPortal from "@/src/components/ActivationPortal";
import Onboarding from "@/src/components/Onboarding";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const calculatorRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['analysis-section', 'signals-section', 'calculator-section', 'telegram-section', 'smart-calculator-section', 'live-analysis', 'membership'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToCalculator = () => {
    calculatorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen selection:bg-trade-green selection:text-trade-bg bg-trade-bg">
      <Onboarding />
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? "glass-nav py-3 border-trade-border" 
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-trade-green rounded flex items-center justify-center">
              <TrendingUp size={18} className="text-trade-bg" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white uppercase">MT<span className="text-trade-green">SMART</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {[
              { name: 'Signal', id: 'signals-section' },
              { name: 'Calculator', id: 'calculator-section' },
              { name: 'Telegram', id: 'telegram-section' },
              { name: 'Analysis', id: 'analysis-section' },
              { name: 'Smart Calculator', id: 'smart-calculator-section' }
            ].map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                className={`transition-all border-b-2 px-1 py-1 ${
                  activeSection === item.id 
                    ? "text-trade-green border-trade-green" 
                    : "text-text-muted border-transparent hover:text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="https://t.me/TraderMahi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-trade-blue hover:bg-[#1E8BC1] text-white rounded-md flex items-center gap-2 transition-all active:scale-95 font-bold ml-4"
            >
              <Send size={16} />
              Join
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-trade-card border-b border-trade-border p-4 flex flex-col gap-4 text-center"
          >
            {[
              { name: 'Signal', id: 'signals-section' },
              { name: 'Calculator', id: 'calculator-section' },
              { name: 'Telegram', id: 'telegram-section' },
              { name: 'Analysis', id: 'analysis-section' },
              { name: 'Smart Calculator', id: 'smart-calculator-section' }
            ].map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                className={`py-2 ${activeSection === item.id ? "text-trade-green font-bold" : "text-gray-300"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="https://t.me/TraderMahi" 
              className="mx-auto w-full max-w-xs py-3 bg-trade-blue text-white rounded-xl flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Join Telegram
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="analysis-section" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-hero-radial">
        {/* Background Trading Chart Mask/Placeholder */}
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative">
          <div className="text-center lg:text-left grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-trade-secondary border border-gray-700/50 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-trade-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-trade-green"></span>
                </span>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Trader Mahi Official • AI-Driven Sentiment: <span className="text-trade-green">Extremely Bullish</span></span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.05] mb-6 tracking-tighter text-white">
                Welcome To MT <br />
                <span className="text-trade-green">
                  Smart Calculator
                </span>
              </h1>
              
              <p className="text-text-muted text-lg lg:text-xl max-w-lg mb-8 leading-relaxed mx-auto lg:mx-0">
                Optimize your trading precision with AI-powered analytics and real-time risk management.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="https://t.me/TraderMahi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-5 bg-trade-green text-trade-bg font-bold rounded-lg hover:bg-[#00A364] transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-trade-green/20"
                >
                  Join Our Telegram Group
                  <Send size={20} />
                </a>
                <button 
                  onClick={scrollToCalculator}
                  className="px-8 py-5 border border-gray-700 hover:border-trade-green text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Calculator size={20} />
                  Try Smart Calculator
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="lg:col-span-5 relative hidden lg:block"
            >
              {/* Market Visualization - Geometric Palette */}
              <div className="bg-trade-secondary border border-gray-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700"></div>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="text-[10px] text-text-muted uppercase font-bold mb-1 tracking-wider">XAU / USD (Gold)</div>
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">2,342.15</div>
                  <div className="text-sm text-trade-green font-medium flex items-center gap-2">
                    <TrendingUp size={16} />
                    +1.12% Bullish Momentum
                  </div>
                </div>
                
                {/* Visual Chart Bars */}
                <div className="flex items-end gap-1 h-32 mb-6 opacity-80">
                  {[40, 55, 50, 75, 85, 70, 95, 100, 80, 95, 110].map((h, i) => (
                    <motion.div 
                      key={i} 
                      className={`flex-1 rounded-t-sm ${i === 2 || i === 8 ? 'bg-trade-red' : 'bg-trade-green'}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${h / 1.2}%` }}
                      transition={{ duration: 1, delay: 0.5 + (i * 0.05) }}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-trade-bg rounded-lg border border-gray-800">
                    <div className="text-[10px] text-text-muted uppercase font-bold mb-1">AI Prediction</div>
                    <div className="text-sm font-bold text-trade-green">BUY STRONG</div>
                  </div>
                  <div className="p-3 bg-trade-bg rounded-lg border border-gray-800">
                    <div className="text-[10px] text-text-muted uppercase font-bold mb-1">Accuracy</div>
                    <div className="text-sm font-bold">92.4%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Live Analysis Section */}
      <section id="live-analysis" className="py-24 bg-trade-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-trade-green text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
                <Globe size={14} />
                Global Market Analysis
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter text-white">Live <span className="text-trade-green">Trading</span> Terminal</h2>
            </div>
            <div className="flex gap-4">
               <div className="px-4 py-2 bg-trade-secondary border border-trade-border rounded-lg text-xs font-bold text-trade-green flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-trade-green animate-pulse"></div>
                 BTC/USDT LIVE
               </div>
               <div className="px-4 py-2 bg-trade-secondary border border-trade-border rounded-lg text-xs font-bold text-text-muted flex items-center gap-2">
                 RSI: 62.4 (Neutral)
               </div>
            </div>
          </div>

          <div className="h-[600px] w-full rounded-2xl overflow-hidden border border-trade-border bg-trade-secondary shadow-2xl relative">
            <TradingViewWidget />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="py-24 bg-trade-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter text-white">Our Master <span className="text-trade-green">Services</span></h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              Precision tools designed to give you the competitive edge in every trade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Target size={32} />, 
                title: "Binary Options", 
                desc: "Calculate your trading profits with advanced analytics and compound interest logic.",
                color: "text-trade-green"
              },
              { 
                icon: <Zap size={32} />, 
                title: "Forex Trading", 
                desc: "Advanced trading calculations with AI-powered insights for professional risk management.",
                color: "text-trade-blue"
              },
              { 
                icon: <BarChart3 size={32} />, 
                title: "P/L Tracking", 
                desc: "Open Binary Sheet or Forex Sheet to track your daily trading results.",
                color: "text-white"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group p-8 bg-trade-secondary border border-gray-800 rounded-2xl hover:border-trade-green/30 transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-trade-bg rounded-xl flex items-center justify-center ${service.color} mb-8 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white uppercase tracking-tight">{service.title}</h3>
                <p className="text-text-muted mb-8 leading-relaxed text-sm">
                  {service.desc}
                </p>
                <button 
                  onClick={scrollToCalculator}
                  className="w-full py-3 bg-trade-bg border border-gray-700 hover:border-trade-green hover:text-trade-green text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 group/btn"
                >
                  Start Calculating
                  <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section id="testimonials" className="py-24 bg-trade-secondary/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter text-white">Success <span className="text-trade-green">Stories</span></h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              Hear from our global community of traders who have mastered the markets with Mahi's tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Alex Thompson", 
                role: "Forex Trader", 
                text: "Mahi's calculator changed my trading game! The risk management insights are unparalleled. I've seen a 40% increase in my win rate.",
                initials: "AT"
              },
              { 
                name: "Sarah Chen", 
                role: "Binary Specialist", 
                text: "The AI signals are surprisingly accurate. It's become an essential part of my morning routine. Professional and reliable services.",
                initials: "SC"
              },
              { 
                name: "Marcus Ortiz", 
                role: "Full-time Investor", 
                text: "Finally a tool that focuses on the math of trading. The P/L sheet is a masterpiece. 5 stars for the Trader Mahi team!",
                initials: "MO"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-trade-secondary border border-gray-800 rounded-2xl relative"
              >
                <Quote className="absolute top-6 right-6 text-gray-800 w-12 h-12 -z-0 opacity-50" />
                
                <div className="flex gap-1 mb-6 relative z-10">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="fill-trade-green text-trade-green" />
                  ))}
                </div>

                <p className="text-text-primary text-base leading-relaxed mb-8 italic relative z-10">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-trade-accent border border-gray-700 flex items-center justify-center text-trade-green font-bold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-white tracking-tight">{testimonial.name}</h4>
                    <p className="text-xs text-text-muted uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Portal */}
      <section id="membership" className="py-24 bg-hero-radial relative overflow-hidden border-y border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter text-white">VIP <span className="text-trade-blue">Access</span></h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              Unlock the full potential of Trader Mahi with an activation key. 
              Limited spots available for the current AI mentorship cycle.
            </p>
          </div>
          
          <ActivationPortal />
        </div>
      </section>

      {/* Newsletter / Lead Capture Block */}
      <section id="telegram-section" className="py-24 bg-hero-radial relative overflow-hidden border-t border-trade-border">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
            <div className="w-20 h-20 bg-trade-green/10 rounded-full flex items-center justify-center text-trade-green mx-auto mb-8">
              <Send size={32} />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tighter text-white">Join the <span className="text-trade-green">Elite</span> Circle</h2>
            <p className="text-text-muted text-lg mb-10 max-w-2xl mx-auto">
              Get exclusive trading signals, weekly market breakdowns, and AI tool updates delivered directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 bg-trade-secondary border border-gray-800 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-trade-green transition-all"
              />
              <button className="px-8 py-4 bg-trade-green text-trade-bg font-bold rounded-lg hover:bg-[#00A364] transition-all whitespace-nowrap">
                Subscribe Now
              </button>
            </form>
            <p className="mt-6 text-xs text-text-muted uppercase tracking-widest">No spam. Only high-value insights. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* Calculator Section Placeholder */}
      <section ref={calculatorRef} id="calculator-section" className="py-24 bg-trade-bg border-y border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter text-white">Smart <span className="text-trade-green">Calculator</span></h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              Our AI-powered engine calculates risk-to-reward ratios and winning probabilities in milliseconds.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
             <div id="smart-calculator-section" className="h-full">
                <SmartCalculator />
             </div>

             <div className="space-y-6">
                {[
                  { icon: <Calculator size={24} />, title: "Risk Management", desc: "Never blow your account again. Calculate precise lot sizes for every trade." },
                  { icon: <LineChart size={24} />, title: "Win Probability", desc: "AI-driven algorithms scan 50+ pairs to find the highest probability setups." },
                  { icon: <ShieldCheck size={24} />, title: "Secure & Fast", desc: "No data logging. Your strategies remain yours. Results delivered in ms." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 p-6 rounded-xl border border-transparent hover:border-trade-border hover:bg-trade-secondary/50 transition-all">
                    <div className="w-12 h-12 shrink-0 bg-trade-secondary rounded-lg flex items-center justify-center text-trade-green">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Signals Section */}
      <section id="signals-section" className="py-24 bg-hero-radial relative overflow-hidden border-t border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-trade-secondary border border-trade-border rounded-3xl p-8 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-trade-green/10 blur-[100px] rounded-full -mr-48 -mt-48"></div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
              <div className="max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-trade-green/10 border border-trade-green/20 rounded-full mb-6 text-trade-green text-[10px] font-bold uppercase tracking-widest">
                  <Zap size={14} />
                  Premium Signal Service
                </div>
                <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter text-white mb-6">Master the Markets with <span className="text-trade-green">Exclusive Signals</span></h2>
                <p className="text-text-muted text-lg lg:text-xl leading-relaxed mb-8">
                  Get access to high-probability binary and forex trading signals derived from our proprietary AI analysis. 
                  Real-time entry points, profit targets, and stop-loss levels provided by @TraderMahi.
                </p>
                
                <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10">
                   <div className="flex items-center gap-2 text-sm text-text-primary">
                     <div className="w-2 h-2 rounded-full bg-trade-green"></div>
                     85%+ Win Probability
                   </div>
                   <div className="flex items-center gap-2 text-sm text-text-primary">
                     <div className="w-2 h-2 rounded-full bg-trade-green"></div>
                     Sub-Second Alerts
                   </div>
                   <div className="flex items-center gap-2 text-sm text-text-primary">
                     <div className="w-2 h-2 rounded-full bg-trade-green"></div>
                     Risk Management Included
                   </div>
                </div>
              </div>

              <div className="w-full lg:w-auto">
                <div className="p-8 bg-trade-bg/50 backdrop-blur-xl border border-trade-border rounded-2xl text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-trade-blue/10 rounded-full flex items-center justify-center text-trade-blue mb-6 shadow-glow transition-transform duration-500 hover:scale-110">
                    <Send size={40} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Telegram Channel</h4>
                  <p className="text-text-muted text-sm mb-6">Free & VIP signals available now.</p>
                  <a 
                    href="https://t.me/TraderMahi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full px-8 py-4 bg-trade-blue text-white font-black rounded-xl hover:bg-trade-blue/80 transition-all flex items-center justify-center gap-3 shadow-lg shadow-trade-blue/20 transform hover:-translate-y-1 active:scale-95"
                  >
                    JOIN OFFICIAL TELEGRAM
                    <ArrowUpRight size={20} />
                  </a>
                  <p className="mt-4 text-[10px] text-text-muted uppercase tracking-widest font-bold">50k+ Happy Members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Ticker Strip */}
      <div className="h-20 bg-trade-strip border-b border-trade-border flex items-center overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex items-center gap-12 px-10 whitespace-nowrap"
        >
          {[
            { symbol: "BTC", price: "68,432.50", change: 2.48 },
            { symbol: "ETH", price: "3,541.20", change: -0.84 },
            { symbol: "GOLD", price: "2,342.15", change: 1.12 },
            { symbol: "GBP/USD", price: "1.2645", change: 0.15 },
            { symbol: "EUR/USD", price: "1.0872", change: -0.05 },
            { symbol: "SOL", price: "142.15", change: 5.12 },
            { symbol: "BTC", price: "68,432.50", change: 2.48 },
            { symbol: "ETH", price: "3,541.20", change: -0.84 },
          ].map((ticker, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="font-bold text-white tracking-widest uppercase">{ticker.symbol}</span>
              <span className="text-text-muted font-mono">{ticker.price}</span>
              <span className={`text-sm font-bold ${ticker.change > 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                {ticker.change > 0 ? '+' : ''}{ticker.change}%
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Social Proof */}
      <section className="py-20 bg-trade-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.4em] mb-12">Trusted by the Global Trading Community</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-black italic tracking-tighter">TRADINGVIEW</span>
            <span className="text-2xl font-black italic tracking-tighter">BINANCE</span>
            <span className="text-2xl font-black italic tracking-tighter">METATRADER</span>
            <span className="text-2xl font-black italic tracking-tighter">POCKET OPTION</span>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-trade-bg border-t border-trade-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter text-white">Common <span className="text-trade-green">Questions</span></h2>
            <p className="text-text-muted text-lg">Everything you need to know about Mahi's trading ecosystem.</p>
          </div>

          <div className="space-y-2">
            <FAQItem 
              question="Is the smart calculator free to use?" 
              answer="Yes, the basic version of our AI-powered smart calculator is free for all community members. Advanced features are available for our VIP students." 
            />
            <FAQItem 
              question="What pairs does the AI analyze?" 
              answer="Our engine currently scans over 50+ Major and Minor Forex pairs, as well as Gold (XAUUSD) and top Crypto assets like BTC and ETH." 
            />
            <FAQItem 
              question="Do I need previous experience to start?" 
              answer="Not at all. Trader Mahi's tools are designed for both beginners who need guidance and professionals looking for sub-second precision." 
            />
            <FAQItem 
              question="How can I join the Telegram group?" 
              answer="Simply click any 'Join Telegram' button on this page. It will redirect you to our official verified channel." 
            />
          </div>
        </div>
      </section>

      {/* Ownership & About Section */}
      <section className="py-24 bg-trade-bg relative overflow-hidden border-t border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-trade-green text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
                <ShieldCheck size={14} />
                Verified Expertise
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-6">MT Smart Calculator <br /><span className="text-trade-green">Owner: @TraderMahi</span></h2>
              <p className="text-text-muted text-lg leading-relaxed mb-8">
                Trader Mahi is a globally recognized analyst specializing in low-timeframe execution and geometric market analysis. 
                Our ecosystem provides you with the same institutional-grade tools used by top industry professionals.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <a href="https://youtube.com/@TraderMahi" target="_blank" className="p-6 bg-trade-secondary rounded-2xl border border-trade-border hover:border-trade-green/30 transition-all group">
                   <div className="w-10 h-10 bg-trade-red/10 rounded-lg flex items-center justify-center text-trade-red mb-4 group-hover:scale-110 transition-transform">
                     <Globe size={20} />
                   </div>
                   <h4 className="font-bold text-white mb-2">YouTube Channel</h4>
                   <p className="text-xs text-text-muted">Free masterclasses and daily market breakdowns.</p>
                </a>
                <a href="https://t.me/TraderMahi" target="_blank" className="p-6 bg-trade-secondary rounded-2xl border border-trade-border hover:border-trade-green/30 transition-all group">
                   <div className="w-10 h-10 bg-trade-blue/10 rounded-lg flex items-center justify-center text-trade-blue mb-4 group-hover:scale-110 transition-transform">
                     <Send size={20} />
                   </div>
                   <h4 className="font-bold text-white mb-2">Telegram Private</h4>
                   <p className="text-xs text-text-muted">Exclusive VIP signals and AI tool updates.</p>
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-video bg-trade-secondary rounded-2xl border border-trade-border overflow-hidden relative shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1611974717483-5828d078be1c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Trading Analysis"
                  className="w-full h-full object-cover opacity-50 transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-trade-bg to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-trade-bg font-bold">TM</div>
                    <div>
                      <h4 className="font-bold text-white">Trader Mahi</h4>
                      <p className="text-xs text-trade-green">Chief Strategy Officer</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-trade-green/10 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-trade-border bg-trade-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-trade-green rounded flex items-center justify-center">
                  <TrendingUp size={18} className="text-trade-bg" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white uppercase">MT<span className="text-trade-green">SMART</span></span>
              </div>
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center text-center md:text-left">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Support</span>
                  <a href="https://t.me/TraderMahi" className="text-sm text-white hover:text-trade-green transition-colors">Contact via Telegram</a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Global Community</span>
                  <span className="text-sm text-white">50,000+ Active Members</span>
                </div>
              </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-trade-border gap-6">
            <p className="text-text-muted text-[10px] font-medium tracking-wider uppercase">© 2026 MT Smart Calculator. All rights reserved.</p>
            <div className="flex gap-8 text-[10px] font-bold text-text-muted uppercase tracking-widest">
              <a href="#risk" className="hover:text-white transition-colors">Risk Warning</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="https://t.me/TraderMahi" className="hover:text-white transition-colors">Telegram</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Risk Disclaimer */}
      <section id="risk" className="py-12 bg-trade-bg border-t border-trade-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-trade-red mb-4 text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={14} />
            High Risk Warning
          </div>
          <p className="text-[10px] text-text-muted leading-relaxed uppercase tracking-wider">
            Trading binary options and forex involves significant risk and can result in the loss of your invested capital. 
            You should not invest money that you cannot afford to lose. Past performance is not indicative of future results. 
            Trader Mahi provides educational tools and analytics; we are not financial advisors. 
            Please ensure you fully understand the risks involved before trading.
          </p>
        </div>
      </section>
    </div>
  );
}

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-trade-border">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-trade-green transition-colors"
      >
        <span className="text-lg font-bold text-white tracking-tight">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="text-trade-green"
        >
          <X size={20} className={isOpen ? "" : "rotate-45"} />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-text-muted text-sm leading-relaxed">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

