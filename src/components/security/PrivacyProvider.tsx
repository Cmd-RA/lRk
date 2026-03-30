'use client';

import React, { useEffect } from 'react';

/**
 * PrivacyProvider implements client-side security measures to discourage 
 * screenshots, recording, and downloading of content.
 */
export function PrivacyProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 1. Disable Right-Click (Prevent "Save Image As")
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // 2. Hide content when window loses focus (Discourage basic screen capture)
    const handleBlur = () => {
      document.body.classList.add('window-blurred');
    };
    const handleFocus = () => {
      document.body.classList.remove('window-blurred');
    };

    // 3. Prevent Print Screen key (Limited support, but helpful)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard.writeText('');
        alert('Screenshots are disabled for privacy.');
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return <>{children}</>;
}