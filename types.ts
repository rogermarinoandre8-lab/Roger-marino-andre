
export type UserRole = 'CLIENT' | 'PROFESSIONAL' | 'ADMIN';

export type JobStatus = 
  | 'PENDING_REVIEW' 
  | 'PUBLISHED' 
  | 'IN_NEGOTIATION' 
  | 'CONTRACTED' 
  | 'COMPLETED';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Campo para simulação de senha
  role: UserRole;
  cpf?: string;
  address?: string;
  specialties?: string[];
  portfolio?: string[];
}

export interface Bid {
  id: string;
  professionalId: string;
  professionalName: string;
  amount: number;
  message: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
}

export interface Job {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description: string;
  category: string;
  clientBudget: number;
  adminRepasse?: number;
  adminMargin?: number;
  status: JobStatus;
  fullAddress: string;
  phone: string;
  createdAt: string;
  bids: Bid[];
  acceptedBidId?: string;
}
