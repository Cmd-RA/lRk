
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

/**
 * Mock data for the Telegram-driven feed.
 * In a real scenario, you could use a bot to fetch the latest messages from your channel
 * and return them as this structured JSON.
 */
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
      telegramMetadata: "MsgID: 101"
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
      telegramMetadata: "MsgID: 102"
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
      telegramMetadata: "MsgID: 103"
    }
  ];
}

/**
 * Sends detailed interaction events to your Telegram Bot.
 * This acts as your 'Database Write' operation.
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
  const token = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN';
  const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_ID || 'YOUR_CHANNEL_ID';
  
  // Construct a structured message for the 'Database' log in Telegram
  const text = `🔔 *DATABASE UPDATE: ${type}*\n\n` +
               `🎬 *Video:* ${videoTitle}\n` +
               `👤 *User:* ${details.userName || 'Anonymous User'}\n` +
               `🆔 *User ID:* ${details.userId || 'N/A'}\n` +
               `${details.commentText ? `💬 *Comment:* ${details.commentText}\n` : ''}` +
               `${details.extra ? `ℹ️ *Meta:* ${details.extra}\n` : ''}` +
               `📅 *Timestamp:* ${new Date().toLocaleString()}`;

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
    console.error("Telegram DB Write Error:", error);
    return false;
  }
}
