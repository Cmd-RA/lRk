
"use client";

import React, { useEffect } from 'react';
import { Search, Bell, Video, User, Download, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { useUser } from '@/firebase/auth/use-user';
import { auth, getMessagingInstance } from '@/firebase/index';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getToken } from 'firebase/messaging';
import { vapidKey } from '@/firebase/config';

export function Header() {
  const { toast } = useToast();
  const { isInstallable, install } = usePwaInstall();
  const { user } = useUser();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Welcome back!", description: "Logged in successfully." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Login Failed", description: error.message });
    }
  };

  const handleLogout = () => signOut(auth);

  const requestNotificationPermission = async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        const messaging = await getMessagingInstance();
        if (messaging) {
          const token = await getToken(messaging, { vapidKey });
          toast({ title: "Notifications Active", description: "You are now connected." });
        }
      }
    } catch (error) {
      console.error('Notification error:', error);
    }
  };

  useEffect(() => {
    if (user) {
      requestNotificationPermission();
    }
  }, [user]);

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

        {user ? (
          <Button variant="ghost" size="icon" className="rounded-full bg-secondary overflow-hidden ring-2 ring-primary/20 hover:ring-primary/40 transition-all" onClick={handleLogout}>
             {user.photoURL ? (
               <img src={user.photoURL} alt="User" className="w-full h-full object-cover" />
             ) : (
               <User className="h-5 w-5" />
             )}
          </Button>
        ) : (
          <Button onClick={handleLogin} variant="default" size="sm" className="rounded-full gap-2 px-5 h-9 font-bold shadow-lg shadow-primary/20">
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">Sign In</span>
          </Button>
        )}
      </div>
    </header>
  );
}
