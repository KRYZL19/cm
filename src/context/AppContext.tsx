import React, { createContext, useContext, useMemo, useState } from 'react';
import { ChatMessage, ChatThread, CraftsmanProfile, JobRequest, Review, UserRole } from '../types';
import { initialChatThreads, initialCraftsmen, initialJobRequests, initialReviews } from '../mockData';

type AppContextShape = {
  currentRole: UserRole | null;
  setCurrentRole: (role: UserRole) => void;
  jobRequests: JobRequest[];
  setJobRequests: React.Dispatch<React.SetStateAction<JobRequest[]>>;
  craftsmen: CraftsmanProfile[];
  setCraftsmen: React.Dispatch<React.SetStateAction<CraftsmanProfile[]>>;
  chats: ChatThread[];
  setChats: React.Dispatch<React.SetStateAction<ChatThread[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  currentUserId: string;
};

const AppContext = createContext<AppContextShape | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [jobRequests, setJobRequests] = useState<JobRequest[]>(initialJobRequests);
  const [craftsmen, setCraftsmen] = useState<CraftsmanProfile[]>(initialCraftsmen);
  const [chats, setChats] = useState<ChatThread[]>(initialChatThreads);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  const value = useMemo(
    () => ({
      currentRole,
      setCurrentRole,
      jobRequests,
      setJobRequests,
      craftsmen,
      setCraftsmen,
      chats,
      setChats,
      reviews,
      setReviews,
      currentUserId: currentRole === 'craftsman' ? 'craftsman-1' : 'customer-1',
    }),
    [currentRole, jobRequests, craftsmen, chats, reviews]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return ctx;
};
