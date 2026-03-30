
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Trophy } from 'lucide-react';

export default function SportsPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <Trophy className="h-16 w-16 text-primary mb-4" />
          <h1 className="text-2xl font-bold mb-2">Sports Arena</h1>
          <p className="text-muted-foreground">Get ready for the best action and highlights from around the world.</p>
        </main>
      </SidebarInset>
    </div>
  );
}
