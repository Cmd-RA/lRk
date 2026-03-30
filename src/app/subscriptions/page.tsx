
"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Users } from 'lucide-react';

export default function SubscriptionsPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-primary/10 p-6 rounded-full mb-4">
            <Users className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-2xl font-headline font-bold mb-2">Your Subscriptions</h1>
          <p className="text-muted-foreground max-w-md">
            Follow your favorite creators and get instant updates as soon as new content is posted.
          </p>
          <div className="ad-placeholder mt-8 h-32 w-full max-w-2xl">
            Subscription Feed Ad
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
