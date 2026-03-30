"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Download, Sparkles, X, Smartphone } from 'lucide-react';

export function DownloadBanner() {
  const { isInstallable, install } = usePwaInstall();
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isInstallable || !isVisible) return null;

  return (
    <div className="sticky top-14 z-[40] w-full bg-gradient-to-r from-primary via-purple-600 to-primary animate-gradient-x bg-[length:200%_auto] text-white px-4 py-6 flex flex-col sm:flex-row items-center justify-center gap-8 shadow-[0_10px_40px_rgba(155,77,255,0.6)] border-b border-white/20">
      <div className="flex items-center gap-6">
        <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md shadow-inner border border-white/20">
          <Smartphone className="h-10 w-10 text-white animate-pulse" />
        </div>
        <div className="flex flex-col">
          <p className="font-headline font-black text-xl sm:text-2xl tracking-tighter text-center sm:text-left leading-none uppercase italic">
            🚀 Install Monetize 2026
          </p>
          <p className="text-sm font-bold opacity-90 mt-1 tracking-wide">
            बेहतर अनुभव और तेज़ वीडियो लोडिंग के लिए अभी डाउनलोड करें!
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button 
          onClick={install}
          className="bg-white text-primary hover:bg-white/90 font-black rounded-2xl px-12 h-14 text-xl shadow-2xl shadow-black/40 gap-3 transition-all hover:scale-105 active:scale-95 border-b-4 border-primary/20 uppercase"
        >
          <Download className="h-8 w-8" /> Install App
        </Button>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-3 hover:bg-white/10 rounded-full transition-colors self-start sm:self-center"
        >
          <X className="h-6 w-6 opacity-60" />
        </button>
      </div>

      <style jsx global>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </div>
  );
}