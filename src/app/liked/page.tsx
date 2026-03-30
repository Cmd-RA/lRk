
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { ThumbsUp } from 'lucide-react';

export default function LikedVideosPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <ThumbsUp className="h-16 w-16 text-primary mb-4" />
          <h1 className="text-2xl font-bold mb-2">Liked Videos</h1>
          <p className="text-muted-foreground">Your personal collection of videos that you loved.</p>
        </main>
      </SidebarInset>
    </div>
  );
}
