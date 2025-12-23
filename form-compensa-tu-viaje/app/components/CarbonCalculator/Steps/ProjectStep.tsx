import { motion } from "framer-motion";
import { Users, TreeDeciduous, Info } from "lucide-react";
import { cn } from "../../../utils/cn";
import { Tooltip } from "../Tooltip";
import type { FormData } from "../../../types/carbon";

interface ProjectStepProps {
  register: any;
  watch: any;
  setValue: (name: keyof FormData, value: any, options?: any) => void;
}

export const ProjectStep = ({ register, watch, setValue }: ProjectStepProps) => {
  const projectType = watch("projectType");
  
  const projects = [
    {
      id: "social",
      title: "Impacto Social",
      description: "Apoya comunidades vulnerables a través de educación y energía limpia.",
      icon: Users,
      color: "bg-bio-accent",
      stats: "5 Familias",
      detail: "Proyectos de cocinas limpias en Perú"
    },
    {
      id: "environmental",
      title: "Reforestación",
      description: "Restaura ecosistemas nativos y protege la biodiversidad local.",
      icon: TreeDeciduous,
      color: "bg-bio-primary",
      stats: "12 Árboles",
      detail: "Conservación de bosque valdiviano"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-bio-text">Elige tu impacto</h2>
        <p className="text-gray-500">Tu vuelo generó aproximadamente <span className="font-bold text-bio-primary">0.4 toneladas</span> de CO₂</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setValue("projectType", project.id as any)}
            className="group cursor-pointer"
          >
            <motion.div
              className={cn(
                "relative w-full transition-all duration-300",
                projectType === project.id ? "ring-4 ring-bio-secondary/30 rounded-2xl" : ""
              )}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Card Content */}
              <div className={cn(
                "relative rounded-2xl p-6 flex flex-col justify-between border shadow-sm transition-colors bg-white min-h-[16rem]",
                projectType === project.id ? "border-bio-secondary" : "border-gray-100"
              )}
              >
                <div>
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white", project.color)}>
                    <project.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-bio-text mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{project.description}</p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Impacto</span>
                    <span className="font-bold text-bio-text">{project.stats}</span>
                  </div>
                  <Tooltip content="Ver detalles">
                    <Info size={18} className="text-gray-300 hover:text-bio-secondary transition-colors" />
                  </Tooltip>
                </div>

                {/* Selection Ripple Effect */}
                {projectType === project.id && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 bg-bio-secondary/20 rounded-2xl z-0 pointer-events-none"
                  />
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
