import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Smartphone, LayoutDashboard, Shield, Sparkles } from "lucide-react";
import { useTheme, useLanguage } from "../../LandingLayout";

export default function VisionSection() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const content = {
    fr: {
      badge: "Une Plateforme, Trois Expériences",
      title: "L'Écosystème Complet pour Restaurants Digitaux",
      chapters: [
        {
          icon: Shield,
          number: "01",
          title: "SuperAdmin Dashboard",
          description: "Gérez l'ensemble de la plateforme. Contrôlez restaurants, clients, et partenaires publicitaires depuis un tableau de bord central puissant.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
          color: "orange",
        },
        {
          icon: LayoutDashboard,
          number: "02",
          title: "Restaurant Owner Dashboard",
          description: "Créez et gérez vos menus digitaux, suivez vos performances en temps réel, et contrôlez chaque aspect de votre présence numérique.",
          image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&auto=format&fit=crop",
          color: "peach",
        },
        {
          icon: Smartphone,
          number: "03",
          title: "Application Mobile Client",
          description: "Menu QR élégant et interactif. Vos clients scannent, explorent, et commandent via une interface moderne et intuitive.",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop",
          color: "amber",
        },
      ],
    },
    ar: {
      badge: "منصة واحدة، ثلاث تجارب",
      title: "النظام البيئي الكامل للمطاعم الرقمية",
      chapters: [
        {
          icon: Shield,
          number: "01",
          title: "لوحة المشرف العام",
          description: "أدر المنصة بالكامل. تحكم في المطاعم والعملاء والشركاء الإعلانيين من لوحة تحكم مركزية قوية.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
          color: "orange",
        },
        {
          icon: LayoutDashboard,
          number: "02",
          title: "لوحة صاحب المطعم",
          description: "أنشئ وأدر قوائمك الرقمية، تتبع أداءك في الوقت الفعلي، وتحكم في كل جانب من تواجدك الرقمي.",
          image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&auto=format&fit=crop",
          color: "peach",
        },
        {
          icon: Smartphone,
          number: "03",
          title: "تطبيق العميل المحمول",
          description: "قائمة QR أنيقة وتفاعلية. يقوم عملاؤك بالمسح والاستكشاف والطلب عبر واجهة عصرية وبديهية.",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop",
          color: "amber",
        },
      ],
    },
  };

  const t = content[language];

  return (
    <section
      ref={containerRef}
      className={`py-32 relative overflow-hidden ${
        theme === "light" ? "bg-gradient-to-b from-white via-[#FFFBF5] to-white" : "bg-gradient-to-b from-[#1A1A1A] via-black to-[#1A1A1A]"
      }`}
    >
      {/* Animated Background Gradient */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.3]),
        }}
        className="absolute inset-0"
      >
        <div
          className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#F5B97B]/20 to-[#F6A55C]/20"
              : "bg-gradient-to-r from-[#F5B97B]/30 to-[#F6A55C]/30"
          }`}
        />
        <div
          className={`absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#FFE4C4]/20 to-[#FFDAB9]/20"
              : "bg-gradient-to-r from-[#FFE4C4]/30 to-[#FFDAB9]/30"
          }`}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.05)",
              border: theme === "light" ? "1px solid #E5E7EB" : "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Sparkles className={`w-4 h-4 ${theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}`} />
            <span className="text-sm font-medium">{t.badge}</span>
          </motion.div>
          <h2
            className="text-4xl md:text-6xl font-bold"
            style={{
              fontFamily: language === "ar" ? "Cairo, sans-serif" : "Poppins, sans-serif",
            }}
          >
            {t.title}
          </h2>
        </motion.div>

        {/* Vision Cards - Vertical Stack with Alternating Layout */}
        <div className="space-y-32">
          {t.chapters.map((chapter, index) => {
            const Icon = chapter.icon;
            const isEven = index % 2 === 0;
            const y = useTransform(scrollYProgress, [0, 1], [100 * (index + 1), -100 * (index + 1)]);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  isEven ? "" : "md:grid-flow-dense"
                }`}
              >
                {/* Content Side */}
                <motion.div
                  className={`space-y-6 ${isEven ? "" : "md:col-start-2"}`}
                  whileHover={{ x: isEven ? 10 : -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Number Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br ${
                        chapter.color === "orange"
                          ? "from-[#F5B97B] to-[#F6A55C]"
                          : chapter.color === "peach"
                          ? "from-[#FFD1A9] to-[#FFA364]"
                          : "from-[#FFE4C4] to-[#F5B97B]"
                      } text-white font-bold text-2xl shadow-xl`}
                    >
                      <Icon className="w-10 h-10" />
                    </div>
                    <div
                      className={`text-6xl font-bold opacity-20 ${
                        theme === "light" ? "text-gray-300" : "text-white/10"
                      }`}
                      style={{
                        fontFamily: "Poppins, sans-serif",
                      }}
                    >
                      {chapter.number}
                    </div>
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-3xl md:text-4xl font-bold leading-tight"
                    style={{
                      fontFamily: language === "ar" ? "Cairo, sans-serif" : "Poppins, sans-serif",
                    }}
                  >
                    {chapter.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className={`text-lg leading-relaxed ${
                      theme === "light" ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    {chapter.description}
                  </motion.p>

                  {/* Accent Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className={`h-1 w-24 rounded-full bg-gradient-to-r ${
                      chapter.color === "orange"
                        ? "from-[#F5B97B] to-[#F6A55C]"
                        : chapter.color === "peach"
                        ? "from-[#FFD1A9] to-[#FFA364]"
                        : "from-[#FFE4C4] to-[#F5B97B]"
                    }`}
                    style={{
                      transformOrigin: isEven ? "left" : "right",
                    }}
                  />
                </motion.div>

                {/* Image Side */}
                <motion.div
                  style={{ y: y }}
                  className={`relative group ${isEven ? "" : "md:col-start-1 md:row-start-1"}`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    whileHover={{ scale: 1.05, rotate: isEven ? 2 : -2 }}
                    className={`relative rounded-3xl overflow-hidden shadow-2xl ${
                      theme === "light" ? "border-4 border-white" : "border-2 border-white/10"
                    }`}
                  >
                    {/* Image */}
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="w-full h-96 object-cover"
                    />

                    {/* Overlay Gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${
                        chapter.color === "orange"
                          ? "from-[#F6A55C]/80 via-[#F6A55C]/20 to-transparent"
                          : chapter.color === "peach"
                          ? "from-[#FFA364]/80 via-[#FFA364]/20 to-transparent"
                          : "from-[#F5B97B]/80 via-[#F5B97B]/20 to-transparent"
                      } opacity-60 group-hover:opacity-80 transition-opacity duration-300`}
                    />

                    {/* Floating Number */}
                    <div className="absolute bottom-6 right-6">
                      <div
                        className="text-white/20 font-bold text-9xl leading-none"
                        style={{
                          fontFamily: "Poppins, sans-serif",
                          textShadow: "0 0 40px rgba(0,0,0,0.5)",
                        }}
                      >
                        {chapter.number}
                      </div>
                    </div>

                    {/* Glow Effect */}
                    <motion.div
                      animate={{
                        opacity: [0.4, 0.6, 0.4],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-2xl bg-gradient-to-r ${
                        chapter.color === "orange"
                          ? "from-[#F5B97B] to-[#F6A55C]"
                          : chapter.color === "peach"
                          ? "from-[#FFD1A9] to-[#FFA364]"
                          : "from-[#FFE4C4] to-[#F5B97B]"
                      }`}
                    />
                  </motion.div>

                  {/* Decorative Elements */}
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`absolute -top-6 ${isEven ? "-right-6" : "-left-6"} w-32 h-32 rounded-full blur-2xl opacity-50 bg-gradient-to-r ${
                      chapter.color === "orange"
                        ? "from-[#F5B97B] to-[#F6A55C]"
                        : chapter.color === "peach"
                        ? "from-[#FFD1A9] to-[#FFA364]"
                        : "from-[#FFE4C4] to-[#F5B97B]"
                    }`}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`inline-block w-2 h-2 rounded-full ${
              theme === "light" ? "bg-[#F6A55C]" : "bg-[#F5B97B]"
            }`}
          />
        </motion.div>
      </div>
    </section>
  );
}