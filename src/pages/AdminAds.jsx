import React, { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, Plus, Eye, Edit, Pause, Play, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const MOCK_CAMPAIGNS = [
  {
    id: 1,
    partner: "Coca-Cola",
    campaign: "Summer Refresh 2025",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Coca-Cola_logo.svg/200px-Coca-Cola_logo.svg.png",
    type: "loader",
    status: "active",
    impressions: 15420,
    clicks: 892,
    budget: 2500,
    spent: 1840,
    startDate: "2025-01-01",
    endDate: "2025-03-31",
    restaurants: "all",
  },
  {
    id: 2,
    partner: "Pepsi",
    campaign: "New Year Special",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Pepsi_logo_2014.svg/200px-Pepsi_logo_2014.svg.png",
    type: "popup",
    status: "active",
    impressions: 8934,
    clicks: 456,
    budget: 1800,
    spent: 950,
    startDate: "2025-01-10",
    endDate: "2025-02-28",
    restaurants: "15 selected",
  },
  {
    id: 3,
    partner: "Red Bull",
    campaign: "Energy Boost",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Red_Bull_Logo.svg/200px-Red_Bull_Logo.svg.png",
    type: "banner",
    status: "paused",
    impressions: 4521,
    clicks: 234,
    budget: 1200,
    spent: 680,
    startDate: "2024-12-15",
    endDate: "2025-02-15",
    restaurants: "all",
  },
  {
    id: 4,
    partner: "McDonald's",
    campaign: "Free Delivery Week",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/200px-McDonald%27s_Golden_Arches.svg.png",
    type: "loader",
    status: "scheduled",
    impressions: 0,
    clicks: 0,
    budget: 3000,
    spent: 0,
    startDate: "2025-02-01",
    endDate: "2025-02-07",
    restaurants: "all",
  },
];

export default function AdminAds() {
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

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-500 text-white border-none";
      case "paused":
        return "bg-yellow-500 text-white border-none";
      case "scheduled":
        return "bg-blue-500 text-white border-none";
      case "completed":
        return "bg-gray-500 text-white border-none";
      default:
        return "bg-gray-500 text-white border-none";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "loader":
        return theme === "dark" ? "bg-purple-500/20 text-purple-400" : "bg-purple-100 text-purple-700";
      case "popup":
        return theme === "dark" ? "bg-orange-500/20 text-orange-400" : "bg-orange-100 text-orange-700";
      case "banner":
        return theme === "dark" ? "bg-blue-500/20 text-blue-400" : "bg-blue-100 text-blue-700";
      default:
        return theme === "dark" ? "bg-zinc-500/20 text-zinc-400" : "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            Gestion des Publicités
          </h1>
          <p className={`mt-1 text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Gérer les campagnes des sponsors et partenaires
          </p>
        </div>
        <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Nouvelle Campagne
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Total Impressions
                </p>
                <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  28,875
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-blue-500/20" : "bg-blue-100"
              }`}>
                <Eye className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Total Clics
                </p>
                <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  1,582
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-green-500/20" : "bg-green-100"
              }`}>
                <TrendingUp className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-green-400" : "text-green-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Campagnes Actives
                </p>
                <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  2
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-purple-500/20" : "bg-purple-100"
              }`}>
                <Megaphone className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-purple-400" : "text-purple-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Taux Moyen
                </p>
                <p className={`text-xl sm:text-2xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  5.48%
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-orange-500/20" : "bg-orange-100"
              }`}>
                <TrendingUp className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {MOCK_CAMPAIGNS.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={`${
              theme === "dark"
                ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
                : "bg-white border-orange-100 shadow-lg"
            }`}>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center p-2 shrink-0 ${
                        theme === "dark" ? "bg-white" : "bg-white"
                      }`}>
                        <img
                          src={campaign.logo}
                          alt={campaign.partner}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className={`font-bold text-base sm:text-lg truncate ${
                          theme === "dark" ? "text-zinc-100" : "text-gray-900"
                        }`}>
                          {campaign.campaign}
                        </h3>
                        <p className={`text-xs sm:text-sm truncate ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                          par {campaign.partner}
                        </p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <Badge className={`${getStatusColor(campaign.status)} text-xs`}>
                            {campaign.status === "active" ? "Actif" : 
                             campaign.status === "paused" ? "Pausé" :
                             campaign.status === "scheduled" ? "Programmé" : campaign.status}
                          </Badge>
                          <Badge className={`${getTypeColor(campaign.type)} text-xs`}>
                            {campaign.type}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end sm:justify-start">
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-8 w-8 sm:h-10 sm:w-10 ${theme === "dark" ? "border-zinc-700" : "border-orange-200"}`}
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-8 w-8 sm:h-10 sm:w-10 ${theme === "dark" ? "border-zinc-700" : "border-orange-200"}`}
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-8 w-8 sm:h-10 sm:w-10 ${theme === "dark" ? "border-zinc-700" : "border-orange-200"}`}
                      >
                        {campaign.status === "active" ? (
                          <Pause className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                        ) : (
                          <Play className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    <div className={`p-2 sm:p-3 rounded-xl ${
                      theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
                    }`}>
                      <p className={`text-[10px] sm:text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                        Impressions
                      </p>
                      <p className={`text-sm sm:text-lg font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                        {campaign.impressions.toLocaleString()}
                      </p>
                    </div>
                    <div className={`p-2 sm:p-3 rounded-xl ${
                      theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
                    }`}>
                      <p className={`text-[10px] sm:text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                        Clics
                      </p>
                      <p className={`text-sm sm:text-lg font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                        {campaign.clicks.toLocaleString()}
                      </p>
                    </div>
                    <div className={`p-2 sm:p-3 rounded-xl ${
                      theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
                    }`}>
                      <p className={`text-[10px] sm:text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                        Taux
                      </p>
                      <p className={`text-sm sm:text-lg font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                        {campaign.impressions > 0 
                          ? ((campaign.clicks / campaign.impressions) * 100).toFixed(2)
                          : "0.00"
                        }%
                      </p>
                    </div>
                    <div className={`p-2 sm:p-3 rounded-xl ${
                      theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
                    }`}>
                      <p className={`text-[10px] sm:text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                        Restaurants
                      </p>
                      <p className={`text-sm sm:text-lg font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                        {campaign.restaurants}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className={theme === "dark" ? "text-zinc-400" : "text-gray-600"}>
                        Budget: {campaign.spent} / {campaign.budget} TND
                      </span>
                      <span className={`font-semibold ${
                        theme === "dark" ? "text-orange-400" : "text-orange-600"
                      }`}>
                        {((campaign.spent / campaign.budget) * 100).toFixed(0)}%
                      </span>
                    </div>
                    <Progress 
                      value={(campaign.spent / campaign.budget) * 100} 
                      className="h-2"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}