import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function MobileLoading() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(createPageUrl("MobileWelcome"));
    }, 3000); // 3 seconds delay
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50 flex items-center justify-center overflow-hidden relative">
      {/* Animated background circles */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-orange-200/30 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-amber-200/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Coffee cup animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="relative w-32 h-32"
            animate={{ rotate: [0, -5, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <motion.path
                d="M20,40 L20,70 Q20,80 30,80 L60,80 Q70,80 70,70 L70,40 Z"
                fill="#F6A55C"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <ellipse cx="45" cy="40" rx="25" ry="8" fill="#D68844" />
              <motion.path
                d="M70,50 Q85,50 85,60 Q85,70 70,70"
                stroke="#F6A55C"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.g
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -15, opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              >
                <path
                  d="M35,25 Q35,15 40,15"
                  stroke="#D68844"
                  strokeWidth="2"
                  fill="none"
                />
              </motion.g>
              <motion.g
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -15, opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                <path
                  d="M45,20 Q45,10 50,10"
                  stroke="#D68844"
                  strokeWidth="2"
                  fill="none"
                />
              </motion.g>
              <motion.g
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -15, opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                <path
                  d="M55,25 Q55,15 60,15"
                  stroke="#D68844"
                  strokeWidth="2"
                  fill="none"
                />
              </motion.g>
            </svg>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <h1 className="text-3xl font-bold text-orange-900 mb-2">
            Bella Italia
          </h1>
          <p className="text-orange-700/80 text-sm">Preparing your menu...</p>
        </motion.div>

        {/* Loading dots */}
        <div className="flex gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-orange-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
