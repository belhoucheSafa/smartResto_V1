import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, TrendingUp } from "lucide-react";
import { useTheme } from "../../LandingLayout";

export default function TestimonialsSection() {
  const { theme } = useTheme();

  const content = {
    title: "Ils transforment leur restaurant avec SmartResto",
    subtitle: "Découvrez ce que disent nos restaurateurs",
    testimonials: [
      {
        name: "Amira Ben Salah",
        role: "Propriétaire, Café de la Médina - Tunis",
        text: "SmartResto a transformé notre service. Nos clients adorent le menu QR et nous économisons du temps et de l'argent sur l'impression.",
        rating: 5,
        stat: "+45% Ventes",
      },
      {
        name: "Karim Trabelsi",
        role: "Chef & Propriétaire, Bistrot Moderne - Sousse",
        text: "L'interface est intuitive. Je peux changer mes plats et prix en temps réel, c'est révolutionnaire pour notre business.",
        rating: 5,
        stat: "10min Setup",
      },
      {
        name: "Nadia Hamdi",
        role: "Gérante, Restaurant Les Oliviers - Hammamet",
        text: "Nos clients internationaux apprécient le menu multilingue. Ça simplifie énormément les commandes et réduit les erreurs.",
        rating: 5,
        stat: "3 Langues",
      },
      {
        name: "Mehdi Gharbi",
        role: "Propriétaire, Coffee Corner - Monastir",
        text: "Les analytics nous aident à comprendre ce que nos clients préfèrent. On optimise notre menu grâce aux données.",
        rating: 5,
        stat: "+67% ROI",
      },
      {
        name: "Leila Bouzid",
        role: "Propriétaire, La Table du Chef - Nabeul",
        text: "Design élégant qui correspond parfaitement à l'image de notre restaurant gastronomique. Nos clients sont impressionnés.",
        rating: 5,
        stat: "5★ Avis",
      },
      {
        name: "Yassine Mejri",
        role: "Gérant, Fast & Fresh - Sfax",
        text: "Mise en place en moins d'une heure. Le support client est excellent et toujours disponible pour nous aider.",
        rating: 5,
        stat: "24/7 Support",
      },
    ],
  };

  return (
    <section className={`py-32 relative overflow-hidden ${
      theme === "light" ? "bg-gradient-to-b from-[#FFFBF5] to-white" : "bg-gradient-to-b from-black to-[#1A1A1A]"
    }`}>
      {/* Floating Elements Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-20 h-20 rounded-full ${
              theme === "light" ? "bg-[#F5B97B]/5" : "bg-[#F5B97B]/10"
            }`}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            {content.title}
          </h2>
          <p className={`text-xl ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
            {content.subtitle}
          </p>
        </motion.div>

        {/* Testimonials Masonry Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative rounded-3xl p-8 transition-all duration-300 ${
                index % 2 === 0 ? "lg:mt-12" : ""
              } ${
                theme === "light"
                  ? "bg-white hover:bg-[#FFFBF5] shadow-lg hover:shadow-2xl border border-gray-100"
                  : "bg-gray-900/50 hover:bg-gray-900/80 border border-white/10 hover:border-[#F6A55C]/30"
              }`}
              style={{
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Gradient Overlay on Hover */}
              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br from-[#F5B97B] to-[#F6A55C]`} />

              {/* Quote Icon with Animation */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                className="relative"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-[#F5B97B] to-[#F6A55C] text-white shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <Quote className="w-7 h-7" />
                </div>
                {/* Floating Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2 rounded-xl border-2 border-dashed border-[#F6A55C]/20"
                />
              </motion.div>

              {/* Stars - Yellow Color */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 + i * 0.1, type: "spring" }}
                  >
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              {/* Text */}
              <p className={`text-base leading-relaxed mb-6 ${
                theme === "light" ? "text-gray-700" : "text-gray-300"
              }`}>
                "{testimonial.text}"
              </p>

              {/* Stat Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${
                  theme === "light"
                    ? "bg-gradient-to-r from-[#F5B97B]/10 to-[#F6A55C]/10 border border-[#F6A55C]/20"
                    : "bg-gradient-to-r from-[#F5B97B]/20 to-[#F6A55C]/20 border border-[#F6A55C]/30"
                }`}
              >
                <TrendingUp className="w-4 h-4 text-[#F6A55C]" />
                <span className="text-sm font-bold text-[#F6A55C]">{testimonial.stat}</span>
              </motion.div>

              {/* Author */}
              <div className="flex items-center gap-3 relative">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${
                    theme === "light"
                      ? "bg-gradient-to-br from-[#F5B97B]/20 to-[#F6A55C]/20 text-[#F6A55C]"
                      : "bg-gradient-to-br from-[#F5B97B]/30 to-[#F6A55C]/30 text-[#F5B97B]"
                  }`}
                >
                  {testimonial.name.charAt(0)}
                </motion.div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Decorative Corner Element */}
              <motion.div
                animate={{
                  rotate: [0, 90, 180, 270, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className={`absolute top-4 right-4 w-8 h-8 rounded-lg ${
                  theme === "light" ? "bg-[#F6A55C]/10" : "bg-[#F5B97B]/20"
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className={`text-lg mb-4 ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
            Rejoignez plus de 500+ restaurants satisfaits
          </p>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
              theme === "light"
                ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white shadow-lg"
                : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white shadow-xl"
            }`}>
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-bold">4.9/5</span>
              <span className="opacity-90">• 2,450 avis</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}