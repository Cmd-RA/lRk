
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { TrendingUp } from 'lucide-react';

export default function TrendingPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <TrendingUp className="h-16 w-16 text-primary mb-4" />
          <h1 className="text-2xl font-bold mb-2">Trending Now</h1>
          <p className="text-muted-foreground">Stay tuned! We're gathering the most popular videos on Monetize 2026.</p>
        </main>
      </SidebarInset>
    </div>
  );
}
