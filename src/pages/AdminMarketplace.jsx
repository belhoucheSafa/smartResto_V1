import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Plus, Eye, Edit, Power, Filter, Search, Code, Upload, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const MOCK_THEMES = [
  {
    id: 1,
    name: "Dark Espresso",
    category: "Luxury",
    creator: "SmartResto",
    preview: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80",
    description: "Dark glass background, gold highlights, luxury café mood",
    tags: ["dark", "luxury", "coffee", "elegant"],
    published: true,
    primaryColor: "#D4AF37",
    backgroundColor: "#1a1a1a",
    textColor: "#ffffff",
    version: "1.0",
    sections: {
      loader: { type: "coffee", animation: "fill" },
      landing: { layout: "centered", showSocial: true, buttonStyle: "rounded" },
      menu: { layout: "grid", columns: 2, cardStyle: "glass" }
    }
  },
  {
    id: 2,
    name: "Pastel Cream",
    category: "Modern",
    creator: "SmartResto",
    preview: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
    description: "Soft beige tones, rounded sections, minimal transitions",
    tags: ["light", "pastel", "minimal", "soft"],
    published: true,
    primaryColor: "#F6A55C",
    backgroundColor: "#FFF8F0",
    textColor: "#1a1a1a",
    version: "2.1",
    sections: {
      loader: { type: "fade", animation: "smooth" },
      landing: { layout: "centered", showSocial: true, buttonStyle: "pill" },
      menu: { layout: "list", columns: 1, cardStyle: "minimal" }
    }
  },
  {
    id: 3,
    name: "Urban Pizza",
    category: "Vibrant",
    creator: "SmartResto",
    preview: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    description: "Warm terracotta + deep red tones, animated loader",
    tags: ["vibrant", "warm", "pizza", "energetic"],
    published: true,
    primaryColor: "#E63946",
    backgroundColor: "#2B2D42",
    textColor: "#ffffff",
    version: "1.5",
    sections: {
      loader: { type: "pizza", animation: "spin" },
      landing: { layout: "full", showSocial: true, buttonStyle: "rounded" },
      menu: { layout: "grid", columns: 2, cardStyle: "bold" }
    }
  },
  {
    id: 4,
    name: "Modern Night",
    category: "Sleek",
    creator: "SmartResto",
    preview: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80",
    description: "Sleek black background, smooth gradient transitions",
    tags: ["dark", "modern", "sleek", "neon"],
    published: false,
    primaryColor: "#00F5FF",
    backgroundColor: "#0a0e27",
    textColor: "#ffffff",
    version: "1.0-beta",
    sections: {
      loader: { type: "glow", animation: "pulse" },
      landing: { layout: "split", showSocial: false, buttonStyle: "organic" },
      menu: { layout: "masonry", columns: 2, cardStyle: "neon" }
    }
  },
];

const CATEGORIES = ["Tous", "Modern", "Luxury", "Vibrant", "Sleek", "Pastel"];

export default function AdminMarketplace() {
  const [theme, setTheme] = useState("light");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [themes, setThemes] = useState(MOCK_THEMES);

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleTogglePublish = (themeId) => {
    setThemes(prev => prev.map(t => 
      t.id === themeId ? { ...t, published: !t.published } : t
    ));
  };

  const filteredThemes = themes.filter(t => 
    (selectedCategory === "Tous" || t.category === selectedCategory) &&
    (searchQuery === "" || t.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
      >
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg">
              <Palette className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                Theme Studio
              </h1>
              <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                Créer et gérer les thèmes de la plateforme
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className={`${theme === "dark" ? "border-zinc-700" : "border-purple-200"}`}>
            <Upload className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Importer</span>
          </Button>
          <Button className="bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white shadow-lg">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau Thème
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
            theme === "dark" ? "text-zinc-500" : "text-gray-400"
          }`} />
          <Input
            placeholder="Rechercher un thème..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-10 ${
              theme === "dark"
                ? "bg-zinc-900/50 border-zinc-800 text-zinc-100"
                : "bg-white border-purple-200"
            }`}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap ${selectedCategory === cat 
                ? "bg-purple-500 hover:bg-purple-600 text-white"
                : theme === "dark"
                ? "border-zinc-700 text-zinc-300"
                : "border-purple-200"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`p-4 rounded-2xl ${
            theme === "dark" 
              ? "bg-gradient-to-br from-purple-500/10 to-purple-700/10 border border-purple-500/20"
              : "bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200"
          }`}
        >
          <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Total Thèmes
          </p>
          <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            {themes.length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`p-4 rounded-2xl ${
            theme === "dark" 
              ? "bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20"
              : "bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200"
          }`}
        >
          <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Publiés
          </p>
          <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            {themes.filter(t => t.published).length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className={`p-4 rounded-2xl ${
            theme === "dark" 
              ? "bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20"
              : "bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200"
          }`}
        >
          <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Brouillons
          </p>
          <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            {themes.filter(t => !t.published).length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className={`p-4 rounded-2xl ${
            theme === "dark" 
              ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20"
              : "bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200"
          }`}
        >
          <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Utilisations
          </p>
          <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            47
          </p>
        </motion.div>
      </div>

      {/* Themes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        <AnimatePresence>
          {filteredThemes.map((themeItem, index) => (
            <motion.div
              key={themeItem.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className={`overflow-hidden border-2 transition-all duration-300 ${
                theme === "dark"
                  ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800 hover:border-purple-500/50"
                  : "bg-white border-purple-100 hover:border-purple-300 shadow-lg hover:shadow-xl"
              }`}>
                {/* Preview Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={themeItem.preview}
                    alt={themeItem.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Color Preview */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <div 
                      className="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                      style={{ backgroundColor: themeItem.primaryColor }}
                    />
                    <div 
                      className="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                      style={{ backgroundColor: themeItem.backgroundColor }}
                    />
                  </div>

                  {/* Category Badge */}
                  <Badge className="absolute top-3 right-3 bg-purple-500 text-white border-none shadow-lg text-xs">
                    {themeItem.category}
                  </Badge>

                  {/* Version Badge */}
                  <Badge 
                    variant="outline" 
                    className="absolute bottom-16 right-3 bg-black/50 backdrop-blur-sm text-white border-white/20 text-xs"
                  >
                    v{themeItem.version}
                  </Badge>

                  {/* Title Overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-lg mb-1">
                      {themeItem.name}
                    </h3>
                    <p className="text-white/80 text-xs">
                      par {themeItem.creator}
                    </p>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  {/* Description */}
                  <p className={`text-xs sm:text-sm line-clamp-2 ${
                    theme === "dark" ? "text-zinc-400" : "text-gray-600"
                  }`}>
                    {themeItem.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {themeItem.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className={`text-xs ${
                          theme === "dark"
                            ? "border-zinc-700 text-zinc-400"
                            : "border-purple-200 text-purple-700"
                        }`}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-dashed border-purple-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2 flex-1">
                      <Switch
                        checked={themeItem.published}
                        onCheckedChange={() => handleTogglePublish(themeItem.id)}
                        className={themeItem.published 
                          ? "data-[state=checked]:bg-green-500" 
                          : "data-[state=unchecked]:bg-gray-400"
                        }
                      />
                      <span className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                        {themeItem.published ? "Publié" : "Brouillon"}
                      </span>
                    </div>
                    <Link to={createPageUrl(`AdminThemeBuilder?id=${themeItem.id}`)}>
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-8 w-8 ${
                          theme === "dark" 
                            ? "border-zinc-700 hover:bg-purple-500/20 hover:border-purple-500" 
                            : "border-purple-200 hover:bg-purple-50"
                        }`}
                      >
                        <Code className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="icon"
                      className={`h-8 w-8 ${
                        theme === "dark" 
                          ? "border-zinc-700 hover:bg-zinc-800" 
                          : "border-purple-200 hover:bg-purple-50"
                      }`}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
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