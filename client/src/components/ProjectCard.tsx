import { motion } from "framer-motion";
import { ExternalLink, Github, Zap } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass-panel rounded-xl overflow-hidden hover:border-rave-purple/50 transition-colors duration-500"
    >
      <div className="aspect-video relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        
        {/* Placeholder image logic since backend might not have real URLs initially */}
        <img
          src={project.imageUrl || `https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80`}
          alt={project.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        <div className="absolute top-4 right-4 z-20">
          {project.featured && (
            <span className="px-3 py-1 bg-rave-green text-black font-bold text-xs rounded-full uppercase tracking-wider flex items-center gap-1">
              <Zap size={12} /> Featured
            </span>
          )}
        </div>
      </div>

      <div className="p-6 relative z-20">
        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-rave-purple transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 mb-6 line-clamp-2 h-12">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 border border-white/10 rounded-md text-xs font-mono text-rave-blue uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-bold text-white hover:text-rave-green transition-colors"
            >
              <ExternalLink size={16} /> LIVE DEMO
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-bold text-white hover:text-rave-purple transition-colors"
            >
              <Github size={16} /> CODE
            </a>
          )}
        </div>
      </div>
      
      {/* Decorative glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-rave-purple to-rave-blue opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}
