import React from 'react';
import { Home, MessageCircle, Ticket, Bell } from 'lucide-react';
import { Screen } from '../../App';

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const navItems = [
  { id: 'dashboard' as const, label: 'Home', icon: Home },
  { id: 'chatbot' as const, label: 'Chat', icon: MessageCircle },
  { id: 'tickets' as const, label: 'Tickets', icon: Ticket },
  { id: 'notifications' as const, label: 'Alerts', icon: Bell }
];

function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors ${
              currentScreen === id 
                ? 'text-primary bg-primary-light' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{label}</span>
            {id === 'notifications' && currentScreen !== 'notifications' && (
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default BottomNavigation;