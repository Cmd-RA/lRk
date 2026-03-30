
"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { getTelegramVideos, VideoMessage, sendTelegramInteraction } from '@/app/lib/telegram-api';
import { generateVideoDescription, AiVideoDescriptionGeneratorOutput } from '@/ai/flows/ai-video-description-generator';
import Image from 'next/image';
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function VideoPage() {
  const { id } = useParams();
  const { toast } = useToast();
  const [video, setVideo] = useState<VideoMessage | null>(null);
  const [videos, setVideos] = useState<VideoMessage[]>([]);
  const [aiData, setAiData] = useState<AiVideoDescriptionGeneratorOutput | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [isSending, setIsSending] = useState(false);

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
    const success = await sendTelegramInteraction('LIKE', video.title, {
      userName: "Web User",
      extra: "Interaction via Monetize 2026 UI"
    });
    if (success) {
      toast({ title: liked ? "Removed Like" : "Video Liked", description: "Logged in Telegram Database." });
    }
  };

  const handleSubscribe = async () => {
    if (!video) return;
    setIsSubscribed(!isSubscribed);
    const success = await sendTelegramInteraction('SUBSCRIBE', video.channelName, {
      userName: "Web User"
    });
    if (success) {
      toast({ 
        title: isSubscribed ? "Unsubscribed" : "Subscribed!", 
        description: `Following ${video.channelName} in Telegram Bot logs.` 
      });
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!video || !comment.trim()) return;

    setIsSending(true);
    const success = await sendTelegramInteraction('COMMENT', video.title, {
      userName: "Web User",
      commentText: comment
    });
    
    setIsSending(false);
    if (success) {
      toast({ title: "Comment Sent", description: "Stored in your Telegram Channel storage." });
      setComment("");
    } else {
      toast({ variant: "destructive", title: "Failed", description: "Telegram Bot connection error." });
    }
  };

  if (!video) return <div className="p-10 text-center animate-pulse">Loading Monetize 2026 Experience...</div>;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1600px] mx-auto">
          {/* Main Content Area */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Video Player Mockup */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/5">
              <Image 
                src={video.thumbnail} 
                alt={video.title}
                fill
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/60 to-transparent">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform ring-4 ring-primary/20">
                  <div className="w-0 h-0 border-t-[8px] sm:border-t-[10px] border-t-transparent border-l-[16px] sm:border-l-[20px] border-l-white border-b-[8px] sm:border-b-[10px] border-b-transparent ml-2" />
                </div>
              </div>
            </div>

            {/* Video Info */}
            <div className="flex flex-col gap-4">
              <h1 className="text-xl sm:text-2xl font-headline font-bold line-clamp-2 px-1">
                {video.title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/30 text-lg">
                    {video.channelName.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1 font-bold text-base">
                      {video.channelName}
                      <CheckCircle2 className="h-4 w-4 fill-primary text-background" />
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">{video.subscriberCount} followers</div>
                  </div>
                  <Button 
                    onClick={handleSubscribe}
                    variant={isSubscribed ? "secondary" : "default"}
                    className="ml-4 rounded-full px-8 h-10 font-bold transition-all shadow-md active:scale-95"
                  >
                    {isSubscribed ? "Following" : "Follow"}
                  </Button>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  <div className="flex items-center bg-secondary/80 backdrop-blur-sm rounded-full overflow-hidden border border-white/5">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLike}
                      className={cn("px-5 gap-2 h-10 hover:bg-white/10", liked && "text-primary")}
                    >
                      <ThumbsUp className={cn("h-5 w-5", liked && "fill-current")} /> {liked ? 'Liked' : 'Like'}
                    </Button>
                    <Separator orientation="vertical" className="h-6 bg-white/10" />
                    <Button variant="ghost" size="sm" className="px-4 h-10 hover:bg-white/10">
                      <ThumbsDown className="h-5 w-5" />
                    </Button>
                  </div>
                  <Button variant="secondary" size="sm" className="rounded-full gap-2 px-5 h-10 bg-secondary/80 border border-white/5">
                    <Share2 className="h-5 w-5" /> Share
                  </Button>
                  <Button variant="secondary" size="sm" className="rounded-full px-3 h-10 bg-secondary/80 border border-white/5">
                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* AI Description & Metadata */}
            <div className="bg-secondary/40 backdrop-blur-sm border border-white/5 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3 text-sm font-bold">
                <span className="text-foreground">{video.views}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-foreground">{video.timestamp}</span>
              </div>
              
              <div className="space-y-4">
                <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">AI-Generated Content Insight</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {aiData?.description || "Analyzing Telegram metadata..."}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                   {aiData?.categories.map(cat => (
                     <Badge key={cat} variant="outline" className="rounded-lg bg-background/50 border-primary/30 text-primary py-1 px-3">
                       #{cat.replace(/\s+/g, '')}
                     </Badge>
                   ))}
                </div>
              </div>
            </div>

            {/* Telegram Comments Section */}
            <div className="flex flex-col gap-6 mt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-headline">Comments (Syncing to Telegram)</h3>
                <span className="text-xs text-muted-foreground font-mono">DB: Telegram Bot v2.0</span>
              </div>
              
              <form onSubmit={handleCommentSubmit} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center font-bold text-xs text-muted-foreground">U</div>
                <div className="flex-1 flex flex-col gap-2">
                  <Input 
                    placeholder="Add a comment... (Sends to Bot)" 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="border-0 border-b border-border bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-all text-sm h-10"
                  />
                  <div className="flex justify-end gap-2">
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      className="rounded-full h-8 px-4"
                      onClick={() => setComment("")}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      size="sm" 
                      className="rounded-full h-8 px-5 gap-2"
                      disabled={!comment.trim() || isSending}
                    >
                      {isSending ? "Sending..." : "Comment"} <Send className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar Recommendations */}
          <div className="flex flex-col gap-6">
            <h3 className="font-bold text-base px-1">Up Next</h3>
            <div className="flex flex-col gap-4">
              {videos.filter(v => v.id !== video.id).map(rec => (
                <div key={rec.id} className="flex gap-3 group cursor-pointer px-1">
                  <div className="relative w-36 aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-white/5">
                    <Image src={rec.thumbnail} alt={rec.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0 py-0.5">
                    <h4 className="text-sm font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      {rec.title}
                    </h4>
                    <div className="flex items-center gap-1 text-[12px] text-muted-foreground font-medium mt-0.5">
                      {rec.channelName}
                      <CheckCircle2 className="h-3 w-3 fill-muted-foreground/30" />
                    </div>
                    <div className="text-[12px] text-muted-foreground font-medium">
                      {rec.views} • {rec.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
