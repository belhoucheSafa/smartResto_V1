import React, { useState } from "react";
import { motion } from "framer-motion";
import { Save, Bell, Shield, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function AdminSettings() {
  const [theme, setTheme] = useState("light");
  const [settings, setSettings] = useState({
    platformName: "SmartResto",
    supportEmail: "support@smartresto.com",
    starterPrice: 49,
    proPrice: 99,
    premiumPrice: 199,
    enableNotifications: true,
    autoApproveClients: false,
    requirePaymentUpfront: true,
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
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={`text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
          Platform Settings
        </h1>
        <p className={`mt-1 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Configure global platform settings and preferences
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white/80 backdrop-blur-sm border-orange-100"
        }`}>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
              <Shield className="w-5 h-5" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                Platform Name
              </Label>
              <Input
                value={settings.platformName}
                onChange={(e) => setSettings({...settings, platformName: e.target.value})}
                className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
              />
            </div>

            <div className="space-y-2">
              <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                Support Email
              </Label>
              <Input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({...settings, supportEmail: e.target.value})}
                className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
              />
            </div>

            <div className={`flex items-center justify-between p-4 rounded-xl ${
              theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
            }`}>
              <div>
                <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                  Auto-approve new clients
                </Label>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                  Automatically activate new registrations
                </p>
              </div>
              <Switch
                checked={settings.autoApproveClients}
                onCheckedChange={(checked) => setSettings({...settings, autoApproveClients: checked})}
              />
            </div>

            <div className={`flex items-center justify-between p-4 rounded-xl ${
              theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
            }`}>
              <div>
                <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                  Require payment upfront
                </Label>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                  Block access until first payment
                </p>
              </div>
              <Switch
                checked={settings.requirePaymentUpfront}
                onCheckedChange={(checked) => setSettings({...settings, requirePaymentUpfront: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Pricing Plans */}
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white/80 backdrop-blur-sm border-orange-100"
        }`}>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
              <DollarSign className="w-5 h-5" />
              Subscription Pricing (TND/month)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                Starter Plan
              </Label>
              <Input
                type="number"
                value={settings.starterPrice}
                onChange={(e) => setSettings({...settings, starterPrice: Number(e.target.value)})}
                className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
              />
            </div>

            <div className="space-y-2">
              <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                Pro Plan
              </Label>
              <Input
                type="number"
                value={settings.proPrice}
                onChange={(e) => setSettings({...settings, proPrice: Number(e.target.value)})}
                className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
              />
            </div>

            <div className="space-y-2">
              <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                Premium Plan
              </Label>
              <Input
                type="number"
                value={settings.premiumPrice}
                onChange={(e) => setSettings({...settings, premiumPrice: Number(e.target.value)})}
                className={theme === "dark" ? "bg-zinc-800 border-zinc-700" : ""}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white/80 backdrop-blur-sm border-orange-100"
        }`}>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`flex items-center justify-between p-4 rounded-xl ${
              theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
            }`}>
              <div>
                <Label className={theme === "dark" ? "text-zinc-300" : "text-gray-700"}>
                  Email notifications
                </Label>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                  Receive admin alerts via email
                </p>
              </div>
              <Switch
                checked={settings.enableNotifications}
                onCheckedChange={(checked) => setSettings({...settings, enableNotifications: checked})}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}