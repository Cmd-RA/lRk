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
import { Download, Bell, Smartphone, ShieldCheck } from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';

export function OnboardingModal() {
  const { isInstallable, install } = usePwaInstall();
  const { requestPermission } = useMessaging();
  const { user } = useUser();
  
  const [step, setStep] = useState<'install' | 'notify' | 'closed'>('closed');

  useEffect(() => {
    // Check if user has already seen onboarding or is in standalone mode
    const hasSeenOnboarding = localStorage.getItem('onboarding_seen');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

    if (!hasSeenOnboarding && !isStandalone) {
      // Delay slightly to ensure user sees the page first
      const timer = setTimeout(() => {
        setStep('install');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleInstall = async () => {
    await install();
    setStep('notify');
  };

  const handleSkipInstall = () => {
    setStep('notify');
  };

  const handleEnableNotifications = async () => {
    await requestPermission();
    completeOnboarding();
  };

  const completeOnboarding = () => {
    localStorage.setItem('onboarding_seen', 'true');
    setStep('closed');
  };

  if (step === 'closed') return null;

  return (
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
  );
}
