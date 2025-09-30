import React from 'react';
import { CheckCircle, Clock, AlertCircle, MessageCircle, Bell } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: string;
  ticketId?: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'success',
    title: 'Ticket Resolved',
    message: 'Your VPN connection issue has been resolved. Please try connecting again.',
    timestamp: '2025-01-20T14:30:00Z',
    ticketId: 'TCK-2025-1020',
    read: false
  },
  {
    id: '2',
    type: 'info',
    title: 'Ticket Update',
    message: 'Your password reset request is being processed by our IT team.',
    timestamp: '2025-01-20T13:15:00Z',
    ticketId: 'TCK-2025-1019',
    read: false
  },
  {
    id: '3',
    type: 'warning',
    title: 'Additional Info Required',
    message: 'Please provide your printer model for the configuration request.',
    timestamp: '2025-01-20T11:45:00Z',
    ticketId: 'TCK-2025-1018',
    read: true
  },
  {
    id: '4',
    type: 'success',
    title: 'Auto-Resolution',
    message: 'Your email configuration issue was automatically resolved using KB article #156.',
    timestamp: '2025-01-20T09:30:00Z',
    ticketId: 'TCK-2025-1016',
    read: true
  },
  {
    id: '5',
    type: 'info',
    title: 'System Maintenance',
    message: 'Scheduled maintenance will occur tonight from 11 PM to 2 AM.',
    timestamp: '2025-01-19T16:00:00Z',
    read: true
  }
];

const typeIcons = {
  success: CheckCircle,
  info: MessageCircle,
  warning: AlertCircle
};

const typeColors = {
  success: 'text-success',
  info: 'text-blue-600',
  warning: 'text-amber-600'
};

const typeBgColors = {
  success: 'bg-green-100',
  info: 'bg-blue-100',
  warning: 'bg-amber-100'
};

function NotificationsScreen() {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-blue-100 text-sm">{unreadCount} unread</p>
            )}
          </div>
          <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {mockNotifications.map((notification) => {
          const Icon = typeIcons[notification.type];
          
          return (
            <div
              key={notification.id}
              className={`p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                !notification.read ? 'bg-blue-50' : 'bg-white'
              }`}
            >
              <div className="flex items-start space-x-3">
                {/* Icon */}
                <div className={`w-10 h-10 ${typeBgColors[notification.type]} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${typeColors[notification.type]}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`text-sm font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notification.title}
                    </h3>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                    )}
                  </div>
                  
                  <p className={`text-sm mb-2 ${!notification.read ? 'text-gray-700' : 'text-gray-600'}`}>
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {formatTime(notification.timestamp)}
                    </span>
                    {notification.ticketId && (
                      <span className="text-xs font-mono text-primary bg-primary-light px-2 py-1 rounded-full">
                        {notification.ticketId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty State */}
        {mockNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-500 text-sm text-center">
              You're all caught up! We'll notify you when there are updates on your tickets.
            </p>
          </div>
        )}
      </div>

      {/* Mark All Read Button */}
      {unreadCount > 0 && (
        <div className="p-4 bg-white border-t border-gray-200">
          <button className="w-full py-3 text-primary font-medium hover:bg-primary-light rounded-xl transition-colors">
            Mark All as Read
          </button>
        </div>
      )}
    </div>
  );
}

export default NotificationsScreen;