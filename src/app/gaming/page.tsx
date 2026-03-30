
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Gamepad2 } from 'lucide-react';

export default function GamingPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <Gamepad2 className="h-16 w-16 text-primary mb-4" />
          <h1 className="text-2xl font-bold mb-2">Gaming Universe</h1>
          <p className="text-muted-foreground">Level up your experience with upcoming gaming content.</p>
        </main>
      </SidebarInset>
    </div>
  );
}
