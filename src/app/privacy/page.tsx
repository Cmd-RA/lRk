"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-6 md:p-12 max-w-4xl mx-auto prose prose-invert">
          <h1 className="text-4xl font-headline font-bold mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-muted-foreground font-medium leading-relaxed">
            <p>At Monetize 2026, we prioritize the protection of our creators' and users' data. This policy outlines our commitment to transparency and security.</p>
            
            <h2 className="text-xl font-bold text-foreground">1. Information Collection</h2>
            <p>We collect information you provide directly to us when you create a channel, upload content, or interact with our platform. This includes Google account details and Telegram metadata for content syncing.</p>

            <h2 className="text-xl font-bold text-foreground">2. Use of Data</h2>
            <p>Your data is used to personalize your experience, facilitate monetization payouts, and ensure platform security. We do not sell your personal information to third parties.</p>

            <h2 className="text-xl font-bold text-foreground">3. Security Measures</h2>
            <p>We implement strict anti-screenshot and anti-theft measures to protect original content. Our blockchain-verified system ensures that your earnings and data are secure.</p>

            <h2 className="text-xl font-bold text-foreground">4. Support</h2>
            <p>Our customer support is available 24/7 to address any privacy concerns. Contact us at rajahribabakumar@gmail.com.</p>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}