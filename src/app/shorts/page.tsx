"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Play, ThumbsUp, MessageCircle, Share2, MoreVertical, Music2 } from 'lucide-react';
import { db } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function ShortsPage() {
  // Memoize the query to prevent infinite render loops
  const shortsQuery = React.useMemo(() => query(
    collection(db, 'videos'), 
    where('type', '==', 'short'),
    orderBy('createdAt', 'desc'), 
    limit(10)
  ), []);

  const { data: shorts, loading } = useCollection(shortsQuery);

  if (loading) return <div className="flex items-center justify-center min-h-screen animate-pulse text-primary font-bold">LOADING SHORTS...</div>;

  return (
    <div className="flex min-h-screen w-full bg-black">
      <AppSidebar />
      <SidebarInset className="bg-black">
        <Header />
        <main className="flex-1 overflow-y-scroll snap-y snap-mandatory h-[calc(100vh-112px)] no-scrollbar">
          {shorts && shorts.length > 0 ? (
            shorts.map((short) => (
              <ShortItem key={short.id} short={short} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
              <div className="bg-primary/10 p-6 rounded-full">
                <Play className="h-12 w-12 text-primary" />
              </div>
              <h1 className="text-2xl font-headline font-bold text-white">No Shorts Yet</h1>
              <p className="text-muted-foreground max-w-md">
                Be the first to upload a vertical short in the Creator Studio!
              </p>
            </div>
          )}
          
          {/* Ad Placeholder for Shorts */}
          <div className="snap-start h-full w-full flex items-center justify-center bg-secondary/10 p-4">
            <div className="ad-placeholder h-[500px] w-full max-w-sm rounded-3xl">
              Vertical Video Advertisement
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}

function ShortItem({ short }: { short: any }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <div className="snap-start relative h-full w-full flex items-center justify-center bg-black overflow-hidden">
      <div className="relative aspect-[9/16] h-full max-h-[85vh] w-auto bg-secondary rounded-2xl overflow-hidden shadow-2xl group">
        {!isPlaying && (
          <div className="absolute inset-0 z-10">
            <Image 
              src={short.thumbnail} 
              alt={short.title}
              fill
              className="object-cover"
            />
            <div 
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <Play className="h-8 w-8 text-white fill-current ml-1" />
              </div>
            </div>
          </div>
        )}
        <video 
          ref={videoRef}
          src={short.videoUrl} 
          className="h-full w-full object-cover"
          loop
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Overlay Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-white/20 flex items-center justify-center text-white font-bold">
                {short.channelName.charAt(0)}
              </div>
              <span className="font-bold text-white shadow-sm">@{short.channelName}</span>
              <Button size="sm" className="h-8 rounded-full px-4 bg-white text-black hover:bg-white/90 font-bold ml-2">
                Follow
              </Button>
            </div>
            <p className="text-white text-sm line-clamp-2 pr-12 drop-shadow-md">
              {short.title}
            </p>
            <div className="flex items-center gap-2 text-white/80 text-xs">
              <Music2 className="h-3 w-3" />
              <span className="truncate">Original Sound - {short.channelName}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute right-2 bottom-20 flex flex-col items-center gap-6 z-20">
          <div className="flex flex-col items-center gap-1">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
              <ThumbsUp className="h-6 w-6" />
            </Button>
            <span className="text-[10px] font-bold text-white">{short.views}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
              <MessageCircle className="h-6 w-6" />
            </Button>
            <span className="text-[10px] font-bold text-white">42</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
              <Share2 className="h-6 w-6" />
            </Button>
            <span className="text-[10px] font-bold text-white">Share</span>
          </div>
          <Button variant="ghost" size="icon" className="h-10 w-10 text-white">
            <MoreVertical className="h-5 w-5" />
          </Button>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-primary to-purple-500 p-0.5 animate-spin-slow">
             <div className="w-full h-full rounded-lg bg-black flex items-center justify-center">
                <Music2 className="h-4 w-4 text-white" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
