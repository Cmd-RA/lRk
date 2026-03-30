"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { useParams } from 'next/navigation';
import { db } from '@/firebase';
import { doc, collection, query, where, orderBy } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useCollection } from '@/firebase/firestore/use-collection';
import { VideoCard } from '@/components/video/VideoCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Share2, Info } from 'lucide-react';

export default function CreatorPage() {
  const { userId } = useParams();
  
  // Memoize document reference
  const channelRef = React.useMemo(() => 
    userId ? doc(db, 'channels', userId as string) : null
  , [userId]);
  const { data: channel, loading: channelLoading } = useDoc(channelRef);

  // Memoize query
  const videosQuery = React.useMemo(() => 
    userId ? query(
      collection(db, 'videos'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    ) : null
  , [userId]);
  const { data: videos, loading: videosLoading } = useCollection(videosQuery);

  if (channelLoading) return <div className="p-20 text-center animate-pulse">Loading Channel...</div>;
  if (!channel) return <div className="p-20 text-center">Channel not found.</div>;

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1">
          {/* Channel Banner Placeholder */}
          <div className="h-32 md:h-48 bg-gradient-to-r from-primary/20 via-background to-primary/10 border-b border-border/10" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
            {/* Creator Profile Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-primary/20 border-4 border-background shadow-xl flex items-center justify-center text-primary font-bold text-4xl -mt-10 md:-mt-16 z-10">
                  {channel.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-headline font-bold">{channel.name}</h1>
                    <CheckCircle2 className="h-5 w-5 fill-primary text-background" />
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    @{channel.name.toLowerCase().replace(/\s+/g, '')} • {videos?.length || 0} videos
                  </div>
                  <p className="mt-2 text-sm max-w-xl line-clamp-2 text-muted-foreground">
                    Official creator on Monetize 2026. Bringing you the best content directly.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="rounded-full px-8">Subscribe</Button>
                <Button variant="secondary" size="icon" className="rounded-full">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Ad Slot for Creator */}
            <div className="ad-placeholder h-32 w-full">
              Premium Creator Ad Space
            </div>

            {/* Videos Feed */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-border pb-2">
                <button className="text-sm font-bold border-b-2 border-primary pb-2 px-4">Videos</button>
                <button className="text-sm font-medium text-muted-foreground hover:text-foreground pb-2 px-4">About</button>
              </div>

              {videosLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
                  {[1, 2, 3, 4].map(i => <div key={i} className="aspect-video bg-secondary rounded-xl" />)}
                </div>
              ) : videos && videos.length > 0 ? (
                <div className="video-grid">
                  {videos.map(video => (
                    <VideoCard key={video.id} video={{...video, id: video.id} as any} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="bg-secondary/50 p-6 rounded-full">
                    <Info className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold">No videos yet</h3>
                  <p className="text-muted-foreground">Stay tuned for updates from this creator.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
