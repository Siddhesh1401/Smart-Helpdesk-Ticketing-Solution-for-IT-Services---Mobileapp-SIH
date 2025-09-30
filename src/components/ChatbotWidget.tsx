import React, { useState } from 'react';
import { Send, Bot, Shield, Wifi, Printer, AlertCircle } from 'lucide-react';

function ChatbotWidget() {
  const [message, setMessage] = useState('');
  const [showNLPResult, setShowNLPResult] = useState(false);
  const [showRejection, setShowRejection] = useState(false);
  const [confidence] = useState(0.87);

  const quickActions = [
    { label: 'Password Reset', icon: Shield },
    { label: 'VPN Issue', icon: Wifi },
    { label: 'Printer', icon: Printer }
  ];

  const handleSend = () => {
    if (message.trim()) {
      setShowNLPResult(true);
      setShowRejection(false);
    }
  };

  const handleQuickAction = (action: string) => {
    setMessage(`I need help with: ${action}`);
    setShowNLPResult(true);
    setShowRejection(action === 'Printer');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">HelpBot</h2>
          <p className="text-sm text-gray-600">AI-powered support assistant</p>
        </div>
      </div>

      {/* Greeting */}
      <div className="bg-gray-50 rounded-lg p-4 mb-4">
        <p className="text-gray-700 text-sm">
          Hi! I'm HelpBot — describe your issue or choose a quick action:
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
        {quickActions.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => handleQuickAction(label)}
            className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm"
          >
            <Icon className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      {/* Chat Input */}
      <div className="relative mb-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Describe your technical issue..."
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-sm"
        />
        <button
          onClick={handleSend}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-primary hover:text-primary-dark transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* NLP Result */}
      {showNLPResult && !showRejection && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-green-800">
              Detected: VPN Issue — {Math.round(confidence * 100)}% confidence
            </span>
          </div>
          <p className="text-xs text-green-700 mt-1">
            Found matching solution in knowledge base
          </p>
        </div>
      )}

      {/* Rejection Message */}
      {showRejection && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-800">
              Missing required info — Ticket Rejected
            </span>
          </div>
          <p className="text-xs text-red-700 mt-1">
            Ticket ID: TCK-2025-1099
          </p>
        </div>
      )}
    </div>
  );
}

export default ChatbotWidget;