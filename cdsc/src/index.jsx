import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { MarketplaceProvider } from './context/MarketplaceContext';
import { SocketProvider } from './context/SocketContext';
import { GamificationProvider } from './context/GamificationContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GamificationProvider>
      <MarketplaceProvider>
        <AuthProvider>
          <SocketProvider>
            <App />
          </SocketProvider>
        </AuthProvider>
      </MarketplaceProvider>
    </GamificationProvider>
  </React.StrictMode>
);