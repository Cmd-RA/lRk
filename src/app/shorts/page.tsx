"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Play, ThumbsUp, MessageCircle, Share2, MoreVertical, Music2, UserPlus } from 'lucide-react';
import { db } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function ShortsPage() {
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
        <main className="flex-1 overflow-y-scroll snap-y snap-mandatory h-[calc(100vh-56px)] no-scrollbar">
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
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-play / pause logic on scroll
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.8
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
          setIsPlaying(true);
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      });
    }, options);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) observer.unobserve(containerRef.current);
    };
  }, []);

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
    <div ref={containerRef} className="snap-start relative h-full w-full flex items-center justify-center bg-black overflow-hidden">
      <div className="relative aspect-[9/16] h-full max-h-[100vh] w-auto bg-secondary overflow-hidden shadow-2xl group">
        {/* Anti-Download Privacy: contextMenu prevented in PrivacyProvider */}
        <video 
          ref={videoRef}
          src={short.videoUrl} 
          className="h-full w-full object-cover cursor-pointer"
          loop
          playsInline
          controlsList="nodownload" // Anti-Download attribute
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Play State Indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 z-10 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Play className="h-8 w-8 text-white fill-current ml-1 opacity-60" />
            </div>
          </div>
        )}

        {/* Bottom Metadata Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20 pointer-events-none">
          <div className="flex flex-col gap-3 pointer-events-auto max-w-[80%]">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-white/20 flex items-center justify-center text-white font-bold text-sm">
                {short.channelName.charAt(0)}
              </div>
              <span className="font-bold text-white shadow-sm text-sm">@{short.channelName}</span>
              <button className="flex items-center gap-1 bg-primary px-3 py-1 rounded-full text-[11px] font-bold text-white hover:bg-primary/90 transition-colors ml-2">
                <UserPlus className="h-3 w-3" /> Follow
              </button>
            </div>
            <p className="text-white text-[13px] font-medium line-clamp-2 drop-shadow-md pr-4">
              {short.title}
            </p>
            <div className="flex items-center gap-2 text-white/70 text-[11px]">
              <Music2 className="h-3 w-3" />
              <span className="truncate">Original Sound - {short.channelName}</span>
            </div>
          </div>
        </div>

        {/* Right-Side Interaction Buttons (Modern Shorts Style) */}
        <div className="absolute right-3 bottom-24 flex flex-col items-center gap-6 z-30">
          <div className="flex flex-col items-center gap-1 group">
            <button className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/20 transition-all active:scale-90 border border-white/10">
              <ThumbsUp className="h-6 w-6" />
            </button>
            <span className="text-[11px] font-bold text-white drop-shadow-lg">{short.views || '0'}</span>
          </div>
          
          <div className="flex flex-col items-center gap-1 group">
            <button className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/20 transition-all active:scale-90 border border-white/10">
              <MessageCircle className="h-6 w-6" />
            </button>
            <span className="text-[11px] font-bold text-white drop-shadow-lg">42</span>
          </div>
          
          <div className="flex flex-col items-center gap-1 group">
            <button className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/20 transition-all active:scale-90 border border-white/10">
              <Share2 className="h-6 w-6" />
            </button>
            <span className="text-[11px] font-bold text-white drop-shadow-lg">Share</span>
          </div>

          <button className="h-10 w-10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <MoreVertical className="h-5 w-5" />
          </button>

          {/* Animated Record Icon */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-600 p-0.5 animate-spin-slow shadow-lg shadow-primary/20">
             <div className="w-full h-full rounded-xl bg-black flex items-center justify-center border border-white/10">
                <Music2 className="h-4 w-4 text-white" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}