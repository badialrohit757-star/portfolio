import { Background3D } from "@/components/Background3D";
import { Navigation } from "@/components/Navigation";
import { PageTransition } from "@/components/PageTransition";
import { ProjectCard } from "@/components/ProjectCard";
import { useProjects } from "@/hooks/use-projects";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const { data: projects, isLoading, error } = useProjects();

  return (
    <>
      <Navigation />
      <Background3D />
      
      <PageTransition>
        <div className="max-w-7xl mx-auto mt-20">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
              SELECTED <span className="text-rave-purple">WORKS</span>
            </h1>
            <div className="h-1 w-24 bg-rave-green" />
          </motion.div>

          {isLoading ? (
            <div className="h-[50vh] flex items-center justify-center text-rave-blue">
              <Loader2 className="w-12 h-12 animate-spin" />
            </div>
          ) : error ? (
            <div className="p-8 border border-red-500/20 bg-red-500/5 text-red-500 rounded-xl">
              Error loading projects. Please try again later.
            </div>
          ) : projects?.length === 0 ? (
            <div className="text-center py-24 text-gray-500">
              <p className="text-xl">No projects found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects?.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          )}
        </div>
      </PageTransition>
    </>
  );
}
