import React from "react";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

export default function OwnerAnalytics() {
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
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center min-h-[60vh]"
      >
        <BarChart3 className={`w-16 h-16 mb-4 ${
          theme === "dark" ? "text-zinc-600" : "text-orange-300"
        }`} />
        <h1 className={`text-2xl font-bold ${theme === "dark" ? "text-zinc-100" : "text-gray-900"}`}>
          Advanced Analytics
        </h1>
        <p className={`mt-2 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`}>
          Coming soon - Deep insights into your business performance
        </p>
      </motion.div>
    </div>
  );
}