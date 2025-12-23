import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Leaf, CreditCard, ChevronRight } from "lucide-react";
import type { FormData } from "../../../types/carbon";

interface PaymentStepProps {
  formData: FormData;
  onComplete: () => void;
}

export const PaymentStep = ({ formData, onComplete }: PaymentStepProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [certificateId, setCertificateId] = useState("0000");

  useEffect(() => {
    setCertificateId(Math.floor(Math.random() * 10000).toString());
  }, []);

  const handlePayment = () => {
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      setIsCompleted(true);
      onComplete();
    }, 2000);
  };

  if (isCompleted) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center py-12 space-y-6"
      >
        <div className="relative w-24 h-24 mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-full h-full bg-green-100 rounded-full flex items-center justify-center text-green-600"
          >
            <Check size={48} strokeWidth={3} />
          </motion.div>
          {/* Eco Confetti */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 1, x: 0, y: 0 }}
              animate={{ 
                opacity: 0, 
                x: (Math.random() - 0.5) * 200, 
                y: (Math.random() - 0.5) * 200,
                rotate: Math.random() * 360
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 text-bio-primary"
            >
              <Leaf size={12} />
            </motion.div>
          ))}
        </div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-bio-text">¡Compensación Exitosa!</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Gracias por contribuir a un futuro más verde. Hemos enviado tu certificado a <span className="font-medium text-bio-text">{formData.email}</span>.
          </p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-xl shadow-lg max-w-sm mx-auto border border-bio-accent/20 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-bio-primary to-bio-secondary" />
          <h3 className="font-serif text-xl text-bio-text mb-4">Certificado de Impacto</h3>
          <div className="space-y-3 text-sm text-left">
            <div className="flex justify-between">
              <span className="text-gray-500">Beneficiario</span>
              <span className="font-medium">{formData.email.split('@')[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Proyecto</span>
              <span className="font-medium capitalize">{formData.projectType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Compensación</span>
              <span className="font-medium text-bio-primary">0.4 tCO₂e</span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs text-gray-400">ID: #ECO-{certificateId}</span>
            <Leaf size={16} className="text-bio-primary" />
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-bio-text mb-4">Resumen del Viaje</h3>
        <div className="relative pl-6 border-l-2 border-gray-100 space-y-6">
          <div className="relative">
            <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-bio-secondary border-2 border-white shadow-sm" />
            <p className="text-sm text-gray-400">Origen</p>
            <p className="font-medium text-bio-text">{formData.origin}</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-bio-primary border-2 border-white shadow-sm" />
            <p className="text-sm text-gray-400">Destino</p>
            <p className="font-medium text-bio-text">{formData.destination}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
        
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-gray-400 text-sm mb-1">Total a pagar</p>
            <h3 className="text-3xl font-bold">$12.50 USD</h3>
          </div>
          <CreditCard className="text-white/80" />
        </div>

        <div className="space-y-4">
          <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-5 bg-gray-600 rounded flex items-center justify-center text-[8px]">CARD</div>
              <span className="text-sm tracking-wider">•••• •••• •••• 4242</span>
            </div>
          </div>
          <button
            onClick={handlePayment}
            disabled={isLoading}
            className="w-full py-3 bg-bio-primary hover:bg-bio-primary-light text-white rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-bio-primary/20"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Leaf size={20} />
              </motion.div>
            ) : (
              <>
                Pagar y Compensar <ChevronRight size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
