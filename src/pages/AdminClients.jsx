
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye, Edit, Plus, Mail, Phone, Menu as MenuIcon, Crown, Zap, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import ClientDrawer from "../components/admin/ClientDrawer";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const MOCK_CLIENTS = [
  {
    id: 1,
    restaurantName: "Bella Italia",
    ownerName: "Marco Rossi",
    email: "marco@bellaitalia.com",
    phone: "+216 98 765 432",
    plan: "Pro",
    scans: 2847,
    menuItems: 24,
    status: "active",
    logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&q=80",
    joined: "2024-06-15",
  },
  {
    id: 2,
    restaurantName: "Café des Arts",
    ownerName: "Sophie Martin",
    email: "sophie@cafedesarts.tn",
    phone: "+216 97 654 321",
    plan: "Premium",
    scans: 4521,
    menuItems: 38,
    status: "active",
    logo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80",
    joined: "2024-03-22",
  },
  {
    id: 3,
    restaurantName: "Sushi Master",
    ownerName: "Kenji Tanaka",
    email: "kenji@sushimaster.tn",
    phone: "+216 99 123 456",
    plan: "Starter",
    scans: 1234,
    menuItems: 18,
    status: "active",
    logo: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&q=80",
    joined: "2024-09-10",
  },
  {
    id: 4,
    restaurantName: "Pizza Roma",
    ownerName: "Giovanni Bianchi",
    email: "giovanni@pizzaroma.tn",
    phone: "+216 98 234 567",
    plan: "Pro",
    scans: 3102,
    menuItems: 22,
    status: "blocked",
    logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80",
    joined: "2024-04-18",
  },
];

const PLAN_ICONS = {
  Starter: { icon: Rocket, color: "bg-blue-500" },
  Pro: { icon: Zap, color: "bg-orange-500" },
  Premium: { icon: Crown, color: "bg-purple-500" },
};

export default function AdminClients() {
  const [theme, setTheme] = useState("light");
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [clients, setClients] = useState(MOCK_CLIENTS);

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleAddNew = () => {
    setEditingClient(null);
    setDrawerOpen(true);
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setDrawerOpen(true);
  };

  const handleToggleStatus = (clientId) => {
    setClients(prevClients => 
      prevClients.map(client => 
        client.id === clientId 
          ? { ...client, status: client.status === "active" ? "blocked" : "active" }
          : client
      )
    );
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            Gestion des Clients
          </h1>
          <p className={`mt-1 text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
            Gérer tous les clients et propriétaires de restaurants
          </p>
        </div>
        <Button
          onClick={handleAddNew}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouveau Client
        </Button>
      </div>

      <div className="relative">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
          theme === "dark" ? "text-zinc-500" : "text-gray-400"
        }`} />
        <Input
          placeholder="Rechercher des clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`pl-10 ${
            theme === "dark"
              ? "bg-zinc-900/50 border-zinc-800 text-zinc-100"
              : "bg-white border-orange-200"
          }`}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6">
        {clients.map((client, index) => {
          const planConfig = PLAN_ICONS[client.plan];
          const PlanIcon = planConfig.icon;
          
          return (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`relative overflow-hidden ${
                theme === "dark"
                  ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
                  : "bg-white border-orange-100 shadow-lg"
              }`}>
                {/* Floating Plan Icon */}
                <div className={`absolute top-4 left-4 w-8 h-8 rounded-lg ${planConfig.color} flex items-center justify-center shadow-lg z-10`}>
                  <PlanIcon className="w-4 h-4 text-white" />
                </div>

                {/* Active Toggle - Green/Red Pastel */}
                <div className="absolute top-4 right-4 z-10">
                  <Switch 
                    checked={client.status === "active"} 
                    onCheckedChange={() => handleToggleStatus(client.id)}
                    className={client.status === "active" 
                      ? "data-[state=checked]:bg-green-400" 
                      : "data-[state=unchecked]:bg-red-400"
                    }
                  />
                </div>

                <CardContent className="p-6 pt-16">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={client.logo}
                        alt={client.restaurantName}
                        className="w-20 h-20 rounded-2xl object-cover shrink-0"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-bold text-lg truncate ${
                          theme === "dark" ? "text-zinc-100" : "text-gray-900"
                        }`}>
                          {client.restaurantName}
                        </h3>
                        <p className={`text-sm truncate ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                          {client.ownerName}
                        </p>

                        <div className={`mt-2 space-y-1 text-xs ${
                          theme === "dark" ? "text-zinc-400" : "text-gray-600"
                        }`}>
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 shrink-0" />
                            <span className="truncate">{client.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3 shrink-0" />
                            <span>{client.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`grid grid-cols-3 gap-3 p-3 rounded-xl ${
                      theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50/50"
                    }`}>
                      <div>
                        <p className={`text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                          Scans
                        </p>
                        <p className={`text-base font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                          {client.scans.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                          Items
                        </p>
                        <p className={`text-base font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                          {client.menuItems}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs ${theme === "dark" ? "text-zinc-500" : "text-gray-500"}`}>
                          Joined
                        </p>
                        <p className={`text-xs font-semibold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                          {new Date(client.joined).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(client)}
                        className="bg-blue-500 border-blue-500 text-white hover:bg-blue-600 hover:border-blue-600"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <Link to={createPageUrl("OwnerMenu")} className="w-full">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-purple-500 border-purple-500 text-white hover:bg-purple-600 hover:border-purple-600"
                        >
                          <MenuIcon className="w-3 h-3 mr-1" />
                          Menu
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-green-500 border-green-500 text-white hover:bg-green-600 hover:border-green-600"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <ClientDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        client={editingClient}
        theme={theme}
      />
    </div>
  );
}
