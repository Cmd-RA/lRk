import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { VideoCard } from '@/components/video/VideoCard';
import { getTelegramVideos } from '@/app/lib/telegram-api';
import { Badge } from '@/components/ui/badge';

const categories = ["All", "Tech", "Gaming", "Crypto", "AI", "Development", "Live", "Music"];

export default async function Home() {
  const videos = await getTelegramVideos();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-6">
          {/* Categories bar */}
          <div className="sticky top-14 z-40 bg-background/95 backdrop-blur px-4 py-3 border-b border-border/10 flex gap-2 overflow-x-auto no-scrollbar">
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
            {/* Top Ad Slot */}
            <div className="ad-placeholder">
              Advertisement Slot #1 (Header)
            </div>

            <div className="video-grid">
              {videos.map((video, index) => (
                <React.Fragment key={video.id}>
                  <VideoCard video={video} />
                  {/* Insert Ad every 4 videos */}
                  {(index + 1) % 4 === 0 && (
                    <div className="ad-placeholder col-span-full h-40">
                      In-Feed Advertisement Slot
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Bottom Ad Slot */}
            <div className="ad-placeholder">
              Advertisement Slot #2 (Footer)
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}