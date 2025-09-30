import React, { useState } from 'react';
import { Search, Filter, MessageCircle, Mail, Link, Wrench, ArrowUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Ticket } from '../../types';

interface TicketListScreenProps {
  onSelectTicket: (ticket: Ticket) => void;
}

const mockTickets: Ticket[] = [
  {
    id: 'TCK-2025-1020',
    subject: 'VPN Connection Issues',
    description: 'Cannot connect to company VPN from home office',
    priority: 'high',
    status: 'in-progress',
    source: 'chatbot',
    employeeName: 'John Doe',
    confidence: 0.87,
    createdAt: '2025-01-20T10:30:00Z',
    updatedAt: '2025-01-20T14:15:00Z'
  },
  {
    id: 'TCK-2025-1019',
    subject: 'Password Reset Request',
    description: 'Need to reset domain password - account locked',
    priority: 'medium',
    status: 'resolved',
    source: 'email',
    employeeName: 'John Doe',
    confidence: 0.94,
    createdAt: '2025-01-20T09:15:00Z',
    updatedAt: '2025-01-20T09:45:00Z'
  },
  {
    id: 'TCK-2025-1018',
    subject: 'Printer Configuration',
    description: 'Unable to print from new laptop',
    priority: 'low',
    status: 'open',
    source: 'glpi',
    employeeName: 'John Doe',
    confidence: 0.76,
    createdAt: '2025-01-19T16:20:00Z',
    updatedAt: '2025-01-19T16:20:00Z'
  },
  {
    id: 'TCK-2025-1017',
    subject: 'Software Installation',
    description: 'Request for Adobe Creative Suite installation',
    priority: 'medium',
    status: 'rejected',
    source: 'solman',
    employeeName: 'John Doe',
    confidence: 0.45,
    createdAt: '2025-01-19T14:10:00Z',
    updatedAt: '2025-01-19T15:30:00Z'
  }
];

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

const statusIcons = {
  open: Clock,
  'in-progress': ArrowUp,
  resolved: CheckCircle,
  rejected: XCircle
};

const statusColors = {
  open: 'text-blue-600',
  'in-progress': 'text-orange-600',
  resolved: 'text-success',
  rejected: 'text-red-600'
};

function TicketListScreen({ onSelectTicket }: TicketListScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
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
        <h1 className="text-xl font-semibold mb-4">My Tickets</h1>
        
        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-200 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tickets..."
            className="w-full pl-10 pr-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-xl text-white placeholder-blue-200 focus:bg-white focus:text-gray-900 focus:placeholder-gray-500 transition-colors"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 text-blue-100 hover:text-white transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filters</span>
        </button>

        {/* Filters */}
        {showFilters && (
          <div className="mt-3 p-3 bg-white bg-opacity-10 rounded-xl">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 bg-white text-gray-900 rounded-lg text-sm"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        )}
      </div>

      {/* Ticket List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredTickets.map((ticket) => {
          const SourceIcon = sourceIcons[ticket.source];
          const StatusIcon = statusIcons[ticket.status];
          
          return (
            <div
              key={ticket.id}
              onClick={() => onSelectTicket(ticket)}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 hover:border-primary transition-colors cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <SourceIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-mono text-gray-500">{ticket.id}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                    <ArrowUp className="w-3 h-3 mr-1" />
                    {ticket.priority}
                  </span>
                </div>
              </div>

              {/* Subject */}
              <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                {ticket.subject}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                {ticket.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <StatusIcon className={`w-4 h-4 ${statusColors[ticket.status]}`} />
                  <span className={`text-xs font-medium capitalize ${statusColors[ticket.status]}`}>
                    {ticket.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    ticket.confidence >= 0.8 ? 'bg-green-500' :
                    ticket.confidence >= 0.5 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <span className="text-xs text-gray-500">
                    {formatDate(ticket.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {filteredTickets.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
            <p className="text-gray-500 text-sm">
              {searchTerm ? 'Try adjusting your search terms' : 'You have no tickets matching the current filters'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TicketListScreen;