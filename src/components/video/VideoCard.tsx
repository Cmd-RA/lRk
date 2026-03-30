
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
    <div className="group cursor-pointer flex flex-col gap-3">
      <Link href={`/video/${video.id}`} className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
        <Image 
          src={video.thumbnail} 
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-medium text-white">
          14:20
        </div>
      </Link>
      
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs border border-primary/30">
            {video.channelName.charAt(0)}
          </div>
        </div>
        
        <div className="flex flex-col flex-1 min-w-0 pr-4">
          <Link href={`/video/${video.id}`}>
            <h3 className="text-sm font-semibold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
              {video.title}
            </h3>
          </Link>
          <div className="mt-1 flex flex-col gap-0.5">
            <div className="flex items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground">
              {video.channelName}
              <CheckCircle2 className="h-3 w-3 fill-current" />
            </div>
            <div className="text-[13px] text-muted-foreground">
              {video.views} • {video.timestamp}
            </div>
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <button className="p-1 hover:bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
