
import React from "react";
import { motion } from "framer-motion";
import { QrCode, BarChart3, Palette, Clock, Shield, Zap } from "lucide-react";
import { useTheme } from "../../LandingLayout";

export default function FeaturesGrid() {
  const { theme } = useTheme();

  const content = {
    title: "Fonctionnalités Puissantes",
    subtitle: "Tout pour digitaliser votre restaurant",
    features: [
      {
        icon: QrCode,
        title: "Menu QR Instantané",
        description: "Générez un menu QR élégant en quelques clics, accessible depuis n'importe quel smartphone",
        gradient: "from-[#72d674] to-[#5fc45f]",
      },
      {
        icon: Palette,
        title: "Design Personnalisable",
        description: "Personnalisez couleurs, polices et mise en page pour refléter l'identité de votre restaurant",
        gradient: "from-[#FFD1A9] to-[#FFA364]",
      },
      {
        icon: BarChart3,
        title: "Analytics en Temps Réel",
        description: "Suivez consultations, plats populaires et comportements clients avec précision",
        gradient: "from-[#F6A55C] to-[#FF9966]",
      },
      {
        icon: Clock,
        title: "Mise à Jour Instantanée",
        description: "Modifiez prix, disponibilité et descriptions en temps réel sans réimprimer",
        gradient: "from-[#72d674] to-[#5fc45f]",
      },
      {
        icon: Shield,
        title: "Sécurité Garantie",
        description: "Données cryptées et conformité RGPD pour protéger votre restaurant et vos clients",
        gradient: "from-[#FF9966] to-[#F5B97B]",
      },
      {
        icon: Zap,
        title: "Performance Optimale",
        description: "Chargement ultra-rapide et disponibilité garantie à 99.9%",
        gradient: "from-[#FFA364] to-[#F6A55C]",
      },
    ],
  };

  return (
    <section
      className={`py-32 relative overflow-hidden ${theme === "light" ? "bg-white" : "bg-[#1A1A1A]"}`}
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#F5B97B]/20 to-[#F6A55C]/20"
              : "bg-gradient-to-r from-[#F5B97B]/20 to-[#F6A55C]/20"
          }`}
          style={{
            width: "400px",
            height: "400px",
            left: "20%",
            top: "10%",
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#72d674]/20 to-[#5fc45f]/20"
              : "bg-gradient-to-r from-[#72d674]/20 to-[#5fc45f]/20"
          }`}
          style={{
            width: "500px",
            height: "500px",
            right: "20%",
            bottom: "10%",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                theme === "light"
                  ? "bg-[#72d674]/20 text-[#5fc45f]"
                  : "bg-[#72d674]/30 text-[#72d674] border border-[#72d674]/30"
              }`}
            >
              <Zap className="w-4 h-4" />
              6 Fonctionnalités Essentielles
            </div>
          </motion.div>
          <h2
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {content.title}
          </h2>
          <p className={`text-xl ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
            {content.subtitle}
          </p>
        </motion.div>

        {/* Features Grid - 6 Cards in 2 Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className={`group relative rounded-3xl p-8 cursor-pointer transition-all duration-300 h-full flex flex-col ${
                  theme === "light"
                    ? "bg-white shadow-lg hover:shadow-2xl border border-gray-100"
                    : "bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 hover:border-white/20"
                }`}
                style={{
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Glow Effect on Hover */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl`}
                  style={{
                    background: index === 0 || index === 3 ? `linear-gradient(135deg, #72d67433, transparent)` : `linear-gradient(135deg, #F5B97B33, transparent)`,
                  }}
                />

                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${feature.gradient} text-white shadow-lg`}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:translate-x-1 transition-transform duration-300">
                  {feature.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed flex-1 ${
                    theme === "light" ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  {feature.description}
                </p>

                {/* Decorative Corner */}
                <div
                  className={`absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 bg-gradient-to-br ${feature.gradient}`}
                  style={{
                    filter: "blur(20px)",
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
