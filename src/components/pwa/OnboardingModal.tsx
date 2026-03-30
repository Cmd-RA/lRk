"use client";

import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from '@/hooks/use-pwa-install';
import { useMessaging } from '@/hooks/use-messaging';
import { Download, Bell, Smartphone, ShieldCheck, X } from 'lucide-react';

export function OnboardingModal() {
  const { isInstallable, install } = usePwaInstall();
  const { requestPermission } = useMessaging();
  
  const [step, setStep] = useState<'install' | 'notify' | 'closed'>('closed');
  const [showReminder, setShowReminder] = useState(false);

  useEffect(() => {
    // Initial immediate trigger check
    const hasSeenOnboarding = localStorage.getItem('onboarding_seen');
    const isStandalone = typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches;

    if (!hasSeenOnboarding && !isStandalone) {
      const timer = setTimeout(() => {
        setStep('install');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Aggressive 30-second reminder logic
    const interval = setInterval(() => {
      if (typeof Notification !== 'undefined' && Notification.permission !== 'granted' && step === 'closed') {
        setShowReminder(true);
      }
    }, 30000); // 30 seconds
    
    return () => clearInterval(interval);
  }, [step]);

  const handleInstall = async () => {
    await install();
    setStep('notify');
  };

  const handleSkipInstall = () => {
    setStep('notify');
  };

  const handleEnableNotifications = async () => {
    const granted = await requestPermission();
    if (granted) {
      completeOnboarding();
    }
  };

  const completeOnboarding = () => {
    localStorage.setItem('onboarding_seen', 'true');
    setStep('closed');
    setShowReminder(false);
  };

  if (step === 'closed' && !showReminder) return null;

  return (
    <>
      {/* Primary Onboarding Dialog */}
      <Dialog open={step !== 'closed'} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-[425px] bg-background border-primary/20 p-0 overflow-hidden rounded-3xl">
          <div className="bg-primary/10 h-32 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
            {step === 'install' ? (
              <Smartphone className="h-16 w-16 text-primary relative z-10 animate-bounce" />
            ) : (
              <Bell className="h-16 w-16 text-primary relative z-10 animate-pulse" />
            )}
          </div>
          
          <div className="p-6 space-y-4">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline font-bold text-center">
                {step === 'install' ? 'Install Monetize 2026' : 'Never Miss an Update'}
              </DialogTitle>
              <DialogDescription className="text-center text-muted-foreground pt-2">
                {step === 'install' 
                  ? 'Add Monetize 2026 to your home screen for a faster, full-screen video experience.' 
                  : 'Enable notifications to get instant alerts about new trending videos and creator updates.'}
              </DialogDescription>
            </DialogHeader>

            <div className="bg-secondary/30 rounded-2xl p-4 space-y-3 border border-white/5">
              <div className="flex items-center gap-3 text-sm font-medium">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Safe & Secure Gateway</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>{step === 'install' ? 'Zero storage required' : 'Real-time sync enabled'}</span>
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-col gap-3 pt-4">
              {step === 'install' ? (
                <>
                  <Button 
                    onClick={handleInstall} 
                    className="w-full h-14 rounded-2xl text-lg font-bold gap-3 shadow-xl shadow-primary/20"
                  >
                    <Download className="h-5 w-5" /> Install App Now
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={handleSkipInstall}
                    className="w-full text-muted-foreground hover:text-foreground"
                  >
                    Maybe Later
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    onClick={handleEnableNotifications} 
                    className="w-full h-14 rounded-2xl text-lg font-bold gap-3 shadow-xl shadow-primary/20"
                  >
                    <Bell className="h-5 w-5" /> Allow Notifications
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={completeOnboarding}
                    className="w-full text-muted-foreground hover:text-foreground"
                  >
                    Not Now
                  </Button>
                </>
              )}
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      {/* Persistent Top-Center Notification Reminder */}
      {showReminder && step === 'closed' && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm bg-background border border-primary/40 rounded-2xl shadow-2xl p-4 flex items-center gap-4 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-primary/20 p-3 rounded-full">
            <Bell className="h-6 w-6 text-primary animate-pulse" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase text-primary tracking-widest mb-0.5">Notification Alert</p>
            <p className="text-[13px] font-medium leading-tight">🔔 ज़रूरी अपडेट मिस न करें! कृपया नोटिफिकेशन ऑन करें।</p>
          </div>
          <div className="flex flex-col gap-2">
            <Button 
              size="sm" 
              onClick={handleEnableNotifications}
              className="h-8 rounded-lg px-4 text-[11px] font-bold shadow-lg shadow-primary/20"
            >
              Allow
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setShowReminder(false)}
              className="h-6 w-6 rounded-full opacity-50 hover:opacity-100"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
