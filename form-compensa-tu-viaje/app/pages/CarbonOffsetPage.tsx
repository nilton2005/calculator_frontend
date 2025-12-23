import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";
import type { FormData } from "../types/carbon";

import { Background } from "../components/CarbonCalculator/Background";
import { ProgressBar } from "../components/CarbonCalculator/ProgressBar";
import { FlightStep } from "../components/CarbonCalculator/Steps/FlightStep";
import { ProjectStep } from "../components/CarbonCalculator/Steps/ProjectStep";
import { PaymentStep } from "../components/CarbonCalculator/Steps/PaymentStep";

export function CarbonOffsetPage() {
  const [step, setStep] = useState(0);
  const { register, handleSubmit, watch, formState: { errors }, setValue, trigger } = useForm<FormData>({
    defaultValues: {
      origin: "",
      destination: "",
      aircraftType: "economy",
      projectType: null,
      email: "usuario@ejemplo.com" // Default email for demo
    }
  });

  const formData = watch();

  const nextStep = async () => {
    let isValid = false;
    if (step === 0) {
      isValid = await trigger(["origin", "destination", "aircraftType"]);
    } else if (step === 1) {
      if (!formData.projectType){
        isValid = false;
      } else {
        isValid = true;
      }
    }
    if (isValid) setStep((s) => Math.min(s + 1, 2));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <main className="min-h-screen flex items-center justify-center p-4 font-sans relative">
      <Background />
      
      <div className="w-full max-w-2xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-6 md:p-10 relative overflow-hidden"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bio-primary/10 text-bio-primary text-xs font-bold uppercase tracking-widest mb-4">
              <Leaf size={12} /> Carbon Offset
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-bio-text mb-2">
              Compensa tu Viaje
            </h1>
            <p className="text-gray-500">Calcula y neutraliza tu huella de carbono en minutos.</p>
          </div>

          <ProgressBar currentStep={step} totalSteps={3} />

          {/* Steps Content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <FlightStep key="step1" register={register} watch={watch} errors={errors} setValue={setValue}/>
              )}
              {step === 1 && (
                <ProjectStep key="step2" register={register} watch={watch} setValue={setValue} />
              )}
              {step === 2 && (
                <PaymentStep key="step3" formData={formData} onComplete={() => {}} />
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Footer */}
          {step < 2 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                onClick={prevStep}
                disabled={step === 0}
                className={cn(
                  "flex items-center gap-2 px-6 py-2 rounded-xl font-medium transition-colors",
                  step === 0 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <ChevronLeft size={18} /> Anterior
              </button>
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-3 bg-bio-text text-white rounded-xl font-medium shadow-lg shadow-bio-text/20 hover:bg-gray-800 transition-all hover:scale-105 active:scale-95"
              >
                Siguiente <ChevronRight size={18} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
