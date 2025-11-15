import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  LayoutDashboard, Menu, BarChart3, FileText, Settings,
  Store, Megaphone, Receipt, Moon, Sun, LogOut, Bell, User, X, Palette, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const OWNER_NAV = [
  { title: "Tableau de bord", url: "OwnerDashboard", icon: LayoutDashboard },
  { title: "Menu", url: "OwnerMenu", icon: Menu },
  { title: "Personnaliser App", url: "OwnerCustomize", icon: Sparkles },
  { title: "Analytiques", url: "OwnerAnalytics", icon: BarChart3 },
  { title: "Factures", url: "OwnerInvoices", icon: FileText },
  { title: "Paramètres", url: "OwnerSettings", icon: Settings },
];

const ADMIN_NAV = [
  { title: "Tableau de bord", url: "AdminDashboard", icon: LayoutDashboard },
  { title: "Clients", url: "AdminClients", icon: Store },
  { title: "Theme Studio", url: "AdminMarketplace", icon: Palette },
  { title: "Publicités", url: "AdminAds", icon: Megaphone },
  { title: "Abonnements", url: "AdminSubscriptions", icon: Receipt },
  { title: "Factures", url: "AdminInvoices", icon: FileText },
  { title: "Analytiques", url: "AdminAnalytics", icon: BarChart3 },
  { title: "Paramètres", url: "AdminSettings", icon: Settings },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [theme, setTheme] = React.useState("light");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  
  const isOwnerDashboard = currentPageName?.startsWith("Owner");
  const isAdminDashboard = currentPageName?.startsWith("Admin");
  const isMobileApp = currentPageName?.startsWith("Mobile");
  const isThemeBuilder = currentPageName === "AdminThemeBuilder";
  
  const navigation = isAdminDashboard ? ADMIN_NAV : OWNER_NAV;
  const dashboardType = isAdminDashboard ? "SuperAdmin" : "Restaurant";

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  if (isMobileApp || isThemeBuilder) {
    return <div className="min-h-screen">{children}</div>;
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`border-b p-6 ${
        theme === "dark" ? "border-zinc-800" : "border-gray-200"
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`font-bold text-lg ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              SmartResto
            </h2>
            <p className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-500"}`}>
              {dashboardType}
            </p>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <div className="p-4 flex-1 overflow-y-auto">
        <div className={`text-xs font-semibold uppercase tracking-wider px-3 py-2 mb-2 ${
          theme === "dark" ? "text-zinc-500" : "text-gray-500"
        }`}>
          Menu
        </div>
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === createPageUrl(item.url);
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={createPageUrl(item.url)}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg"
                    : theme === "dark"
                    ? "hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                    : "hover:bg-gray-100 text-gray-700 hover:text-gray-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className={`p-4 border-t ${
        theme === "dark" ? "border-zinc-800" : "border-gray-200"
      }`}>
        <Button
          variant="ghost"
          className={`w-full justify-start gap-3 px-4 py-3 rounded-xl ${
            theme === "dark"
              ? "hover:bg-zinc-800 text-zinc-400"
              : "hover:bg-gray-100 text-gray-700"
          }`}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Déconnexion</span>
        </Button>
      </div>
    </div>
  );

  if (isOwnerDashboard || isAdminDashboard) {
    return (
      <div className={`min-h-screen flex transition-colors duration-300 ${
        theme === "dark" 
          ? "bg-zinc-950 text-zinc-100" 
          : "bg-gray-50"
      }`}>
        <style>{`
          :root {
            --primary: 28 80% 68%;
            --primary-foreground: 0 0% 100%;
          }
          .dark {
            --background: 240 10% 3.9%;
            --foreground: 0 0% 98%;
            --card: 240 10% 8%;
            --primary: 28 80% 68%;
          }
        `}</style>
        
        {/* Desktop Sidebar */}
        <aside className={`hidden lg:block w-64 border-r fixed left-0 top-0 h-full ${
          theme === "dark" 
            ? "bg-zinc-900 border-zinc-800" 
            : "bg-white border-gray-200"
        }`}>
          <SidebarContent />
        </aside>

        {/* Mobile Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className={`w-64 p-0 ${
            theme === "dark" ? "bg-zinc-900 border-zinc-800" : "bg-white"
          }`}>
            <SidebarContent />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-h-screen lg:ml-64">
          <header className={`border-b px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between sticky top-0 z-10 backdrop-blur-xl ${
            theme === "dark" 
              ? "bg-zinc-900/80 border-zinc-800" 
              : "bg-white/80 border-gray-200"
          }`}>
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Mobile Hamburger */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div>
                <h1 className={`text-base sm:text-lg font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                  {navigation.find(item => location.pathname === createPageUrl(item.url))?.title || "Tableau de bord"}
                </h1>
                <p className={`text-xs hidden sm:block ${theme === "dark" ? "text-zinc-400" : "text-gray-500"}`}>
                  {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full h-8 w-8 sm:h-10 sm:w-10 ${
                  theme === "dark" ? "hover:bg-zinc-800" : "hover:bg-gray-100"
                }`}
              >
                <Bell className={`w-4 h-4 sm:w-5 sm:h-5 ${theme === "dark" ? "text-zinc-400" : "text-gray-600"}`} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={`rounded-full h-8 w-8 sm:h-10 sm:w-10 ${
                  theme === "dark" ? "hover:bg-zinc-800" : "hover:bg-gray-100"
                }`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                )}
              </Button>

              <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 ml-2 sm:ml-3 border-l border-gray-200 dark:border-zinc-800">
                <div className="text-right hidden md:block">
                  <p className={`text-xs sm:text-sm font-medium ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                    {isAdminDashboard ? "Admin" : "Marco Rossi"}
                  </p>
                  <p className={`text-xs ${theme === "dark" ? "text-zinc-400" : "text-gray-500"}`}>
                    {isAdminDashboard ? "admin@smartresto.com" : "marco@bellaitalia.com"}
                  </p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-semibold shadow-lg text-sm sm:text-base">
                  {isAdminDashboard ? "A" : "M"}
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    );
  }

  return <div className="min-h-screen">{children}</div>;
}