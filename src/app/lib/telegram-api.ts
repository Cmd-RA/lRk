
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

const BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
const CHANNEL_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_ID;

/**
 * Mock data for the Telegram-driven feed.
 * In a real production scenario with MTProto, you would fetch real message history.
 * Here we simulate the result of fetching from your specific channel ID.
 */
export async function getTelegramVideos(): Promise<VideoMessage[]> {
  // Simulate API delay fetching from channel
  await new Promise((resolve) => setTimeout(resolve, 800));

  return [
    {
      id: "tg-1",
      title: "Monetize 2026: The Future of Content",
      thumbnail: "https://picsum.photos/seed/m1/640/360",
      channelName: "Monetize Official",
      views: "1.2M views",
      timestamp: "2 hours ago",
      videoUrl: "https://example.com/video1",
      subscriberCount: "500K",
      telegramMetadata: `Source: Channel ${CHANNEL_ID}`
    },
    {
      id: "tg-2",
      title: "How to Build Apps with Telegram Backend",
      thumbnail: "https://picsum.photos/seed/m2/640/360",
      channelName: "Dev Insights",
      views: "850K views",
      timestamp: "5 hours ago",
      videoUrl: "https://example.com/video2",
      subscriberCount: "1.2M",
      telegramMetadata: `MsgID: 402`
    },
    {
      id: "tg-3",
      title: "AI & Monetization Trends",
      thumbnail: "https://picsum.photos/seed/m3/640/360",
      channelName: "Trend Watch",
      views: "420K views",
      timestamp: "1 day ago",
      videoUrl: "https://example.com/video3",
      subscriberCount: "85K",
      telegramMetadata: `MsgID: 403`
    },
    {
      id: "tg-4",
      title: "Project IDX Mastering",
      thumbnail: "https://picsum.photos/seed/m4/640/360",
      channelName: "Monetize Dev",
      views: "150K views",
      timestamp: "3 days ago",
      videoUrl: "https://example.com/video4",
      subscriberCount: "500K",
      telegramMetadata: `MsgID: 404`
    }
  ];
}

/**
 * Sends detailed interaction events to your Telegram Bot.
 * This acts as your 'Database Write' operation using your live credentials.
 */
export async function sendTelegramInteraction(
  type: 'LIKE' | 'SUBSCRIBE' | 'COMMENT' | 'SHARE', 
  videoTitle: string, 
  details: { 
    userId?: string; 
    userName?: string; 
    commentText?: string; 
    extra?: string 
  } = {}
) {
  if (!BOT_TOKEN || !CHANNEL_ID) {
    console.error("Missing Telegram Credentials");
    return false;
  }
  
  // Construct a professional report for your Telegram 'Database'
  const text = `🚀 *MONETIZE 2026 DB UPDATE*\n\n` +
               `🔹 *Action:* ${type}\n` +
               `🎬 *Target:* ${videoTitle}\n` +
               `👤 *User:* ${details.userName || 'Visitor'}\n` +
               `${details.commentText ? `💬 *Comment:* ${details.commentText}\n` : ''}` +
               `📍 *Database ID:* ${CHANNEL_ID}\n` +
               `📅 *Time:* ${new Date().toLocaleString()}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHANNEL_ID,
        text: text,
        parse_mode: 'Markdown'
      })
    });
    return response.ok;
  } catch (error) {
    console.error("Telegram API Error:", error);
    return false;
  }
}
