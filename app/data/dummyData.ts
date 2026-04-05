export interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
}

export interface VideoData {
  id: string;
  title: string;
  channelTitle: string;
  thumbnailUrl: string;
  duration: string;
  views: string;
  publishedAt: string;
  relevanceScore: number;
  aiSummary: string;
  videoId: string;
}

export const mockChatHistory: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    content: "Can you find me some good tutorials on structural patterns in React?",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    role: "ai",
    content: "Absolutely. I've curated the best deep-dives on structural patterns in React, focusing on modern architectures. Here are the most relevant tutorials:",
    timestamp: new Date().toISOString(),
  }
];

export const mockVideos: VideoData[] = [
  {
    id: "v1",
    videoId: "KYzlpRvWZ6c", 
    title: "React Design Patterns - Context API & Custom Hooks",
    channelTitle: "Frontend Mastery",
    thumbnailUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1470&auto=format&fit=crop",
    duration: "14:20",
    views: "124K",
    publishedAt: "2 months ago",
    relevanceScore: 98,
    aiSummary: "Excellent breakdown of moving business logic out of components using custom hooks. Highly relevant to your request."
  },
  {
    id: "v2",
    videoId: "R-vG-_GE1Ms",
    title: "Advanced React Component Patterns (HOCs, Render Props)",
    channelTitle: "Code With Experts",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1470&auto=format&fit=crop",
    duration: "22:15",
    views: "89K",
    publishedAt: "6 months ago",
    relevanceScore: 92,
    aiSummary: "A deep dive into classic structural patterns. Good historical context even if hooks are more common today."
  },
  {
    id: "v3",
    videoId: "1r_7i5fBmbU",
    title: "Stop Using The Container Pattern in React?",
    channelTitle: "Modern Web Dev",
    thumbnailUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=1374&auto=format&fit=crop",
    duration: "10:45",
    views: "210K",
    publishedAt: "1 year ago",
    relevanceScore: 85,
    aiSummary: "A contrarian but important take on why the Container/Presentational pattern has evolved since React Hooks."
  },
  {
    id: "v4",
    videoId: "vXjY8zL519c",
    title: "Building Scalable React Architecture",
    channelTitle: "Tech Talks",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop",
    duration: "45:00",
    views: "34K",
    publishedAt: "1 month ago",
    relevanceScore: 81,
    aiSummary: "Longer format talk covering folder structures and separation of concerns at an enterprise scale."
  }
];

export const filterOptions = [
  { id: 'all', label: 'All Results' },
  { id: 'short', label: 'Under 15 mins' },
  { id: 'recent', label: 'Recently Published' },
  { id: 'high-match', label: '> 90% Match' },
];
