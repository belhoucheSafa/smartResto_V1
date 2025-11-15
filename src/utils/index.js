// utils/index.js
export function createPageUrl(pageName) {
  switch (pageName) {
    case "OwnerDashboard":
      return "/owner/dashboard";
    case "OwnerMenu":
      return "/owner/menu";
    case "OwnerCustomize":
      return "/owner/customize";
    case "OwnerAnalytics":
      return "/owner/analytics";
    case "OwnerInvoices":
      return "/owner/invoices";
    case "OwnerSettings":
      return "/owner/settings";
    case "AdminDashboard":
      return "/admin/dashboard";
    case "AdminClients":
      return "/admin/clients";
    case "AdminMarketplace":
      return "/admin/marketplace";
    case "AdminAds":
      return "/admin/ads";
    case "AdminSubscriptions":
      return "/admin/subscriptions";
    case "AdminInvoices":
      return "/admin/invoices";
    case "AdminAnalytics":
      return "/admin/analytics";
    case "AdminSettings":
      return "/admin/settings";
    case "MobileWelcome":
      return "/mobile/welcome";
    case "MobileMenu":
      return "/mobile/menu";
    case "MobileLoading":
      return "/mobile/loading";

    default:
      return "/";
  }
}
