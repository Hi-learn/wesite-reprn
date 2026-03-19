import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, BrainCircuit, Search, Database, Scale, 
  BarChart, Zap, MessageSquare, Smartphone, Play, 
  Check, CheckCircle2, Star, DownloadCloud, Activity,
  Users, Newspaper, Building2, TrendingUp, MonitorPlay,
  ArrowRight, Link2
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

// Auto-counting number component
const AnimatedNumber = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ''));
    if (start === end) return;
    const duration = 2000;
    const incrementTime = 30;
    const steps = duration / incrementTime;
    const increment = end / steps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value]);

  return <span>{value.includes('.') ? value : count}{suffix}</span>;
};

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest('button') || target.closest('a') || target.closest('.cursor-pointer');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans overflow-x-hidden selection:bg-[#00F5FF]/30 cursor-none">
      
      {/* Premium Minimalist Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        animate={{ 
          x: mousePos.x - 6, 
          y: mousePos.y - 6,
          scale: isHovering ? 4 : 1 
        }}
        transition={{ type: "spring", damping: 20, stiffness: 450, mass: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 left-0 w-1 h-1 bg-[#00F5FF] rounded-full pointer-events-none z-[9999] hidden lg:block"
        animate={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
      />
      
      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#020617]/95 backdrop-blur-xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,245,255,0.3)] border border-white/10"
          >
            <button 
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors"
            >
              <Zap className="w-6 h-6 rotate-45" /> {/* Close icon substitute or just use X */}
            </button>
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/Wj0bbwp2LXw?autoplay=1" 
              title="TrustLens Demo Video"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </motion.div>
        </div>
      )}
      
      {/* Glow Orbs Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#3B82F6]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#00F5FF]/5 rounded-full blur-[150px]" />
      </div>

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8 font-medium text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#demo" className="hover:text-white transition-colors">Demo</a>
            <a href="#business" className="hover:text-white transition-colors">Business</a>
            <a href="#extension" className="hover:text-white transition-colors">Extension</a>
          </div>

          <div className="flex items-center gap-6">
            <button className="hidden md:flex items-center font-bold text-sm text-white hover:text-[#00F5FF] transition-colors gap-1">
              Analyze <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-5 py-2.5 bg-[#00F5FF] text-[#020617] font-bold text-sm rounded-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(0,245,255,0.4)]">
              Get Extension
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-white/10" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
              <span className="font-bold text-2xl tracking-tight text-white">
                Trust<span className="text-[#00F5FF]">Lens</span>
              </span>
              <img src="/logo.jpeg" className="w-10 h-10 object-contain" alt="TrustLens Logo" />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col gap-24 py-24">
        
        {/* HERO SECTION */}
        <section className="pt-24 px-6 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-semibold text-[#00F5FF] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#00F5FF] animate-pulse" />
              AI-Powered Credibility Assistant for Social Media
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-syne font-black text-5xl lg:text-7xl leading-[1.1] text-white">
              TrustLens
            </motion.h1>
            <motion.p variants={fadeInUp} className="font-sans text-xl lg:text-2xl text-[#3B82F6] font-medium leading-tight opacity-90">
              An AI-Powered Credibility Assistant for Social Media.
            </motion.p>
            
            <motion.p variants={fadeInUp} className="text-lg text-slate-400 font-medium leading-relaxed max-w-xl">
              Protect yourself and your network. TrustLens analyzes social media content in milliseconds to detect misinformation, bias, and manipulation before you share.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-4">
              <button 
                onClick={() => setShowVideoModal(true)}
                className="px-8 py-4 bg-[#00F5FF] text-[#020617] font-bold rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.4)] hover:scale-105 transition-all"
              >
                <Play className="w-5 h-5 fill-current" /> Watch Demo
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                <DownloadCloud className="w-5 h-5" /> Get Extension
              </button>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex items-center gap-4 pt-4">
              <div className="flex text-yellow-400">
                <Star className="w-5 h-5 fill-current"/>
                <Star className="w-5 h-5 fill-current"/>
                <Star className="w-5 h-5 fill-current"/>
                <Star className="w-5 h-5 fill-current"/>
                <Star className="w-5 h-5 text-slate-600"/>
              </div>
              <span className="text-sm font-medium"><span className="text-white font-bold">4.40/5</span> · More than 70+ users tested TrustLens</span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-slate-400 font-medium pt-2">
              TrustLens analyses content and gives a credibility score before user shares it.
            </motion.p>

            <motion.p variants={fadeInUp} className="text-slate-400 font-medium pt-2 italic">
               *Fact-checking millions of posts in real-time.
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative h-full flex items-center">
            {/* Live Terminal Mockup */}
            <div className="w-full bg-[#020617] border border-white/10 rounded-2xl p-6 font-mono text-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00F5FF] to-transparent" />
               <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                 <div className="w-3 h-3 rounded-full bg-red-500" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500" />
                 <div className="w-3 h-3 rounded-full bg-green-500" />
                 <span className="ml-2 text-slate-500 text-xs">live_analysis_engine.js</span>
               </div>
                               <div className="space-y-6">
                  <div>
                    <span className="text-slate-500">[{new Date().toLocaleTimeString()}]</span> <span className="text-white">user_input</span>: "The new COVID variant is 10x more deadly..."
                  </div>
                  
                  <div className="space-y-2 border-l-2 border-[#3B82F6]/50 pl-4 py-2 my-4">
                    <div className="text-slate-400">➔ <span className="text-[#3B82F6]">Claims Extracted</span> (12ms)</div>
                    <div className="text-slate-400">➔ <span className="text-[#3B82F6]">Decomposition</span> (18ms)</div>
                    <div className="text-slate-400">➔ <span className="text-[#3B82F6]">Evidence Retrieved</span> (from 42 sources) (105ms)</div>
                    <div className="text-slate-400">➔ <span className="text-[#3B82F6]">Score Ready</span> (145ms total)</div>
                  </div>

                  <div className="flex items-center justify-around py-6 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/5 to-transparent pointer-events-none" />
                    
                    {/* Media Circle */}
                    <div className="flex flex-col items-center gap-2 relative z-10">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Media</span>
                      <div className="relative w-16 h-16 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 overflow-hidden flex flex-col items-center justify-center group shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                        <div className="absolute bottom-0 left-0 w-full h-[85%] bg-gradient-to-t from-[#10B981]/40 to-[#10B981]/20" />
                        <div className="relative z-10 text-xl font-black text-white leading-none drop-shadow-md">
                          <AnimatedNumber value="85" />
                        </div>
                        <div className="relative z-10 text-[7px] text-white/70 font-bold uppercase mt-1">out of 100</div>
                      </div>
                    </div>
                    
                    {/* Text Circle (Main) */}
                    <div className="flex flex-col items-center gap-2 relative z-10 scale-125 mx-4">
                      <span className="text-[10px] text-white font-bold uppercase tracking-widest">Text</span>
                      <div className="relative w-24 h-24 rounded-full bg-white border-4 border-[#F59E0B]/50 overflow-hidden flex flex-col items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.2)]">
                        <div className="absolute bottom-0 left-0 w-full h-[70%] bg-gradient-to-t from-[#F59E0B] to-[#FBBF24]" />
                        <div className="relative z-10 text-4xl font-black text-white leading-none drop-shadow-lg">
                          <AnimatedNumber value="70" />
                        </div>
                        <div className="relative z-10 text-[8px] text-white/90 font-bold uppercase mt-1">out of 100</div>
                        {/* Shine Effect */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20 rounded-full blur-xl -translate-y-1/2" />
                      </div>
                    </div>

                    {/* AI Circle */}
                    <div className="flex flex-col items-center gap-2 relative z-10">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">AI</span>
                      <div className="relative w-16 h-16 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 overflow-hidden flex flex-col items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                        <div className="absolute bottom-0 left-0 w-full h-[100%] bg-gradient-to-t from-[#10B981]/40 to-[#10B981]/20" />
                        <div className="relative z-10 text-xl font-black text-white leading-none drop-shadow-md">
                          <AnimatedNumber value="100" />
                        </div>
                        <div className="relative z-10 text-[7px] text-white/70 font-bold uppercase mt-1">out of 100</div>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </motion.div>
        </section>

        {/* Scrolling Ticker */}
        <div className="w-full bg-white/5 border-y border-white/10 py-3 overflow-hidden flex whitespace-nowrap">
           <motion.div 
             animate={{ x: [0, -1000] }} 
             transition={{ repeat: Infinity, ease: "linear", duration: 30 }} 
             className="flex gap-16 px-8 items-center text-slate-400 font-syne font-bold uppercase tracking-widest text-xs opacity-50"
           >
             <span>Twitter / X</span> • <span>Facebook</span> • <span>Instagram</span> • <span>WhatsApp</span> • <span>Telegram</span> • <span>TikTok</span> • <span>YouTube</span> • <span>Reddit</span> • <span>LinkedIn</span> • <span>Pinterest</span>
             {/* Duplicate for seamless looping */}
             <span>Twitter / X</span> • <span>Facebook</span> • <span>Instagram</span> • <span>WhatsApp</span> • <span>Telegram</span> • <span>TikTok</span> • <span>YouTube</span> • <span>Reddit</span> • <span>LinkedIn</span> • <span>Pinterest</span>
           </motion.div>
        </div>

        {/* PROBLEM STATS SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full pt-12 pb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 border border-white/10 bg-white/5 text-slate-400 font-bold text-[8px] lg:text-[10px] uppercase tracking-[0.2em] rounded-full mb-6">
               ● THE PROBLEM WE'RE SOLVING
            </span>
            <h2 className="font-syne font-black text-3xl lg:text-6xl leading-tight text-white max-w-5xl mx-auto">
              Misinformation is the fastest-growing <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] to-[#FF8E53]">threat on social media.</span>
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {[
              { val: "69", suf: "%", desc: "People encounter misinformation online daily", color: "from-[#FF6B6B] to-[#FF8E53]" },
              { val: "6", suf: "×", desc: "Faster spread of fake news vs real news", color: "from-[#FFA500] to-[#FF8E53]" },
              { val: "4.9", suf: "B+", desc: "Social media users globally at risk", color: "from-[#FFD700] to-[#FFA500]" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white/[0.03] backdrop-blur-3xl border border-white/5 rounded-[2rem] p-10 hover:scale-[1.02] transition-transform text-center shadow-2xl relative group overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className={`text-6xl font-syne font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color} mb-6`}>
                   <AnimatedNumber value={stat.val} suffix={stat.suf} />
                 </div>
                 <p className="text-sm font-medium text-slate-400 leading-relaxed px-2">{stat.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        {/* REAL WORLD IMPACT SECTION (MOVED UP) */}
        <section className="w-full mb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 border border-[#00F5FF]/30 bg-[#00F5FF]/10 text-[#00F5FF] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full mb-6">
               <span className="animate-pulse mr-2">●</span> REAL WORLD IMPACT
            </span>
            <h2 className="font-syne font-black text-4xl lg:text-5xl text-white mb-4 text-glow-cyan">Real World Impact</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Misinformation costs lives and money. TrustLens acts as the firewall.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: "/poultry.jpg", cat: "Health", title: "Poultry Misinformation", desc: "Detected a viral hoax claiming local poultry carried a synthetic virus, preventing a food market crash." },
              { img: "/obama-tweet.jpg", cat: "Finance", title: "Fake Tweet Stock Crash", desc: "Instantly flagged a fabricated CEO resignation tweet 15 minutes before major news outlets caught the mistake." },
              { img: "/rajnath.jpg", cat: "Politics", title: "Manipulated Campaign Video", desc: "Detected audio tampering in a viral election snippet using our deepfake acoustic analysis module." }
            ].map((impact, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0B1120] border border-white/5 rounded-2xl overflow-hidden hover:border-[#3B82F6]/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={impact.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={impact.title} />
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] mb-3">{impact.cat}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{impact.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">{impact.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

          {/* NEW SOLUTION FLOW SECTION (MATCHING MOCKUP) */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeInUp} 
            className="bg-[#020617] border border-white/5 rounded-3xl p-12 text-center shadow-[0_0_100px_rgba(0,0,0,0.5)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
            
            <div className="relative z-10">
              <span className="text-[#00F5FF] font-bold text-xs uppercase tracking-[0.3em] mb-4 block">OUR SOLUTION</span>
              <p className="text-xl font-medium text-white mb-10">TrustLens analyzes content and gives a credibility score before users share.</p>
              
              <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8">
                {[
                  { label: "Social Media Post", icon: <MessageSquare className="w-5 h-5" /> },
                  { label: "AI Analysis", icon: <BrainCircuit className="w-5 h-5 text-[#00F5FF]" />, active: true },
                  { label: "Evidence Check", icon: <Database className="w-5 h-5" /> },
                  { label: "Credibility Score", icon: <Activity className="w-5 h-5" />, highlight: true }
                ].map((item, index) => (
                  <React.Fragment key={index}>
                    <div className={`flex items-center gap-3 px-6 py-4 rounded-xl border ${item.highlight ? 'bg-[#00F5FF]/5 border-[#00F5FF]/40 shadow-[0_0_20px_rgba(0,245,255,0.1)]' : 'bg-white/5 border-white/10'} transition-all`}>
                      <span className={item.highlight ? 'text-[#00F5FF]' : 'text-slate-400'}>{item.icon}</span>
                      <span className={`text-sm font-bold tracking-wide ${item.highlight ? 'text-[#00F5FF]' : 'text-white'}`}>{item.label}</span>
                    </div>
                    {index < 3 && <ArrowRight className="text-slate-700 w-5 h-5 hidden md:block" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="px-6 max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="font-syne font-black text-4xl lg:text-5xl text-white">Sustainable Impact, Scalable Growth</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div variants={fadeInUp} className="col-span-1 md:col-span-2 relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:scale-[1.02] transition-transform overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><MonitorPlay className="w-48 h-48" /></div>
               <span className="inline-block px-3 py-1 bg-[#00F5FF]/20 border border-[#00F5FF]/50 text-[#00F5FF] text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 animate-pulse">Key Differentiator</span>
               <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">🧬 Multimodal Analysis</h3>
               <p className="text-slate-400">Analyzes Text, Images, and Videos collectively. We don't just read words, we detect manipulated pixels and deepfake acoustic artifacts.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="col-span-1 bg-[#3B82F6]/10 backdrop-blur-xl border border-[#3B82F6]/30 rounded-2xl p-8 hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(59,130,246,0.1)] relative">
               <span className="inline-block px-3 py-1 bg-[#00F5FF]/20 border border-[#00F5FF]/50 text-[#00F5FF] text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 animate-[pulse_2s_infinite]">Key Differentiator</span>
               <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2 text-glow-cyan">📊 Credibility Scoring Engine ⭐</h3>
               <p className="text-slate-400">Generates an instant 0–100 score. Instantly know if something is fact, bias, or pure fiction before sharing.</p>
            </motion.div>

            {[
              { icon: <Search />, title: "Claim Extraction Engine", desc: "Extracts key claims automatically." },
              { icon: <Database />, title: "Claim Decomposition", desc: "Splits claims into verifiable parts." },
              { icon: <Link2 />, title: "Evidence Retrieval System", desc: "Fetches from 40+ trusted sources." },
              { icon: <Scale />, title: "Evidence Alignment", desc: "Detects misinformation patterns." },
              { icon: <BrainCircuit />, title: "Explainable AI", desc: "Shows exactly WHY content is fake or real." },
              { icon: <Zap />, title: "Real-Time Analysis", desc: "Results returned in milliseconds." },
              { icon: <MessageSquare />, title: "AI Chat Assistant", desc: "Users can manually ask 'Is this real?'" },
              { icon: <Smartphone />, title: "Cross-Platform", desc: "Browser Extension + Mobile App combo." }
            ].map((feat, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition-transform hover:bg-white/10 group">
                <div className="w-10 h-10 rounded-lg bg-[#00F5FF]/10 flex items-center justify-center mb-4 text-[#00F5FF] group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* TARGET USERS SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full pt-12 pb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 border border-[#00F5FF]/30 bg-[#00F5FF]/10 text-[#00F5FF] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full mb-6">
               ● WHO BENEFITS
            </span>
            <h2 className="font-syne font-black text-4xl lg:text-5xl leading-tight text-white max-w-5xl mx-auto">
              Built for everyone who encounters <br/><span className="text-slate-500">information online.</span>
            </h2>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
             {[
               { icon: <Users className="w-8 h-8"/>, label: "Social Media Users", sub: "Verify before you share." },
               { icon: <Newspaper className="w-8 h-8"/>, label: "Journalists", sub: "Source verification at speed." },
               { icon: <Search className="w-8 h-8"/>, label: "Researchers", sub: "Claim analysis with citations." },
               { icon: <Building2 className="w-8 h-8"/>, label: "Organizations", sub: "Protect brand reputation." },
               { icon: <BarChart className="w-8 h-8"/>, label: "Financial Analysts", sub: "Detect market manipulation." },
               { icon: <TrendingUp className="w-8 h-8"/>, label: "Stock Traders", sub: "Flag pump-and-dump rumors." }
             ].map((item, i) => (
               <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#080E1A] border border-white/5 hover:border-white/10 hover:bg-[#0C1426] transition-all shadow-[0_10px_40px_rgba(0,0,0,0.5)] group transform hover:-translate-y-1">
                 <div className="text-white mb-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/10 p-4 rounded-[1.2rem] group-hover:scale-110 transition-transform">{item.icon}</div>
                 <h3 className="font-bold text-white text-[13px] mb-2">{item.label}</h3>
                 <p className="text-[11px] font-medium text-slate-500 leading-relaxed">{item.sub}</p>
               </motion.div>
             ))}
          </motion.div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="px-6 max-w-7xl mx-auto w-full pb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 border border-[#00F5FF]/30 bg-[#00F5FF]/10 text-[#00F5FF] font-bold text-[10px] uppercase tracking-[0.2em] rounded-full mb-6">
               ● PROCESS
            </span>
            <h2 className="font-syne font-black text-4xl lg:text-6xl text-white mb-4">
              From content to clarity —<br/><span className="text-slate-500">in milliseconds.</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-8">
             {/* SYSTEM ARCHITECTURE MOCKUP */}
             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#040C1E] border border-white/5 rounded-3xl p-8 lg:p-12 mb-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <div className="text-[#00F5FF] font-bold text-[10px] uppercase tracking-[0.2em] mb-10 text-center relative z-10 w-max mx-auto px-4">
                   SYSTEM ARCHITECTURE
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  {[
                    { title: "Input", sub: "Text / Image / Video", icon: <DownloadCloud className="text-indigo-400 w-6 h-6"/>, active: false },
                    { title: "AI Processing", sub: "Extract · Decompose", icon: <BrainCircuit className="text-pink-400 w-6 h-6"/>, active: false },
                    { title: "Evidence Check", sub: "40+ Trusted Sources", icon: <Search className="text-blue-400 w-6 h-6"/>, active: false },
                    { title: "Credibility Score", sub: "0-100 + Explanation", icon: <BarChart className="text-[#10B981] w-6 h-6"/>, active: true }
                  ].map((box, i) => (
                    <React.Fragment key={i}>
                      <div className={`flex flex-col items-center justify-center py-6 px-4 rounded-xl border w-full md:w-48 text-center transition-all ${box.active ? 'bg-[#00F5FF]/5 border-[#00F5FF]/40 shadow-[0_0_20px_rgba(0,245,255,0.1)]' : 'bg-[#0B1221] border-white/5 hover:bg-white/5'}`}>
                         <div className="mb-4 bg-white/5 p-3 rounded-xl">{box.icon}</div>
                         <h4 className={`font-bold text-sm mb-1 tracking-wide ${box.active ? 'text-[#00F5FF]' : 'text-slate-200'}`}>{box.title}</h4>
                         <p className="text-[10px] text-slate-500">{box.sub}</p>
                      </div>
                      {i < 3 && <ArrowRight className="text-slate-700 w-5 h-5 shrink-0 hidden md:block" />}
                    </React.Fragment>
                  ))}
                </div>
             </motion.div>

             {/* STEPS */}
             {[
               { num: "01", title: "Input Content. Any Format.", desc: "Paste text, drop an image, share a video link, or activate the browser extension. TrustLens instantly classifies your input and routes it through the correct analysis pipeline." },
               { num: "02", title: "AI Extracts, Decomposes & Retrieves.", desc: "The Claim Extraction Engine isolates key statements. Claim Decomposition splits them into verifiable units. The Evidence Retrieval System queries 40+ trusted live databases simultaneously." },
               { num: "03", title: "Score Lands. Reasoning Follows.", desc: "You receive a 0–100 Credibility Score, a color-coded verdict, flagged phrases, and plain-English explanations. Explainable AI shows you exactly why — in milliseconds." }
             ].map((step, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 lg:gap-10 bg-[#060D1A] border border-white/5 rounded-2xl p-6 lg:p-8 hover:border-[#00F5FF]/20 transition-all group shadow-sm">
                  <div className="font-syne font-black text-4xl lg:text-7xl text-slate-800/80 group-hover:text-slate-700 transition-colors pt-1 leading-none">{step.num}</div>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-white mb-2 tracking-wide">{step.title}</h3>
                    <p className="text-slate-400 font-medium text-[13px] lg:text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
             ))}
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { icon: "🔤", title: "NLP", desc: "Text Analysis" },
              { icon: "🖼️", title: "Image Processing", desc: "Visual Forensics" },
              { icon: "🧠", title: "Explainable AI", desc: "Transparent Reasoning" },
              { icon: "🔍", title: "Evidence Retrieval", desc: "Smart Hash System" },
              { icon: "⚡", title: "Real-Time Engine", desc: "Millisecond Results" },
              { icon: "🌐", title: "Cross-Platform", desc: "Extension + Mobile" }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold text-white text-sm">{item.title}</div>
                <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* DEMO SECTION */}
        <section id="demo" className="px-6 max-w-7xl mx-auto w-full text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-12">
            <h2 className="font-syne font-black text-4xl lg:text-5xl text-white mb-4">See it. Believe it.</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="max-w-4xl mx-auto">
            <div className="aspect-video bg-[#020617] border border-[#00F5FF]/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,245,255,0.15)] relative group cursor-pointer" onClick={() => setShowVideoModal(true)}>
               {!showVideo ? (
                 <>
                   {/* Fallback Poster Background with Cyan Grid */}
                   <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,245,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,245,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all backdrop-blur-[2px]">
                     <div className="w-24 h-24 rounded-full bg-[#00F5FF]/20 flex items-center justify-center relative shadow-[0_0_30px_rgba(0,245,255,0.5)]">
                        <div className="absolute inset-0 rounded-full border-2 border-[#00F5FF] animate-ping opacity-50"></div>
                        <Play className="w-10 h-10 text-[#00F5FF] ml-2" />
                     </div>
                     <p className="mt-6 text-white font-bold tracking-wide">Click here to see the demo video</p>
                   </div>
                 </>
               ) : (
                 <iframe 
                   width="100%" height="100%" 
                   src="https://www.youtube.com/embed/Wj0bbwp2LXw?autoplay=1" 
                   title="TrustLens Demo Video" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                   allowFullScreen
                   className="absolute inset-0"
                 ></iframe>
               )}
            </div>
            
            <a href="https://youtu.be/Wj0bbwp2LXw" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#FF0000]/10 border border-[#FF0000]/30 hover:bg-[#FF0000]/20 text-white font-bold rounded-full transition-all">
              <Play className="w-4 h-4 fill-current text-[#FF0000]" /> Watch Full Demo on YouTube
            </a>
          </motion.div>
        </section>

        {/* BUSINESS MODEL SECTION */}
        <section id="business" className="px-6 max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-syne font-black text-4xl lg:text-5xl text-white mb-6">Value-driven model, built on trust</h2>
            <p className="text-slate-400 text-lg">
              TrustLens follows a scalable freemium model designed to support both individual users and organizations. Basic credibility analysis features will be available to general users for free, while advanced tools such as deep analysis, detailed reports, and unlimited AI Chatbot will be offered through subscriptions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {/* Freemium */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/30 transition-colors">
               <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">🆓 Freemium Model</h3>
               <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-slate-300">Basic Credibility Score</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-slate-300">Limited Daily Analysis</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-slate-300">Basic & Limited AI Chatbot</span></li>
               </ul>
               <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors">Get Started Free</button>
            </motion.div>

            {/* Premium */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-[#00F5FF]/5 border-2 border-[#00F5FF] rounded-2xl p-8 flex flex-col relative shadow-[0_0_30px_rgba(0,245,255,0.15)] scale-105 z-10">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00F5FF] text-[#020617] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
               <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">⭐ Premium Version</h3>
               <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-white font-medium">Advanced Credibility Score</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-white font-medium">Unlimited Daily Analysis</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#00F5FF] w-5 h-5 shrink-0" /> <span className="text-white font-medium">Detailed & Unlimited AI Chatbot</span></li>
               </ul>
               <button className="w-full py-4 rounded-xl bg-[#00F5FF] text-[#020617] font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,245,255,0.4)]">Start Free Trial</button>
            </motion.div>

            {/* SaaS */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/30 transition-colors">
               <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">🏢 SaaS Model</h3>
               <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center gap-2"><Check className="text-[#3B82F6] w-5 h-5 shrink-0" /> <span className="text-slate-300">Bulk Content Analysis</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#3B82F6] w-5 h-5 shrink-0" /> <span className="text-slate-300">Team Collaborations</span></li>
                 <li className="flex items-center gap-2"><Check className="text-[#3B82F6] w-5 h-5 shrink-0" /> <span className="text-slate-300">API Integration with Internal Systems</span></li>
               </ul>
               <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-colors">Contact Sales</button>
            </motion.div>
          </div>
        </section>

        {/* USER TESTING SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="bg-white/5 border border-white/10 rounded-3xl p-10 lg:p-16">
            <h2 className="font-syne font-black text-3xl lg:text-4xl text-white mb-12 text-center">More than 70+ users tested TrustLens.</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { icon: "👥", val: "70", suf: "+", label: "Users Tested" },
                { icon: "⭐", val: "4.29", label: "Average Rating" },
                { icon: "📊", val: "4.40", label: "Platform Score" }
              ].map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl mb-2">{m.icon}</div>
                  <div className="text-4xl font-black text-white mb-1">
                    <AnimatedNumber value={m.val} suffix={m.suf || ""} />
                  </div>
                  <div className="text-slate-400 font-medium uppercase tracking-wider text-xs">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                { label: "Ease of Use", pct: 88, color: "bg-[#00F5FF]" },
                { label: "Accuracy Perception", pct: 86, color: "bg-[#3B82F6]" },
                { label: "Would Recommend", pct: 91, color: "bg-[#00F5FF]" },
                { label: "Overall Satisfaction", pct: 88, color: "bg-[#3B82F6]" }
              ].map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold text-white mb-2">
                    <span>{bar.label}</span>
                    <span>{bar.pct}%</span>
                  </div>
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      whileInView={{ width: `${bar.pct}%` }} 
                      transition={{ duration: 1.5, ease: "easeOut" }} 
                      viewport={{ once: true }} 
                      className={`h-full ${bar.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* OLD REAL WORLD IMPACT WAS HERE, NOW MOVED UP */}

        {/* EXTENSION SECTION */}
        <section id="extension" className="px-6 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
             <motion.h2 variants={fadeInUp} className="font-syne font-black text-4xl lg:text-5xl text-white mb-6 leading-tight">
               Fact-check any page. Without leaving it.
             </motion.h2>
             
              <motion.div variants={fadeInUp} className="space-y-4 mb-10">
                {[
                  "🛡️ Real-time credibility scoring on any social platform.",
                  "🔗 Just as you click on the share button a pop up will appear showing credibility score.",
                  "⚡ Blazing fast analysis with deep-learning verification.",
                  "🕵️ Detects deepfakes, AI-generated text, and bias."
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-medium text-slate-300">
                    <CheckCircle2 className="text-[#00F5FF] w-6 h-6 shrink-0" /> {feature}
                  </div>
                ))}
              </motion.div>

             <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
               <button className="px-8 py-4 bg-[#00F5FF] text-[#020617] font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(0,245,255,0.4)] flex items-center gap-2">
                 <DownloadCloud className="w-5 h-5" /> Download Extension
               </button>
               <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/5 transition-all">
                 View Source
               </button>
             </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
             <div className="w-full border border-white/10 rounded-2xl bg-[#0B1120] overflow-hidden shadow-2xl">
               <div className="bg-[#1E293B] px-4 py-3 flex items-center gap-4 border-b border-black">
                 <div className="flex gap-2">
                   <div className="w-3 h-3 rounded-full bg-red-500" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500" />
                   <div className="w-3 h-3 rounded-full bg-green-500" />
                 </div>
                 <div className="bg-[#0F172A] flex-1 rounded text-center text-xs text-slate-400 py-1.5 font-mono">
                   twitter.com/viral-post-goes-wrong
                 </div>
               </div>
               
               <div className="p-8 relative min-h-[400px]">
                 <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,245,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,245,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
                 {/* TrustLens Popup */}

                 {/* TrustLens Popup */}
                 <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="absolute top-12 right-12 w-80 bg-white/10 backdrop-blur-2xl border border-white/20 p-5 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                    <div className="flex justify-between items-start mb-4">
                       <div className="flex items-center gap-2">
                         <ShieldCheck className="w-6 h-6 text-[#00F5FF]" />
                         <span className="font-syne font-bold text-white">TrustLens</span>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4">
                       <span className="text-4xl font-black text-[#39FF14]">
                         <AnimatedNumber value="78" />
                       </span>
                       <div>
                         <div className="text-[#39FF14] font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Reliable</div>
                         <div className="text-xs text-slate-400">Context is accurate</div>
                       </div>
                    </div>

                    <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden mb-6">
                       <motion.div initial={{ width: 0 }} whileInView={{ width: "78%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-[#39FF14] rounded-full" />
                    </div>

                    <div className="space-y-2">
                       <div className="text-xs uppercase font-bold text-slate-500 tracking-wider">Verified Sources</div>
                       <div className="flex items-center justify-between text-sm"><span className="text-slate-300">Reuters</span> <Check className="w-4 h-4 text-[#39FF14]" /></div>
                       <div className="flex items-center justify-between text-sm"><span className="text-slate-300">AP News</span> <Check className="w-4 h-4 text-[#39FF14]" /></div>
                       <div className="flex items-center justify-between text-sm"><span className="text-slate-300">FactCheck.org</span> <Check className="w-4 h-4 text-[#39FF14]" /></div>
                    </div>
                 </motion.div>
               </div>
             </div>
          </motion.div>
        </section>

        {/* MOBILE APP SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 lg:order-1 flex justify-center perspective-[1000px] py-12">
             {/* Dual Phone Mockup */}
             <div className="relative w-full max-w-[400px] h-[600px]">
                {/* Back Phone */}
                <div className="absolute top-0 right-0 border-slate-800 bg-slate-900 border-[12px] rounded-[2.5rem] h-[580px] w-[280px] shadow-2xl overflow-hidden opacity-60 scale-95 origin-bottom">
                  <img src="/mobile-app.jpeg" className="w-full h-full object-cover" alt="Mobile App Background" />
                </div>
                {/* Front Phone */}
                <div className="absolute bottom-0 left-0 border-slate-800 bg-slate-800 border-[14px] rounded-[3rem] h-[600px] w-[300px] shadow-2xl overflow-hidden z-10 transform -translate-x-4">
                  <div className="w-[148px] h-[18px] bg-slate-800 top-0 left-1/2 -translate-x-1/2 rounded-b-[1rem] absolute z-20"></div>
                  <img src="/mobile-app-1.jpg" className="w-full h-full object-cover" alt="Mobile App Interface" />
                </div>
             </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="order-1 lg:order-2">
             <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 font-bold text-xs uppercase tracking-widest rounded-full mb-6 relative">
                ⏳ Coming Soon
             </motion.span>
             
             <motion.h2 variants={fadeInUp} className="font-syne font-black text-4xl lg:text-5xl text-white mb-2">
               TrustLens on your phone.
             </motion.h2>
             <motion.h3 variants={fadeInUp} className="text-[#00F5FF] font-bold text-lg mb-10 tracking-wide uppercase">
               Steps to Use the TrustLens Mobile App
             </motion.h3>

             <motion.div variants={staggerContainer} className="space-y-8">
                {[
                  { title: "Share Content", desc: "The user shares a post with TrustLens directly from the device’s share sheet.", icon: <DownloadCloud className="w-8 h-8 text-[#00F5FF]" /> },
                  { title: "View Credibility Score", desc: "A pop-up appears instantly, displaying the credibility score of the shared content.", icon: <ShieldCheck className="w-8 h-8 text-[#3B82F6]" /> },
                  { title: "Explore Detailed Analysis", desc: "By tapping on “Learn Why,” the user can access an in-depth analysis of the post.", icon: <Activity className="w-8 h-8 text-[#00F5FF]" /> }
                ].map((step, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                     <div className="bg-white/5 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                       {step.icon}
                     </div>
                     <div>
                       <h4 className="font-bold text-xl text-white mb-2">{step.title}</h4>
                       <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                     </div>
                  </motion.div>
                ))}
             </motion.div>
          </motion.div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="px-6 max-w-7xl mx-auto w-full text-center py-12">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-gradient-to-b from-white/5 to-transparent border-t border-white/10 pt-24 pb-12 rounded-[3rem]">
             <h2 className="font-syne font-black text-5xl md:text-7xl leading-tight mb-12">
               <span className="text-white">Stop sharing lies.</span><br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#3B82F6]">Start using TrustLens.</span>
             </h2>
             
             <div className="flex flex-wrap items-center justify-center gap-6">
               <button className="px-10 py-5 bg-[#00F5FF] text-[#020617] font-bold text-lg rounded-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,245,255,0.4)] flex items-center gap-2">
                 <DownloadCloud className="w-6 h-6" /> Get the Extension — It's Free
               </button>
             </div>
           </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#020617] pt-16 pb-8 px-6 text-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-16">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-6 h-6 text-[#00F5FF]" />
                <span className="font-syne font-bold text-lg text-white">TrustLens</span>
              </div>
              <p className="text-slate-400 max-w-xs leading-relaxed">
                The ultimate AI-powered credibility assistant. We help users stop the spread of misinformation using real-time evidence retrieval.
              </p>
            </div>
            
            <div className="md:text-right">
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Product</h4>
              <ul className="flex flex-wrap md:justify-end gap-6 text-slate-400">
                <li><a href="#" className="hover:text-[#00F5FF] transition-colors">Browser Extension</a></li>
                <li><a href="#" className="hover:text-[#00F5FF] transition-colors">Mobile App</a></li>
                <li><a href="#" className="hover:text-[#00F5FF] transition-colors">API Access</a></li>
                <li><a href="#" className="hover:text-[#00F5FF] transition-colors">Enterprise</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <div>© 2025 TrustLens by Team technologic. Built for a truthful internet.</div>
            <div className="font-bold text-[#00F5FF]">No tracking. No telemetry. Ever.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
