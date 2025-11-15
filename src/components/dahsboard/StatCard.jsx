import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ title, value, icon: Icon, trend, trendUp, theme = "light", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`rounded-2xl p-6 ${
        theme === "dark"
          ? "bg-zinc-900/50 backdrop-blur-xl border border-zinc-800"
          : "bg-white/80 backdrop-blur-sm border border-orange-100 shadow-lg shadow-orange-100/20"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium mb-2 ${
            theme === "dark" ? "text-zinc-400" : "text-gray-600"
          }`}>
            {title}
          </p>
          <h3 className={`text-3xl font-bold ${
            theme === "dark" ? "text-zinc-100" : "text-gray-900"
          }`}>
            {value}
          </h3>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              trendUp ? "text-green-500" : "text-red-500"
            }`}>
              {trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          theme === "dark"
            ? "bg-orange-500/20"
            : "bg-gradient-to-br from-orange-100 to-amber-100"
        }`}>
          <Icon className={`w-6 h-6 ${
            theme === "dark" ? "text-orange-400" : "text-orange-600"
          }`} />
        </div>
      </div>
    </motion.div>
  );
}