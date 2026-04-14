import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Cpu, 
  Shield, 
  Zap, 
  TrendingUp, 
  Users, 
  DollarSign,
  Globe,
  Layers,
  Smartphone,
  Cloud,
  ArrowRight,
  Target,
  FileText,
  Activity,
  CheckCircle2,
  Clock,
  Award,
  ExternalLink,
  MousePointer2,
  Rocket,
  Car,
  Factory,
  AppWindow
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Types ---

interface SlideProps {
  isActive: boolean;
}

// --- Components ---

const SlideContainer = ({ children, isActive }: { children: React.ReactNode; isActive: boolean }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: isActive ? 1 : 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className={cn(
      "absolute inset-0 flex flex-col justify-center items-center p-6 md:p-12 bg-[#050505] text-white overflow-hidden",
      !isActive && "pointer-events-none"
    )}
  >
    <div className="w-full max-w-[1400px] max-h-[85vh] flex flex-col items-center justify-center relative">
      {children}
    </div>
  </motion.div>
);

const HugeHeading = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.h2 
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
    className={cn(
      "text-[clamp(2.5rem,6vw,5rem)] font-display font-black tracking-tighter uppercase leading-[0.9] text-center",
      className
    )}
  >
    {children}
  </motion.h2>
);

const Subtitle = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.p 
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.4, duration: 0.8 }}
    className={cn("text-lg md:text-2xl font-light text-white/60 tracking-tight mt-6 text-center max-w-3xl", className)}
  >
    {children}
  </motion.p>
);

const Source = ({ children }: { children: React.ReactNode }) => (
  <div className="absolute -bottom-10 left-0 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-black text-white/20">
    <FileText size={12} />
    {children}
  </div>
);

const Accent = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("text-blue-500", className)}>{children}</span>
);

const BamCard = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number; key?: React.Key }) => (
  <motion.div
    initial={{ scale: 0.95, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay, duration: 0.6, ease: "easeOut" }}
    className={cn("bg-white/5 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl", className)}
  >
    {children}
  </motion.div>
);

// --- Slides ---

const TitleSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative"
    >
      <div className="absolute -inset-32 bg-blue-600/20 blur-[120px] rounded-full" />
      <HugeHeading className="text-[12vw]">Sly<Accent>OS</Accent></HugeHeading>
    </motion.div>
    <Subtitle className="text-xl md:text-3xl">The Intelligent Layer for Local AI Inference</Subtitle>
    <div className="mt-12 flex items-center gap-8 opacity-30">
      <div className="h-px w-16 bg-white" />
      <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em]">AI Investment Summit • 2026</span>
      <div className="h-px w-16 bg-white" />
    </div>
  </SlideContainer>
);

const ProblemSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <div className="relative w-full max-w-5xl flex flex-col items-center">
      <HugeHeading>Cloud AI is <br /> <Accent>Killing</Accent> Margins</HugeHeading>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12 w-full">
        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <DollarSign className="text-red-500" size={28} />
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black mb-1">$164M <span className="text-sm font-normal opacity-40 text-red-500 uppercase tracking-widest">Liability</span></div>
              <p className="text-white/40 text-lg leading-relaxed">Annual cloud fees for Duolingo at just 10% AI engagement.</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shrink-0">
              <Zap className="text-yellow-500" size={28} />
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black mb-1">600ms+ <span className="text-sm font-normal opacity-40 text-yellow-500 uppercase tracking-widest">Lag</span></div>
              <p className="text-white/40 text-lg leading-relaxed">Network round-trips destroy real-time agents.</p>
            </div>
          </div>
        </div>
        <BamCard className="flex flex-col justify-center border-red-500/20 bg-red-500/5 p-8">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-4 flex items-center gap-3">
            <Activity size={16} /> Margin Destruction
          </div>
          <div className="text-[6rem] font-black leading-none mb-2">71.9%</div>
          <p className="text-white/40 text-xl">Gross margin drop in Q3 2024.</p>
        </BamCard>
      </div>
      <Source>Source: Duolingo Q3 2024 10-K Filing</Source>
    </div>
  </SlideContainer>
);

const TeamSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <HugeHeading>The <Accent>Team</Accent></HugeHeading>
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full max-w-6xl">
      {[
        { name: "Emil S.", role: "CEO", bio: "Stanford Ignite / MBA", color: "bg-blue-600" },
        { name: "Vishnu S.", role: "CTO", bio: "6x Hackathon Winner", color: "bg-purple-600" },
        { name: "Rahul M.", role: "COO", bio: "Ex-Micron / M.S. EE", color: "bg-emerald-600" },
        { name: "Anna A.", role: "CMO", bio: "500 Global / GTM", color: "bg-orange-600" },
        { name: "Anna G.", role: "Advisor", bio: "CEO, Perx / Top 100 Women", color: "bg-pink-600" }
      ].map((m, i) => (
        <motion.div 
          key={m.name}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + (i * 0.1) }}
          className="group relative p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all overflow-hidden"
        >
          <div className={cn("absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20", m.color)} />
          <div className="relative z-10">
            <div className="text-3xl font-black mb-1">{m.name}</div>
            <div className="text-blue-500 text-xs font-black uppercase tracking-[0.4em] mb-4">{m.role}</div>
            <p className="text-white/40 text-base font-medium leading-relaxed">{m.bio}</p>
          </div>
        </motion.div>
      ))}
    </div>
    <div className="mt-12 text-2xl font-light text-blue-400 italic text-center max-w-3xl">
      "We have the <span className="font-black uppercase tracking-widest underline decoration-2 underline-offset-4">Drive</span>—not just the want."
    </div>
  </SlideContainer>
);

const SolutionSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <HugeHeading>SlyOS <Accent>Decision</Accent> Engine</HugeHeading>
    <div className="relative w-full max-w-5xl mt-12 h-[300px] flex items-center justify-between">
      {/* App Provider */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="z-10 p-6 bg-white text-black rounded-xl font-black text-xl uppercase tracking-widest shadow-[0_0_40px_rgba(255,255,255,0.1)]"
      >
        App Provider
      </motion.div>

      {/* Connection Lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 800 400">
          <motion.path 
            d="M 200 200 L 400 200" 
            stroke="white" 
            strokeWidth="2" 
            strokeDasharray="6,6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
          <motion.path 
            d="M 400 200 L 600 120" 
            stroke="#3b82f6" 
            strokeWidth="4" 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />
          <motion.path 
            d="M 400 200 L 600 280" 
            stroke="#ef4444" 
            strokeWidth="4" 
            strokeDasharray="6,6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1, duration: 1 }}
          />
        </svg>
      </div>

      {/* Decision Engine */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="z-20 w-32 h-32 rounded-full bg-blue-600 flex items-center justify-center text-center p-4 shadow-[0_0_50px_rgba(37,99,235,0.3)] border-2 border-white"
      >
        <div className="font-black text-base uppercase leading-tight">SlyOS Engine</div>
      </motion.div>

      {/* Outputs */}
      <div className="flex flex-col gap-16">
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="p-5 bg-blue-600/20 border-2 border-blue-500 rounded-xl"
        >
          <div className="text-2xl font-black text-blue-500">90% LOCAL</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">On-Device NPU</div>
        </motion.div>
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="p-5 bg-red-500/10 border-2 border-red-500/20 rounded-xl opacity-40"
        >
          <div className="text-2xl font-black text-red-500">10% CLOUD</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Complex Fallback</div>
        </motion.div>
      </div>
    </div>
    <Subtitle className="mt-12 text-xl">90% Fee Reduction. Sub-100ms Response.</Subtitle>
  </SlideContainer>
);

const TractionSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <HugeHeading>BAM! <Accent>Traction</Accent></HugeHeading>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8 w-full max-w-5xl">
      <div className="grid grid-rows-2 gap-6">
        <BamCard className="border-blue-500/30 bg-blue-500/5 flex flex-col justify-center min-h-[180px] p-8">
          <div className="text-sm font-black uppercase tracking-[0.4em] text-blue-500 mb-4 flex items-center gap-3">
            <Users size={18} /> Market Pull
          </div>
          <div className="text-[5rem] font-black leading-none mb-1 tracking-tighter">3,000+</div>
          <p className="text-white/60 text-sm font-bold uppercase tracking-widest">On the Waitlist</p>
        </BamCard>
        <BamCard className="flex items-center gap-6 p-6 min-h-[180px]">
          <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
            <Award className="text-blue-500" size={32} />
          </div>
          <div>
            <div className="text-xl font-black mb-1">TiE SoCal Winner</div>
            <div className="text-sm text-white/40 uppercase tracking-[0.3em] font-bold">"Best Innovation" Prize</div>
          </div>
        </BamCard>
      </div>
      <div className="grid grid-rows-2 gap-6">
        <BamCard className="border-emerald-500/30 bg-emerald-500/5 flex flex-col justify-center min-h-[180px] p-8">
          <div className="text-sm font-black uppercase tracking-[0.4em] text-emerald-500 mb-4 flex items-center gap-3">
            <CheckCircle2 size={18} /> Signed Partners
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {["UR Medical", "Schlumberger", "KeyVault", "Wipro"].map(tag => (
              <div key={tag} className="text-base font-black flex items-center gap-2 text-emerald-400">
                <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                {tag}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-black text-yellow-500 uppercase tracking-widest">
              <span className="opacity-40">Pending:</span>
              <span>SpaceX</span>
              <span>Rivian</span>
              <span>LinkedIn</span>
              <span>Aramco</span>
              <span>NewOrbit</span>
            </div>
          </div>
        </BamCard>
        <a 
          href="https://zenodo.org/records/19207086" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block h-full"
        >
          <BamCard className="hover:bg-white/10 transition-all group p-8 flex flex-col justify-center h-full min-h-[180px]">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm font-black uppercase tracking-[0.4em] text-blue-500 mb-3">Research Validation</div>
                <div className="text-4xl font-black mb-1 tracking-tight">~1,000 Views</div>
                <p className="text-white/40 text-sm">Peer-Reviewed Paper on Zenodo</p>
              </div>
              <ExternalLink className="text-white/20 group-hover:text-blue-500 transition-colors" size={20} />
            </div>
          </BamCard>
        </a>
      </div>
    </div>
  </SlideContainer>
);

const MarketSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <HugeHeading className="mb-4">Bottom-Up <Accent>Expansion</Accent></HugeHeading>
    <div className="grid grid-cols-3 gap-4 w-full max-w-5xl">
      {[
        { 
          title: "Health", 
          size: "152B$",
          items: [
            { name: "UR Medical", status: "signed" },
            { name: "Mayo Clinic", status: "example" },
            { name: "Pfizer", status: "example" }
          ], 
          color: "text-emerald-500" 
        },
        { 
          title: "B2C", 
          size: "118B$",
          items: [
            { name: "KeyVault", status: "signed" },
            { name: "LinkedIn", status: "pending" },
            { name: "Duolingo", status: "example" }
          ], 
          color: "text-blue-500" 
        },
        { 
          title: "Automotive", 
          size: "104B$",
          items: [
            { name: "Tesla", status: "signed" },
            { name: "Rivian", status: "pending" },
            { name: "Ford", status: "example" }
          ], 
          color: "text-blue-400" 
        },
        { 
          title: "Industrial", 
          size: "94B$",
          items: [
            { name: "Schlumberger", status: "signed" },
            { name: "Aramco", status: "pending" },
            { name: "Honeywell", status: "example" }
          ], 
          color: "text-orange-500" 
        },
        { 
          title: "Space", 
          size: "82B$",
          items: [
            { name: "SpaceX", status: "pending" },
            { name: "NewOrbit", status: "pending" },
            { name: "Blue Origin", status: "example" }
          ], 
          color: "text-purple-500" 
        },
        { 
          title: "AI Companies", 
          size: "210B$",
          items: [
            { name: "Inflection", status: "pending" },
            { name: "OpenAI", status: "example" },
            { name: "Anthropic", status: "example" }
          ], 
          color: "text-pink-500" 
        }
      ].map((industry, i) => (
        <BamCard key={industry.title} delay={0.4 + (i * 0.05)} className="p-5 flex flex-col items-center text-center rounded-[1.5rem] border-white/5">
          <div className="text-sm font-black uppercase tracking-[0.3em] text-white/40 mb-2">{industry.title}</div>
          <div className={cn("text-3xl font-black tracking-tighter mb-4", industry.color)}>{industry.size}</div>
          <div className="space-y-2 w-full">
            {industry.items.map(item => (
              <div 
                key={item.name} 
                className={cn(
                  "text-[11px] font-bold uppercase tracking-widest py-1.5 rounded-lg border",
                  item.status === "signed" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
                  item.status === "pending" ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-500" :
                  "bg-white/5 border-transparent text-white/20"
                )}
              >
                {item.name}
              </div>
            ))}
          </div>
        </BamCard>
      ))}
    </div>
    <div className="mt-8 px-8 py-3 bg-blue-500/5 border border-blue-500/20 rounded-2xl text-center">
      <p className="text-xl font-light text-white/60 italic">
        "First company to ever deploy an AI locally... <span className="text-blue-500 font-black uppercase tracking-widest not-italic">ON A TESLA!</span>"
      </p>
    </div>
  </SlideContainer>
);

const AskSlide = ({ isActive }: SlideProps) => (
  <SlideContainer isActive={isActive}>
    <HugeHeading><Accent>$3.0M</Accent> <br /> Pre-Seed</HugeHeading>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 w-full max-w-4xl">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-base font-black uppercase tracking-widest opacity-40">
            <span>R&D / Engineering</span>
            <span>80%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="h-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-base font-black uppercase tracking-widest opacity-40">
            <span>GTM / Operations</span>
            <span>20%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "20%" }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className="h-full bg-white"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center lg:items-end text-center lg:text-right">
        <div className="text-2xl font-black mb-2">Join the Round</div>
        <div className="text-blue-500 font-black tracking-tighter text-2xl mb-4">support@belto.world</div>
        <div className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-base font-black uppercase tracking-[0.5em]">belto.world</div>
      </div>
    </div>
  </SlideContainer>
);

// --- Main App ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides: React.FC<SlideProps>[] = [
    TitleSlide,
    ProblemSlide,
    TeamSlide,
    SolutionSlide,
    TractionSlide,
    MarketSlide,
    AskSlide
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center font-sans selection:bg-blue-600 selection:text-white overflow-hidden">
      <div className="relative w-full h-full max-w-[1920px] max-h-[1080px] overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((SlideComponent, index) => (
            index === currentSlide && <SlideComponent key={index} isActive={true} />
          ))}
        </AnimatePresence>

        {/* BAM Navigation */}
        <div className="absolute bottom-10 right-10 flex items-center gap-8 z-50">
          <div className="text-white/20 font-black text-xl tracking-[0.4em]">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white/40 hover:text-white hover:border-white/40"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white/40 hover:text-white hover:border-white/40"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute top-0 left-0 h-1.5 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.8)] transition-all duration-700 z-50" 
             style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} />
      </div>
    </div>
  );
}
