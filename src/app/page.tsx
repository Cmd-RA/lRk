
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { DownloadBanner } from '@/components/layout/DownloadBanner';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { VideoCard } from '@/components/video/VideoCard';
import { getTelegramVideos, VideoMessage } from '@/app/lib/telegram-api';
import { Badge } from '@/components/ui/badge';
import { db } from '@/firebase';
import { collection, query, orderBy, limit, where } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';

const categories = ["All", "Tech", "Gaming", "Crypto", "AI", "Development", "Live", "Music"];

export default function Home() {
  const [tgVideos, setTgVideos] = React.useState<VideoMessage[]>([]);
  
  // Memoize the query to prevent infinite render loops
  const videosQuery = React.useMemo(() => query(
    collection(db, 'videos'), 
    where('type', '==', 'video'),
    orderBy('createdAt', 'desc'), 
    limit(20)
  ), []);

  const { data: dbVideos, loading: dbLoading } = useCollection(videosQuery);

  React.useEffect(() => {
    async function fetchTg() {
      const videos = await getTelegramVideos();
      setTgVideos(videos);
    }
    fetchTg();
  }, []);

  const allVideos = [...(dbVideos || []), ...tgVideos];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <DownloadBanner />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-6">
          <div className="sticky top-0 z-40 bg-background/95 backdrop-blur px-4 py-3 border-b border-border/10 flex gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <Badge 
                key={cat} 
                variant={cat === "All" ? "default" : "secondary"}
                className="rounded-lg px-4 py-1.5 cursor-pointer whitespace-nowrap hover:bg-primary/20 transition-colors"
              >
                {cat}
              </Badge>
            ))}
          </div>

          <div className="p-4 sm:p-6 space-y-8">
            <div className="ad-placeholder h-32">
              Google AdSense: Top Leaderboard
            </div>

            <div className="video-grid">
              {allVideos.map((video, index) => (
                <React.Fragment key={video.id || index}>
                  <VideoCard video={video as any} />
                  {(index + 1) % 6 === 0 && (
                    <div className="ad-placeholder col-span-full h-40">
                      In-Feed Video Advertisement
                    </div>
                  )}
                </React.Fragment>
              ))}
              
              {dbLoading && tgVideos.length === 0 && (
                 [1,2,3,4,5,6].map(i => (
                    <div key={i} className="flex flex-col gap-3 animate-pulse">
                      <div className="aspect-video bg-secondary rounded-xl" />
                      <div className="flex gap-3">
                        <div className="w-9 h-9 rounded-full bg-secondary" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-secondary rounded w-3/4" />
                          <div className="h-3 bg-secondary rounded w-1/2" />
                        </div>
                      </div>
                    </div>
                 ))
              )}
            </div>

            <div className="ad-placeholder h-24">
              Google AdSense: Footer Responsive
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
