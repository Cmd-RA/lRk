
import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { VideoCard } from '@/components/video/VideoCard';
import { getTelegramVideos } from '@/app/lib/telegram-api';
import { Badge } from '@/components/ui/badge';

const categories = ["All", "Tech", "Gaming", "Crypto", "Development", "AI", "Economy", "Music", "Live", "Podcasts"];

export default async function Home() {
  const videos = await getTelegramVideos();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto">
          {/* Categories bar */}
          <div className="sticky top-14 z-40 bg-background/95 backdrop-blur px-4 py-3 border-b border-border/20 flex gap-3 overflow-x-auto no-scrollbar">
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

          <div className="p-4 sm:p-6">
            <div className="video-grid">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
