
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTheme, useLanguage } from "../../LandingLayout";
import { toast } from "sonner";

export default function PricingSection() {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    storeName: "",
  });

  const content = {
    fr: {
      title: "Tarifs Simples et Transparents",
      subtitle: "Choisissez le plan qui vous convient",
      monthly: "Mensuel",
      yearly: "Annuel",
      save: "Économisez 20%",
      plans: [
        {
          name: "Découverte",
          price: { monthly: "49", yearly: "470" },
          description: "Parfait pour démarrer",
          features: ["10 produits", "Support email", "Dashboard basique"],
          notIncluded: ["Analytics avancées", "Menu Premium"],
        },
        {
          name: "Pro",
          price: { monthly: "99", yearly: "950" },
          description: "Pour les restaurants actifs",
          features: ["50 produits", "Support prioritaire", "Analytics complètes", "Menu personnalisable"],
          notIncluded: ["API Access"],
          popular: true,
        },
        {
          name: "Premium",
          price: { monthly: "199", yearly: "1910" },
          description: "Pour les grandes chaînes",
          features: ["Produits illimités", "Support 24/7", "Analytics avancées", "Menu Premium", "API Access"],
          notIncluded: [],
        },
      ],
      drawer: {
        title: "Créer votre menu digital",
        name: "Nom complet",
        email: "Email",
        phone: "Téléphone",
        storeName: "Nom du restaurant",
        plan: "Plan sélectionné",
        submit: "Créer mon menu",
        cancel: "Annuler",
        success: "Menu créé avec succès !",
      },
    },
  };

  const t = content[language];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setDrawerOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(t.drawer.success);
    setDrawerOpen(false);
    setFormData({ name: "", email: "", phone: "", storeName: "" });
  };

  return (
    <section
      id="pricing"
      className={`py-32 relative ${theme === "light" ? "bg-white" : "bg-[#0B0B0B]"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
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
          <p className={`text-xl mb-8 ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
            {t.subtitle}
          </p>

          {/* Billing Toggle */}
          <div
            className={`inline-flex items-center rounded-full p-1 ${
              theme === "light" ? "bg-gray-100" : "bg-white/10"
            }`}
          >
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                billingPeriod === "monthly"
                  ? theme === "light"
                    ? "bg-white shadow-lg"
                    : "bg-white/20"
                  : ""
              }`}
            >
              {t.monthly}
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2 rounded-full transition-all duration-300 flex items-center gap-2 ${
                billingPeriod === "yearly"
                  ? theme === "light"
                    ? "bg-white shadow-lg"
                    : "bg-white/20"
                  : ""
              }`}
            >
              {t.yearly}
              <span className="text-xs bg-[#72d674] text-white px-2 py-1 rounded-full">
                {t.save}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {t.plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className={`relative rounded-3xl p-8 cursor-pointer transition-all duration-300 ${
                plan.popular
                  ? theme === "light"
                    ? "bg-gradient-to-br from-[#F5B97B] via-[#F6A55C] to-[#FFD1A9] text-white shadow-2xl"
                    : "bg-gradient-to-br from-[#F5B97B] via-[#F6A55C] to-[#FFD1A9] text-white shadow-2xl shadow-[#F6A55C]/30"
                  : theme === "light"
                  ? "bg-white border-2 border-gray-200 hover:border-[#F6A55C] shadow-lg"
                  : "bg-gray-900/50 border-2 border-white/10 hover:border-white/20"
              }`}
              style={{
                backdropFilter: !plan.popular ? "blur(20px)" : undefined,
              }}
            >
              {plan.popular && (
                <motion.div
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg"
                >
                  Populaire
                </motion.div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.popular ? "opacity-90" : "opacity-60"}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price[billingPeriod]}</span>
                <span className="text-lg opacity-70"> DT</span>
                <span className="text-sm opacity-60">
                  /{billingPeriod === "monthly" ? "mois" : "an"}
                </span>
              </div>

              <Button
                onClick={() => handlePlanSelect(plan)}
                className={`w-full rounded-xl py-6 font-semibold mb-8 ${
                  plan.popular
                    ? "bg-black text-white hover:bg-gray-800"
                    : theme === "light"
                    ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white"
                    : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white"
                }`}
              >
                Choisir ce plan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 opacity-40">
                    <X className="w-5 h-5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Signup Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className={`fixed top-0 right-0 h-full w-full md:w-[500px] z-50 shadow-2xl ${
                theme === "light"
                  ? "bg-white"
                  : "bg-gradient-to-br from-gray-900 to-black border-l border-white/10"
              }`}
              style={{
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="p-8 h-full overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold">{t.drawer.title}</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-xl"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">{t.drawer.name}</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-2 rounded-xl"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">{t.drawer.email}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-2 rounded-xl"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">{t.drawer.phone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-2 rounded-xl"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="storeName">{t.drawer.storeName}</Label>
                    <Input
                      id="storeName"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                      className="mt-2 rounded-xl"
                      required
                    />
                  </div>

                  <div>
                    <Label>{t.drawer.plan}</Label>
                    <div
                      className={`mt-2 p-4 rounded-xl ${
                        theme === "light" ? "bg-[#F6A55C]/20" : "bg-[#F6A55C]/30"
                      }`}
                    >
                      <p className="font-bold">{selectedPlan?.name}</p>
                      <p className="text-sm opacity-70">{selectedPlan?.description}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDrawerOpen(false)}
                      className="flex-1 rounded-xl py-6"
                    >
                      {t.drawer.cancel}
                    </Button>
                    <Button
                      type="submit"
                      className={`flex-1 rounded-xl py-6 ${
                        theme === "light"
                          ? "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C]"
                          : "bg-gradient-to-r from-[#F5B97B] to-[#F6A55C] text-white"
                      }`}
                    >
                      {t.drawer.submit}
                    </Button>
                  </div>
                </form>

                {/* Success Checkmark Animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mt-8 flex justify-center"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      theme === "light" ? "bg-[#F6A55C]/20" : "bg-[#F6A55C]/30"
                    }`}
                  >
                    <Check className="w-8 h-8 text-[#F6A55C]" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
