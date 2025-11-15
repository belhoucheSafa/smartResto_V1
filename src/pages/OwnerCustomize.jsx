import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Palette, Layout, Eye, Sparkles, Smartphone, Save, 
  Grid, Type, Image as ImageIcon, Move, Loader2, Menu as MenuIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const AVAILABLE_THEMES = [
  {
    id: 1,
    name: "Dark Espresso",
    category: "Luxury",
    preview: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80",
    description: "Dark glass background, gold highlights, luxury café mood",
    primaryColor: "#D4AF37",
    backgroundColor: "#1a1a1a",
    textColor: "#ffffff",
    fontFamily: "Playfair Display",
    buttonStyle: "rounded",
    loaderType: "coffee",
    sections: {
      loader: { enabled: true, animation: "fill", duration: 2 },
      landing: { layout: "centered", showLogo: true, showTagline: true, showSocial: true },
      menu: { layout: "grid", columns: 2, cardStyle: "glass", showBadges: true, showPrices: true }
    }
  },
  {
    id: 2,
    name: "Pastel Cream",
    category: "Modern",
    preview: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80",
    description: "Soft beige tones, rounded sections, minimal transitions",
    primaryColor: "#F6A55C",
    backgroundColor: "#FFF8F0",
    textColor: "#1a1a1a",
    fontFamily: "Poppins",
    buttonStyle: "pill",
    loaderType: "fade",
    sections: {
      loader: { enabled: true, animation: "smooth", duration: 1.5 },
      landing: { layout: "centered", showLogo: true, showTagline: true, showSocial: true },
      menu: { layout: "list", columns: 1, cardStyle: "minimal", showBadges: true, showPrices: true }
    }
  },
  {
    id: 3,
    name: "Urban Pizza",
    category: "Vibrant",
    preview: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    description: "Warm terracotta + deep red tones, animated loader",
    primaryColor: "#E63946",
    backgroundColor: "#2B2D42",
    textColor: "#ffffff",
    fontFamily: "Montserrat",
    buttonStyle: "rounded",
    loaderType: "pizza",
    sections: {
      loader: { enabled: true, animation: "spin", duration: 2.5 },
      landing: { layout: "full", showLogo: true, showTagline: true, showSocial: true },
      menu: { layout: "grid", columns: 2, cardStyle: "bold", showBadges: true, showPrices: true }
    }
  },
  {
    id: 4,
    name: "Modern Night",
    category: "Sleek",
    preview: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80",
    description: "Sleek black background, smooth gradient transitions",
    primaryColor: "#00F5FF",
    backgroundColor: "#0a0e27",
    textColor: "#ffffff",
    fontFamily: "Inter",
    buttonStyle: "organic",
    loaderType: "glow",
    sections: {
      loader: { enabled: true, animation: "pulse", duration: 2 },
      landing: { layout: "split", showLogo: true, showTagline: false, showSocial: false },
      menu: { layout: "masonry", columns: 2, cardStyle: "neon", showBadges: false, showPrices: true }
    }
  },
];

export default function OwnerCustomize() {
  const [theme, setTheme] = useState("light");
  const [selectedTheme, setSelectedTheme] = useState(AVAILABLE_THEMES[1]);
  const [previewPage, setPreviewPage] = useState("landing");
  const [customization, setCustomization] = useState({
    primaryColor: "#F6A55C",
    backgroundColor: "#FFF8F0",
    textColor: "#1a1a1a",
    fontFamily: "Poppins",
    buttonStyle: "pill",
    loaderType: "coffee",
    sections: selectedTheme.sections,
  });

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleApplyTheme = (themeData) => {
    setSelectedTheme(themeData);
    setCustomization({
      primaryColor: themeData.primaryColor,
      backgroundColor: themeData.backgroundColor,
      textColor: themeData.textColor,
      fontFamily: themeData.fontFamily,
      buttonStyle: themeData.buttonStyle,
      loaderType: themeData.loaderType,
      sections: themeData.sections,
    });
  };

  const renderPreview = () => {
    const isDarkBg = customization.backgroundColor === "#1a1a1a" || 
                     customization.backgroundColor === "#0a0e27" || 
                     customization.backgroundColor === "#2B2D42";

    switch(previewPage) {
      case "loader":
        return (
          <div className="h-full flex items-center justify-center" style={{ backgroundColor: customization.backgroundColor }}>
            <motion.div
              animate={{ 
                rotate: customization.loaderType === "pizza" ? 360 : 0,
                scale: customization.loaderType === "glow" ? [1, 1.2, 1] : 1,
              }}
              transition={{ 
                duration: customization.sections.loader.duration, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ 
                backgroundColor: `${customization.primaryColor}20`,
                borderColor: customization.primaryColor,
                borderWidth: 2
              }}
            >
              <Loader2 className="w-10 h-10" style={{ color: customization.primaryColor }} />
            </motion.div>
          </div>
        );

      case "landing":
        return (
          <div className="h-full flex flex-col items-center justify-between p-6 pt-16 pb-8" style={{ backgroundColor: customization.backgroundColor }}>
            {customization.sections.landing.showLogo && (
              <div className="text-center">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      `0 0 20px ${customization.primaryColor}50`,
                      `0 0 40px ${customization.primaryColor}80`,
                      `0 0 20px ${customization.primaryColor}50`,
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${customization.primaryColor}20`,
                    borderColor: customization.primaryColor,
                    borderWidth: 2
                  }}
                >
                  <Palette className="w-8 h-8" style={{ color: customization.primaryColor }} />
                </motion.div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: customization.fontFamily, color: customization.textColor }}
                >
                  Bella Italia
                </h3>
                {customization.sections.landing.showTagline && (
                  <p className="text-sm opacity-80" style={{ color: customization.textColor }}>
                    Authentic Taste of Italy
                  </p>
                )}
              </div>
            )}

            <div className="w-full space-y-3">
              <button
                className="w-full py-3 px-6 font-semibold text-sm shadow-lg flex items-center justify-center gap-2 text-white transition-transform active:scale-95"
                style={{ 
                  backgroundColor: customization.primaryColor,
                  borderRadius: 
                    customization.buttonStyle === "pill" ? "9999px" :
                    customization.buttonStyle === "rounded" ? "12px" :
                    customization.buttonStyle === "organic" ? "30% 70% 70% 30% / 30% 30% 70% 70%" :
                    "4px"
                }}
              >
                <Eye className="w-5 h-5" />
                Voir le Menu
              </button>

              {customization.sections.landing.showSocial && (
                <div className="grid grid-cols-2 gap-2">
                  {["Instagram", "Facebook"].map((social) => (
                    <div 
                      key={social}
                      className="py-2 px-3 flex flex-col items-center justify-center gap-1 text-xs font-medium"
                      style={{
                        backgroundColor: `${customization.primaryColor}20`,
                        color: isDarkBg ? "#ffffff" : customization.primaryColor,
                        borderRadius: customization.buttonStyle === "pill" ? "9999px" : "8px"
                      }}
                    >
                      {social}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="text-center text-[10px] opacity-60" style={{ color: customization.textColor }}>
              Powered by <span className="font-semibold" style={{ color: customization.primaryColor }}>SmartResto</span>
            </div>
          </div>
        );

      case "menu":
        return (
          <div className="h-full overflow-auto p-4" style={{ backgroundColor: customization.backgroundColor }}>
            <div className={customization.sections.menu.layout === "grid" ? "grid grid-cols-2 gap-3" : "space-y-3"}>
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="rounded-lg overflow-hidden"
                  style={{
                    backgroundColor: isDarkBg ? "#ffffff10" : "#ffffff",
                    border: `1px solid ${customization.primaryColor}30`
                  }}
                >
                  <div className="h-20 bg-gray-200" />
                  <div className="p-2">
                    <div className="flex items-center justify-between mb-1">
                      <div className="h-2 w-16 rounded" style={{ backgroundColor: customization.textColor }} />
                      {customization.sections.menu.showBadges && (
                        <div className="h-2 w-8 rounded" style={{ backgroundColor: customization.primaryColor }} />
                      )}
                    </div>
                    <div className="h-1.5 w-20 rounded mb-2" style={{ backgroundColor: `${customization.textColor}50` }} />
                    {customization.sections.menu.showPrices && (
                      <div className="h-2 w-12 rounded" style={{ backgroundColor: customization.primaryColor }} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
              Personnaliser l'App
            </h1>
            <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
              Créez une expérience unique pour vos clients
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <Tabs defaultValue="marketplace" className="w-full">
            <TabsList className={`grid w-full grid-cols-2 ${theme === "dark" ? "bg-zinc-900" : "bg-emerald-50"}`}>
              <TabsTrigger value="marketplace" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">
                <Palette className="w-4 h-4 mr-2" />
                Marketplace
              </TabsTrigger>
              <TabsTrigger value="builder" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white">
                <Layout className="w-4 h-4 mr-2" />
                Constructeur
              </TabsTrigger>
            </TabsList>

            <TabsContent value="marketplace" className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {AVAILABLE_THEMES.map((themeItem, index) => (
                  <motion.div
                    key={themeItem.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleApplyTheme(themeItem)}
                  >
                    <Card className={`overflow-hidden border-2 cursor-pointer transition-all ${
                      selectedTheme.id === themeItem.id
                        ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                        : theme === "dark"
                        ? "border-zinc-800 hover:border-zinc-700"
                        : "border-emerald-100 hover:border-emerald-300"
                    }`}>
                      <div className="relative h-40 overflow-hidden">
                        <img src={themeItem.preview} alt={themeItem.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <h3 className="text-white font-bold text-base mb-1">{themeItem.name}</h3>
                          <Badge className="bg-emerald-500 text-white border-none text-xs">{themeItem.category}</Badge>
                        </div>
                        {selectedTheme.id === themeItem.id && (
                          <div className="absolute top-3 right-3 bg-emerald-500 text-white rounded-full p-1.5">
                            <Eye className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-3">
                        <p className={`text-xs mb-3 line-clamp-2 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                          {themeItem.description}
                        </p>
                        <Button
                          onClick={() => handleApplyTheme(themeItem)}
                          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-sm"
                          size="sm"
                        >
                          {selectedTheme.id === themeItem.id ? "Appliqué ✓" : "Appliquer"}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="builder" className="space-y-4">
              <Card className={`${theme === "dark" ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-emerald-100"}`}>
                <CardContent className="p-4 sm:p-6 space-y-6">
                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Couleur Principale</Label>
                    <div className="flex gap-2">
                      <Input type="color" value={customization.primaryColor} onChange={(e) => setCustomization({...customization, primaryColor: e.target.value})} className="w-16 h-10" />
                      <Input value={customization.primaryColor} onChange={(e) => setCustomization({...customization, primaryColor: e.target.value})} className={`flex-1 ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Couleur de Fond</Label>
                    <div className="flex gap-2">
                      <Input type="color" value={customization.backgroundColor} onChange={(e) => setCustomization({...customization, backgroundColor: e.target.value})} className="w-16 h-10" />
                      <Input value={customization.backgroundColor} onChange={(e) => setCustomization({...customization, backgroundColor: e.target.value})} className={`flex-1 ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Police</Label>
                    <Select value={customization.fontFamily} onValueChange={(value) => setCustomization({...customization, fontFamily: value})}>
                      <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Poppins">Poppins</SelectItem>
                        <SelectItem value="Inter">Inter</SelectItem>
                        <SelectItem value="Montserrat">Montserrat</SelectItem>
                        <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                        <SelectItem value="Roboto">Roboto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Style de Bouton</Label>
                    <Select value={customization.buttonStyle} onValueChange={(value) => setCustomization({...customization, buttonStyle: value})}>
                      <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rounded">Arrondi</SelectItem>
                        <SelectItem value="pill">Pilule</SelectItem>
                        <SelectItem value="organic">Organique</SelectItem>
                        <SelectItem value="square">Carré</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Animation Loader</Label>
                    <Select value={customization.loaderType} onValueChange={(value) => setCustomization({...customization, loaderType: value})}>
                      <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="coffee">Tasse de Café</SelectItem>
                        <SelectItem value="pizza">Tranche de Pizza</SelectItem>
                        <SelectItem value="fade">Fondu</SelectItem>
                        <SelectItem value="glow">Lueur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-dashed">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Page d'Accueil</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Afficher Logo</span>
                        <Switch checked={customization.sections.landing.showLogo} onCheckedChange={(checked) => setCustomization({...customization, sections: {...customization.sections, landing: {...customization.sections.landing, showLogo: checked}}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Afficher Slogan</span>
                        <Switch checked={customization.sections.landing.showTagline} onCheckedChange={(checked) => setCustomization({...customization, sections: {...customization.sections, landing: {...customization.sections.landing, showTagline: checked}}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Réseaux Sociaux</span>
                        <Switch checked={customization.sections.landing.showSocial} onCheckedChange={(checked) => setCustomization({...customization, sections: {...customization.sections, landing: {...customization.sections.landing, showSocial: checked}}})} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-dashed">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>Page Menu</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Afficher Badges</span>
                        <Switch checked={customization.sections.menu.showBadges} onCheckedChange={(checked) => setCustomization({...customization, sections: {...customization.sections, menu: {...customization.sections.menu, showBadges: checked}}})} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Afficher Prix</span>
                        <Switch checked={customization.sections.menu.showPrices} onCheckedChange={(checked) => setCustomization({...customization, sections: {...customization.sections, menu: {...customization.sections.menu, showPrices: checked}}})} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="order-first lg:order-last">
          <Card className={`lg:sticky lg:top-6 ${theme === "dark" ? "bg-zinc-900/50 border-zinc-800" : "bg-white border-emerald-100 shadow-lg"}`}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Smartphone className={`w-5 h-5 ${theme === "dark" ? "text-emerald-400" : "text-emerald-600"}`} />
                  <h3 className={`font-semibold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>Aperçu Live</h3>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <Button variant={previewPage === "loader" ? "default" : "outline"} size="sm" onClick={() => setPreviewPage("loader")} className={previewPage === "loader" ? "bg-emerald-500" : ""}>Loader</Button>
                <Button variant={previewPage === "landing" ? "default" : "outline"} size="sm" onClick={() => setPreviewPage("landing")} className={previewPage === "landing" ? "bg-emerald-500" : ""}>Accueil</Button>
                <Button variant={previewPage === "menu" ? "default" : "outline"} size="sm" onClick={() => setPreviewPage("menu")} className={previewPage === "menu" ? "bg-emerald-500" : ""}>Menu</Button>
              </div>

              <motion.div 
                key={`${selectedTheme.id}-${previewPage}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[9/16] max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-800"
              >
                {renderPreview()}
              </motion.div>

              <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
                <Save className="w-4 h-4 mr-2" />
                Enregistrer
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}