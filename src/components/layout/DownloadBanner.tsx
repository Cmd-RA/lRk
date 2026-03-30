"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Download, Sparkles, X, Smartphone } from 'lucide-react';

export function DownloadBanner() {
  const { isInstallable, install } = usePwaInstall();
  const [isVisible, setIsVisible] = React.useState(true);

  // If the app is not installable (already installed or browser not supported), don't show the banner.
  if (!isInstallable || !isVisible) return null;

  return (
    <div className="sticky top-14 z-40 w-full bg-gradient-to-r from-primary via-purple-600 to-primary animate-gradient-x bg-[length:200%_auto] text-white px-4 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-center gap-6 shadow-[0_10px_30px_rgba(155,77,255,0.4)] border-b border-white/20">
      <div className="flex items-center gap-4">
        <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md shadow-inner">
          <Smartphone className="h-8 w-8 text-white animate-pulse" />
        </div>
        <div className="flex flex-col">
          <p className="font-headline font-bold text-lg sm:text-xl tracking-tight text-center sm:text-left leading-none">
            🚀 Monetize 2026 ऐप इंस्टॉल करें
          </p>
          <p className="text-xs sm:text-sm font-medium opacity-90 mt-1">
            बेहतर अनुभव और तेज़ वीडियो लोडिंग के लिए!
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <Button 
          onClick={install}
          className="bg-white text-primary hover:bg-white/90 font-black rounded-2xl px-8 h-12 text-lg shadow-2xl shadow-black/30 gap-3 transition-all hover:scale-105 active:scale-95 border-b-4 border-primary/20"
        >
          <Download className="h-6 w-6" /> Install Now
        </Button>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors self-start sm:self-center"
        >
          <X className="h-5 w-5 opacity-60" />
        </button>
      </div>

      <style jsx global>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </div>
  );
}
