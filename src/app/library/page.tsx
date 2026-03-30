
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Library } from 'lucide-react';

export default function LibraryPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-primary/10 p-6 rounded-full mb-4">
            <Library className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-2xl font-headline font-bold mb-2">Your Library</h1>
          <p className="text-muted-foreground max-w-md">
            Access your watch history, playlists, and liked videos all in one secure location.
          </p>
        </main>
      </SidebarInset>
    </div>
  );
}
