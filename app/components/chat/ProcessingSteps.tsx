"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed } from "lucide-react";

interface ProcessingStepsProps {
  currentStep: number;
}

const steps = [
  "Analyzing your prompt...",
  "Searching YouTube Data...",
  "Synthesizing best results...",
];

export default function ProcessingSteps({ currentStep }: ProcessingStepsProps) {
  return (
    <div style={{ display: 'flex', width: '100%', alignItems: 'flex-start', gap: '20px' }}>
      
      {/* AI Processing Avatar */}
      <div style={{ flexShrink: 0 }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #1A65D7, #4D90FE)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(26,101,215,0.4)', position: 'relative' }}>
           <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(255,255,255,0.3), transparent)', borderRadius: '50%' }} />
           <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <CircleDashed style={{ width: '20px', height: '20px', color: 'white', zIndex: 1 }} strokeWidth={2} />
           </motion.div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '6px' }}>
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                color: isCompleted ? '#c4c7c5' : isActive ? '#f8f9fa' : '#5f6368' 
              }}
            >
              <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '18px', height: '18px' }}>
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle2 style={{ width: '16px', height: '16px', color: '#34A853' }} strokeWidth={3} />
                  </motion.div>
                ) : isActive ? (
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#8ab4f8', boxShadow: '0 0 10px rgba(138, 180, 248, 0.6)' }} />
                  </motion.div>
                ) : (
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#3d4043' }} />
                )}
              </div>
              <span style={{ fontSize: '15px', fontWeight: isActive ? 500 : 400, letterSpacing: '0.2px' }}>
                {step}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
