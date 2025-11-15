
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Eye, ShoppingBag, TrendingUp, Menu as MenuIcon, ArrowUpRight, Zap, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const STATS = [
  { 
    title: "Vues Totales", 
    value: "1,243", 
    icon: Eye, 
    trend: "+12.5%", 
    trendLabel: "vs semaine dernière",
    color: "blue",
    bgColor: "bg-blue-500"
  },
  { 
    title: "Articles Actifs", 
    value: "24", 
    icon: ShoppingBag, 
    trend: "+8",
    trendLabel: "nouveaux ce mois",
    color: "purple",
    bgColor: "bg-purple-500"
  },
  { 
    title: "Temps Moyen", 
    value: "2m 34s", 
    icon: Clock, 
    trend: "+18%",
    trendLabel: "vs semaine dernière",
    color: "orange",
    bgColor: "bg-orange-500"
  },
  { 
    title: "Articles Populaires", 
    value: "12", 
    icon: Zap, 
    trend: "Top noté",
    trendLabel: "par les clients",
    color: "green",
    bgColor: "bg-green-500"
  },
];

const WEEKLY_DATA = [
  { day: "Lun", views: 180, orders: 12 },
  { day: "Mar", views: 210, orders: 18 },
  { day: "Mer", views: 165, orders: 10 },
  { day: "Jeu", views: 245, orders: 22 },
  { day: "Ven", views: 290, orders: 28 },
  { day: "Sam", views: 320, orders: 35 },
  { day: "Dim", views: 275, orders: 24 },
];

const TOP_ITEMS = [
  { name: "Margherita Pizza", views: 289, trend: "+15%" },
  { name: "Truffle Pasta", views: 267, trend: "+8%" },
  { name: "Caprese Salad", views: 154, trend: "+12%" },
  { name: "Tiramisu", views: 148, trend: "+5%" },
];

export default function OwnerDashboard() {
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
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            Bienvenue, Marco 👋
          </h1>
          <p className={`mt-1 text-sm sm:text-base ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Voici ce qui se passe aujourd'hui dans votre restaurant
          </p>
        </div>
        <Link to={createPageUrl("MobileWelcome")}>
          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto">
            <Eye className="w-4 h-4 mr-2" />
            Voir Menu Live
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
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
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Views Chart */}
        <Card className={`border-none shadow-sm ${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl"
            : "bg-white"
        }`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Vue Hebdomadaire
                </CardTitle>
                <p className={`text-xs sm:text-sm mt-1 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Vues du menu sur les 7 derniers jours
                </p>
              </div>
              <Badge className="bg-green-500/10 text-green-600 border-none text-xs sm:text-sm">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={WEEKLY_DATA}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#27272a" : "#e5e7eb"} />
                <XAxis 
                  dataKey="day" 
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
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  stroke="#f97316" 
                  strokeWidth={3} 
                  dot={{ fill: "#f97316", r: 5 }}
                  activeDot={{ r: 7 }}
                  fill="url(#colorViews)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Items */}
        <Card className={`border-none shadow-sm ${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl"
            : "bg-white"
        }`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className={`text-base sm:text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  Articles les Plus Performants
                </CardTitle>
                <p className={`text-xs sm:text-sm mt-1 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Articles les plus vus
                </p>
              </div>
              <Link to={createPageUrl("OwnerMenu")}>
                <Button variant="ghost" size="sm" className="text-orange-600 hidden sm:flex">
                  Voir tout
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {TOP_ITEMS.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center justify-between p-4 rounded-2xl ${
                    theme === "dark" ? "bg-zinc-800/50" : "bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${
                      index === 0 
                        ? "bg-yellow-500/20 text-yellow-600" 
                        : theme === "dark" 
                        ? "bg-zinc-700 text-zinc-300"
                        : "bg-gray-200 text-gray-700"
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                        {item.name}
                      </h4>
                      <p className={`text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                        {item.views} views
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/10 text-green-600 border-none">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {item.trend}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className={`border-none shadow-sm ${
        theme === "dark"
          ? "bg-gradient-to-r from-orange-500/10 to-orange-600/10"
          : "bg-gradient-to-r from-orange-50 to-orange-100"
      }`}>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className={`text-base sm:text-lg font-semibold mb-1 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Prêt à mettre à jour votre menu ?
              </h3>
              <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                Ajoutez de nouveaux plats, mettez à jour les prix ou gérez les articles existants
              </p>
            </div>
            <Link to={createPageUrl("OwnerMenu")}>
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto">
                <MenuIcon className="w-5 h-5 mr-2" />
                Gérer Menu
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
