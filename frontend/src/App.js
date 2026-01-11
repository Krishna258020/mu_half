import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";

// Pages
import SplashScreen from "./pages/SplashScreen";
import LoginScreen from "./pages/LoginScreen";
import RegisterScreen from "./pages/RegisterScreen";
import HomeScreen from "./pages/HomeScreen";
import PetDetailScreen from "./pages/PetDetailScreen";
import CreateListingScreen from "./pages/CreateListingScreen";
import ProfileScreen from "./pages/ProfileScreen";
import FavoritesScreen from "./pages/FavoritesScreen";
import MessagesScreen from "./pages/MessagesScreen";

// Components
import BottomNav from "./components/BottomNav";

// Layout wrapper to conditionally show bottom nav
const Layout = ({ children }) => {
  const location = useLocation();
  
  // Pages without bottom nav
  const noNavPages = ['/', '/login', '/register', '/create-listing'];
  const showBottomNav = !noNavPages.includes(location.pathname) && 
                        !location.pathname.startsWith('/pet/');
  
  return (
    <>
      {children}
      {showBottomNav && <BottomNav />}
    </>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/pet/:id" element={<PetDetailScreen />} />
            <Route path="/create-listing" element={<CreateListingScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/favorites" element={<FavoritesScreen />} />
            <Route path="/messages" element={<MessagesScreen />} />
            
            {/* Redirect any unknown routes to splash */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}

export default App;
