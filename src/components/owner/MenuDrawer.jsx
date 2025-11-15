import React, { useState } from "react";
import {AnimatePresence } from "framer-motion";
import { X, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
export default function MenuDrawer({ isOpen, onClose, item, theme = "light" }) {
  const [formData, setFormData] = useState(item || {
    name: "",
    description: "",
    price: "",
    category: "pizza",
    badge: "",
    image_url: "",
    available: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className={`fixed right-0 top-0 h-full w-full md:w-[500px] z-50 shadow-2xl ${
              theme === "dark"
                ? "bg-zinc-900 border-l border-zinc-800"
                : "bg-white border-l border-orange-100"
            }`}
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className={`flex items-center justify-between p-6 border-b ${
                theme === "dark" ? "border-zinc-800" : "border-orange-100"
              }`}>
                <h2 className={`text-2xl font-bold ${
                  theme === "dark" ? "text-zinc-100" : "text-gray-900"
                }`}>
                  {item ? "Edit Menu Item" : "Add Menu Item"}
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

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Image Upload */}
                <div className="space-y-2">
                  <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Item Image
                  </Label>
                  <div className={`relative border-2 border-dashed rounded-xl p-8 text-center ${
                    theme === "dark"
                      ? "border-zinc-700 bg-zinc-800/50"
                      : "border-orange-200 bg-orange-50/50"
                  }`}>
                    {formData.image_url ? (
                      <img
                        src={formData.image_url}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                    ) : (
                      <ImageIcon className={`w-12 h-12 mx-auto mb-4 ${
                        theme === "dark" ? "text-zinc-600" : "text-orange-300"
                      }`} />
                    )}
                    <Button type="button" variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Item Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Margherita Pizza"
                    required
                    className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description or ingredients"
                    rows={3}
                    className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                  />
                </div>

                {/* Price & Category Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price" className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Price (TND) *
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.5"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="18.5"
                      required
                      className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category" className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                      Category
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pizza">Pizza</SelectItem>
                        <SelectItem value="pasta">Pasta</SelectItem>
                        <SelectItem value="salad">Salad</SelectItem>
                        <SelectItem value="dessert">Dessert</SelectItem>
                        <SelectItem value="drink">Drink</SelectItem>
                        <SelectItem value="appetizer">Appetizer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Badge */}
                <div className="space-y-2">
                  <Label htmlFor="badge" className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                    Special Badge
                  </Label>
                  <Select
                    value={formData.badge}
                    onValueChange={(value) => setFormData({ ...formData, badge: value })}
                  >
                    <SelectTrigger className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}>
                      <SelectValue placeholder="None" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={null}>None</SelectItem>
                      <SelectItem value="popular">Popular</SelectItem>
                      <SelectItem value="chef_special">Chef's Special</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="spicy">Spicy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </form>

              {/* Footer */}
              <div className={`p-6 border-t ${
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
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                  >
                    {item ? "Update Item" : "Add Item"}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}