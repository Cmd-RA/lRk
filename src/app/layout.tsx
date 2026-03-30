import type {Metadata} from 'next';
import './globals.css';
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from "@/components/layout/BottomNav";
import { PrivacyProvider } from '@/components/security/PrivacyProvider';
import { OnboardingModal } from '@/components/pwa/OnboardingModal';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Monetize 2026 | Next-Gen Video Sharing',
  description: 'The ultimate video sharing platform powered by Telegram data.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#9b4dff" />
      </head>
      <body className="font-body antialiased overflow-x-hidden pb-16 md:pb-0">
        <PrivacyProvider>
          <SidebarProvider defaultOpen={true}>
            <div className="flex flex-col min-h-screen w-full">
              {children}
              <Footer />
            </div>
            <BottomNav />
            <OnboardingModal />
            <Toaster />
          </SidebarProvider>
        </PrivacyProvider>
      </body>
    </html>
  );
}