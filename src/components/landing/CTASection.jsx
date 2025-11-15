
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Menu, BarChart3, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "../../LandingLayout";

export default function CTASection() {
  const { theme } = useTheme();

  const content = {
    badge: "Prêt à démarrer ?",
    title: "Commencez à Construire Votre Restaurant Digital Aujourd'hui",
    subtitle: "Rejoignez des centaines de restaurants qui ont déjà fait le pas vers la digitalisation",
    cta1: "Essai Gratuit",
    cta2: "Contactez-nous",
  };

  return (
    <section className={`py-32 relative overflow-hidden ${
      theme === "light" ? "bg-gradient-to-b from-white to-[#FFFBF5]" : "bg-gradient-to-b from-[#1A1A1A] to-black"
    }`}>
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl ${
          theme === "light"
            ? "bg-gradient-to-r from-[#F5B97B]/20 via-[#72d674]/20 to-[#F6A55C]/20"
            : "bg-gradient-to-r from-[#F5B97B]/30 via-[#72d674]/30 to-[#F6A55C]/30"
        }`}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.05)",
              border: theme === "light" ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Sparkles className="w-4 h-4 text-[#72d674]" />
            <span className="text-sm font-medium">{content.badge}</span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            style={{
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {content.title}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-xl mb-12 ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}
          >
            {content.subtitle}
          </motion.p>

          {/* CTAs - Fixed Direction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            dir="ltr"
          >
            <Button
              size="lg"
              className={`rounded-xl px-8 py-6 text-lg font-semibold transition-all duration-300 ${
                theme === "light"
                  ? "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-2xl hover:shadow-[#72d674]/50 hover:scale-105"
                  : "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-2xl hover:shadow-[#72d674]/50 hover:scale-105"
              }`}
            >
              <span>{content.cta1}</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={`rounded-xl px-8 py-6 text-lg font-semibold transition-all duration-300 ${
                theme === "light"
                  ? "bg-gray-50 border-gray-300 hover:bg-gray-100 hover:scale-105 text-gray-900"
                  : "bg-white/10 border-white/30 hover:bg-white/20 hover:scale-105 text-white hover:text-white hover:border-white/40"
              }`}
              style={{
                backdropFilter: "blur(10px)",
              }}
            >
              <span>{content.cta2}</span>
            </Button>
          </motion.div>

          {/* Floating Elements - Updated with Icons and Reduced Height */}
          <div className="mt-16 flex justify-center gap-4 flex-wrap">
            {[
              { icon: Menu, label: "Menus Digital", color: "from-[#F5B97B] to-[#F6A55C]" },
              { icon: BarChart3, label: "Analytics", color: "from-[#72d674] to-[#5fc45f]" },
              { icon: Zap, label: "Temps Réel", color: "from-[#FFD1A9] to-[#FFA364]" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className={`px-5 py-2.5 rounded-full flex items-center gap-2 ${
                    theme === "light"
                      ? "bg-white shadow-lg"
                      : "bg-white/10 border border-white/20"
                  }`}
                  style={{
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
