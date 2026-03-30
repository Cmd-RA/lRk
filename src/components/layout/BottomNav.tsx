
"use client";

import React from 'react';
import { Home, Plus, UserCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase/auth/use-user';

export function BottomNav() {
  const pathname = usePathname();
  const { user } = useUser();

  const navItems = [
    { 
      title: "Home", 
      icon: Home, 
      url: "/" 
    },
    { 
      title: "Upload", 
      icon: Plus, 
      url: "/dashboard",
      isSpecial: true 
    },
    { 
      title: "Profile", 
      icon: UserCircle, 
      url: "/dashboard" 
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/98 backdrop-blur-md border-t border-white/5 h-16 md:hidden flex items-center justify-around px-4 pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.url;
        
        if (item.isSpecial) {
          return (
            <Link 
              key={item.title} 
              href={item.url}
              className="relative -top-3"
            >
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95 border-4 border-background">
                <item.icon className="h-8 w-8 text-white" />
              </div>
            </Link>
          );
        }

        return (
          <Link 
            key={item.title} 
            href={item.url}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 h-full transition-all duration-200",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className={cn("h-6 w-6", isActive && "fill-current")} />
            <span className="text-[10px] font-medium tracking-tight">{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
