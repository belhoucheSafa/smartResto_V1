import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Image as ImageIcon, Menu as MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ClientDrawer({ isOpen, onClose, client, theme = "light" }) {
  const [formData, setFormData] = useState(client || {
    restaurantName: "",
    ownerName: "",
    email: "",
    phone: "",
    plan: "Pro",
    tagline: "",
    primaryColor: "#F6A55C",
    logo: "",
    coverPhoto: "",
    instagram: "",
    facebook: "",
    googleReview: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Client submitted:", formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className={`fixed right-0 top-0 h-full w-full md:w-[600px] z-50 shadow-2xl flex flex-col ${
              theme === "dark"
                ? "bg-zinc-900 border-l border-zinc-800"
                : "bg-white border-l border-orange-100"
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between p-6 border-b shrink-0 ${
              theme === "dark" ? "border-zinc-800" : "border-orange-100"
            }`}>
              <h2 className={`text-2xl font-bold ${
                theme === "dark" ? "text-zinc-100" : "text-gray-900"
              }`}>
                {client ? "Edit Client" : "Add New Client"}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Form - Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Restaurant Info */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                    Restaurant Information
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                        Restaurant Name *
                      </Label>
                      <Input
                        value={formData.restaurantName}
                        onChange={(e) => setFormData({...formData, restaurantName: e.target.value})}
                        placeholder="e.g., Bella Italia"
                        required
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
                        placeholder="e.g., Authentic Italian Cuisine"
                        className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Logo (Square)
                    </Label>
                    <div className={`border-2 border-dashed rounded-xl p-6 text-center ${
                      theme === "dark"
                        ? "border-zinc-700 bg-zinc-800/50"
                        : "border-orange-200 bg-orange-50/50"
                    }`}>
                      {formData.logo ? (
                        <img
                          src={formData.logo}
                          alt="Logo"
                          className="w-24 h-24 object-cover rounded-xl mx-auto mb-3"
                        />
                      ) : (
                        <ImageIcon className={`w-12 h-12 mx-auto mb-3 ${
                          theme === "dark" ? "text-zinc-600" : "text-orange-300"
                        }`} />
                      )}
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Cover Photo (Used in Mobile Welcome)
                    </Label>
                    <div className={`border-2 border-dashed rounded-xl p-6 text-center ${
                      theme === "dark"
                        ? "border-zinc-700 bg-zinc-800/50"
                        : "border-orange-200 bg-orange-50/50"
                    }`}>
                      {formData.coverPhoto ? (
                        <img
                          src={formData.coverPhoto}
                          alt="Cover"
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                      ) : (
                        <ImageIcon className={`w-12 h-12 mx-auto mb-3 ${
                          theme === "dark" ? "text-zinc-600" : "text-orange-300"
                        }`} />
                      )}
                      <Button type="button" variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Cover Photo
                      </Button>
                    </div>
                  </div>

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
                </div>

                {/* Owner Info */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                    Owner Information
                  </h3>
                  
                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Owner Name *
                    </Label>
                    <Input
                      value={formData.ownerName}
                      onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                      placeholder="e.g., Marco Rossi"
                      required
                      className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                        Email *
                      </Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="owner@restaurant.com"
                        required
                        className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                        Phone
                      </Label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="+216 XX XXX XXX"
                        className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                      />
                    </div>
                  </div>
                </div>

                {/* Subscription Plan */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                    Subscription Plan
                  </h3>
                  
                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Plan Type *
                    </Label>
                    <Select
                      value={formData.plan}
                      onValueChange={(value) => setFormData({...formData, plan: value})}
                    >
                      <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Starter">Starter - 49 TND/month</SelectItem>
                        <SelectItem value="Pro">Pro - 99 TND/month</SelectItem>
                        <SelectItem value="Premium">Premium - 199 TND/month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                    Social Media Links
                  </h3>
                  
                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Instagram
                    </Label>
                    <Input
                      value={formData.instagram}
                      onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                      placeholder="https://instagram.com/yourrestaurant"
                      className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Facebook
                    </Label>
                    <Input
                      value={formData.facebook}
                      onChange={(e) => setFormData({...formData, facebook: e.target.value})}
                      placeholder="https://facebook.com/yourrestaurant"
                      className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Google Reviews
                    </Label>
                    <Input
                      value={formData.googleReview}
                      onChange={(e) => setFormData({...formData, googleReview: e.target.value})}
                      placeholder="https://google.com/reviews"
                      className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className={`p-6 border-t shrink-0 ${
              theme === "dark" ? "border-zinc-800" : "border-orange-100"
            }`}>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                {client && (
                  <Link to={createPageUrl("OwnerMenu")} className="flex-1">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-purple-200 text-purple-600 hover:bg-purple-50"
                    >
                      <MenuIcon className="w-4 h-4 mr-2" />
                      Manage Menu
                    </Button>
                  </Link>
                )}
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                >
                  {client ? "Update" : "Launch App"}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}