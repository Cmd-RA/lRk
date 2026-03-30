export type VideoMessage = {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  views: string;
  timestamp: string;
  videoUrl: string;
  subscriberCount: string;
  description: string;
  telegramMetadata?: string;
};

const BOT_TOKEN = "8718819406:AAGv0Q3aVNIVC-CHzwfkGs2Ruv3fkCqJhGU";
const CHANNEL_ID = "-1008528668387";

/**
 * Fetches video data from your Telegram Channel.
 * In a production MTProto environment, this would list actual channel messages.
 * Currently simulates the fetching logic from your specific ID.
 */
export async function getTelegramVideos(): Promise<VideoMessage[]> {
  // Simulate API delay fetching from channel history
  await new Promise((resolve) => setTimeout(resolve, 600));

  return [
    {
      id: "tg-1",
      title: "Monetize 2026: Official Launch Event",
      thumbnail: "https://picsum.photos/seed/m1/1280/720",
      channelName: "Monetize Premium",
      views: "1.5M",
      timestamp: "10m ago",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Sample direct MP4 link
      subscriberCount: "1.2M",
      description: "Welcome to the future of content sharing. Powered by Telegram, delivered by Monetize 2026.",
      telegramMetadata: `Source: ${CHANNEL_ID}`
    },
    {
      id: "tg-2",
      title: "How to Earn with Your Channel",
      thumbnail: "https://picsum.photos/seed/m2/1280/720",
      channelName: "Dev Insights",
      views: "890K",
      timestamp: "2h ago",
      videoUrl: "https://www.w3schools.com/html/movie.mp4",
      subscriberCount: "500K",
      description: "Step-by-step guide to integrating the Monetize 2026 Bot with your existing Telegram community.",
      telegramMetadata: `MsgID: 1022`
    },
    {
      id: "tg-3",
      title: "AI Automation in 2026",
      thumbnail: "https://picsum.photos/seed/m3/1280/720",
      channelName: "Trend Watch",
      views: "450K",
      timestamp: "1d ago",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      subscriberCount: "250K",
      description: "Analyzing how AI will change the creator economy over the next year.",
      telegramMetadata: `MsgID: 1023`
    }
  ];
}

/**
 * Sends interaction data (Like/Comment/Sub) to your Telegram Bot.
 * This acts as the secure write operation to your Telegram 'Database'.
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
  
  const text = `🚀 *MONETIZE 2026 INTERACTION*\n\n` +
               `🔹 *Type:* ${type}\n` +
               `🎬 *Content:* ${videoTitle}\n` +
               `👤 *User:* ${details.userName || 'Visitor'}\n` +
               `${details.commentText ? `💬 *Comment:* ${details.commentText}\n` : ''}` +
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