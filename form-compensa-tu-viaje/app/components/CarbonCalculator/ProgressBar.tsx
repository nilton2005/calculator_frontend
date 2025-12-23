import { motion } from "framer-motion";
import {cn} from "../../utils/cn"

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  return (
    <div className="w-full max-w-md mx-auto mb-12">
      <div className="flex justify-between mb-2">
        {["Vuelo", "Proyecto", "Pago"].map((label, i) => (
          <span 
            key={label} 
            className={cn(
              "text-xs font-medium transition-colors duration-300",
              i <= currentStep ? "text-bio-primary" : "text-gray-400"
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-bio-primary"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
};
