
"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { getTelegramVideos, VideoMessage, sendTelegramInteraction } from '@/app/lib/telegram-api';
import { generateVideoDescription, AiVideoDescriptionGeneratorOutput } from '@/ai/flows/ai-video-description-generator';
import Image from 'next/image';
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useParams } from 'next/navigation';

export default function VideoPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const [video, setVideo] = useState<VideoMessage | null>(null);
  const [videos, setVideos] = useState<VideoMessage[]>([]);
  const [aiData, setAiData] = useState<AiVideoDescriptionGeneratorOutput | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const allVideos = await getTelegramVideos();
      setVideos(allVideos);
      const currentVideo = allVideos.find(v => v.id === id) || allVideos[0];
      setVideo(currentVideo);

      const aiResult = await generateVideoDescription({
        videoTitle: currentVideo.title,
        telegramMetadata: currentVideo.telegramMetadata
      });
      setAiData(aiResult);
    }
    fetchData();
  }, [id]);

  const handleLike = async () => {
    if (!video) return;
    setLiked(!liked);
    const success = await sendTelegramInteraction('like', video.title);
    if (success) {
      toast({ title: liked ? "Removed Like" : "Video Liked", description: "Interaction sent to Telegram Bot." });
    }
  };

  const handleSubscribe = async () => {
    if (!video) return;
    setIsSubscribed(!isSubscribed);
    const success = await sendTelegramInteraction('subscribe', video.channelName);
    if (success) {
      toast({ 
        title: isSubscribed ? "Unsubscribed" : "Subscribed!", 
        description: `Now following ${video.channelName} via Telegram Bot.` 
      });
    }
  };

  if (!video) return <div className="p-10 text-center">Loading Video...</div>;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1600px] mx-auto">
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl">
              <Image 
                src={video.thumbnail} 
                alt={video.title}
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[8px] sm:border-t-[10px] border-t-transparent border-l-[16px] sm:border-l-[20px] border-l-white border-b-[8px] sm:border-b-[10px] border-b-transparent ml-2" />
                </div>
              </div>
            </div>

            <h1 className="text-lg sm:text-xl font-headline font-bold line-clamp-2 px-1">
              {video.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/30">
                  {video.channelName.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 font-semibold text-sm">
                    {video.channelName}
                    <CheckCircle2 className="h-3.5 w-3.5 fill-current" />
                  </div>
                  <div className="text-xs text-muted-foreground">{video.subscriberCount} subscribers</div>
                </div>
                <Button 
                  onClick={handleSubscribe}
                  variant={isSubscribed ? "secondary" : "default"}
                  className="ml-2 rounded-full px-6 transition-all"
                >
                  {isSubscribed ? "Subscribed" : "Subscribe"}
                </Button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <div className="flex items-center bg-secondary rounded-full overflow-hidden">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleLike}
                    className={cn("px-4 gap-2 hover:bg-white/10", liked && "text-primary")}
                  >
                    <ThumbsUp className={cn("h-4 w-4", liked && "fill-current")} /> {liked ? '12.1K' : '12K'}
                  </Button>
                  <Separator orientation="vertical" className="h-6 bg-border/40" />
                  <Button variant="ghost" size="sm" className="px-3 hover:bg-white/10">
                    <ThumbsDown className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="secondary" size="sm" className="rounded-full gap-2 px-4">
                  <Share2 className="h-4 w-4" /> Share
                </Button>
                <Button variant="secondary" size="sm" className="rounded-full px-3">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-4 mt-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm">{video.views}</span>
                <span className="font-semibold text-sm">{video.timestamp}</span>
              </div>
              
              <div className="prose prose-invert prose-sm max-w-none">
                <p className="font-medium text-accent mb-2">AI-Generated Video Description:</p>
                <p className="text-muted-foreground leading-relaxed">
                  {aiData?.description || "Analyzing video content..."}
                </p>
                
                <div className="mt-4 flex flex-wrap gap-2">
                   {aiData?.categories.map(cat => (
                     <Badge key={cat} variant="outline" className="border-primary/50 text-primary">
                       #{cat.replace(/\s+/g, '')}
                     </Badge>
                   ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Recommendations */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-sm mb-1 px-1">Up Next</h3>
            {videos.filter(v => v.id !== video.id).map(rec => (
              <div key={rec.id} className="flex gap-2 group cursor-pointer px-1">
                <div className="relative w-32 sm:w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                  <Image src={rec.thumbnail} alt={rec.title} fill className="object-cover" />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="text-[13px] sm:text-sm font-semibold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {rec.title}
                  </h4>
                  <div className="text-xs text-muted-foreground">{rec.channelName}</div>
                  <div className="text-xs text-muted-foreground">{rec.views} • {rec.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
