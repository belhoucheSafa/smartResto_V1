
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Zap, Rocket, Calendar, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

const CLIENT_SUBSCRIPTIONS = [
  {
    id: 1,
    restaurant: "Bella Italia",
    owner: "Marco Rossi",
    logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&q=80",
    plan: "Pro",
    status: "active",
    startDate: "2024-06-15",
    renewalDate: "2025-02-15",
    amount: 99,
  },
  {
    id: 2,
    restaurant: "Café des Arts",
    owner: "Sophie Martin",
    logo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80",
    plan: "Premium",
    status: "active",
    startDate: "2024-03-22",
    renewalDate: "2025-03-22",
    amount: 199,
  },
  {
    id: 3,
    restaurant: "Sushi Master",
    owner: "Kenji Tanaka",
    logo: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&q=80",
    plan: "Starter",
    status: "active",
    startDate: "2024-09-10",
    renewalDate: "2025-02-10",
    amount: 49,
  },
  {
    id: 4,
    restaurant: "Pizza Roma",
    owner: "Giovanni Bianchi",
    logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80",
    plan: "Pro",
    status: "cancelled",
    startDate: "2024-04-18",
    cancelledDate: "2025-01-01",
    amount: 99,
  },
  {
    id: 5,
    restaurant: "Le Bistro",
    owner: "Pierre Dubois",
    logo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&q=80",
    plan: "Premium",
    status: "active",
    startDate: "2024-08-20",
    renewalDate: "2025-02-20",
    amount: 199,
  },
  {
    id: 6,
    restaurant: "Taco Express",
    owner: "Carlos Rodriguez",
    logo: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=100&q=80",
    plan: "Starter",
    status: "active",
    startDate: "2024-11-05",
    renewalDate: "2025-02-05",
    amount: 49,
  },
];

const PLAN_ICONS = {
  Starter: { icon: Rocket, color: "blue" },
  Pro: { icon: Zap, color: "orange" },
  Premium: { icon: Crown, color: "purple" },
};

export default function AdminSubscriptions() {
  const [theme, setTheme] = useState("light");

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const getIconColor = (color) => {
    const colors = {
      blue: theme === "dark" ? "bg-blue-500/20 text-blue-400" : "bg-blue-100 text-blue-600",
      orange: theme === "dark" ? "bg-orange-500/20 text-orange-400" : "bg-orange-100 text-orange-600",
      purple: theme === "dark" ? "bg-purple-500/20 text-purple-400" : "bg-purple-100 text-purple-600",
    };
    return colors[color];
  };

  const activeCount = CLIENT_SUBSCRIPTIONS.filter(s => s.status === "active").length;
  const totalRevenue = CLIENT_SUBSCRIPTIONS
    .filter(s => s.status === "active")
    .reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
          Abonnements Clients
        </h1>
        <p className={`mt-1 text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Gérer tous les abonnements et la facturation des clients
        </p>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Active Subscriptions
                </p>
                <p className={`text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {activeCount}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-green-500/20" : "bg-green-100"
              }`}>
                <User className={`w-6 h-6 ${theme === "dark" ? "text-green-400" : "text-green-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Monthly Revenue
                </p>
                <p className={`text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {totalRevenue} TND
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-orange-500/20" : "bg-orange-100"
              }`}>
                <Zap className={`w-6 h-6 ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Total Clients
                </p>
                <p className={`text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {CLIENT_SUBSCRIPTIONS.length}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-purple-500/20" : "bg-purple-100"
              }`}>
                <Crown className={`w-6 h-6 ${theme === "dark" ? "text-purple-400" : "text-purple-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Client Subscriptions */}
      <Card className={`${
        theme === "dark"
          ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
          : "bg-white border-orange-100 shadow-lg"
      }`}>
        <CardHeader>
          <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            Tous les Abonnements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {CLIENT_SUBSCRIPTIONS.map((subscription, index) => {
              const planConfig = PLAN_ICONS[subscription.plan];
              const Icon = planConfig.icon;
              
              return (
                <motion.div
                  key={subscription.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-xl border ${
                    theme === "dark"
                      ? "bg-zinc-800/50 border-zinc-700"
                      : "bg-white border-orange-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={subscription.logo}
                        alt={subscription.restaurant}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className={`font-semibold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                          {subscription.restaurant}
                        </h4>
                        <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                          {subscription.owner}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={`w-5 h-5 rounded flex items-center justify-center ${getIconColor(planConfig.color)}`}>
                            <Icon className="w-3 h-3" />
                          </div>
                          <span className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                            {subscription.plan} Plan
                          </span>
                          <span className={`text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                            •
                          </span>
                          <Calendar className="w-3 h-3" />
                          <span className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                            {subscription.status === "active" 
                              ? `Renews ${format(new Date(subscription.renewalDate), "MMM d, yyyy")}`
                              : `Cancelled ${format(new Date(subscription.cancelledDate), "MMM d, yyyy")}`
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                        {subscription.amount} TND
                      </p>
                      <Badge className={subscription.status === "active" 
                        ? "bg-green-100 text-green-700 mt-1"
                        : "bg-red-100 text-red-700 mt-1"
                      }>
                        {subscription.status === "active" ? "Active" : "Cancelled"}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
