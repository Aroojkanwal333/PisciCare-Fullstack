// App.js - Minimal & Functional Version
import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import DashboardLayout from './components/DashboardLayout';
import Home from './screens/Home';
import Login from './screens/Login';
import Registration from './screens/Registration';
import ForgotPassword from './screens/ForgotPassword';
import Services from './screens/Services';
import About from './screens/About';
import Overview from './screens/dashboard/Overview';
import WaterQuality from './screens/dashboard/WaterQuality';
import PondManagement from './screens/dashboard/PondManagement';
import DiseaseDetection from './screens/dashboard/DiseaseDetection';
import FeedAuth from './screens/dashboard/FeedAuth';
import FeedingAssistance from './screens/dashboard/FeedingAssistance';
import AIAssistant from './screens/dashboard/AIAssistant';
import Profile from './screens/dashboard/Profile';
import Reports from './screens/dashboard/Reports';

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <MainContent />
    </BrowserRouter>
  );
}

// Separate component to use useLocation hook
function MainContent() {
  const location = useLocation();
  
  // Hide navbar on dashboard and auth pages
  const showNavbar = !location.pathname.startsWith('/dashboard') && 
                    location.pathname !== '/registration'
  
  return (
    <>
      {showNavbar && <Navbar />}
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="water-quality" element={<WaterQuality />} />
          <Route path="pond-management" element={<PondManagement />} />
          <Route path="disease-detection" element={<DiseaseDetection />} />
          <Route path="feed-auth" element={<FeedAuth />} />
          <Route path="feeding-assistance" element={<FeedingAssistance />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="profile" element={<Profile />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;