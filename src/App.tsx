import React, { useEffect, useRef, useState } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BottomNav } from './components/layout/BottomNav';
import { AdminLayout, AdminTab } from './components/admin/AdminLayout';
import { AdminLoginPage } from './pages/AdminLoginPage';

// Pages
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProvidersPage } from './pages/ProvidersPage';
import { ProviderDetailPage } from './pages/ProviderDetailPage';
import { BookingPage } from './pages/BookingPage';
import { PaymentPage } from './pages/PaymentPage';
import { BookingHistoryPage } from './pages/BookingHistoryPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { ProviderDashboardPage } from './pages/ProviderDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { LoginPage } from './pages/LoginPage';
import { CustomerRegisterPage } from './pages/CustomerRegisterPage';
import { ProviderRegisterPage } from './pages/ProviderRegisterPage';
import { ComplaintsPage } from './pages/ComplaintsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FAQPage } from './pages/FAQPage';
import { BlogPage } from './pages/BlogPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';

const AppContent: React.FC = () => {
  const { currentPage, pageParams, isAdminAuthenticated } = useApp();
  const [adminTab, setAdminTab] = useState<AdminTab>('approvals');
  const lenis = useLenis();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (currentPage === 'admin-dashboard' && pageParams?.tab) {
      setAdminTab(pageParams.tab as AdminTab);
    }
  }, [currentPage, pageParams]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage, pageParams, lenis]);

  // Separate Standalone Admin Portal (no public Navbar, Footer, or BottomNav)
  if (currentPage === 'admin-dashboard') {
    if (!isAdminAuthenticated) {
      return <AdminLoginPage />;
    }
    return (
      <AdminLayout activeTab={adminTab} onTabChange={setAdminTab}>
        <AdminDashboardPage embedded activeTab={adminTab} onTabChange={setAdminTab} />
      </AdminLayout>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'profile':
        return <ProfilePage />;
      case 'about':
      case 'contact':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'service-detail':
        return <ServiceDetailPage />;
      case 'providers':
        return <ProvidersPage />;
      case 'provider-detail':
        return <ProviderDetailPage />;
      case 'booking':
        return <BookingPage />;
      case 'payment':
        return <PaymentPage />;
      case 'booking-history':
        return <BookingHistoryPage />;
      case 'customer-dashboard':
        return <CustomerDashboardPage />;
      case 'provider-dashboard':
        return <ProviderDashboardPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      case 'login':
        return <LoginPage />;
      case 'customer-register':
        return <CustomerRegisterPage />;
      case 'provider-register':
        return <ProviderRegisterPage />;
      case 'complaints':
        return <ComplaintsPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'faq':
        return <FAQPage />;
      case 'blog':
        return <BlogPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'privacy-policy':
        return <PrivacyPolicyPage />;
      case 'terms-conditions':
        return <TermsPage />;
      case 'refund-policy':
        return <RefundPolicyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans pb-28 lg:pb-0">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        allowNestedScroll: true,
        anchors: true,
      }}
    >
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ReactLenis>
  );
};

export default App;
