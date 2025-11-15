
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "../../LandingLayout";

export default function HeroSection() {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = theme === "light" ? "rgba(245, 185, 123, 0.15)" : "rgba(245, 185, 123, 0.2)";

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [theme]);

  const content = {
    badge: "L'avenir du digital pour restaurants",
    headline: "La Nouvelle Expérience Digitale pour Restaurants Modernes",
    subtext: "Digitalisez menus, gérez clients, et créez des expériences mémorables — le tout depuis une plateforme unifiée",
    cta1: "Voir la Démo",
    cta2: "Commencer Gratuitement",
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Gradient Orbs */}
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
        className={`absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl ${
          theme === "light"
            ? "bg-gradient-to-r from-[#F5B97B]/30 to-[#F6A55C]/30"
            : "bg-gradient-to-r from-[#F5B97B]/30 to-[#F6A55C]/30"
        }`}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute bottom-20 left-20 w-96 h-96 rounded-full blur-3xl ${
          theme === "light"
            ? "bg-gradient-to-r from-[#72d674]/20 to-[#5fc45f]/20"
            : "bg-gradient-to-r from-[#72d674]/30 to-[#5fc45f]/30"
        }`}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8"
          style={{
            backgroundColor: theme === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.05)",
            borderColor: theme === "light" ? "#E5E7EB" : "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Sparkles className="w-4 h-4 text-[#72d674]" />
          <span className="text-sm font-medium">{content.badge}</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          style={{
            fontFamily: "Poppins, sans-serif",
          }}
        >
          {content.headline}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-xl md:text-2xl mb-12 ${
            theme === "light" ? "text-gray-600" : "text-gray-300"
          }`}
          style={{
            fontFamily: "Inter, sans-serif",
          }}
        >
          {content.subtext}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className={`rounded-xl px-8 py-6 text-lg font-semibold transition-all duration-300 ${
              theme === "light"
                ? "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-2xl hover:shadow-[#72d674]/50 hover:scale-105"
                : "bg-[#72d674] text-white hover:bg-[#5fc45f] hover:shadow-2xl hover:shadow-[#72d674]/50 hover:scale-105"
            }`}
          >
            {content.cta2}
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
            <Play className="mr-2 w-5 h-5" />
            {content.cta1}
          </Button>
        </motion.div>

        {/* Floating 3D Cards Preview - 70% Width and Centered */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-20 relative flex justify-center"
        >
          <div className="relative w-full max-w-[70%] perspective-1000">
            {/* Main Card */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotateX: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`relative rounded-3xl p-8 shadow-2xl ${
                theme === "light"
                  ? "bg-white border border-gray-200"
                  : "bg-gradient-to-br from-gray-900/80 to-black/80 border border-white/10"
              }`}
              style={{
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-32 rounded-xl ${
                      theme === "light" ? "bg-[#FFF5E8]" : "bg-gray-800/50"
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Floating Side Cards */}
            <motion.div
              animate={{
                y: [0, -30, 0],
                rotate: [-5, -8, -5],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute -left-20 top-10 w-40 h-28 rounded-2xl shadow-xl ${
                theme === "light"
                  ? "bg-gradient-to-br from-[#F5B97B]/20 to-[#F6A55C]/20"
                  : "bg-gradient-to-br from-[#F5B97B]/30 to-[#F6A55C]/30"
              }`}
              style={{
                backdropFilter: "blur(10px)",
              }}
            />
            <motion.div
              animate={{
                y: [0, -25, 0],
                rotate: [5, 8, 5],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute -right-20 top-20 w-40 h-28 rounded-2xl shadow-xl ${
                theme === "light"
                  ? "bg-gradient-to-br from-[#72d674]/20 to-[#5fc45f]/20"
                  : "bg-gradient-to-br from-[#72d674]/30 to-[#5fc45f]/30"
              }`}
              style={{
                backdropFilter: "blur(10px)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
