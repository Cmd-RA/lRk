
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

// In a real app, these would come from your Telegram Channel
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
      telegramMetadata: "Message ID: 12345"
    },
    {
      id: "tg-2",
      title: "Crypto Trends for the New Year",
      thumbnail: "https://picsum.photos/seed/v2/640/360",
      channelName: "Future Finance",
      views: "850K views",
      timestamp: "5 hours ago",
      videoUrl: "https://example.com/video2",
      subscriberCount: "1.2M"
    },
    {
      id: "tg-3",
      title: "The Rise of AI Agents",
      thumbnail: "https://picsum.photos/seed/v3/640/360",
      channelName: "Tech Insight",
      views: "420K views",
      timestamp: "1 day ago",
      videoUrl: "https://example.com/video3",
      subscriberCount: "85K"
    },
    {
      id: "tg-4",
      title: "Monetize 2026 Launch Event",
      thumbnail: "https://picsum.photos/seed/v4/640/360",
      channelName: "Monetize Official",
      views: "3M views",
      timestamp: "3 days ago",
      videoUrl: "https://example.com/video4",
      subscriberCount: "2.5M"
    }
  ];
}

/**
 * Sends an interaction event to your Telegram Bot
 * You will need to set TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID in your .env
 */
export async function sendTelegramInteraction(type: 'like' | 'subscribe' | 'comment', videoTitle: string, extra?: string) {
  const token = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN';
  const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_ID || 'YOUR_CHANNEL_ID';
  
  const text = `🚀 *New Interaction on Monetize 2026*\n\n` +
               `*Type:* ${type.toUpperCase()}\n` +
               `*Video:* ${videoTitle}\n` +
               `${extra ? `*Details:* ${extra}\n` : ''}` +
               `*Time:* ${new Date().toLocaleString()}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'Markdown'
      })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to send telegram message", error);
    return false;
  }
}
