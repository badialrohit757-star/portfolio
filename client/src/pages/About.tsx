import { Background3D } from "@/components/Background3D";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Terminal, Cpu, Database, Palette } from "lucide-react";

const skills = [
  { name: "Frontend", icon: <Terminal />, items: ["React", "TypeScript", "Three.js", "Tailwind"] },
  { name: "Backend", icon: <Database />, items: ["Node.js", "PostgreSQL", "Drizzle", "Express"] },
  { name: "Design", icon: <Palette />, items: ["Figma", "Motion", "UI/UX", "3D Modeling"] },
  { name: "Architecture", icon: <Cpu />, items: ["Microservices", "System Design", "Cloud", "CI/CD"] },
];

export default function About() {
  return (
    <>
      <Navigation />
      <Background3D />
      
      <PageTransition>
        <div className="max-w-6xl mx-auto mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
                WHO IS <br />
                <span className="text-rave-blue">BEHIND THE</span> <br />
                SCREEN?
              </h1>
              
              <div className="prose prose-invert prose-lg text-gray-400">
                <p className="mb-6">
                  I'm a full-stack creative developer with a passion for building immersive digital experiences. 
                  Unlike traditional engineers, I focus heavily on the <span className="text-white font-bold">feeling</span> of software.
                </p>
                <p>
                  My philosophy is that the web should be fun, interactive, and memorable. I combine clean, robust code 
                  with experimental design patterns to create applications that stand out in a sea of sameness.
                </p>
              </div>

              <div className="mt-12 flex gap-4">
                <div className="p-4 border border-white/10 bg-white/5 rounded-lg text-center">
                  <div className="text-3xl font-bold text-rave-green mb-1">5+</div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Years Exp</div>
                </div>
                <div className="p-4 border border-white/10 bg-white/5 rounded-lg text-center">
                  <div className="text-3xl font-bold text-rave-purple mb-1">50+</div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Projects</div>
                </div>
                <div className="p-4 border border-white/10 bg-white/5 rounded-lg text-center">
                  <div className="text-3xl font-bold text-rave-blue mb-1">100%</div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Passion</div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="p-6 glass-panel rounded-xl hover:bg-white/10 transition-colors group"
                >
                  <div className="mb-4 text-rave-purple group-hover:text-rave-green transition-colors">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{skill.name}</h3>
                  <ul className="space-y-2">
                    {skill.items.map((item) => (
                      <li key={item} className="text-sm text-gray-400 font-mono flex items-center gap-2">
                        <span className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-rave-green" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </PageTransition>
    </>
  );
}
