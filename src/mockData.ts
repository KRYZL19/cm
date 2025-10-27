import { ChatThread, CraftsmanProfile, JobRequest, Review } from './types';

export const initialJobRequests: JobRequest[] = [
  {
    id: 'job-1',
    customerId: 'customer-1',
    title: 'Leaking sink in bathroom',
    description: 'Water is dripping from the pipe below the sink. Needs urgent fix.',
    sizeInfo: 'Small fix',
    materialsInfo: 'Standard metal piping',
    region: 'Berlin Mitte',
    media: [
      'https://images.unsplash.com/photo-1581579186989-8b47f618bffb?auto=format&fit=crop&w=600&q=60'
    ],
    status: 'open',
  },
  {
    id: 'job-2',
    customerId: 'customer-2',
    title: 'Kitchen lighting upgrade',
    description: 'Looking to replace old lights with modern LED setup. Need consultation.',
    sizeInfo: 'Medium project',
    materialsInfo: 'LED strips, dimmer switches',
    region: 'Berlin Neukölln',
    media: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=60'
    ],
    status: 'open',
  }
];

export const initialCraftsmen: CraftsmanProfile[] = [
  {
    id: 'craftsman-1',
    businessName: 'Blue River Plumbing',
    category: 'Plumber',
    regions: ['Berlin Mitte', 'Berlin Kreuzberg'],
    availability: 'Mo-Fr 8-16h',
    rating: 4.8,
    about: 'Family-owned plumbing business with 15 years of experience.',
    avatarUrl: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=200&q=60'
  },
  {
    id: 'craftsman-2',
    businessName: 'Spark Electric',
    category: 'Electrician',
    regions: ['Berlin Neukölln', 'Berlin Friedrichshain'],
    availability: 'Mo-Sa 9-18h',
    rating: 4.5,
    about: 'Certified electricians specialising in renovations and smart homes.',
    avatarUrl: 'https://images.unsplash.com/photo-1542838686-73e7d57d3ca5?auto=format&fit=crop&w=200&q=60'
  }
];

export const initialChatThreads: ChatThread[] = [
  {
    id: 'chat-1',
    jobId: 'job-1',
    customerId: 'customer-1',
    craftsmanId: 'craftsman-1',
    messages: [
      {
        id: 'msg-1',
        fromUserId: 'customer-1',
        toUserId: 'craftsman-1',
        timestamp: Date.now() - 1000 * 60 * 60,
        text: 'Hello! Can you help me with a leaking sink?'
      },
      {
        id: 'msg-2',
        fromUserId: 'craftsman-1',
        toUserId: 'customer-1',
        timestamp: Date.now() - 1000 * 60 * 45,
        text: 'Hi! Yes, I can pass by tomorrow morning.'
      }
    ]
  }
];

export const initialReviews: Review[] = [
  {
    id: 'review-1',
    craftsmanId: 'craftsman-1',
    customerId: 'customer-3',
    stars: 5,
    comment: 'Excellent work, very punctual and tidy!',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30
  }
];
