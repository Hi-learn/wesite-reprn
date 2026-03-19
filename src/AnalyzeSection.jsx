import { useState } from "react";
import { motion } from "framer-motion";

export default function AnalyzeSection() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const analyze = () => {
        if (!input.trim()) return;
        setIsAnalyzing(true);
        setResult({ text: "Analyzing...", colorClass: "text-neon-cyan border-neon-cyan/30 animate-pulse" });
        
        setTimeout(() => {
            const score = Math.floor(Math.random() * 100);
            let message = "";
            let colorClass = "";

            if (score > 70) {
                message = "Likely Reliable";
                colorClass = "text-[#39ff14] border-[#39ff14]/30"; // Green glow for reliable
            } else if (score >= 40) {
                message = "Needs Verification";
                colorClass = "text-[#ffa502] border-[#ffa502]/30"; // Orange glow for warning
            } else {
                message = "Possible Misinformation";
                colorClass = "text-[#ff4757] border-[#ff4757]/30"; // Red glow for fake news
            }
            
            setResult({ text: `Credibility Score: ${score}% - ${message}`, colorClass });
            setIsAnalyzing(false);
        }, 1500);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-lg p-8 md:p-12 rounded-2xl border border-neon-cyan/20 hover:border-neon-cyan/50 shadow-[0_0_15px_rgba(0,240,255,0.05)] hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300 text-center max-w-3xl mx-auto relative group overflow-hidden"
        >
            {/* Subtle hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Live <span className="text-neon-cyan">Analyzer</span></h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">Paste a claim, article text, or URL below to run it through our AI credibility engine instantly.</p>

                <textarea
                    className="w-full h-32 p-4 rounded-xl bg-[#040b16]/70 border border-white/10 text-white focus:outline-none focus:border-neon-cyan transition-colors resize-none shadow-inner placeholder-slate-500"
                    placeholder="Enter social media post, article text, or URL..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <button
                    onClick={analyze}
                    disabled={isAnalyzing || !input.trim()}
                    className="mt-6 px-8 py-4 bg-neon-cyan text-[#040b16] font-bold rounded-xl glow-cyan hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed w-full md:w-auto"
                >
                    {isAnalyzing ? "Analyzing Request..." : "Analyze Content"}
                </button>

                {result && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`mt-8 p-4 bg-[#040b16]/80 backdrop-blur-md border rounded-xl font-semibold text-lg ${result.colorClass}`}
                    >
                        {result.text}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}