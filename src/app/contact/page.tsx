"use client";

import React from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Mail, Phone, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-5xl font-headline font-bold uppercase italic tracking-tighter">Support Arena</h1>
            <p className="text-muted-foreground text-lg">24/7 Customer Support for Creators & Users</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-secondary/20 border-white/5 p-8 rounded-3xl">
              <CardContent className="space-y-8 pt-0">
                <div className="flex gap-6 items-start">
                  <div className="bg-primary/20 p-4 rounded-2xl"><Mail className="text-primary h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold text-lg">Email Support</h3>
                    <p className="text-muted-foreground">rajahribabakumar@gmail.com</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-primary/20 p-4 rounded-2xl"><Phone className="text-primary h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold text-lg">Direct Line</h3>
                    <p className="text-muted-foreground">9682316132</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-primary/20 p-4 rounded-2xl"><Clock className="text-primary h-6 w-6" /></div>
                  <div>
                    <h3 className="font-bold text-lg">Availability</h3>
                    <p className="text-muted-foreground">24/7 Premium Response Active</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="bg-primary/10 border border-primary/20 p-6 rounded-3xl flex gap-4">
                <ShieldCheck className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-primary uppercase text-sm tracking-widest">Verified Support</h3>
                  <p className="text-sm opacity-80 mt-1">Our team is dedicated to protecting your monetization journey. Reach out anytime for payment or content issues.</p>
                </div>
              </div>

              <div className="ad-placeholder h-40 w-full rounded-3xl">
                Support Zone Ad Placement
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}