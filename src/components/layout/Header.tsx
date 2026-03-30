
"use client";

import React from 'react';
import { Search, Bell, Video, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePwaInstall } from '@/hooks/use-pwa-install';

export function Header() {
  const { isInstallable, install } = usePwaInstall();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-xl border-b border-white/5 px-4 h-14 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="hover:bg-secondary rounded-full hidden md:flex" />
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-xl shadow-lg shadow-primary/20">
            <Video className="text-white h-5 w-5" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">
            Monetize <span className="text-primary">2026</span>
          </span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-xl px-8 items-center gap-2">
        <div className="relative w-full">
          <Input 
            type="text" 
            placeholder="Search creators and videos..." 
            className="w-full bg-secondary/50 border-none rounded-full pl-4 pr-10 focus-visible:ring-1 focus-visible:ring-primary h-10 transition-all"
          />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8 rounded-full hover:bg-primary/10">
            <Search className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isInstallable && (
          <Button 
            onClick={install}
            variant="ghost" 
            size="icon" 
            className="rounded-full text-primary hover:bg-primary/10"
          >
            <Download className="h-5 w-5" />
          </Button>
        )}
        
        <Button variant="ghost" size="icon" className="relative hover:bg-secondary rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background animate-pulse"></span>
        </Button>
      </div>
    </header>
  );
}
