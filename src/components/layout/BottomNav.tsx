
"use client";

import React from 'react';
import { Home, PlaySquare, Users, Library } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { title: "Home", icon: Home, url: "/" },
  { title: "Shorts", icon: PlaySquare, url: "/shorts" },
  { title: "Subscriptions", icon: Users, url: "/subscriptions" },
  { title: "Library", icon: Library, url: "/library" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-t border-border/40 h-16 md:hidden flex items-center justify-around px-2">
      {navItems.map((item) => {
        const isActive = pathname === item.url;
        return (
          <Link 
            key={item.title} 
            href={item.url}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className={cn("h-5 w-5", isActive && "fill-current")} />
            <span className="text-[10px] font-medium">{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
