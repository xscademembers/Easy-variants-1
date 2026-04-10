import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { 
  Layers, Zap, Clock, CheckCircle2, XCircle, ArrowRight, Play, 
  Database, ImageIcon, Settings, Cpu, Globe, Shield, Monitor, 
  FileSpreadsheet, Type, Maximize, AlertTriangle, ChevronRight,
  Box, Workflow, Command, Palette, FileJson
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <motion.nav 
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-panel border-b-0 border-white/5"
  >
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center">
        <Layers className="w-5 h-5 text-white" />
      </div>
      <span className="font-display font-bold text-xl tracking-tight">EasyVariants</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
      <a href="#features" className="hover:text-white transition-colors">Features</a>
      <a href="#workflow" className="hover:text-white transition-colors">Workflow</a>
      <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
      <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
    </div>
    <div className="flex items-center gap-4">
      <button className="hidden md:block text-sm font-medium text-zinc-300 hover:text-white transition-colors">
        Log in
      </button>
      <button className="px-4 py-2 rounded-full bg-white text-black font-medium text-sm hover:bg-zinc-200 transition-colors flex items-center gap-2">
        Book Demo <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </motion.nav>
);

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const [activeIndex, setActiveIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 5);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const teams = [
    { team: "Lakers", color: "bg-yellow-500" },
    { team: "Bulls", color: "bg-red-500" },
    { team: "Celtics", color: "bg-green-500" },
    { team: "Warriors", color: "bg-blue-500" },
    { team: "Heat", color: "bg-orange-500" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden" style={{ perspective: 1200 }}>
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[100px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-medium text-brand-cyan mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
          </span>
          EasyVariants 2.0 is now live
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter max-w-5xl leading-[1.1]"
        >
          Generate 30+ Team Variants in <span className="text-gradient">Seconds, Not Hours</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 text-lg md:text-xl text-zinc-400 max-w-3xl font-light leading-relaxed"
        >
          EasyVariants is an enterprise Adobe Illustrator plug-in that transforms static tech pack artwork into fully automated team-based product variants using smart templates, PLM colorways, and dynamic variable mapping.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            Book Enterprise Demo <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 rounded-full glass-panel glass-panel-hover text-white font-semibold transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            <Play className="w-5 h-5" /> Watch Workflow
          </button>
        </motion.div>

        {/* 3D Workflow Pipeline Visual */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="mt-24 w-full max-w-6xl relative cursor-crosshair"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-blue/5 to-transparent blur-3xl" style={{ transform: "translateZ(-50px)" }} />
          <div className="glass-panel rounded-2xl p-4 md:p-8 relative overflow-hidden border-white/10" style={{ transform: "translateZ(0px)", transformStyle: "preserve-3d" }}>
            {/* Animated Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 py-12" style={{ transformStyle: "preserve-3d" }}>
              {/* Input Nodes */}
              <div className="flex flex-col gap-6 w-full md:w-1/4" style={{ transform: "translateZ(30px)" }}>
                <PipelineNode icon={FileSpreadsheet} title="PLM Colorways" delay={0} active={activeIndex % 2 === 0} />
                <PipelineNode icon={Database} title="Team Assets" delay={0.2} active={activeIndex % 2 === 1} />
                <PipelineNode icon={Type} title="Template Variables" delay={0.4} active={true} />
              </div>

              {/* Engine Node */}
              <div className="w-full md:w-1/3 flex justify-center relative" style={{ transform: "translateZ(60px)" }}>
                {/* Connecting Lines (Desktop) */}
                <svg className="absolute hidden md:block w-full h-full -left-1/2 top-0 -z-10" style={{ overflow: 'visible' }}>
                  <motion.path 
                    d="M 0 40 C 100 40, 100 150, 200 150" 
                    fill="none" stroke="url(#grad1)" strokeWidth="2" 
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity }}
                  />
                  {/* Data particles */}
                  <motion.circle r="3" fill="#a855f7" filter="blur(1px)">
                    <motion.animateMotion dur="2s" repeatCount="indefinite" path="M 0 40 C 100 40, 100 150, 200 150" />
                  </motion.circle>

                  <motion.path 
                    d="M 0 150 C 100 150, 100 150, 200 150" 
                    fill="none" stroke="url(#grad1)" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                  />
                  <motion.circle r="3" fill="#06b6d4" filter="blur(1px)">
                    <motion.animateMotion dur="2s" begin="0.5s" repeatCount="indefinite" path="M 0 150 C 100 150, 100 150, 200 150" />
                  </motion.circle>

                  <motion.path 
                    d="M 0 260 C 100 260, 100 150, 200 150" 
                    fill="none" stroke="url(#grad1)" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1, repeat: Infinity }}
                  />
                  <motion.circle r="3" fill="#3b82f6" filter="blur(1px)">
                    <motion.animateMotion dur="2s" begin="1s" repeatCount="indefinite" path="M 0 260 C 100 260, 100 150, 200 150" />
                  </motion.circle>

                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                      <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

                <motion.div 
                  animate={{ 
                    boxShadow: ['0 0 0 0 rgba(168,85,247,0)', '0 0 40px 10px rgba(168,85,247,0.3)', '0 0 0 0 rgba(168,85,247,0)'],
                    borderColor: ['rgba(255,255,255,0.2)', 'rgba(168,85,247,0.5)', 'rgba(255,255,255,0.2)']
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="w-48 h-48 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-white/20 flex flex-col items-center justify-center relative z-10 shadow-2xl backdrop-blur-xl"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-2xl border border-dashed border-white/10"
                  />
                  <Cpu className="w-12 h-12 text-brand-purple mb-4" />
                  <span className="font-display font-bold text-lg">EasyVariants</span>
                  <span className="text-xs text-brand-cyan mt-1">Processing...</span>
                </motion.div>

                {/* Connecting Lines Out (Desktop) */}
                <svg className="absolute hidden md:block w-full h-full -right-1/2 top-0 -z-10" style={{ overflow: 'visible' }}>
                  <motion.path 
                    d="M 100 150 C 200 150, 200 40, 300 40" 
                    fill="none" stroke="url(#grad2)" strokeWidth="2" strokeDasharray="4 4"
                    animate={{ strokeDashoffset: -20 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.circle r="3" fill="#06b6d4" filter="blur(1px)">
                    <motion.animateMotion dur="1.5s" repeatCount="indefinite" path="M 100 150 C 200 150, 200 40, 300 40" />
                  </motion.circle>

                  <motion.path 
                    d="M 100 150 C 200 150, 200 150, 300 150" 
                    fill="none" stroke="url(#grad2)" strokeWidth="2" strokeDasharray="4 4"
                    animate={{ strokeDashoffset: -20 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.circle r="3" fill="#3b82f6" filter="blur(1px)">
                    <motion.animateMotion dur="1.5s" begin="0.5s" repeatCount="indefinite" path="M 100 150 C 200 150, 200 150, 300 150" />
                  </motion.circle>

                  <motion.path 
                    d="M 100 150 C 200 150, 200 260, 300 260" 
                    fill="none" stroke="url(#grad2)" strokeWidth="2" strokeDasharray="4 4"
                    animate={{ strokeDashoffset: -20 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.circle r="3" fill="#a855f7" filter="blur(1px)">
                    <motion.animateMotion dur="1.5s" begin="1s" repeatCount="indefinite" path="M 100 150 C 200 150, 200 260, 300 260" />
                  </motion.circle>

                  <defs>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Output Nodes */}
              <div className="flex flex-col gap-4 w-full md:w-1/4" style={{ transform: "translateZ(40px)" }}>
                <OutputVariant team={teams[activeIndex].team} color={teams[activeIndex].color} delay={0} />
                <OutputVariant team={teams[(activeIndex + 1) % 5].team} color={teams[(activeIndex + 1) % 5].color} delay={0.1} />
                <OutputVariant team={teams[(activeIndex + 2) % 5].team} color={teams[(activeIndex + 2) % 5].color} delay={0.2} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const PipelineNode = ({ icon: Icon, title, delay, active }: { icon: any, title: string, delay: number, active?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 0.8 + delay }}
    className={`glass-panel p-4 rounded-xl flex items-center gap-4 border-white/10 transition-colors duration-500 ${active ? 'bg-white/[0.06] border-brand-purple/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]' : ''}`}
  >
    <div className={`p-2 rounded-lg transition-colors duration-500 ${active ? 'bg-brand-purple/20' : 'bg-white/5'}`}>
      <Icon className={`w-5 h-5 transition-colors duration-500 ${active ? 'text-brand-purple' : 'text-zinc-300'}`} />
    </div>
    <span className="text-sm font-medium text-zinc-200">{title}</span>
  </motion.div>
);

const OutputVariant = ({ team, color, delay }: { team: string, color: string, delay: number }) => (
  <motion.div 
    key={team} // Force re-render/animation on team change
    initial={{ opacity: 0, scale: 0.9, x: -20 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    className="glass-panel p-3 rounded-xl flex items-center gap-3 border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent relative overflow-hidden"
  >
    <motion.div 
      initial={{ left: '-100%' }}
      animate={{ left: '100%' }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
    />
    <div className={`w-8 h-8 rounded-md ${color} flex items-center justify-center shadow-lg relative z-10`}>
      <Box className="w-4 h-4 text-white/80" />
    </div>
    <div className="flex flex-col relative z-10">
      <span className="text-xs font-bold text-white">{team} Tech Pack</span>
      <span className="text-[10px] text-brand-cyan">Generated in 0.2s</span>
    </div>
  </motion.div>
);

const ProblemSection = () => {
  return (
    <section className="py-32 relative border-t border-white/5 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The Enterprise Design Bottleneck</h2>
          <p className="text-zinc-400 text-lg">Manual variant creation is slow, error-prone, and drains creative resources. See how EasyVariants changes the paradigm.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Traditional */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-2xl p-8 border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 to-transparent" />
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-200">Traditional Workflow</h3>
            </div>
            
            <ul className="space-y-4">
              {[
                "Repetitive copy-paste across files",
                "Manual logo placements & scaling",
                "High risk of PMS color mistakes",
                "Inconsistent branding across teams",
                "Production delays due to manual QA"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-400 text-sm">
                  <XCircle className="w-5 h-5 text-red-500/50 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* EasyVariants */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel rounded-2xl p-8 border-brand-cyan/30 relative overflow-hidden bg-brand-blue/5"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-brand-cyan" />
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-cyan" />
              </div>
              <h3 className="text-xl font-semibold text-white">EasyVariants Workflow</h3>
            </div>
            
            <ul className="space-y-4">
              {[
                "Automated generation from one template",
                "Smart placement zones auto-scale logos",
                "Direct PLM colorway integration",
                "100% brand consistency guaranteed",
                "Instant output ready for production"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-300 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Upload PLM Colorways", desc: "Import your Excel or CSV data directly into the plugin.", icon: FileSpreadsheet },
    { num: "02", title: "Load Illustrator Template", desc: "Open your master tech pack with predefined smart zones.", icon: Palette },
    { num: "03", title: "Map Dynamic Variables", desc: "Link colors, logos, and text to your PLM data columns.", icon: Workflow },
    { num: "04", title: "Generate Variants Instantly", desc: "Click generate and watch Illustrator build 30+ files in seconds.", icon: Zap },
  ];

  return (
    <section id="workflow" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">How It Works</h2>
          <p className="text-zinc-400 text-lg">A seamless 4-step process integrated directly inside Adobe Illustrator.</p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/50 via-brand-purple/50 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${index % 2 === 1 ? 'md:text-left' : 'md:text-right'}`}>
                  <div className="text-brand-purple font-mono text-sm font-bold mb-2">STEP {step.num}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-zinc-400">{step.desc}</p>
                </div>

                {/* Center Node */}
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full glass-panel border-brand-purple/50 flex items-center justify-center md:-translate-x-1/2 z-10 bg-zinc-950">
                  <step.icon className="w-6 h-6 text-brand-purple" />
                </div>

                {/* UI Mockup */}
                <div className="w-full md:w-1/2 pl-16 md:pl-0">
                  <div className="glass-panel rounded-xl p-1 border-white/10 bg-zinc-900/50 overflow-hidden shadow-2xl">
                    <div className="h-6 bg-zinc-800/50 border-b border-white/5 flex items-center px-3 gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <div className="p-6 h-48 flex items-center justify-center relative overflow-hidden">
                      {/* Abstract representation of the step */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0,transparent_70%)]" />
                      <div className="w-full h-full border border-dashed border-white/10 rounded-lg flex items-center justify-center text-zinc-600 font-mono text-xs">
                        UI Visualization {step.num}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { 
      title: "Smart Placement Zones", 
      desc: "Define areas where logos auto-scale and align perfectly every time.", 
      icon: Maximize, 
      colSpan: "md:col-span-2",
      glowColor: "rgba(6,182,212,0.2)",
      iconColor: "group-hover:text-brand-cyan",
      preview: () => (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-48 h-32 border-2 border-dashed border-brand-cyan/30 rounded-xl relative flex items-center justify-center bg-brand-cyan/5">
            <motion.div 
              animate={{ width: ['30%', '80%', '50%'], height: ['30%', '60%', '80%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="bg-brand-cyan/20 border border-brand-cyan/50 rounded-lg flex items-center justify-center overflow-hidden"
            >
              <ImageIcon className="w-6 h-6 text-brand-cyan" />
            </motion.div>
            <div className="absolute top-2 left-2 text-[10px] font-mono text-brand-cyan">ZONE_FRONT_CHEST</div>
          </div>
        </div>
      )
    },
    { 
      title: "Dynamic Color Blocks", 
      desc: "Map vector paths to PLM color codes instantly.", 
      icon: Palette, 
      colSpan: "md:col-span-1",
      glowColor: "rgba(168,85,247,0.2)",
      iconColor: "group-hover:text-brand-purple",
      preview: () => (
        <div className="w-full h-full flex items-center justify-center gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-[10px] font-mono text-zinc-500">PLM_COLOR</div>
            <motion.div animate={{ color: ['#ef4444', '#3b82f6', '#22c55e'] }} transition={{ duration: 3, repeat: Infinity }} className="font-mono text-sm font-bold">#HEX</motion.div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-600" />
          <motion.div animate={{ backgroundColor: ['#ef4444', '#3b82f6', '#22c55e'] }} transition={{ duration: 3, repeat: Infinity }} className="w-16 h-16 rounded-2xl shadow-lg border border-white/10" />
        </div>
      )
    },
    { 
      title: "Team-Level Overrides", 
      desc: "Handle edge cases without breaking the master template.", 
      icon: Settings, 
      colSpan: "md:col-span-1",
      glowColor: "rgba(249,115,22,0.2)",
      iconColor: "group-hover:text-brand-orange",
      preview: () => (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
          {['Lakers (Default)', 'Bulls (Override)', 'Celtics (Default)'].map((team, i) => (
            <div key={i} className={`w-48 px-3 py-2 rounded-lg text-xs font-mono flex justify-between items-center ${i === 1 ? 'bg-brand-orange/20 border border-brand-orange/50 text-brand-orange' : 'bg-white/5 border border-white/5 text-zinc-500'}`}>
              <span>{team.split(' ')[0]}</span>
              {i === 1 && <Settings className="w-3 h-3 animate-[spin_3s_linear_infinite]" />}
            </div>
          ))}
        </div>
      )
    },
    { 
      title: "Central Logo Repository", 
      desc: "Connect directly to your DAM or local asset folders.", 
      icon: Database, 
      colSpan: "md:col-span-2",
      glowColor: "rgba(59,130,246,0.2)",
      iconColor: "group-hover:text-brand-blue",
      preview: () => (
        <div className="w-full h-full flex items-center justify-center gap-6">
          <div className="w-14 h-14 rounded-xl bg-brand-blue/20 border border-brand-blue/50 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Database className="w-6 h-6 text-brand-blue" />
          </div>
          <div className="flex flex-col gap-3">
            <motion.div animate={{ width: ['0%', '100%', '0%'] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="h-px bg-gradient-to-r from-brand-blue to-transparent w-20" />
            <motion.div animate={{ width: ['0%', '100%', '0%'] }} transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "easeInOut" }} className="h-px bg-gradient-to-r from-brand-blue to-transparent w-20" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"><ImageIcon className="w-4 h-4 text-zinc-400" /></div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"><ImageIcon className="w-4 h-4 text-zinc-400" /></div>
          </div>
        </div>
      )
    },
    { 
      title: "Embroidery PMS Extraction", 
      desc: "Auto-generate thread color callouts for production.", 
      icon: FileJson, 
      colSpan: "md:col-span-1",
      glowColor: "rgba(168,85,247,0.2)",
      iconColor: "group-hover:text-brand-purple",
      preview: () => (
        <div className="w-full h-full flex items-center justify-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-dashed border-brand-purple/50 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-brand-purple shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-mono">THREAD</span>
            <span className="text-sm font-bold text-brand-purple font-mono">PMS 266 C</span>
          </div>
        </div>
      )
    },
    { 
      title: "Missing Asset Detection", 
      desc: "Pre-flight checks prevent broken renders before they start.", 
      icon: AlertTriangle, 
      colSpan: "md:col-span-2",
      glowColor: "rgba(239,68,68,0.2)",
      iconColor: "group-hover:text-red-500",
      preview: () => (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-40 h-28 bg-white/5 border border-white/10 rounded-lg relative overflow-hidden flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 border border-dashed border-red-500/50 rounded flex items-center justify-center bg-red-500/10">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-[10px] text-red-400 font-mono">LOGO_MISSING.AI</span>
            {/* Scanning line */}
            <motion.div 
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"
            />
          </div>
        </div>
      )
    },
  ];

  return (
    <section id="features" className="py-32 relative bg-zinc-950/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Enterprise-Grade Capabilities</h2>
          <p className="text-zinc-400 text-lg max-w-2xl">Built specifically for the complex needs of sports licensing and apparel manufacturing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, boxShadow: `0 20px 40px -10px ${f.glowColor}` }}
              className={`glass-panel rounded-2xl p-8 group relative overflow-hidden flex flex-col h-[400px] border-white/5 hover:border-white/20 transition-all duration-500 ${f.colSpan}`}
            >
              {/* Background gradient glow on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${f.glowColor.replace('0.2', '1')}, transparent 70%)` }}
              />
              
              <div className="relative z-10 flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 transition-colors duration-500 group-hover:bg-white/10`}>
                  <f.icon className={`w-6 h-6 text-zinc-300 transition-colors duration-500 ${f.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>

              {/* Mini Workflow Preview */}
              <div className="mt-6 flex-grow relative">
                <div className="absolute inset-0 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out flex items-center justify-center">
                  {f.preview()}
                </div>
                {/* Faded large icon in background (default state) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-0 transition-opacity duration-500">
                  <f.icon className="w-32 h-32" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Impact = () => {
  const stats = [
    { value: "10X", label: "Faster Production" },
    { value: "95%", label: "Less Manual Errors" },
    { value: "70%", label: "Lower Design Hours" },
    { value: "3X", label: "Faster Time-to-Market" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-blue/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
          {stats.map((stat, i) => (
            <div key={i} className={`text-center ${i === 0 ? 'border-l-0' : ''} pl-8`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, delay: i * 0.1 }}
                className="text-4xl md:text-6xl font-display font-bold text-gradient mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-sm md:text-base font-medium text-zinc-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UseCases = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Sports Headwear", "Apparel Licensing", "Team Merchandise", "Large Season Rollouts"];

  return (
    <section id="use-cases" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Built for Scale</h2>
          <p className="text-zinc-400 text-lg">Whether you're producing 50 caps or 5,000 jerseys, EasyVariants adapts to your workflow.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === i 
                  ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                  : 'glass-panel text-zinc-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="glass-panel rounded-3xl p-8 md:p-16 border-white/10 min-h-[400px] flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/10 to-transparent" />
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.3 }}
               className="relative z-10 text-center"
             >
               <h3 className="text-3xl font-bold text-white mb-4">{tabs[activeTab]} Workflow</h3>
               <p className="text-zinc-400 max-w-xl mx-auto">
                 Visualize how EasyVariants accelerates production for {tabs[activeTab].toLowerCase()} by automating repetitive design tasks and ensuring 100% accuracy against PLM data.
               </p>
               {/* Placeholder for actual UI/Image */}
               <div className="mt-12 w-full max-w-2xl mx-auto h-48 border border-dashed border-white/20 rounded-xl flex items-center justify-center text-zinc-600">
                 Interactive Preview Area
               </div>
             </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Trust = () => {
  return (
    <section className="py-20 border-t border-white/5 bg-zinc-950/80">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-10">Enterprise Ready & Compatible With</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
          {/* Abstract representations of logos/tech */}
          <div className="flex items-center gap-2 font-bold text-xl"><Command className="w-6 h-6"/> macOS</div>
          <div className="flex items-center gap-2 font-bold text-xl"><Monitor className="w-6 h-6"/> Windows</div>
          <div className="flex items-center gap-2 font-bold text-xl"><Palette className="w-6 h-6"/> Illustrator 2024+</div>
          <div className="flex items-center gap-2 font-bold text-xl"><Globe className="w-6 h-6"/> PLM Systems</div>
          <div className="flex items-center gap-2 font-bold text-xl"><Shield className="w-6 h-6"/> SSO Ready</div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-blue/10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-purple/30 blur-[120px] rounded-t-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-8 max-w-3xl mx-auto"
        >
          Turn Static Artwork Into <span className="text-gradient">Infinite Variants</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto"
        >
          Join the industry leaders automating their creative operations.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-zinc-200 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Schedule Enterprise Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-white/10 bg-[#020202]">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <Layers className="w-5 h-5 text-zinc-400" />
        <span className="font-display font-bold text-zinc-300">EasyVariants</span>
      </div>
      <div className="flex gap-6 text-sm text-zinc-500">
        <a href="#" className="hover:text-white transition-colors">Product</a>
        <a href="#" className="hover:text-white transition-colors">Docs</a>
        <a href="#" className="hover:text-white transition-colors">Support</a>
        <a href="#" className="hover:text-white transition-colors">Contact Sales</a>
      </div>
      <div className="text-sm text-zinc-600">
        © {new Date().getFullYear()} xinthe.com. All rights reserved.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-zinc-100 font-sans selection:bg-brand-purple/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <Features />
        <Impact />
        <UseCases />
        <Trust />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
