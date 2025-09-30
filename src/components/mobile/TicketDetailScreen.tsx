import React from 'react';
import { ArrowLeft, User, Clock, ArrowUp, MessageCircle, Mail, Link, Wrench, Paperclip, CheckCircle } from 'lucide-react';
import { Ticket } from '../../types';

interface TicketDetailScreenProps {
  ticket: Ticket;
  onBack: () => void;
}

const sourceIcons = {
  chatbot: MessageCircle,
  email: Mail,
  glpi: Link,
  solman: Wrench
};

const priorityColors = {
  critical: 'bg-red-100 text-red-800',
  high: 'bg-orange-100 text-orange-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-800'
};

const statusColors = {
  open: 'bg-blue-100 text-blue-800',
  'in-progress': 'bg-orange-100 text-orange-800',
  resolved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800'
};

const timeline = [
  {
    id: '1',
    type: 'created',
    title: 'Ticket Created',
    description: 'Ticket submitted via chatbot',
    timestamp: '2025-01-20T10:30:00Z',
    user: 'John Doe'
  },
  {
    id: '2',
    type: 'assigned',
    title: 'Assigned to IT Team',
    description: 'Auto-assigned based on issue category',
    timestamp: '2025-01-20T10:32:00Z',
    user: 'System'
  },
  {
    id: '3',
    type: 'progress',
    title: 'In Progress',
    description: 'Mike Chen started working on this issue',
    timestamp: '2025-01-20T11:15:00Z',
    user: 'Mike Chen'
  },
  {
    id: '4',
    type: 'update',
    title: 'Status Update',
    description: 'VPN configuration updated. Please test connection.',
    timestamp: '2025-01-20T14:15:00Z',
    user: 'Mike Chen'
  }
];

function TicketDetailScreen({ ticket, onBack }: TicketDetailScreenProps) {
  const SourceIcon = sourceIcons[ticket.source];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatTimelineDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white p-4">
        <div className="flex items-center space-x-3 mb-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">Ticket Details</h1>
            <p className="text-blue-100 text-sm">{ticket.id}</p>
          </div>
        </div>

        {/* Status and Priority */}
        <div className="flex items-center space-x-2">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}>
            {ticket.status.replace('-', ' ')}
          </span>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
            <ArrowUp className="w-3 h-3 mr-1" />
            {ticket.priority}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Ticket Info */}
        <div className="bg-white p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">{ticket.subject}</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="flex items-center space-x-2">
              <SourceIcon className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Source:</span>
              <span className="text-gray-900 capitalize">{ticket.source}</span>
            </div>
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Reporter:</span>
              <span className="text-gray-900">{ticket.employeeName}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Created:</span>
              <span className="text-gray-900">{formatDate(ticket.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                ticket.confidence >= 0.8 ? 'bg-green-500' :
                ticket.confidence >= 0.5 ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <span className="text-gray-600">Confidence:</span>
              <span className="text-gray-900">{Math.round(ticket.confidence * 100)}%</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{ticket.description}</p>
          </div>
        </div>

        {/* Attachments */}
        <div className="bg-white p-4 border-b border-gray-200">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Attachments</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Paperclip className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">error-screenshot.png</p>
                <p className="text-xs text-gray-500">234 KB • Image</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {timeline.map((item, index) => (
              <div key={item.id} className="flex items-start space-x-3">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    item.type === 'created' ? 'bg-blue-100' :
                    item.type === 'assigned' ? 'bg-purple-100' :
                    item.type === 'progress' ? 'bg-orange-100' :
                    'bg-green-100'
                  }`}>
                    <CheckCircle className={`w-4 h-4 ${
                      item.type === 'created' ? 'text-blue-600' :
                      item.type === 'assigned' ? 'text-purple-600' :
                      item.type === 'progress' ? 'text-orange-600' :
                      'text-green-600'
                    }`} />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-6 bg-gray-200 mt-2"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                    <span className="text-xs text-gray-500">{formatTimelineDate(item.timestamp)}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                  <p className="text-xs text-gray-500">by {item.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      {ticket.status !== 'resolved' && ticket.status !== 'rejected' && (
        <div className="bg-white p-4 border-t border-gray-200">
          <div className="space-y-2">
            <button className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors">
              Add Comment
            </button>
            <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Request Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TicketDetailScreen;