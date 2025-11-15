
import React, { createContext, useContext, useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);
export const useLanguage = () => ({ language: "fr", isRTL: false });

export default function LandingLayout({ children }) {
  const [theme, setTheme] = useState("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div 
        className={`min-h-screen transition-colors duration-500 ${
          theme === "light" 
            ? "bg-[#FFFBF5] text-[#2C2C2C]" 
            : "bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] text-[#F7F8FA]"
        }`}
      >
        {/* Floating QR Code Animations - Only 2 in Corners */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Top Right Corner */}
          <motion.div
            className={`absolute w-20 h-20 rounded-lg ${
              theme === "light" ? "bg-[#F5B97B]/10" : "bg-[#F5B97B]/20"
            } backdrop-blur-sm border ${
              theme === "light" ? "border-[#F6A55C]/20" : "border-[#F6A55C]/30"
            }`}
            animate={{
              y: [0, -30, 0],
              x: [0, -20, 0],
              rotate: [0, 15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              top: "10%",
              right: "5%",
            }}
          >
            <div className="w-full h-full p-2 grid grid-cols-3 gap-[2px]">
              {[...Array(9)].map((_, j) => (
                <div
                  key={j}
                  className={`${
                    theme === "light" ? "bg-[#F6A55C]/30" : "bg-[#F5B97B]/40"
                  } rounded-sm`}
                />
              ))}
            </div>
          </motion.div>

          {/* Bottom Left Corner */}
          <motion.div
            className={`absolute w-20 h-20 rounded-lg ${
              theme === "light" ? "bg-[#72d674]/10" : "bg-[#72d674]/20"
            } backdrop-blur-sm border ${
              theme === "light" ? "border-[#72d674]/20" : "border-[#72d674]/30"
            }`}
            animate={{
              y: [0, 30, 0],
              x: [0, 20, 0],
              rotate: [0, -15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              bottom: "10%",
              left: "5%",
            }}
          >
            <div className="w-full h-full p-2 grid grid-cols-3 gap-[2px]">
              {[...Array(9)].map((_, j) => (
                <div
                  key={j}
                  className={`${
                    theme === "light" ? "bg-[#72d674]/30" : "bg-[#72d674]/40"
                  } rounded-sm`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Navbar */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled
              ? theme === "light"
                ? "bg-white/80 backdrop-blur-xl shadow-lg"
                : "bg-black/40 backdrop-blur-xl border-b border-white/10"
              : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  theme === "light" 
                    ? "bg-gradient-to-br from-[#F5B97B] to-[#F6A55C]" 
                    : "bg-gradient-to-br from-[#F5B97B] to-[#F6A55C]"
                }`}>
                  <span className="text-white font-bold text-xl">SR</span>
                </div>
                <span className="font-bold text-2xl">
                  Smart<span className={theme === "light" ? "text-[#F6A55C]" : "text-[#F5B97B]"}>Resto</span>
                </span>
              </motion.div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                <Button variant="ghost" className="font-medium">
                  Accueil
                </Button>
                <Button variant="ghost" className="font-medium">
                  Solutions
                </Button>
                <Button variant="ghost" className="font-medium">
                  Tarifs
                </Button>
                <Button variant="ghost" className="font-medium">
                  Contact
                </Button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="rounded-xl"
                >
                  <AnimatePresence mode="wait">
                    {theme === "light" ? (
                      <motion.div
                        key="sun"
                        initial={{ rotate: -180, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 180, opacity: 0 }}
                      >
                        <Sun className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="moon"
                        initial={{ rotate: 180, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -180, opacity: 0 }}
                      >
                        <Moon className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>

                <Button
                  className={`hidden md:flex rounded-xl px-6 font-semibold transition-all duration-300 ${
                    theme === "light"
                      ? "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-lg hover:shadow-[#72d674]/50"
                      : "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-lg hover:shadow-[#72d674]/50"
                  }`}
                >
                  Essai Gratuit
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X /> : <Menu />}
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`md:hidden border-t ${
                  theme === "light" ? "border-gray-200 bg-white" : "border-white/10 bg-black/90"
                }`}
              >
                <div className="px-6 py-4 space-y-3">
                  <Button variant="ghost" className="w-full justify-start">
                    Accueil
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Solutions
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Tarifs
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Contact
                  </Button>
                  <Button
                    className="w-full rounded-xl font-semibold bg-[#72d674] text-white hover:bg-[#5fc45f]"
                  >
                    Essai Gratuit
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Scroll Progress Bar */}
        <motion.div
          className={`fixed top-0 left-0 right-0 h-1 z-50 origin-left ${
            theme === "light"
              ? "bg-gradient-to-r from-[#F5B97B] via-[#72d674] to-[#F6A55C]"
              : "bg-gradient-to-r from-[#F5B97B] via-[#72d674] to-[#F6A55C]"
          }`}
          style={{
            scaleX: 0,
          }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0 }}
        />

        {/* Main Content */}
        <main className="pt-20 relative z-10">
          {children}
        </main>
      </div>
    </ThemeContext.Provider>
  );
}
