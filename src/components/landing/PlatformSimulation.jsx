import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, TrendingUp, QrCode, Users, ArrowRight, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme, useLanguage } from "../../LandingLayout";

export default function PlatformSimulation() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [activeScene, setActiveScene] = useState(0);

  const content = {
    fr: {
      title: "Découvrez SmartResto en Action",
      subtitle: "Une expérience immersive de la plateforme",
      scenes: [
        {
          title: "SuperAdmin Dashboard",
          description: "Gérez restaurants, clients et partenaires depuis un seul endroit",
          cta: "Voir le Dashboard",
        },
        {
          title: "Restaurant Owner Dashboard",
          description: "Créez et gérez vos menus digitaux en temps réel",
          cta: "Gérer Mon Menu",
        },
        {
          title: "Application Client",
          description: "Menu QR élégant pour vos clients",
          cta: "Voir l'Expérience",
        },
      ],
      menuItems: [
        { name: "Pizza Margherita", price: "18 TND" },
        { name: "Salade César", price: "12 TND" },
        { name: "Burger Classic", price: "22 TND" },
        { name: "Pasta Carbonara", price: "16 TND" },
        { name: "Cappuccino", price: "6 TND" },
        { name: "Tiramisu", price: "10 TND" },
        { name: "Smoothie Fruits", price: "8 TND" },
        { name: "Plat du Jour", price: "25 TND" },
      ],
    },
    ar: {
      title: "اكتشف SmartResto في العمل",
      subtitle: "تجربة غامرة للمنصة",
      scenes: [
        {
          title: "لوحة المشرف العام",
          description: "أدر المطاعم والعملاء والشركاء من مكان واحد",
          cta: "عرض اللوحة",
        },
        {
          title: "لوحة صاحب المطعم",
          description: "أنشئ وأدر قوائمك الرقمية في الوقت الفعلي",
          cta: "إدارة قائمتي",
        },
        {
          title: "تطبيق العميل",
          description: "قائمة QR أنيقة لعملائك",
          cta: "عرض التجربة",
        },
      ],
      menuItems: [
        { name: "بيتزا مارغريتا", price: "18 دت" },
        { name: "سلطة قيصر", price: "12 دت" },
        { name: "برجر كلاسيك", price: "22 دت" },
        { name: "باستا كاربونارا", price: "16 دت" },
        { name: "كابتشينو", price: "6 دت" },
        { name: "تيراميسو", price: "10 دت" },
        { name: "عصير فواكه", price: "8 دت" },
        { name: "طبق اليوم", price: "25 دت" },
      ],
    },
  };

  const t = content[language];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 opacity-30">
        <div
          className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#F5B97B]/30 to-[#F6A55C]/30"
              : "bg-gradient-to-r from-[#F5B97B]/30 to-[#F6A55C]/30"
          }`}
        />
        <div
          className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl ${
            theme === "light"
              ? "bg-gradient-to-r from-[#FFE4C4]/30 to-[#FFD1A9]/30"
              : "bg-gradient-to-r from-[#FFE4C4]/30 to-[#FFD1A9]/30"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{
              fontFamily: language === "ar" ? "Cairo, sans-serif" : "Poppins, sans-serif",
            }}
          >
            {t.title}
          </h2>
          <p className={`text-xl ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
            {t.subtitle}
          </p>
        </motion.div>

        {/* Scene Selector */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {t.scenes.map((scene, index) => (
            <Button
              key={index}
              variant={activeScene === index ? "default" : "outline"}
              onClick={() => setActiveScene(index)}
              className={`rounded-xl transition-all duration-300 ${
                activeScene === index
                  ? theme === "light"
                    ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white hover:from-[#F5B97B] hover:to-[#F6A55C]"
                    : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white hover:from-[#F5B97B] hover:to-[#F6A55C]"
                  : theme === "light"
                  ? "bg-gray-50 border-gray-300 hover:bg-gray-100 text-gray-900"
                  : "bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/40"
              }`}
            >
              {scene.title}
            </Button>
          ))}
        </div>

        {/* Animated Scenes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            {/* Scene 1: SuperAdmin Dashboard */}
            {activeScene === 0 && (
              <div
                className={`rounded-3xl p-12 ${
                  theme === "light"
                    ? "bg-white shadow-2xl"
                    : "bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10"
                }`}
                style={{ backdropFilter: "blur(20px)" }}
              >
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`rounded-2xl p-6 ${
                      theme === "light" ? "bg-[#F5B97B]/10" : "bg-[#F5B97B]/30"
                    }`}
                  >
                    <QrCode className="w-8 h-8 mb-3" />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-3xl font-bold mb-1"
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        45
                      </motion.span>
                    </motion.div>
                    <p className="text-sm opacity-70">Restaurants</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className={`rounded-2xl p-6 ${
                      theme === "light" ? "bg-[#FFD1A9]/10" : "bg-[#FFD1A9]/30"
                    }`}
                  >
                    <Users className="w-8 h-8 mb-3" />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-3xl font-bold mb-1"
                    >
                      1,250
                    </motion.div>
                    <p className="text-sm opacity-70">Utilisateurs</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className={`rounded-2xl p-6 ${
                      theme === "light" ? "bg-[#FFE4C4]/10" : "bg-[#FFE4C4]/30"
                    }`}
                  >
                    <TrendingUp className="w-8 h-8 mb-3" />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="text-3xl font-bold mb-1"
                    >
                      +35%
                    </motion.div>
                    <p className="text-sm opacity-70">Croissance</p>
                  </motion.div>
                </div>

                <Button
                  className={`w-full rounded-xl py-6 text-lg font-semibold ${
                    theme === "light"
                      ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] hover:from-[#F5B97B] hover:to-[#F6A55C] text-white"
                      : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white hover:from-[#F5B97B] hover:to-[#F6A55C]"
                  }`}
                >
                  <Plus className="mr-2 w-5 h-5" />
                  {t.scenes[0].cta}
                </Button>

                <p className="text-center mt-6 opacity-70">{t.scenes[0].description}</p>
              </div>
            )}

            {/* Scene 2: Restaurant Owner Dashboard */}
            {activeScene === 1 && (
              <div
                className={`rounded-3xl p-12 ${
                  theme === "light"
                    ? "bg-white shadow-2xl"
                    : "bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10"
                }`}
                style={{ backdropFilter: "blur(20px)" }}
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {t.menuItems.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`rounded-2xl p-4 cursor-pointer ${
                        theme === "light" ? "bg-[#FFFBF5] hover:bg-[#FFF5E8]" : "bg-gray-800/50 hover:bg-gray-700/50"
                      }`}
                    >
                      <div
                        className={`w-full aspect-square rounded-xl mb-3 flex items-center justify-center ${
                          theme === "light" ? "bg-[#F5B97B]/20" : "bg-[#F5B97B]/30"
                        }`}
                      >
                        <Smartphone className={`w-8 h-8 ${theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}`} />
                      </div>
                      <div className="font-semibold text-sm mb-1 truncate">{item.name}</div>
                      <div className={`text-xs font-bold ${theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}`}>
                        {item.price}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex justify-center">
                  <Button
                    className={`rounded-xl px-8 py-4 text-lg font-semibold ${
                      theme === "light"
                        ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white"
                        : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white"
                    } transition-all duration-300`}
                  >
                    <Plus className="mr-2 w-5 h-5" />
                    {t.scenes[1].cta}
                  </Button>
                </div>

                <p className="text-center mt-6 opacity-70">{t.scenes[1].description}</p>
              </div>
            )}

            {/* Scene 3: Mobile App */}
            {activeScene === 2 && (
              <div
                className={`rounded-3xl p-12 ${
                  theme === "light"
                    ? "bg-white shadow-2xl"
                    : "bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10"
                }`}
                style={{ backdropFilter: "blur(20px)" }}
              >
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`rounded-2xl p-6 ${
                      theme === "light" ? "bg-gradient-to-br from-[#F5B97B]/10 to-[#F6A55C]/10" : "bg-gray-800/50"
                    }`}
                  >
                    <h4 className="font-bold mb-4">Popularité Menu</h4>
                    <div className="flex items-end justify-between h-32 gap-2">
                      {[40, 60, 30, 80, 50, 90, 70].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className={`flex-1 rounded-t-lg ${
                            theme === "light"
                              ? "bg-gradient-to-t from-[#F5B97B] to-[#F6A55C]"
                              : "bg-gradient-to-t from-[#F5B97B] to-[#F6A55C]"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`rounded-2xl p-6 ${
                      theme === "light" ? "bg-gradient-to-br from-[#FFE4C4]/10 to-[#FFD1A9]/10" : "bg-gray-800/50"
                    }`}
                  >
                    <h4 className="font-bold mb-4">Statistiques</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Scans QR</span>
                        <span className="text-[#F6A55C] font-bold">+145</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Clients Actifs</span>
                        <span className="font-bold">89</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Temps Moyen</span>
                        <span className="text-[#FFA364] font-bold">3:24 min</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <Button
                  className={`w-full rounded-xl py-6 text-lg font-semibold ${
                    theme === "light"
                      ? "bg-gradient-to-r from-[#F5B97B] to-[#FFE4C4] hover:from-[#F5B97B] hover:to-[#FFE4C4] text-white"
                      : "bg-gradient-to-r from-[#F5B97B] to-[#FFE4C4] text-white hover:from-[#F5B97B] hover:to-[#FFE4C4]"
                  }`}
                >
                  {t.scenes[2].cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-center mt-6 opacity-70">{t.scenes[2].description}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Made in Tunisia Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm ${
              theme === "light" ? "bg-white shadow-lg" : "bg-white/10 border border-white/20"
            }`}
            style={{ backdropFilter: "blur(10px)" }}
          >
            <span className="font-medium">Made for Restaurants</span>
            <span>🍽️</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}