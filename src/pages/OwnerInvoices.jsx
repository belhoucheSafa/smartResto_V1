import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  Download,
  X,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { format } from "date-fns";
const MOCK_INVOICES = [
  {
    id: 1,
    invoice_number: "INV-2025-001",
    billing_period: "January 2025",
    amount: 99.0,
    issue_date: "2025-01-01",
    due_date: "2025-01-15",
    payment_status: "paid",
    payment_date: "2025-01-10",
    plan: "Pro Plan",
  },
  {
    id: 2,
    invoice_number: "INV-2024-012",
    billing_period: "December 2024",
    amount: 99.0,
    issue_date: "2024-12-01",
    due_date: "2024-12-15",
    payment_status: "paid",
    payment_date: "2024-12-08",
    plan: "Pro Plan",
  },
  {
    id: 3,
    invoice_number: "INV-2024-011",
    billing_period: "November 2024",
    amount: 49.0,
    issue_date: "2024-11-01",
    due_date: "2024-11-15",
    payment_status: "paid",
    payment_date: "2024-11-12",
    plan: "Starter Plan",
  },
  {
    id: 4,
    invoice_number: "INV-2025-002",
    billing_period: "February 2025",
    amount: 99.0,
    issue_date: "2025-02-01",
    due_date: "2025-02-15",
    payment_status: "unpaid",
    plan: "Pro Plan",
  },
];

export default function OwnerInvoices() {
  const [theme, setTheme] = useState("light");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const observer = new MutationObserver(() => {
      setTheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-500 text-white border-none";
      case "unpaid":
        return "bg-orange-500 text-white border-none";
      case "overdue":
        return "bg-red-500 text-white border-none";
      default:
        return "bg-gray-500 text-white border-none";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4" />;
      case "unpaid":
        return <Clock className="w-4 h-4" />;
      case "overdue":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1
          className={`text-3xl font-bold ${
            theme === "dark" ? "text-zinc-100" : "text-gray-900"
          }`}
        >
          Factures & Paiements
        </h1>
        <p
          className={`mt-1 ${
            theme === "dark" ? "text-zinc-400" : "text-gray-600"
          }`}
        >
          Gérez vos factures et l'historique des paiements
        </p>
      </motion.div>

      {/* Current Plan */}
      <Card
        className={`${
          theme === "dark"
            ? "bg-gradient-to-br from-orange-500/10 to-amber-500/10 border-orange-500/20"
            : "bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200"
        }`}
      >
        <CardContent className="p-6 flex justify-between items-center">
          <div>
            <h3
              className={`text-lg font-semibold ${
                theme === "dark" ? "text-zinc-100" : "text-gray-900"
              }`}
            >
              Plan actuel: Pro
            </h3>
            <p
              className={`text-sm mt-1 ${
                theme === "dark" ? "text-zinc-400" : "text-gray-600"
              }`}
            >
              Renouvelle le 1 Février 2025
            </p>
          </div>
          <div className="text-right">
            <p
              className={`text-3xl font-bold ${
                theme === "dark" ? "text-orange-400" : "text-orange-600"
              }`}
            >
              99 TND
            </p>
            <p
              className={`text-sm ${
                theme === "dark" ? "text-zinc-400" : "text-gray-600"
              }`}
            >
              par mois
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Invoice List */}
      <Card
        className={`${
          theme === "dark"
            ? "bg-zinc-900/50 backdrop-blur-xl border-zinc-800"
            : "bg-white/80 backdrop-blur-sm border-orange-100"
        }`}
      >
        <CardHeader>
          <CardTitle
            className={theme === "dark" ? "text-zinc-100" : "text-gray-900"}
          >
            Historique des factures
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_INVOICES.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-xl border transition-all hover:shadow-md ${
                  theme === "dark"
                    ? "bg-zinc-800/50 border-zinc-700 hover:border-zinc-600"
                    : "bg-white border-orange-100 hover:border-orange-200"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        theme === "dark" ? "bg-orange-500/20" : "bg-orange-100"
                      }`}
                    >
                      <FileText
                        className={`w-6 h-6 ${
                          theme === "dark"
                            ? "text-orange-400"
                            : "text-orange-600"
                        }`}
                      />
                    </div>
                    <div>
                      <h4
                        className={`font-semibold ${
                          theme === "dark" ? "text-zinc-100" : "text-gray-900"
                        }`}
                      >
                        {invoice.invoice_number}
                      </h4>
                      <p
                        className={`text-sm ${
                          theme === "dark" ? "text-zinc-400" : "text-gray-600"
                        }`}
                      >
                        {invoice.billing_period} • {invoice.plan}
                      </p>
                      <div
                        className={`text-xs mt-1 ${
                          theme === "dark" ? "text-zinc-500" : "text-gray-500"
                        }`}
                      >
                        À payer le{" "}
                        {format(new Date(invoice.due_date), "dd/MM/yyyy")}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p
                        className={`text-xl font-bold ${
                          theme === "dark" ? "text-zinc-100" : "text-gray-900"
                        }`}
                      >
                        {invoice.amount.toFixed(2)} TND
                      </p>
                      <Badge
                        className={`${getStatusColor(
                          invoice.payment_status
                        )} flex items-center gap-1 mt-1`}
                      >
                        {getStatusIcon(invoice.payment_status)}
                        {invoice.payment_status === "paid"
                          ? "Payée"
                          : invoice.payment_status === "unpaid"
                          ? "Impayée"
                          : "En retard"}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className={
                          theme === "dark"
                            ? "border-zinc-700"
                            : "border-orange-200"
                        }
                        onClick={() => setSelectedInvoice(invoice)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className={
                          theme === "dark"
                            ? "border-zinc-700"
                            : "border-orange-200"
                        }
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {selectedInvoice && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInvoice(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-4 md:inset-20 z-50 overflow-hidden"
            >
              <Card
                className={`h-full flex flex-col ${
                  theme === "dark"
                    ? "bg-zinc-900 border-zinc-800"
                    : "bg-white border-orange-200"
                }`}
              >
                <CardHeader
                  className={`border-b shrink-0 ${
                    theme === "dark" ? "border-zinc-800" : "border-orange-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle
                      className={
                        theme === "dark" ? "text-zinc-100" : "text-gray-900"
                      }
                    >
                      Aperçu de la facture : {selectedInvoice.invoice_number}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedInvoice(null)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-auto p-8">
                  <div
                    className={`max-w-2xl mx-auto ${
                      theme === "dark" ? "text-zinc-100" : "text-gray-900"
                    }`}
                  >
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold mb-2">FACTURE</h2>
                      <p
                        className={
                          theme === "dark" ? "text-zinc-400" : "text-gray-600"
                        }
                      >
                        Plateforme SmartResto
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mb-8">
                      <div>
                        <h3 className="font-semibold mb-2">De :</h3>
                        <p
                          className={
                            theme === "dark" ? "text-zinc-400" : "text-gray-600"
                          }
                        >
                          SmartResto
                          <br />
                          Tunis, Tunisie
                          <br />
                          contact@smartresto.com
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">À :</h3>
                        <p
                          className={
                            theme === "dark" ? "text-zinc-400" : "text-gray-600"
                          }
                        >
                          Bella Italia
                          <br />
                          Marco Rossi
                          <br />
                          marco@bellaitalia.com
                        </p>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-xl mb-8 ${
                        theme === "dark" ? "bg-zinc-800/50" : "bg-orange-50"
                      }`}
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-zinc-500"
                                : "text-gray-500"
                            }`}
                          >
                            Numéro de facture
                          </p>
                          <p className="font-semibold">
                            {selectedInvoice.invoice_number}
                          </p>
                        </div>
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-zinc-500"
                                : "text-gray-500"
                            }`}
                          >
                            Date d'émission
                          </p>
                          <p className="font-semibold">
                            {format(
                              new Date(selectedInvoice.issue_date),
                              "dd MMM yyyy"
                            )}
                          </p>
                        </div>
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-zinc-500"
                                : "text-gray-500"
                            }`}
                          >
                            Date d'échéance
                          </p>
                          <p className="font-semibold">
                            {format(
                              new Date(selectedInvoice.due_date),
                              "dd MMM yyyy"
                            )}
                          </p>
                        </div>
                        <div>
                          <p
                            className={`text-sm ${
                              theme === "dark"
                                ? "text-zinc-500"
                                : "text-gray-500"
                            }`}
                          >
                            Statut
                          </p>
                          <Badge
                            className={getStatusColor(
                              selectedInvoice.payment_status
                            )}
                          >
                            {selectedInvoice.payment_status === "paid"
                              ? "Payé"
                              : selectedInvoice.payment_status === "unpaid"
                              ? "Non payé"
                              : selectedInvoice.payment_status === "overdue"
                              ? "En retard"
                              : selectedInvoice.payment_status}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <table className="w-full mb-8">
                      <thead>
                        <tr
                          className={`border-b ${
                            theme === "dark"
                              ? "border-zinc-800"
                              : "border-gray-200"
                          }`}
                        >
                          <th className="text-left py-3">Description</th>
                          <th className="text-right py-3">Montant</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          className={`border-b ${
                            theme === "dark"
                              ? "border-zinc-800"
                              : "border-gray-200"
                          }`}
                        >
                          <td className="py-4">
                            <p className="font-medium">
                              {selectedInvoice.plan}
                            </p>
                            <p
                              className={`text-sm ${
                                theme === "dark"
                                  ? "text-zinc-400"
                                  : "text-gray-600"
                              }`}
                            >
                              {selectedInvoice.billing_period}
                            </p>
                          </td>
                          <td className="text-right py-4 font-semibold">
                            {selectedInvoice.amount.toFixed(2)} TND
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td className="pt-4 text-right font-bold text-xl">
                            Total :
                          </td>
                          <td className="pt-4 text-right font-bold text-xl text-orange-600">
                            {selectedInvoice.amount.toFixed(2)} TND
                          </td>
                        </tr>
                      </tfoot>
                    </table>

                    {selectedInvoice.payment_date && (
                      <div
                        className={`p-4 rounded-xl ${
                          theme === "dark" ? "bg-green-500/10" : "bg-green-50"
                        }`}
                      >
                        <p className="text-green-600 text-center">
                          ✓ Payé le{" "}
                          {format(
                            new Date(selectedInvoice.payment_date),
                            "dd MMM yyyy"
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
