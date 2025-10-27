export type UserRole = 'customer' | 'craftsman';

export type JobRequest = {
  id: string;
  customerId: string;
  title: string;
  description: string;
  sizeInfo: string;
  materialsInfo?: string;
  region: string;
  media: string[];
  status: 'open' | 'matched' | 'closed';
  priority?: boolean;
};

export type CraftsmanProfile = {
  id: string;
  businessName: string;
  category: string;
  regions: string[];
  availability: string;
  rating?: number;
  about: string;
  avatarUrl?: string;
};

export type ChatMessage = {
  id: string;
  fromUserId: string;
  toUserId: string;
  timestamp: number;
  text: string;
  attachmentUrl?: string;
  offerPriceEUR?: number;
  proposedSlots?: string[];
};

export type ChatThread = {
  id: string;
  jobId: string;
  customerId: string;
  craftsmanId: string;
  messages: ChatMessage[];
  acceptedSlot?: string;
  priority?: boolean;
};

export type Review = {
  id: string;
  craftsmanId: string;
  customerId: string;
  stars: number;
  comment: string;
  createdAt: number;
};
