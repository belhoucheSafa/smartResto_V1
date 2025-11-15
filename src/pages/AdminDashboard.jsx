
import React from "react";
import { motion } from "framer-motion";
import { Store, Users, Megaphone, DollarSign, TrendingUp, Activity, ArrowUpRight, Crown, Zap, Rocket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const STATS = [
  { 
    title: "Clients Totaux", 
    value: "47", 
    icon: Store, 
    trend: "+3",
    trendLabel: "ce mois-ci",
    color: "blue",
    bgColor: "bg-blue-500"
  },
  { 
    title: "Utilisateurs Actifs", 
    value: "42", 
    icon: Users, 
    trend: "+5",
    trendLabel: "nouveaux inscrits",
    color: "purple",
    bgColor: "bg-purple-500"
  },
  { 
    title: "Campagnes", 
    value: "12", 
    icon: Megaphone, 
    trend: "8 actives",
    trendLabel: "en cours",
    color: "orange",
    bgColor: "bg-orange-500"
  },
  { 
    title: "Revenu", 
    value: "4,680 TND", 
    icon: DollarSign, 
    trend: "+18%",
    trendLabel: "vs mois dernier",
    color: "green",
    bgColor: "bg-green-500"
  },
];

const REVENUE_DATA = [
  { month: "Juil", revenue: 3200 },
  { month: "Août", revenue: 3600 },
  { month: "Sept", revenue: 3900 },
  { month: "Oct", revenue: 4200 },
  { month: "Nov", revenue: 4400 },
  { month: "Déc", revenue: 4680 },
];

const PLAN_DISTRIBUTION = [
  { name: "Starter", value: 18, color: "#3b82f6", icon: Rocket },
  { name: "Pro", value: 22, color: "#f97316", icon: Zap },
  { name: "Premium", value: 7, color: "#a855f7", icon: Crown },
];

const RECENT_ACTIVITY = [
  { type: "new_client", name: "Café des Arts", time: "Il y a 2 heures", color: "bg-green-500" },
  { type: "payment", name: "Pizza Roma - Paiement reçu", time: "Il y a 5 heures", color: "bg-blue-500" },
  { type: "campaign", name: "Campagne Coca-Cola lancée", time: "Il y a 1 jour", color: "bg-purple-500" },
  { type: "upgrade", name: "Bella Italia mis à niveau vers Premium", time: "Il y a 2 jours", color: "bg-orange-500" },
];

export default function AdminDashboard() {
  const [theme, setTheme] = React.useState("light");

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
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
          Vue d'ensemble 🚀
        </h1>
        <p className={`mt-1 text-sm sm:text-base ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Analyses globales et tableau de bord de gestion
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`border-none shadow-sm hover:shadow-md transition-all duration-300 ${
                theme === "dark"
                  ? "bg-zinc-900/50 backdrop-blur-xl"
                  : "bg-white"
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${stat.bgColor} bg-opacity-10 flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.bgColor.replace('bg-', 'text-')}`} />
                    </div>
                    <Badge variant="outline" className={`${
                      theme === "dark" ? "border-zinc-700 text-zinc-400" : "border-gray-200 text-gray-600"
                    } text-xs`}>
                      {stat.trend}
                    </Badge>
                  </div>
                  <div>
                    <p className={`text-sm font-medium mb-1 ${
                      theme === "dark" ? "text-zinc-400" : "text-gray-600"
                    }`}>
                      {stat.title}
                    </p>
                    <h3 className={`text-3xl font-bold ${
                      theme === "dark" ? "text-white" : "text-gray-900"
                    }`}>
                      {stat.value}
                    </h3>
                    <p className={`text-xs mt-1 ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                      {stat.trendLabel}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Revenue Growth */}
        <Card className={`lg:col-span-2 border-none shadow-sm ${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl"
            : "bg-white"
        }`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Croissance du Revenu
                </CardTitle>
                <p className={`text-xs sm:text-sm mt-1 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Tendances des revenus récurrents mensuels
                </p>
              </div>
              <Badge className="bg-green-500/10 text-green-600 border-none text-xs sm:text-sm">
                <TrendingUp className="w-3 h-3 mr-1" />
                +18%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#27272a" : "#e5e7eb"} />
                <XAxis 
                  dataKey="month" 
                  stroke={theme === "dark" ? "#71717a" : "#9ca3af"}
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke={theme === "dark" ? "#71717a" : "#9ca3af"}
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: theme === "dark" ? "#18181b" : "#fff",
                    border: `1px solid ${theme === "dark" ? "#27272a" : "#e5e7eb"}`,
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#f97316" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Plan Distribution */}
        <Card className={`border-none shadow-sm ${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl"
            : "bg-white"
        }`}>
          <CardHeader>
            <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              Distribution des Formules
            </CardTitle>
            <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
              Abonnements actifs
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={PLAN_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PLAN_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 mt-4">
              {PLAN_DISTRIBUTION.map((plan) => {
                const Icon = plan.icon;
                return (
                  <div key={plan.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${plan.color}20` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: plan.color }} />
                      </div>
                      <span className={`text-sm font-medium ${theme === "dark" ? "text-zinc-300" : "text-gray-700"}`}>
                        {plan.name}
                      </span>
                    </div>
                    <span className={`text-sm font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                      {plan.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className={`border-none shadow-sm ${
        theme === "dark"
          ? "bg-zinc-900/50 backdrop-blur-xl"
          : "bg-white"
      }`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className={`flex items-center gap-2 text-base sm:text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
                Activité Récente
              </CardTitle>
              <p className={`text-xs sm:text-sm mt-1 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                Derniers événements et mises à jour
              </p>
            </div>
            <Button variant="ghost" size="sm" className="text-orange-600 hidden sm:flex">
              Voir tout
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl ${
                  theme === "dark" ? "bg-zinc-800/50" : "bg-gray-50"
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${activity.color} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm sm:text-base truncate ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                    {activity.name}
                  </p>
                  <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                    {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
