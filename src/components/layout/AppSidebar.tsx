
"use client";

import React from 'react';
import { 
  Home, 
  PlaySquare, 
  Library, 
  History, 
  Clock, 
  ThumbsUp, 
  Users, 
  TrendingUp, 
  Music2, 
  Gamepad2, 
  Trophy 
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarSeparator
} from "@/components/ui/sidebar";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mainLinks = [
  { title: "Home", icon: Home, url: "/" },
  { title: "Shorts", icon: PlaySquare, url: "/shorts" },
  { title: "Subscriptions", icon: Users, url: "/subscriptions" },
];

const libraryLinks = [
  { title: "Library", icon: Library, url: "/library" },
  { title: "History", icon: History, url: "/history" },
  { title: "Watch Later", icon: Clock, url: "/watch-later" },
  { title: "Liked Videos", icon: ThumbsUp, url: "/liked" },
];

const exploreLinks = [
  { title: "Trending", icon: TrendingUp, url: "/trending" },
  { title: "Music", icon: Music2, url: "/music" },
  { title: "Gaming", icon: Gamepad2, url: "/gaming" },
  { title: "Sports", icon: Trophy, url: "/sports" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-14 flex items-center px-4 md:hidden">
         <span className="font-headline font-bold text-lg tracking-tight">
            Monetize <span className="text-primary">2026</span>
          </span>
      </SidebarHeader>
      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarMenu>
            {mainLinks.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.url}
                  tooltip={item.title}
                >
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Library</SidebarGroupLabel>
          <SidebarMenu>
            {libraryLinks.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title}>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Explore</SidebarGroupLabel>
          <SidebarMenu>
            {exploreLinks.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title}>
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
