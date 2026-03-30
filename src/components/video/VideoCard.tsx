
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MoreVertical, CheckCircle2 } from 'lucide-react';
import { VideoMessage } from '@/app/lib/telegram-api';

interface VideoCardProps {
  video: VideoMessage;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <div className="group cursor-pointer flex flex-col gap-3 video-card-hover">
      <Link href={`/video/${video.id}`} className="relative aspect-video rounded-2xl overflow-hidden bg-secondary shadow-sm">
        <Image 
          src={video.thumbnail} 
          alt={video.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/90 px-1.5 py-0.5 rounded-md text-[10px] font-bold text-white backdrop-blur-sm">
          14:20
        </div>
      </Link>
      
      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20 shadow-inner">
            {video.channelName.charAt(0)}
          </div>
        </div>
        
        <div className="flex flex-col flex-1 min-w-0 pr-2">
          <Link href={`/video/${video.id}`}>
            <h3 className="text-[15px] font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors tracking-tight">
              {video.title}
            </h3>
          </Link>
          <div className="mt-1 flex flex-col gap-0.5">
            <div className="flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground font-medium">
              {video.channelName}
              <CheckCircle2 className="h-3.5 w-3.5 fill-primary text-background" />
            </div>
            <div className="text-[12px] text-muted-foreground/80">
              {video.views} views • {video.timestamp}
            </div>
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <button className="p-1.5 hover:bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
