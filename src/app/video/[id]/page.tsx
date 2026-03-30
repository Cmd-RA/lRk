"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { getTelegramVideos, VideoMessage, sendTelegramInteraction } from '@/app/lib/telegram-api';
import { generateVideoDescription, AiVideoDescriptionGeneratorOutput } from '@/ai/flows/ai-video-description-generator';
import Image from 'next/image';
import { ThumbsUp, ThumbsDown, Share2, MoreHorizontal, CheckCircle2, Send, Play } from 'lucide-react';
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
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleLike = async () => {
    if (!video) return;
    setLiked(!liked);
    const success = await sendTelegramInteraction('LIKE', video.title, {
      userName: "Visitor",
      extra: "Direct App Interaction"
    });
    if (success) {
      toast({ title: liked ? "Removed Like" : "Video Liked", description: "Interaction recorded in Telegram DB." });
    }
  };

  const handleSubscribe = async () => {
    if (!video) return;
    setIsSubscribed(!isSubscribed);
    const success = await sendTelegramInteraction('SUBSCRIBE', video.channelName, {
      userName: "Visitor"
    });
    if (success) {
      toast({ 
        title: isSubscribed ? "Unfollowed" : "Followed!", 
        description: `Tracking updates for ${video.channelName}.` 
      });
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!video || !comment.trim()) return;

    setIsSending(true);
    const success = await sendTelegramInteraction('COMMENT', video.title, {
      userName: "Visitor",
      commentText: comment
    });
    
    setIsSending(false);
    if (success) {
      toast({ title: "Comment Sent", description: "Your comment is now in the Telegram channel logs." });
      setComment("");
    } else {
      toast({ variant: "destructive", title: "Error", description: "Failed to sync with Telegram Bot." });
    }
  };

  if (!video) return <div className="p-10 text-center animate-pulse">Initializing Monetize 2026 Player...</div>;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1600px] mx-auto pb-24">
          {/* Main Content Area */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Real Video Player */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl group">
              {!isPlaying && (
                <div className="absolute inset-0 z-10">
                   <Image 
                    src={video.thumbnail} 
                    alt={video.title}
                    fill
                    className="object-cover opacity-80"
                  />
                  <div 
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer group-hover:bg-black/40 transition-colors"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform ring-4 ring-primary/20">
                       <Play className="h-8 w-8 text-white fill-current ml-1" />
                    </div>
                  </div>
                </div>
              )}
              <video 
                ref={videoRef}
                src={video.videoUrl} 
                controls={isPlaying}
                className="w-full h-full"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            </div>

            {/* Video Info */}
            <div className="flex flex-col gap-4">
              <h1 className="text-xl sm:text-2xl font-headline font-bold line-clamp-2">
                {video.title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 text-lg">
                    {video.channelName.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1 font-bold">
                      {video.channelName}
                      <CheckCircle2 className="h-4 w-4 fill-primary text-background" />
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">{video.subscriberCount} followers</div>
                  </div>
                  <Button 
                    onClick={handleSubscribe}
                    variant={isSubscribed ? "secondary" : "default"}
                    className="ml-4 rounded-full px-6 h-10 font-bold"
                  >
                    {isSubscribed ? "Following" : "Follow"}
                  </Button>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  <div className="flex items-center bg-secondary/50 rounded-full border border-white/5">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLike}
                      className={cn("px-4 gap-2 h-10 rounded-l-full", liked && "text-primary")}
                    >
                      <ThumbsUp className={cn("h-5 w-5", liked && "fill-current")} /> {video.views}
                    </Button>
                    <Separator orientation="vertical" className="h-5 bg-white/10" />
                    <Button variant="ghost" size="sm" className="px-3 h-10 rounded-r-full">
                      <ThumbsDown className="h-5 w-5" />
                    </Button>
                  </div>
                  <Button variant="secondary" size="sm" className="rounded-full gap-2 px-4 h-10 bg-secondary/50 border border-white/5">
                    <Share2 className="h-5 w-5" /> Share
                  </Button>
                  <Button variant="secondary" size="sm" className="rounded-full px-3 h-10 bg-secondary/50 border border-white/5">
                    <MoreHorizontal className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* AI Insight & AdSlot */}
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-secondary/30 border border-white/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold">
                  <span>{video.views} views</span>
                  <span className="text-muted-foreground">•</span>
                  <span>{video.timestamp}</span>
                </div>
                
                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Channel Metadata Analysis</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {video.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {aiData?.categories.map(cat => (
                      <Badge key={cat} variant="outline" className="bg-background/40 border-primary/20 text-primary/80">
                        #{cat.replace(/\s+/g, '')}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Ad Slot */}
              <div className="ad-placeholder h-24">
                Advertisement Zone #3 (Content Middle)
              </div>
            </div>

            {/* Comments */}
            <div className="flex flex-col gap-6">
              <h3 className="text-lg font-bold font-headline">Sync Comments to Telegram</h3>
              <form onSubmit={handleCommentSubmit} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center font-bold text-xs text-primary">V</div>
                <div className="flex-1 flex flex-col gap-2">
                  <Input 
                    placeholder="Write your feedback... (Sends to Bot)" 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="border-0 border-b border-border bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary h-10"
                  />
                  <div className="flex justify-end gap-2">
                    <Button 
                      type="submit" 
                      size="sm" 
                      className="rounded-full h-8 px-6 gap-2"
                      disabled={!comment.trim() || isSending}
                    >
                      {isSending ? "Sending..." : "Post"} <Send className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar Recommendations & Ads */}
          <div className="flex flex-col gap-6">
            <div className="ad-placeholder h-40">
              Sidebar Premium Ad Slot
            </div>

            <h3 className="font-bold text-base">Recommended for You</h3>
            <div className="flex flex-col gap-4">
              {videos.filter(v => v.id !== video.id).map(rec => (
                <div key={rec.id} className="flex gap-3 group cursor-pointer">
                  <div className="relative w-32 aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-white/5">
                    <Image src={rec.thumbnail} alt={rec.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h4 className="text-xs font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      {rec.title}
                    </h4>
                    <div className="text-[11px] text-muted-foreground font-medium">
                      {rec.channelName} • {rec.views} views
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