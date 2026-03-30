"use client";

import { useState } from 'react';
import { getToken } from 'firebase/messaging';
import { db, getMessagingInstance } from '@/firebase';
import { doc, setDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useUser } from '@/firebase/auth/use-user';
import { useToast } from '@/hooks/use-toast';
import { vapidKey } from '@/firebase/config';

export function useMessaging() {
  const { user } = useUser();
  const { toast } = useToast();
  const [token, setToken] = useState<string | null>(null);

  const requestPermission = async () => {
    try {
      if (typeof window === 'undefined' || !('Notification' in window)) {
        console.warn("Notifications not supported in this browser");
        return false;
      }

      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        const messaging = await getMessagingInstance();
        if (!messaging) {
          console.warn("Messaging instance not available");
          return false;
        }

        const currentToken = await getToken(messaging, { vapidKey });
        if (currentToken) {
          setToken(currentToken);
          
          // Save token to Firestore
          const tokenRef = doc(collection(db, 'fcmTokens'), currentToken);
          await setDoc(tokenRef, {
            token: currentToken,
            userId: user?.uid || 'anonymous',
            updatedAt: serverTimestamp(),
            platform: 'web-pwa',
            lastActive: new Date().toISOString()
          }, { merge: true });

          toast({
            title: "Notifications Enabled!",
            description: "You will now receive the latest updates directly.",
          });
          
          return true;
        }
      } else if (permission === 'denied') {
        toast({
          variant: "destructive",
          title: "Permission Denied",
          description: "Please enable notifications in browser settings to get updates.",
        });
      }
      return false;
    } catch (error) {
      console.error("Messaging error:", error);
      return false;
    }
  };

  return { token, requestPermission };
}
