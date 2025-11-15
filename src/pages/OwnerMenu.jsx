import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MenuDrawer from "../components/owner/MenuDrawer";

const MOCK_MENU = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, tomato sauce",
    price: 18.5,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    badge: "popular",
    available: true,
    views: 234,
  },
  {
    id: 2,
    name: "Truffle Pasta",
    description: "Black truffle, parmesan, cream sauce",
    price: 24.0,
    category: "pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80",
    badge: "chef_special",
    available: true,
    views: 189,
  },
  {
    id: 3,
    name: "Caprese Salad",
    description: "Tomato, mozzarella, basil, balsamic",
    price: 12.5,
    category: "salad",
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&q=80",
    badge: "",
    available: true,
    views: 156,
  },
  {
    id: 4,
    name: "Tiramisu",
    description: "Coffee, mascarpone, cocoa",
    price: 9.0,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
    badge: "",
    available: false,
    views: 98,
  },
];

export default function OwnerMenu() {
  const [theme, setTheme] = useState("light");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const categories = ["Tous", "Pizza", "Pâtes", "Salade", "Dessert", "Boisson"];
  const categoriesMap = ["all", "pizza", "pasta", "salad", "dessert", "drink"];

  const handleAddNew = () => {
    setEditingItem(null);
    setDrawerOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setDrawerOpen(true);
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            Gestion du Menu
          </h1>
          <p className={`mt-1 text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Gérer les articles du menu de votre restaurant
          </p>
        </div>
        <Button
          onClick={handleAddNew}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouvel Article
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
            theme === "dark" ? "text-zinc-500" : "text-gray-400"
          }`} />
          <Input
            placeholder="Rechercher des articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-10 ${
              theme === "dark"
                ? "bg-zinc-900/50 border-zinc-800 text-zinc-100"
                : "bg-white border-orange-200"
            }`}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {categories.map((cat, idx) => (
            <Button
              key={cat}
              variant={selectedCategory === categoriesMap[idx] ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(categoriesMap[idx])}
              className={`whitespace-nowrap ${selectedCategory === categoriesMap[idx]
                ? "bg-orange-500 hover:bg-orange-600 text-white"
                : theme === "dark"
                ? "border-zinc-700 text-zinc-300"
                : "border-orange-200"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <AnimatePresence>
          {MOCK_MENU.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`overflow-hidden ${
                theme === "dark"
                  ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
                  : "bg-white border-orange-100 shadow-lg"
              }`}>
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Badge variant="destructive" className="text-xs sm:text-sm">
                        Indisponible
                      </Badge>
                    </div>
                  )}
                  {item.badge && (
                    <Badge 
                      className={`absolute top-2 right-2 sm:top-3 sm:right-3 text-xs ${
                        item.badge === "popular" 
                          ? "bg-orange-500" 
                          : "bg-purple-500"
                      }`}
                    >
                      {item.badge === "popular" ? "Populaire" : 
                       item.badge === "chef_special" ? "Spécial Chef" : item.badge}
                    </Badge>
                  )}
                </div>
                <CardContent className="p-3 sm:p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className={`font-bold text-base sm:text-lg ${
                        theme === "dark" ? "text-zinc-100" : "text-gray-900"
                      }`}>
                        {item.name}
                      </h3>
                      <p className={`text-xs sm:text-sm line-clamp-2 ${
                        theme === "dark" ? "text-zinc-400" : "text-gray-600"
                      }`}>
                        {item.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-lg sm:text-xl font-bold ${
                        theme === "dark" ? "text-orange-400" : "text-orange-600"
                      }`}>
                        {item.price.toFixed(1)} TND
                      </span>
                      <div className={`flex items-center gap-1 text-xs sm:text-sm ${
                        theme === "dark" ? "text-zinc-500" : "text-gray-500"
                      }`}>
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        {item.views}
                      </div>
                    </div>

                    <div className={`flex gap-2 pt-2 border-t border-dashed ${
                      theme === "dark" ? "border-zinc-800" : "border-orange-100"
                    }`}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(item)}
                        className="flex-1 bg-blue-500 border-blue-500 text-white hover:bg-blue-600 hover:border-blue-600 text-xs sm:text-sm h-8 sm:h-9"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                        <span className="hidden sm:inline">Modifier</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-green-500 border-green-500 text-white hover:bg-green-600 hover:border-green-600 h-8 sm:h-9 px-2 sm:px-3"
                      >
                        {item.available ? (
                          <EyeOff className="w-3 h-3 sm:w-4 sm:h-4" />
                        ) : (
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-red-500 border-red-500 text-white hover:bg-red-600 hover:border-red-600 h-8 sm:h-9 px-2 sm:px-3"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <MenuDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        item={editingItem}
        theme={theme}
      />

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