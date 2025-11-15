import React from "react";
import { motion } from "framer-motion";
import { Twitter, Facebook, Instagram, Linkedin } from "lucide-react";
import { useTheme, useLanguage } from "../../LandingLayout";
import { Link } from "react-router-dom"; // <- import Link
import { createPageUrl } from "@/utils"; // <- make sure this is imported

export default function Footer() {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const content = {
    fr: {
      description: "La plateforme digitale complète pour restaurants modernes",
      product: {
        title: "Produit",
        links: ["Fonctionnalités", "Tarifs", "Démo", "Support"],
      },
      company: {
        title: "Entreprise",
        links: ["À propos", "Blog", "Carrières", "Partenaires"],
      },
      admin: {
        title: "Espaces",
        links: [
          { name: "Espace Administrateur", url: createPageUrl("AdminDashboard") },
          { name: "Espace Cafe / Resto", url: createPageUrl("OwnerDashboard") },
        ],
      },
      copyright: "© 2025 SmartResto",
      tagline: "The Digital Experience for Modern Restaurants",
      madeWith: "Fait avec",
      in: "en Tunisie",
    },
    ar: {
      description: "المنصة الرقمية الكاملة للمطاعم العصرية",
      product: {
        title: "المنتج",
        links: ["الميزات", "الأسعار", "العرض التجريبي", "الدعم"],
      },
      company: {
        title: "الشركة",
        links: ["عنا", "المدونة", "الوظائف", "الشركاء"],
      },
      admin: {
        title: "المساحة",
        links: [
          { name: "Owner Space", url: createPageUrl("OwnerDashboard") },
          { name: "Admin Space", url: createPageUrl("AdminDashboard") },
        ],
      },
      copyright: "© 2025 SmartResto",
      tagline: "التجربة الرقمية للمطاعم العصرية",
      madeWith: "صُنع بـ",
      in: "في تونس",
    },
  };

  const t = content[language];

  return (
    <footer className={`relative overflow-hidden ${
      theme === "light" ? "bg-gradient-to-b from-white to-[#FFFBF5]" : "bg-gradient-to-b from-black to-[#0F0F0F]"
    }`}>
      {/* Top gradient line */}
      <div className={`h-1 w-full bg-gradient-to-r ${
        theme === "light"
          ? "from-transparent via-[#F6A55C] to-transparent"
          : "from-transparent via-[#F5B97B] to-transparent"
      }`} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  theme === "light" 
                    ? "bg-gradient-to-br from-[#F5B97B] to-[#F6A55C]" 
                    : "bg-gradient-to-br from-[#F5B97B] to-[#F6A55C]"
                }`}>
                  <span className="text-white font-bold text-lg">SR</span>
                </div>
                <span className="font-bold text-2xl">
                  Smart<span className={theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}>Resto</span>
                </span>
              </div>
              <p className={`text-sm leading-relaxed mb-4 ${
                theme === "light" ? "text-gray-600" : "text-gray-400"
              }`}>
                {t.description}
              </p>
              <p className={`text-xs italic ${
                theme === "light" ? "text-gray-500" : "text-gray-500"
              }`}>
                {t.tagline}
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex gap-4"
            >
              {[{ icon: Facebook }, { icon: Instagram }, { icon: Twitter }, { icon: Linkedin }].map((social, i) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      theme === "light"
                        ? "bg-gray-100 hover:bg-[#F5B97B]/20 text-gray-600 hover:text-[#F6A55C]"
                        : "bg-white/10 hover:bg-[#F5B97B]/20 text-gray-400 hover:text-[#F5B97B]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Links Sections */}
          {[t.product, t.company, t.admin].map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * (i + 1) }}
            >
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, j) => (
                  <motion.li key={j} whileHover={{ x: 5 }}>
                    {link.url ? (
                      <Link
                        to={link.url}
                        className={`text-sm transition-colors ${
                          theme === "light"
                            ? "text-gray-600 hover:text-[#F6A55C]"
                            : "text-gray-400 hover:text-[#F5B97B]"
                        }`}
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <span
                        className={`text-sm ${
                          theme === "light" ? "text-gray-600" : "text-gray-400"
                        }`}
                      >
                        {link}
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`pt-8 border-t ${
            theme === "light" ? "border-gray-200" : "border-white/10"
          }`}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
              {t.copyright} | {t.tagline}
            </p>
            
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
