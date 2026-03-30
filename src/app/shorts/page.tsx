
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { PlaySquare } from 'lucide-react';

export default function ShortsPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-primary/10 p-6 rounded-full mb-4">
            <PlaySquare className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-2xl font-headline font-bold mb-2">Shorts Feed</h1>
          <p className="text-muted-foreground max-w-md">
            Dynamic vertical video content fetched directly from your Telegram channels. Experience the future of micro-content.
          </p>
          <div className="ad-placeholder mt-8 h-60 w-full max-w-sm">
            Vertical Ad Slot (Shorts)
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
