
export type VideoMessage = {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  views: string;
  timestamp: string;
  videoUrl: string;
  subscriberCount: string;
  telegramMetadata?: string;
};

// In a real app, these would come from process.env and a real fetch to Telegram API
export async function getTelegramVideos(): Promise<VideoMessage[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  return [
    {
      id: "tg-1",
      title: "Mastering Next.js 15 in 2026",
      thumbnail: "https://picsum.photos/seed/v1/640/360",
      channelName: "Monetize Dev",
      views: "1.2M views",
      timestamp: "2 hours ago",
      videoUrl: "https://example.com/video1",
      subscriberCount: "500K",
      telegramMetadata: "Message ID: 12345, Views: 1200000, Date: 2026-05-20"
    },
    {
      id: "tg-2",
      title: "Crypto Trends for the New Year",
      thumbnail: "https://picsum.photos/seed/v2/640/360",
      channelName: "Future Finance",
      views: "850K views",
      timestamp: "5 hours ago",
      videoUrl: "https://example.com/video2",
      subscriberCount: "1.2M",
      telegramMetadata: "Message ID: 12346, Forwarded from CryptoNews"
    },
    {
      id: "tg-3",
      title: "The Rise of AI Agents",
      thumbnail: "https://picsum.photos/seed/v3/640/360",
      channelName: "Tech Insight",
      views: "420K views",
      timestamp: "1 day ago",
      videoUrl: "https://example.com/video3",
      subscriberCount: "85K",
      telegramMetadata: "Message ID: 12347, Hashtags: #AI #Future"
    },
    {
      id: "tg-4",
      title: "Monetize 2026 Launch Event",
      thumbnail: "https://picsum.photos/seed/v4/640/360",
      channelName: "Monetize Official",
      views: "3M views",
      timestamp: "3 days ago",
      videoUrl: "https://example.com/video4",
      subscriberCount: "2.5M",
      telegramMetadata: "Official announcement from the core team."
    },
    {
      id: "tg-5",
      title: "Building a YouTube Clone with AI",
      thumbnail: "https://picsum.photos/seed/v5/640/360",
      channelName: "Code Wizard",
      views: "150K views",
      timestamp: "1 week ago",
      videoUrl: "https://example.com/video5",
      subscriberCount: "12K"
    },
    {
      id: "tg-6",
      title: "Cybersecurity in the Metaverse",
      thumbnail: "https://picsum.photos/seed/v6/640/360",
      channelName: "Security Pro",
      views: "98K views",
      timestamp: "2 weeks ago",
      videoUrl: "https://example.com/video6",
      subscriberCount: "45K"
    }
  ];
}
