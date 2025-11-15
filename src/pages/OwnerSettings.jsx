
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Save, Upload, Instagram, Facebook, Star, MenuIcon as Menu } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function OwnerSettings() {
  const [theme, setTheme] = useState("light");
  const [formData, setFormData] = useState({
    restaurantName: "Bella Italia",
    tagline: "Authentic Taste of Italy",
    primaryColor: "#F6A55C",
    logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80",
    coverPhoto: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    loaderStyle: "coffee",
    instagram: "https://instagram.com/bellaitalia",
    facebook: "https://facebook.com/bellaitalia",
    googleReview: "https://google.com/reviews",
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

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
          Paramètres du Restaurant
        </h1>
        <p className={`mt-1 text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Personnaliser l'identité et l'apparence du menu public
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Branding */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <Card className={`${
            theme === "dark"
              ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
              : "bg-white/80 backdrop-blur-sm border-orange-100"
          }`}>
            <CardHeader>
              <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                Branding & Identity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Restaurant Name
                  </Label>
                  <Input
                    value={formData.restaurantName}
                    onChange={(e) => setFormData({...formData, restaurantName: e.target.value})}
                    className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  />
                </div>

                <div className="space-y-2">
                  <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Tagline
                  </Label>
                  <Input
                    value={formData.tagline}
                    onChange={(e) => setFormData({...formData, tagline: e.target.value})}
                    className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Primary Brand Color
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={formData.primaryColor}
                      onChange={(e) => setFormData({...formData, primaryColor: e.target.value})}
                      className="w-20 h-10"
                    />
                    <Input
                      value={formData.primaryColor}
                      className={`flex-1 ${theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}`}
                      readOnly
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Loading Animation
                  </Label>
                  <Select
                    value={formData.loaderStyle}
                    onValueChange={(value) => setFormData({...formData, loaderStyle: value})}
                  >
                    <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="coffee">Coffee Cup</SelectItem>
                      <SelectItem value="pizza">Pizza Slice</SelectItem>
                      <SelectItem value="wave">Wave Effect</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                  Logo / Cover Image
                </Label>
                <div className={`border-2 border-dashed rounded-xl p-8 text-center ${
                  theme === "dark"
                    ? "border-zinc-700 bg-zinc-800/50"
                    : "border-orange-200 bg-orange-50/50"
                }`}>
                  <Upload className={`w-12 h-12 mx-auto mb-4 ${
                    theme === "dark" ? "text-zinc-600" : "text-orange-300"
                  }`} />
                  <Button variant="outline" size="sm">
                    Upload New Image
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={`${
            theme === "dark"
              ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
              : "bg-white/80 backdrop-blur-sm border-orange-100"
          }`}>
            <CardHeader>
              <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                Social Media Links
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-300" : "text-gray-700"}`}>
                  <Instagram className="w-4 h-4" />
                  Instagram Profile
                </Label>
                <Input
                  value={formData.instagram}
                  onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                  className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  placeholder="https://instagram.com/yourrestaurant"
                />
              </div>

              <div className="space-y-2">
                <Label className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-300" : "text-gray-700"}`}>
                  <Facebook className="w-4 h-4" />
                  Facebook Page
                </Label>
                <Input
                  value={formData.facebook}
                  onChange={(e) => setFormData({...formData, facebook: e.target.value})}
                  className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  placeholder="https://facebook.com/yourrestaurant"
                />
              </div>

              <div className="space-y-2">
                <Label className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-300" : "text-gray-700"}`}>
                  <Star className="w-4 h-4" />
                  Google Reviews
                </Label>
                <Input
                  value={formData.googleReview}
                  onChange={(e) => setFormData({...formData, googleReview: e.target.value})}
                  className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  placeholder="https://google.com/reviews/yourrestaurant"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Preview - Real Mobile App */}
        <div className="order-first lg:order-last">
          <Card className={`lg:sticky lg:top-6 ${
            theme === "dark"
              ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
              : "bg-white/80 backdrop-blur-sm border-orange-100"
          }`}>
            <CardHeader>
              <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                Aperçu Mobile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[9/16] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-xl relative">
                {/* Background with cover photo */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${formData.coverPhoto})`,
                    filter: "blur(8px) brightness(0.7)",
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-between p-6 pt-16 pb-8">
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl overflow-hidden"
                      animate={{ 
                        boxShadow: [
                          `0 0 20px ${formData.primaryColor}50`,
                          `0 0 40px ${formData.primaryColor}80`,
                          `0 0 20px ${formData.primaryColor}50`,
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <img 
                        src={formData.logo}
                        alt="Logo"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    <h3 className="text-white text-xl font-bold mb-2">
                      {formData.restaurantName}
                    </h3>
                    <p className="text-orange-200 text-sm font-light">
                      {formData.tagline}
                    </p>
                  </div>

                  <div className="w-full space-y-3">
                    <button
                      className="w-full text-white rounded-xl py-3 px-6 font-semibold text-sm shadow-2xl flex items-center justify-center gap-2"
                      style={{ backgroundColor: formData.primaryColor }}
                    >
                      <Menu className="w-5 h-5" />
                      View Our Menu
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg py-2 px-3 flex flex-col items-center justify-center gap-1 text-white">
                        <Instagram className="w-4 h-4" />
                        <span className="text-xs font-medium">Instagram</span>
                      </div>
                      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg py-2 px-3 flex flex-col items-center justify-center gap-1 text-white">
                        <Facebook className="w-4 h-4" />
                        <span className="text-xs font-medium">Facebook</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center text-white/60 text-[10px]">
                    <p>Powered by <span className="font-semibold" style={{ color: formData.primaryColor }}>SmartResto</span></p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto">
          <Save className="w-4 h-4 mr-2" />
          Enregistrer
        </Button>
      </div>
    </div>
  );
}
