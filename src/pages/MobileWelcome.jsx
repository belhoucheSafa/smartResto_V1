import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { MenuIcon, Instagram, Facebook, Star } from "lucide-react";

export default function MobileWelcome() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80)",
          filter: "blur(8px) brightness(0.7)",
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-between p-6 pt-20 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            className="w-24 h-24 mx-auto mb-6 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl overflow-hidden"
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(246, 165, 92, 0.3)",
                "0 0 40px rgba(246, 165, 92, 0.5)",
                "0 0 20px rgba(246, 165, 92, 0.3)",
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <img 
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80" 
              alt="Restaurant logo"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            Bella Italia
          </h1>
          <p className="text-orange-200 text-lg font-light tracking-wide">
            Authentic Taste of Italy
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full max-w-md space-y-4"
        >
          <Link to={createPageUrl("MobileMenu")}>
            <motion.button
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-5 px-6 font-semibold text-lg shadow-2xl shadow-orange-500/30 flex items-center justify-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MenuIcon className="w-6 h-6" />
              View Our Menu
            </motion.button>
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl py-4 px-4 flex flex-col items-center justify-center gap-2 text-white"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="w-6 h-6" />
              <span className="text-sm font-medium">Instagram</span>
            </motion.a>

            <motion.a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl py-4 px-4 flex flex-col items-center justify-center gap-2 text-white"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Facebook className="w-6 h-6" />
              <span className="text-sm font-medium">Facebook</span>
            </motion.a>
          </div>

          <motion.a
            href="https://google.com/reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl py-4 px-6 flex items-center justify-center gap-3 text-white"
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.98 }}
          >
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">Leave a Google Review</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-white/60 text-xs"
        >
          <p>Powered by <span className="text-orange-400 font-semibold">SmartResto</span></p>
          <p className="mt-1">Scan QR to order online</p>
        </motion.div>
      </div>
    </div>
  );
}