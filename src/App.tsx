import React, { useState } from 'react';
import DashboardScreen from './components/mobile/DashboardScreen';
import ChatbotScreen from './components/mobile/ChatbotScreen';
import TicketListScreen from './components/mobile/TicketListScreen';
import NotificationsScreen from './components/mobile/NotificationsScreen';
import TicketDetailScreen from './components/mobile/TicketDetailScreen';
import LoginScreen from './components/mobile/LoginScreen';
import SignupScreen from './components/mobile/SignupScreen';
import ForgotPasswordScreen from './components/mobile/ForgotPasswordScreen';
import BottomNavigation from './components/mobile/BottomNavigation';
import { Ticket } from './types';

export type Screen = 'login' | 'signup' | 'forgot-password' | 'dashboard' | 'chatbot' | 'tickets' | 'notifications' | 'ticket-detail';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSelectTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setCurrentScreen('ticket-detail');
  };

  const handleBackToTickets = () => {
    setSelectedTicket(null);
    setCurrentScreen('tickets');
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm h-screen max-h-[800px] bg-gray-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {currentScreen === 'login' && <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />}
        {currentScreen === 'signup' && <SignupScreen onNavigate={setCurrentScreen} onSignup={handleLogin} />}
        {currentScreen === 'forgot-password' && <ForgotPasswordScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'dashboard' && <DashboardScreen onNavigate={setCurrentScreen} onLogout={handleLogout} />}
        {currentScreen === 'chatbot' && <ChatbotScreen />}
        {currentScreen === 'tickets' && <TicketListScreen onSelectTicket={handleSelectTicket} />}
        {currentScreen === 'notifications' && <NotificationsScreen />}
        {currentScreen === 'ticket-detail' && selectedTicket && (
          <TicketDetailScreen ticket={selectedTicket} onBack={handleBackToTickets} />
        )}
      </div>

      {/* Bottom Navigation */}
      {isAuthenticated && currentScreen !== 'ticket-detail' && !['login', 'signup', 'forgot-password'].includes(currentScreen) && (
        <BottomNavigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
      </div>
    </div>
  );
}

export default App;