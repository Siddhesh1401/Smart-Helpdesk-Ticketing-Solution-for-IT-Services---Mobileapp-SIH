import React from 'react';
import { Plus, Clock, CheckCircle, AlertCircle, Bell, LogOut } from 'lucide-react';
import { Screen } from '../../App';

interface DashboardScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

const stats = [
  {
    label: 'Active Tickets',
    value: '3',
    icon: Clock,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    label: 'Resolved Today',
    value: '2',
    icon: CheckCircle,
    color: 'text-success',
    bgColor: 'bg-green-100'
  },
  {
    label: 'Pending Review',
    value: '1',
    icon: AlertCircle,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100'
  }
];

const recentActivity = [
  {
    id: 'TCK-2025-1020',
    title: 'VPN Connection Fixed',
    status: 'resolved',
    time: '2 hours ago'
  },
  {
    id: 'TCK-2025-1019',
    title: 'Password Reset Request',
    status: 'in-progress',
    time: '4 hours ago'
  }
];

function DashboardScreen({ onNavigate, onLogout }: DashboardScreenProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-primary text-white p-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg font-semibold">Good morning!</h1>
            <p className="text-blue-100 text-sm">John Doe</p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onNavigate('notifications')}
              className="p-2 bg-white bg-opacity-20 rounded-full"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button 
              onClick={onLogout}
              className="p-2 bg-white bg-opacity-20 rounded-full"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                <div className={`w-8 h-8 ${stat.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-base font-bold">{stat.value}</div>
                <div className="text-xs text-blue-100">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 -mt-3">
        {/* Raise Ticket Button */}
        <button 
          onClick={() => onNavigate('chatbot')}
          className="w-full bg-accent text-white py-3 rounded-2xl font-medium mb-4 flex items-center justify-center space-x-2 shadow-lg hover:bg-accent-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Raise New Ticket</span>
        </button>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Recent Activity</h2>
            <button 
              onClick={() => onNavigate('tickets')}
              className="text-sm text-primary hover:text-primary-dark"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'resolved' ? 'bg-success' : 'bg-orange-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500">{activity.id} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('chatbot')}
              className="p-4 bg-white border border-gray-200 rounded-xl text-left hover:border-primary transition-colors"
            >
              <div className="text-sm font-medium text-gray-900">Password Reset</div>
              <div className="text-xs text-gray-500 mt-1">Reset domain password</div>
            </button>
            <button 
              onClick={() => onNavigate('chatbot')}
              className="p-4 bg-white border border-gray-200 rounded-xl text-left hover:border-primary transition-colors"
            >
              <div className="text-sm font-medium text-gray-900">VPN Issues</div>
              <div className="text-xs text-gray-500 mt-1">Connection problems</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardScreen;