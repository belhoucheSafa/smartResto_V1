
import React from "react";
import { motion } from "framer-motion";
import { Store, Smartphone, Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "../../LandingLayout";

export default function DualExperience() {
  const { theme } = useTheme();

  // Content object updated to be directly in French, removing language keys
  const content = {
    badge: "Deux Univers Connectés",
    title: "Pour les Restaurateurs et Leurs Clients",
    subtitle: "Une expérience fluide de bout en bout",
    restaurant: {
      title: "Propriétaires de Restaurants",
      tagline: "Contrôle total sur votre expérience digitale",
      features: [
        "Créez votre menu digital en 10 minutes",
        "Gérez produits, prix et catégories en temps réel",
        "Suivez analytics et statistiques détaillées",
        "Intégrez des promotions et publicités",
      ],
      cta: "Créer Mon Menu",
    },
    customer: {
      title: "Clients & Visiteurs",
      tagline: "Un menu moderne et interactif",
      features: [
        "Scannez le QR code à la table",
        "Explorez le menu avec images et descriptions",
        "Filtrez par allergènes et préférences",
        "Commandez directement depuis votre téléphone",
      ],
      cta: "Voir la Démo",
    },
  };

  // Removed: const t = content[language]; as content is now monolithic

  return (
    <section className={`py-32 relative overflow-hidden ${
      theme === "light" ? "bg-gradient-to-b from-white to-[#FFFBF5]" : "bg-gradient-to-b from-[#1A1A1A] to-black"
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10 ${
            // Updated via color to #72d674
            theme === "light"
              ? "bg-gradient-to-r from-[#F5B97B] via-[#72d674] to-[#F6A55C]"
              : "bg-gradient-to-r from-[#F5B97B] via-[#72d674] to-[#F6A55C]"
          }`}
          style={{
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.05)",
              border: theme === "light" ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            {/* Updated Sparkles icon color */}
            <Sparkles className="w-4 h-4 text-[#72d674]" />
            <span className="text-sm font-medium">{content.badge}</span>
          </motion.div>
          <h2
            className="text-4xl md:text-6xl font-bold mb-4"
            // Font family now always Poppins, sans-serif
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

        {/* New Split Layout with Large Images */}
        <div className="space-y-24">
          {/* Restaurant Owner Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#F5B97B] to-[#F6A55C] text-white shadow-lg`}
                >
                  <Store className="w-8 h-8" />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-bold">{content.restaurant.title}</h3>
                  <p className={`${theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}`}>
                    {content.restaurant.tagline}
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {content.restaurant.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      theme === "light" ? "bg-[#F5B97B]/20 text-[#F6A55C]" : "bg-[#F5B97B]/30 text-[#F5B97B]"
                    }`}>
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-base">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <Button
                className={`rounded-xl px-6 py-6 font-semibold transition-all duration-300 ${
                  theme === "light"
                    ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white hover:shadow-lg"
                    : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white hover:shadow-lg"
                }`}
              >
                {content.restaurant.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Large Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <div className={`rounded-3xl overflow-hidden shadow-2xl ${
                theme === "light" ? "border-4 border-white" : "border-2 border-white/10"
              }`}>
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop"
                  alt="Restaurant Dashboard"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F6A55C]/60 via-transparent to-transparent opacity-80" />
              </div>
              {/* Glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] opacity-0 group-hover:opacity-50 blur-2xl -z-10 transition-opacity duration-300" />
            </motion.div>
          </motion.div>

          {/* Customer Section - Reversed Layout */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Large Image - First on Desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group lg:order-first"
            >
              <div className={`rounded-3xl overflow-hidden shadow-2xl ${
                theme === "light" ? "border-4 border-white" : "border-2 border-white/10"
              }`}>
                <img
                  src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&auto=format&fit=crop"
                  alt="QR Code Scanning"
                  className="w-full h-[400px] object-cover"
                />
                {/* Updated image overlay color */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#72d674]/60 via-transparent to-transparent opacity-80" />
              </div>
              {/* Glow - Updated colors */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-[#72d674] to-[#5fc45f] opacity-0 group-hover:opacity-50 blur-2xl -z-10 transition-opacity duration-300" />
            </motion.div>

            {/* Content */}
            <div className="space-y-6 lg:order-last">
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  // Updated icon background gradient colors
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#72d674] to-[#5fc45f] text-white shadow-lg`}
                >
                  <Smartphone className="w-8 h-8" />
                </motion.div>
                <div>
                  <h3 className="text-3xl font-bold">{content.customer.title}</h3>
                  {/* Updated tagline text color */}
                  <p className={`${theme === "light" ? "text-[#72d674]" : "text-[#72d674]"}`}>
                    {content.customer.tagline}
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {content.customer.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      // Updated feature checkmark colors
                      theme === "light" ? "bg-[#72d674]/20 text-[#5fc45f]" : "bg-[#72d674]/30 text-[#72d674]"
                    }`}>
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-base">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <Button
                className={`rounded-xl px-6 py-6 font-semibold transition-all duration-300 ${
                  // Updated button colors and hover effects
                  theme === "light"
                    ? "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-lg"
                    : "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-lg"
                }`}
              >
                {content.customer.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
