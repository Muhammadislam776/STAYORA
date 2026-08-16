import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';

import { PublicHome } from './pages/PublicHome';
import { HotelsSearch } from './pages/HotelsSearch';
import { HotelDetails } from './pages/HotelDetails';
import { OwnerRegister } from './pages/OwnerRegister';
import { OwnerStatusPage } from './pages/OwnerStatusPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { OwnerDashboard } from './pages/OwnerDashboard';
import { CustomerBookings } from './pages/CustomerBookings';

const MainLayout: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');
  const [selectedHotelId, setSelectedHotelId] = useState('hotel-1');

  // Handle client side navigation
  const navigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Determine current page view
  const renderCurrentView = () => {
    if (currentPath === '/') {
      return (
        <PublicHome
          navigate={navigate}
          onSelectHotel={(id) => setSelectedHotelId(id)}
        />
      );
    }

    if (currentPath === '/hotels') {
      return (
        <HotelsSearch
          navigate={navigate}
          onSelectHotel={(id) => setSelectedHotelId(id)}
        />
      );
    }

    if (currentPath.startsWith('/hotels/')) {
      const idFromPath = currentPath.split('/hotels/')[1] || selectedHotelId;
      return <HotelDetails hotelId={idFromPath} navigate={navigate} />;
    }

    if (currentPath === '/register-owner') {
      return <OwnerRegister navigate={navigate} />;
    }

    if (currentPath === '/owner/status') {
      return <OwnerStatusPage navigate={navigate} />;
    }

    if (currentPath.startsWith('/admin')) {
      return <AdminDashboard navigate={navigate} />;
    }

    if (currentPath.startsWith('/owner')) {
      return <OwnerDashboard navigate={navigate} />;
    }

    if (currentPath === '/customer/bookings') {
      return <CustomerBookings navigate={navigate} />;
    }

    // Default fallback to Home
    return (
      <PublicHome
        navigate={navigate}
        onSelectHotel={(id) => setSelectedHotelId(id)}
      />
    );
  };

  const isWizardPage = currentPath === '/register-owner';

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-slate-text">
      {!isWizardPage && <Navbar currentPath={currentPath} navigate={navigate} />}
      
      <div className="flex-1">
        {renderCurrentView()}
      </div>

      {!isWizardPage && <Footer navigate={navigate} />}
      
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
