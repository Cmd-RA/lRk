"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { ShieldAlert } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-6 md:p-12 max-w-4xl mx-auto">
          <h1 className="text-4xl font-headline font-bold mb-8">Terms & Conditions</h1>
          
          <div className="bg-destructive/10 border border-destructive/20 p-6 rounded-3xl mb-12 flex gap-4">
            <ShieldAlert className="h-8 w-8 text-destructive flex-shrink-0" />
            <div>
              <h3 className="font-bold text-destructive uppercase tracking-widest">Mandatory Content Policy</h3>
              <p className="text-sm opacity-80">All creators must upload original content recorded via their own devices. Plagiarism or re-uploading from YouTube/Social Media results in immediate account deletion.</p>
            </div>
          </div>

          <div className="space-y-8 text-muted-foreground font-medium leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-foreground mb-4">1. Eligibility</h2>
              <p>You must be at least 13 years old to use Monetize 2026. Creators seeking payouts must provide valid payment details and adhere to our Original Content Policy.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-4">2. Monetization & Payouts</h2>
              <p>Earnings are calculated based on valid views. We reserve the right to withhold payments for channels found violating our terms or using automated view generators.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-4">3. User Conduct</h2>
              <p>Users are prohibited from attempting to bypass our security measures, including anti-screenshot and anti-download protocols. 24/7 support is available for reporting violations.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-4">4. Support Contact</h2>
              <p>For any disputes or inquiries, contact us: Phone: 9682316132 | Email: rajahribabakumar@gmail.com.</p>
            </section>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}