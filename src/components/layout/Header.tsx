
"use client";

import React from 'react';
import { Menu, Search, Bell, Video, User, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export function Header() {
  const { toast } = useToast();

  const handleInstall = () => {
    toast({
      title: "Installing Monetize 2026",
      description: "Adding to your home screen... Experience the full Telegram-integrated UX.",
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40 px-4 h-14 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="hover:bg-secondary" />
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1 rounded-lg">
            <Video className="text-white h-5 w-5" />
          </div>
          <span className="font-headline font-bold text-lg tracking-tight hidden sm:inline-block">
            Monetize <span className="text-primary">2026</span>
          </span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-2xl px-8 items-center gap-2">
        <div className="relative w-full">
          <Input 
            type="text" 
            placeholder="Search videos..." 
            className="w-full bg-secondary border-none rounded-full pl-4 pr-10 focus-visible:ring-1 focus-visible:ring-primary h-10"
          />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8 rounded-full">
            <Search className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <Button 
          onClick={handleInstall}
          variant="outline" 
          size="sm" 
          className="hidden sm:flex items-center gap-2 rounded-full border-primary text-primary hover:bg-primary/10"
        >
          <Download className="h-4 w-4" />
          Install App
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full bg-secondary">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
