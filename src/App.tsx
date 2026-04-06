import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import VerificationScreen from './screens/VerificationScreen';
import MainMapScreen from './screens/MainMapScreen';
import LocationSelectScreen from './screens/LocationSelectScreen';
import AddCardScreen from './screens/AddCardScreen';
import RideSummaryScreen from './screens/RideSummaryScreen';
import RideHistoryScreen from './screens/RideHistoryScreen';
import PaymentMethodsScreen from './screens/PaymentMethodsScreen';
import AddMpesaScreen from './screens/AddMpesaScreen';

import { ThemeProvider } from './contexts/ThemeContext';

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="mobile-container">
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/welcome" element={<WelcomeScreen />} />
          <Route path="/verify" element={<VerificationScreen />} />
          <Route path="/map" element={<MainMapScreen />} />
          <Route path="/location-select" element={<LocationSelectScreen />} />
          <Route path="/add-card" element={<AddCardScreen />} />
          <Route path="/ride-summary" element={<RideSummaryScreen />} />
          <Route path="/history" element={<RideHistoryScreen />} />
          <Route path="/payment-methods" element={<PaymentMethodsScreen />} />
          <Route path="/add-mpesa" element={<AddMpesaScreen />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  );
}
