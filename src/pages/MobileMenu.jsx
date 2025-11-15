import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Flame, Star } from "lucide-react";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, tomato sauce",
    price: 18.5,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    badge: "popular",
  },
  {
    id: 2,
    name: "Truffle Pasta",
    description: "Black truffle, parmesan, cream sauce",
    price: 24.0,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80",
    badge: "chef_special",
  },
  {
    id: 3,
    name: "Caprese Salad",
    description: "Tomato, mozzarella, basil, balsamic",
    price: 12.5,
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&q=80",
    badge: "",
  },
  {
    id: 4,
    name: "Tiramisu",
    description: "Coffee, mascarpone, cocoa",
    price: 9.0,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
    badge: "",
  },
  {
    id: 5,
    name: "Quattro Formaggi",
    description: "Four cheese blend, white sauce",
    price: 21.0,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    badge: "popular",
  },
  {
    id: 6,
    name: "Espresso",
    description: "Double shot, Italian roast",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80",
    badge: "",
  },
];

const CATEGORIES = ["All", "Pizza", "Pasta", "Appetizers", "Desserts", "Drinks"];

export default function MobileMenu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const getBadgeStyle = (badge) => {
    switch (badge) {
      case "popular":
        return "bg-orange-500 text-white";
      case "chef_special":
        return "bg-purple-500 text-white";
      default:
        return "";
    }
  };

  const getBadgeIcon = (badge) => {
    switch (badge) {
      case "popular":
        return <Flame className="w-3 h-3" />;
      case "chef_special":
        return <Star className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50/50">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-orange-100 shadow-sm">
        <div className="px-4 py-4 flex items-center gap-4">
          <Link to={createPageUrl("MobileWelcome")}>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Our Menu</h1>
            <p className="text-sm text-gray-500">Bella Italia</p>
          </div>
        </div>

        {/* Categories scrollable */}
        <div className="overflow-x-auto px-4 pb-3 hide-scrollbar">
          <div className="flex gap-2">
            {CATEGORIES.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                    : "bg-white text-gray-600 border border-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6 space-y-4 pb-24">
        <AnimatePresence mode="wait">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-4 p-4">
                {/* Image */}
                <div className="relative w-28 h-28 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  {item.badge && (
                    <div className={`absolute top-2 right-2 ${getBadgeStyle(item.badge)} px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium shadow-lg`}>
                      {getBadgeIcon(item.badge)}
                      <span className="capitalize">{item.badge.replace("_", " ")}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xl font-bold text-orange-600">
                      {item.price.toFixed(1)} TND
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-orange-100 p-4">
        <p className="text-center text-xs text-gray-500">
          Powered by <span className="text-orange-500 font-semibold">SmartResto</span>
        </p>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}