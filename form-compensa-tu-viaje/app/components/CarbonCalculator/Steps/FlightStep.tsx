import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FieldErrors } from "react-hook-form";
import { MapPin, Plane, Wind, Users, CreditCard } from "lucide-react";
import { cn } from "../../../utils/cn";
import type { FormData } from "../../../types/carbon";

interface FlightStepProps {
  register: any;
  watch: any;
  errors: FieldErrors<FormData>;
  setValue: (name: keyof FormData, value: any, options?: any) => void;
}

export const FlightStep = ({ register, watch, errors, setValue }: FlightStepProps) => {
  const origin = watch("origin");
  const destination = watch("destination");
  const aircraftType = watch("aircraftType");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock distance calculation animation
  const [distance, setDistance] = useState(0);
  
  useEffect(() => {
    if (origin && destination) {
      // Simulate calculation
      let start = 0;
      const end = 1250; // Mock km
      const duration = 1000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quart
        const ease = 1 - Math.pow(1 - progress, 4);
        
        setDistance(Math.floor(start + (end - start) * ease));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [origin, destination]);

  const handleSelectSuggestion = (value: string) => {
    setValue("origin", value, { shouldValidate: true });
    setShowSuggestions(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="relative group">
            <label className="block text-sm font-medium text-bio-text mb-2 flex items-center gap-2">
              <MapPin size={16} className="text-bio-primary" /> Origen
            </label>
            <input
              {...register("origin", { required: "El origen es requerido" })}
              onFocus={()=>setShowSuggestions(true)}
              onBlur={() => setTimeout(()=>setShowSuggestions(false), 200)}
              className={cn(
                "w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 outline-none",
                errors.origin ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-bio-secondary focus:ring-4 focus:ring-bio-secondary/10"
              )}
              placeholder="¿Desde dónde vuelas?"
              autoComplete="on"
            />
            {/* Mock Autocomplete Dropdown Animation */}
            <AnimatePresence>
              {showSuggestions && origin && origin.length > 1 && !destination && !origin.includes('C') && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: 10, height: 0 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20"
                >
                  <div
                  onClick={()=> handleSelectSuggestion("Santiago, Chile (CSL)")}
                   className="p-3 text-sm text-gray-500 hover:bg-bio-bg cursor-pointer transition-colors">
                  <Plane size={14} className="text-gray-400"/> Santiago,Chile (SCL)
                  </div>
            
                  <div 
                  onClick={() => handleSelectSuggestion("São Paulo, Brasil (GRU)")}
                  className="p-3 text-sm text-gray-500 hover:bg-bio-bg cursor-pointer transition-colors">
                    <Plane size={14} className="text-gray-400" /> São Paulo, Brasil (GRU)
                  </div>
                  <div
                  onClick={() => handleSelectSuggestion("Lima, Perú (LIM)")}
                    className="p-3 text-sm text-gray-600 hover:bg-bio-bg cursor-pointer transition-colors flex items-center gap-2"
                  >
                    <Plane size={14} className="text-gray-400" /> Lima, Perú (LIM)

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-bio-text mb-2 flex items-center gap-2">
              <MapPin size={16} className="text-bio-accent" /> Destino
            </label>
            <input
              {...register("destination", { required: "El destino es requerido" })}
              className={cn(
                "w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 outline-none",
                errors.destination ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-bio-secondary focus:ring-4 focus:ring-bio-secondary/10"
              )}
              placeholder="¿Hacia dónde vas?"
            />
          </div>
        </div>

        {/* Visual Map Representation */}
        <div className="relative h-48 md:h-auto bg-bio-secondary/5 rounded-2xl border border-bio-secondary/20 flex items-center justify-center overflow-hidden">
          {origin && destination ? (
            <div className="text-center">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mb-2"
              >
                <Plane className="w-12 h-12 text-bio-primary mx-auto" />
              </motion.div>
              <div className="text-3xl font-bold text-bio-text">
                {distance} <span className="text-sm font-normal text-gray-500">km</span>
              </div>
              <p className="text-xs text-bio-primary-light mt-1">Distancia estimada</p>
            </div>
          ) : (
            <div className="text-gray-400 text-sm flex flex-col items-center">
              <Wind className="mb-2 opacity-50" />
              Ingresa tu ruta para calcular
            </div>
          )}
          
          {/* Decorative dashed line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <path d="M 20 100 Q 150 20 280 100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" className="text-bio-text" />
          </svg>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-bio-text">Clase de Vuelo</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: "economy", label: "Económica", icon: Users, factor: "1x" },
            { id: "business", label: "Business", icon: CreditCard, factor: "1.5x" },
            { id: "first", label: "Primera", icon: Plane, factor: "2x" },
          ].map((type) => (
            <label
              key={type.id}
              className={cn(
                "relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
                aircraftType === type.id 
                  ? "border-bio-primary bg-bio-primary/5" 
                  : "border-gray-100 bg-white hover:border-bio-primary/30"
              )}
            >
              <input
                type="radio"
                value={type.id}
                {...register("aircraftType")}
                className="sr-only"
              />
              <type.icon className={cn(
                "w-8 h-8 mb-3 transition-colors",
                aircraftType === type.id ? "text-bio-primary" : "text-gray-400"
              )} />
              <span className="font-medium text-bio-text">{type.label}</span>
              <span className="text-xs text-gray-500 mt-1">Emisiones {type.factor}</span>
              
              {aircraftType === type.id && (
                <motion.div
                  className="absolute inset-0 border-2 border-bio-primary rounded-xl pointer-events-none"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
