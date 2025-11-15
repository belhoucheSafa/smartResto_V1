import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import LandingLayout from "./LandingLayout";

// ---------------- Landing Page ----------------
import Landing from "./pages/Landing";

// ---------------- Owner Pages ----------------
import OwnerDashboard from "./pages/OwnerDashboard";
import OwnerMenu from "./pages/OwnerMenu";
import OwnerCustomize from "./pages/OwnerCustomize";
import OwnerAnalytics from "./pages/OwnerAnalytics";
import OwnerInvoices from "./pages/OwnerInvoices";
import OwnerSettings from "./pages/OwnerSettings";

// ---------------- Admin Pages ----------------
import AdminDashboard from "./pages/AdminDashboard";
import AdminClients from "./pages/AdminClients";
import AdminMarketplace from "./pages/AdminMarketplace";
import AdminAds from "./pages/AdminAds";
import AdminSubscriptions from "./pages/AdminSubscriptions";
import AdminInvoices from "./pages/AdminInvoices";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminSettings from "./pages/AdminSettings";

// ---------------- Mobile Pages ----------------
import MobileWelcome from "./pages/MobileWelcome";
import MobileMenu from "./pages/MobileMenu";
import MobileLoading from "./pages/MobileLoading";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* -------- Landing Pages -------- */}
        <Route
          path="/*"
          element={
            <LandingLayout>
              <Landing />
            </LandingLayout>
          }
        />

        {/* -------- Mobile Pages -------- */}
        <Route path="/mobile/welcome" element={<MobileWelcome />} />
        <Route path="/mobile/menu" element={<MobileMenu />} />
        <Route path="/mobile/loading" element={<MobileLoading />} />

        {/* -------- Owner Pages (each wrapped in Layout) -------- */}
        <Route
          path="/owner/dashboard"
          element={<Layout currentPageName="OwnerDashboard"><OwnerDashboard /></Layout>}
        />
        <Route
          path="/owner/menu"
          element={<Layout currentPageName="OwnerMenu"><OwnerMenu /></Layout>}
        />
        <Route
          path="/owner/customize"
          element={<Layout currentPageName="OwnerCustomize"><OwnerCustomize /></Layout>}
        />
        <Route
          path="/owner/analytics"
          element={<Layout currentPageName="OwnerAnalytics"><OwnerAnalytics /></Layout>}
        />
        <Route
          path="/owner/invoices"
          element={<Layout currentPageName="OwnerInvoices"><OwnerInvoices /></Layout>}
        />
        <Route
          path="/owner/settings"
          element={<Layout currentPageName="OwnerSettings"><OwnerSettings /></Layout>}
        />

        {/* -------- Admin Pages (each wrapped in Layout) -------- */}
        <Route
          path="/admin/dashboard"
          element={<Layout currentPageName="AdminDashboard"><AdminDashboard /></Layout>}
        />
        <Route
          path="/admin/clients"
          element={<Layout currentPageName="AdminClients"><AdminClients /></Layout>}
        />
        <Route
          path="/admin/marketplace"
          element={<Layout currentPageName="AdminMarketplace"><AdminMarketplace /></Layout>}
        />
        <Route
          path="/admin/ads"
          element={<Layout currentPageName="AdminAds"><AdminAds /></Layout>}
        />
        <Route
          path="/admin/subscriptions"
          element={<Layout currentPageName="AdminSubscriptions"><AdminSubscriptions /></Layout>}
        />
        <Route
          path="/admin/invoices"
          element={<Layout currentPageName="AdminInvoices"><AdminInvoices /></Layout>}
        />
        <Route
          path="/admin/analytics"
          element={<Layout currentPageName="AdminAnalytics"><AdminAnalytics /></Layout>}
        />
        <Route
          path="/admin/settings"
          element={<Layout currentPageName="AdminSettings"><AdminSettings /></Layout>}
        />

        {/* -------- Fallback -------- */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}
