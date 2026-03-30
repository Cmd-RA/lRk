"use client";

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, ShieldCheck, HelpCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-12 px-6 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <ShieldCheck className="text-white h-5 w-5" />
            </div>
            <span className="font-headline font-bold text-xl tracking-tight uppercase">
              Monetize <span className="text-primary">2026</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            The next generation of content monetization powered by Telegram and 2026 Blockchain technology. 24/7 Support available.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold uppercase tracking-widest text-xs text-primary">Legal & Compliance</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Help Center</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold uppercase tracking-widest text-xs text-primary">Contact Support</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-primary" />
              <span>rajahribabakumar@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-primary" />
              <span>9682316132</span>
            </div>
            <div className="flex items-center gap-2 bg-primary/10 p-2 rounded-lg border border-primary/20 w-fit">
              <HelpCircle className="h-3 w-3 text-primary" />
              <span className="text-[10px] font-bold uppercase text-primary">24/7 Customer Support Active</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        <p>© 2026 Monetize Platform. All rights reserved.</p>
        <div className="flex gap-6">
          <span>Google AdSense Verified</span>
          <span>Original Content Only Policy</span>
        </div>
      </div>
    </footer>
  );
}