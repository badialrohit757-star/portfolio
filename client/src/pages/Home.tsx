import { Background3D } from "@/components/Background3D";
import { Navigation } from "@/components/Navigation";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code, Terminal } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navigation />
      <Background3D />
      
      <main className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Decorative background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <h1 className="text-[20vw] font-black text-stroke opacity-10 whitespace-nowrap animate-pulse">
            DEVELOPER
          </h1>
        </div>

        <div className="relative z-10 max-w-5xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rave-green/30 bg-rave-green/10 text-rave-green font-mono text-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-rave-green animate-pulse" />
              AVAILABLE FOR WORK
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-none tracking-tighter text-white mix-blend-screen">
              CREATIVE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rave-purple via-rave-blue to-rave-green animate-gradient-x">
                ENGINEER
              </span>
            </h1>

            <p className="max-w-xl text-lg md:text-xl text-gray-400 font-light leading-relaxed">
              Crafting immersive digital experiences at the intersection of design and technology. 
              Specialized in high-performance React applications with 3D interactivity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Link href="/projects">
                <button className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-none hover:bg-rave-green transition-colors overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">
                    VIEW PROJECTS <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </Link>
              
              <Link href="/contact">
                <button className="px-8 py-4 border border-white/20 text-white font-bold text-lg hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
                  LET'S TALK
                </button>
              </Link>
            </div>
          </motion.div>

          <div className="absolute bottom-12 right-0 hidden md:flex gap-8 text-gray-500 font-mono text-xs">
             <div className="flex items-center gap-2">
               <Code size={14} /> REACT / THREE.JS
             </div>
             <div className="flex items-center gap-2">
               <Terminal size={14} /> FULL STACK
             </div>
          </div>
        </div>
      </main>
    </>
  );
}
