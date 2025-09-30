export interface Ticket {
  id: string;
  subject: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved' | 'rejected';
  source: 'chatbot' | 'email' | 'glpi' | 'solman';
  employeeName: string;
  confidence: number;
  assignee?: string;
  createdAt: string;
  updatedAt: string;
  attachments?: Array<{
    id: string;
    name: string;
    size: number;
    type: string;
  }>;
}

export interface KBArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  usageCount: number;
  relevance?: number;
  createdAt: string;
  updatedAt: string;
}