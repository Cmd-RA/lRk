
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { Download, Sparkles, X } from 'lucide-react';

export function DownloadBanner() {
  const { isInstallable, install } = usePwaInstall();
  const [isVisible, setIsVisible] = React.useState(true);

  // If the app is not installable (already installed or browser not supported), don't show the banner.
  if (!isInstallable || !isVisible) return null;

  return (
    <div className="relative w-full bg-gradient-to-r from-primary via-purple-600 to-primary animate-gradient-x bg-[length:200%_auto] text-white px-4 py-3 flex flex-col sm:flex-row items-center justify-center gap-4 shadow-2xl z-40 border-b border-white/10">
      <div className="flex items-center gap-2">
        <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
          <Sparkles className="h-5 w-5 text-yellow-300 fill-current animate-pulse" />
        </div>
        <p className="font-headline font-bold text-sm sm:text-base tracking-tight text-center sm:text-left">
          🚀 Monetize 2026 ऐप डाउनलोड करें - बेहतर अनुभव के लिए!
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        <Button 
          onClick={install}
          className="bg-white text-primary hover:bg-white/90 font-bold rounded-full px-6 h-9 text-sm shadow-lg shadow-black/20 gap-2 transition-transform active:scale-95"
        >
          <Download className="h-4 w-4" /> Download Now
        </Button>
        <button 
          onClick={() => setIsVisible(false)}
          className="p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="h-4 w-4 opacity-60" />
        </button>
      </div>

      <style jsx global>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 6s ease infinite;
        }
      `}</style>
    </div>
  );
}
