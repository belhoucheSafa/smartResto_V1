import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, Eye, CheckCircle, Clock, AlertCircle, DollarSign, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const MOCK_INVOICES_BY_RESTAURANT = {
  "Bella Italia": [
    {
      id: 1,
      restaurant: "Bella Italia",
      logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&q=80",
      invoiceNumber: "INV-2025-001",
      amount: 99.0,
      issueDate: "2025-01-01",
      dueDate: "2025-01-15",
      status: "paid",
      paidDate: "2025-01-10",
      plan: "Pro",
    },
    {
      id: 5,
      restaurant: "Bella Italia",
      logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&q=80",
      invoiceNumber: "INV-2024-012",
      amount: 99.0,
      issueDate: "2024-12-01",
      dueDate: "2024-12-15",
      status: "paid",
      paidDate: "2024-12-08",
      plan: "Pro",
    },
  ],
  "Café des Arts": [
    {
      id: 2,
      restaurant: "Café des Arts",
      logo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80",
      invoiceNumber: "INV-2025-002",
      amount: 199.0,
      issueDate: "2025-01-01",
      dueDate: "2025-01-15",
      status: "paid",
      paidDate: "2025-01-08",
      plan: "Premium",
    },
  ],
  "Sushi Master": [
    {
      id: 3,
      restaurant: "Sushi Master",
      logo: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&q=80",
      invoiceNumber: "INV-2025-003",
      amount: 49.0,
      issueDate: "2025-01-01",
      dueDate: "2025-01-15",
      status: "pending",
      plan: "Starter",
    },
  ],
  "Pizza Roma": [
    {
      id: 4,
      restaurant: "Pizza Roma",
      logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80",
      invoiceNumber: "INV-2025-004",
      amount: 99.0,
      issueDate: "2024-12-01",
      dueDate: "2024-12-15",
      status: "overdue",
      plan: "Pro",
    },
  ],
};

export default function AdminInvoices() {
  const [theme, setTheme] = useState("light");
  const [expandedRestaurant, setExpandedRestaurant] = useState(null);

  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const getStatusConfig = (status) => {
    switch (status) {
      case "paid":
        return { icon: CheckCircle, color: "bg-green-500 text-white border-none", label: "Payé" };
      case "pending":
        return { icon: Clock, color: "bg-orange-500 text-white border-none", label: "En attente" };
      case "overdue":
        return { icon: AlertCircle, color: "bg-red-500 text-white border-none", label: "En retard" };
      default:
        return { icon: Clock, color: "bg-gray-500 text-white border-none", label: "Inconnu" };
    }
  };

  const allInvoices = Object.values(MOCK_INVOICES_BY_RESTAURANT).flat();
  const totalRevenue = allInvoices.filter(inv => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = allInvoices.filter(inv => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className={`text-2xl sm:text-3xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
          Factures Globales
        </h1>
        <p className={`mt-1 text-sm sm:text-base ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Gérer toutes les factures et paiements de la plateforme
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white border-orange-100 shadow-lg"
        }`}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                  Revenu Total
                </p>
                <p className={`text-2xl sm:text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {totalRevenue.toFixed(0)} TND
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-green-500/20" : "bg-green-100"
              }`}>
                <DollarSign className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-green-400" : "text-green-600"}`} />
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
                  Montant En Attente
                </p>
                <p className={`text-2xl sm:text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {pendingAmount.toFixed(0)} TND
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-yellow-500/20" : "bg-yellow-100"
              }`}>
                <Clock className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-yellow-400" : "text-yellow-600"}`} />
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
                  Total Factures
                </p>
                <p className={`text-2xl sm:text-3xl font-bold mt-1 ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
                  {allInvoices.length}
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                theme === "dark" ? "bg-orange-500/20" : "bg-orange-100"
              }`}>
                <FileText className={`w-5 h-5 sm:w-6 sm:h-6 ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoices by Restaurant */}
      <Card className={`${
        theme === "dark"
          ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
          : "bg-white border-orange-100 shadow-lg"
      }`}>
        <CardHeader>
          <CardTitle className={`text-lg sm:text-xl ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
            Factures par Restaurant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(MOCK_INVOICES_BY_RESTAURANT).map(([restaurantName, invoices], index) => {
              const isExpanded = expandedRestaurant === restaurantName;
              const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
              const logo = invoices[0].logo;
              
              return (
                <motion.div
                  key={restaurantName}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border rounded-xl overflow-hidden ${
                    theme === "dark"
                      ? "bg-zinc-800/50 border-zinc-700"
                      : "bg-white border-orange-100"
                  }`}
                >
                  {/* Restaurant Header */}
                  <button
                    onClick={() => setExpandedRestaurant(isExpanded ? null : restaurantName)}
                    className={`w-full p-4 flex items-center justify-between hover:bg-opacity-50 transition-all ${
                      theme === "dark" ? "hover:bg-zinc-700/50" : "hover:bg-orange-50/50"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img
                        src={logo}
                        alt={restaurantName}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover"
                      />
                      <div className="text-left">
                        <h4 className={`font-semibold text-sm sm:text-base ${
                          theme === "dark" ? "text-zinc-100" : "text-gray-900"
                        }`}>
                          {restaurantName}
                        </h4>
                        <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                          {invoices.length} facture{invoices.length > 1 ? 's' : ''} • {totalAmount.toFixed(0)} TND
                        </p>
                      </div>
                    </div>
                    <ChevronDown 
                      className={`w-5 h-5 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      } ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}
                    />
                  </button>

                  {/* Invoices List */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`border-t ${theme === "dark" ? "border-zinc-700" : "border-orange-100"}`}
                      >
                        <div className="p-4 space-y-3">
                          {invoices.map((invoice) => {
                            const statusConfig = getStatusConfig(invoice.status);
                            const StatusIcon = statusConfig.icon;
                            
                            return (
                              <div
                                key={invoice.id}
                                className={`p-3 sm:p-4 rounded-xl ${
                                  theme === "dark"
                                    ? "bg-zinc-900/50"
                                    : "bg-orange-50/50"
                                }`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <h5 className={`font-semibold text-sm sm:text-base ${
                                      theme === "dark" ? "text-zinc-100" : "text-gray-900"
                                    }`}>
                                      {invoice.invoiceNumber}
                                    </h5>
                                    <p className={`text-xs sm:text-sm ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
                                      Formule {invoice.plan}
                                    </p>
                                    <div className={`text-xs mt-1 ${
                                      theme === "dark" ? "text-zinc-500" : "text-gray-500"
                                    }`}>
                                      Échéance: {format(new Date(invoice.dueDate), "d MMM yyyy", { locale: fr })}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3 justify-between sm:justify-end">
                                    <div className="text-left sm:text-right">
                                      <p className={`text-lg sm:text-xl font-bold ${
                                        theme === "dark" ? "text-zinc-100" : "text-gray-900"
                                      }`}>
                                        {invoice.amount.toFixed(2)} TND
                                      </p>
                                      <Badge className={`${statusConfig.color} flex items-center gap-1 mt-1 text-xs`}>
                                        <StatusIcon className="w-3 h-3" />
                                        {statusConfig.label}
                                      </Badge>
                                    </div>

                                    <div className="flex gap-2">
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
                                        <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}