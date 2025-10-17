import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FeaturesSection from './components/FeaturesSection';
import ProductGrid from './components/ProductGrid';
import SignIn from './components/SignIn';
import SellProduct from './components/SellProduct';
import TradingHub from './components/TradingHub';
import MyListings from './components/MyListings';
import Chat from './components/Chat';
import GamificationDashboard from './components/GamificationDashboard';
import OnboardingFlow from './components/OnboardingFlow';
import { LoopiChatBot, LoopiFloatingButton } from './components/LoopiChat';

const HomePage = () => (
  <div className="min-h-screen">
    <FeaturesSection />
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">Recent Listings</h2>
      <ProductGrid />
    </div>
  </div>
);

const App = () => {
  const [isLoopiChatOpen, setIsLoopiChatOpen] = React.useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-16"> {/* Add padding top to account for fixed navbar */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ProductGrid />} />
            <Route path="/sell" element={<SellProduct />} />
            <Route path="/trades" element={<TradingHub />} />
            <Route path="/my-listings" element={<MyListings />} />
            <Route path="/messages" element={<Chat />} />
            <Route path="/login" element={<SignIn />} />
            <Route path="/onboarding" element={<OnboardingFlow />} />
            <Route path="/profile" element={<GamificationDashboard />} />
          </Routes>
        </div>
        
        {/* Loopi Chat Bot */}
        <LoopiFloatingButton onClick={() => setIsLoopiChatOpen(true)} />
        <LoopiChatBot 
          isOpen={isLoopiChatOpen} 
          onClose={() => setIsLoopiChatOpen(false)} 
        />
      </div>
    </Router>
  );
};

export default App;