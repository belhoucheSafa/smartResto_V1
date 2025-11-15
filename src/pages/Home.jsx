import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Store, Smartphone, Crown, ArrowRight } from "lucide-react";

export default function Home() {
  const interfaces = [
    {
      title: "Mobile Customer App",
      description: "QR-based digital menu experience for restaurant customers",
      icon: Smartphone,
      color: "from-orange-500 to-amber-500",
      link: "MobileLoading",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&q=80",
    },
    {
      title: "Restaurant Owner Dashboard",
      description: "Manage your menu, analytics, and view invoices",
      icon: Store,
      color: "from-purple-500 to-pink-500",
      link: "OwnerDashboard",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&q=80",
    },
    {
      title: "SuperAdmin Dashboard",
      description: "Platform-wide management, ads, and subscriptions",
      icon: Crown,
      color: "from-blue-500 to-cyan-500",
      link: "AdminDashboard",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 overflow-hidden relative">
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-orange-200/30 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-6">
            <motion.div
              className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-orange-500/30"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Store className="w-12 h-12 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Smart<span className="text-orange-600">Resto</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Modern restaurant management platform with QR menu, owner dashboard, and admin control
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
          {interfaces.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              >
                <Link to={createPageUrl(item.link)}>
                  <motion.div
                    className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all cursor-pointer group"
                    whileHover={{ scale: 1.03, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow overflow-hidden`}>
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      {item.title}
                      <ArrowRight className="w-5 h-5 text-orange-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {item.description}
                    </p>
                    
                    <div className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                      Explore
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 text-sm">
            SmartResto © 2025 • Premium Restaurant Management Platform
          </p>
          <p className="text-orange-600 text-xs mt-2 font-medium">
            UI-Only Demo • Fully Responsive • Dark Mode Support
          </p>
        </motion.div>
      </div>
    </div>
  );
}