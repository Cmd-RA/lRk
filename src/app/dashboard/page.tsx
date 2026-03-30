
"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { useUser } from '@/firebase/auth/use-user';
import { db } from '@/firebase';
import { doc, setDoc, collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useDoc } from '@/firebase/firestore/use-doc';
import { Upload, Tv, LayoutDashboard, PlusCircle, DollarSign, Eye, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { sendTelegramInteraction } from '@/app/lib/telegram-api';

export default function DashboardPage() {
  const { user, loading: authLoading } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  const [channelName, setChannelName] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stats, setStats] = useState({ totalViews: 0, earnings: 0 });

  const channelRef = user ? doc(db, 'channels', user.uid) : null;
  const { data: channelData, loading: channelLoading } = useDoc(channelRef);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      // Simulate fetching stats from Firestore/Telegram interaction logs
      const fetchStats = async () => {
        const q = query(collection(db, 'videos'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        let views = 0;
        querySnapshot.forEach((doc) => {
          views += parseInt(doc.data().views || "0");
        });
        setStats({
          totalViews: views,
          earnings: views * 0.002 // Simulated $0.002 per view
        });
      };
      fetchStats();
    }
  }, [user]);

  const handleCreateChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !channelName.trim()) return;

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'channels', user.uid), {
        userId: user.uid,
        name: channelName,
        createdAt: new Date().toISOString()
      });
      toast({ title: "Channel Created!", description: "Welcome to Monetize 2026 Creator Studio!" });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUploadVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !channelData) return;

    setIsSubmitting(true);
    try {
      const videoData = {
        userId: user.uid,
        channelName: channelData.name,
        title: videoTitle,
        description: description,
        videoUrl: videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: thumbnailUrl || `https://picsum.photos/seed/${Math.random()}/640/360`,
        views: "0",
        timestamp: "Just now",
        createdAt: new Date().toISOString()
      };

      // 1. Save to Firebase
      await addDoc(collection(db, 'videos'), videoData);

      // 2. Sync to Telegram Channel
      await sendTelegramInteraction('COMMENT', videoTitle, {
        userName: channelData.name,
        commentText: `New Video Uploaded! \nTitle: ${videoTitle}\nURL: ${videoUrl}`
      });

      toast({ title: "Video Published!", description: "Your content is live and synced to Telegram." });
      setVideoTitle("");
      setVideoUrl("");
      setThumbnailUrl("");
      setDescription("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: "Sync failed. Check Telegram Bot Token." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || (user && channelLoading)) {
    return <div className="flex items-center justify-center min-h-screen animate-pulse">Initializing Studio...</div>;
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full pb-24">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-headline font-bold">Creator Studio</h1>
            </div>
            {channelData && (
              <Button variant="outline" className="gap-2 rounded-full" asChild>
                <a href={`/channel/${user?.uid}`} target="_blank">
                  <Tv className="h-4 w-4" /> View Channel
                </a>
              </Button>
            )}
          </div>

          {!channelData ? (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle>Build Your Brand</CardTitle>
                <CardDescription>Enter a channel name to start your monetization journey in 2026.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateChannel} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Channel Name</label>
                    <Input 
                      placeholder="e.g. Monetize Official" 
                      value={channelName}
                      onChange={(e) => setChannelName(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full rounded-full">
                    {isSubmitting ? "Creating..." : "Start Channel"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Analytics Section */}
              <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <Card className="bg-secondary/20 border-white/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 p-3 rounded-xl"><Eye className="text-primary h-6 w-6" /></div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Channel Views</p>
                        <h2 className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/20 border-white/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-green-500/20 p-3 rounded-xl"><DollarSign className="text-green-500 h-6 w-6" /></div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Estimated Revenue</p>
                        <h2 className="text-2xl font-bold">${stats.earnings.toFixed(2)}</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/20 border-white/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500/20 p-3 rounded-xl"><TrendingUp className="text-blue-500 h-6 w-6" /></div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Engagement Rate</p>
                        <h2 className="text-2xl font-bold">4.2%</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Upload Form */}
              <Card className="lg:col-span-3 border-white/5">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-primary" />
                    <CardTitle>Upload New Content</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUploadVideo} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Video Title</label>
                          <Input 
                            placeholder="Hook your audience..." 
                            value={videoTitle}
                            onChange={(e) => setVideoTitle(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Video File URL (Direct MP4)</label>
                          <Input 
                            placeholder="https://yourdomain.com/video.mp4" 
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Thumbnail URL</label>
                          <Input 
                            placeholder="https://picsum.photos/seed/thumb/640/360" 
                            value={thumbnailUrl}
                            onChange={(e) => setThumbnailUrl(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea 
                          placeholder="Tell us about your content..." 
                          className="min-h-[190px]"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full gap-2 rounded-full h-12 text-lg font-bold">
                      <Upload className="h-5 w-5" /> 
                      {isSubmitting ? "Syncing to Telegram..." : "Publish Content"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Sidebar Ad Slot */}
              <div className="lg:col-span-1 space-y-6">
                <div className="ad-placeholder h-[400px] flex-col gap-4">
                  <DollarSign className="h-8 w-8 opacity-20" />
                  <span>Premium Sidebar Ad</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
}
