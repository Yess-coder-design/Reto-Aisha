export interface Ticket {
  id: string;
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  detail: string;
  attachedFile?: string;
  date: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
}

export interface CreateTicketData {
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  detail: string;
  attachedFile?: File;
}