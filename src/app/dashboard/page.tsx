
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
import { Upload, Tv, LayoutDashboard, PlusCircle, DollarSign, Eye, TrendingUp, AlertCircle } from 'lucide-react';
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
      toast({ title: "Login Required", description: "Please sign in to access the Creator Studio." });
    }
  }, [user, authLoading, toast]);

  useEffect(() => {
    if (user) {
      const fetchStats = async () => {
        const q = query(collection(db, 'videos'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        let views = 0;
        querySnapshot.forEach((doc) => {
          views += parseInt(doc.data().views || "0");
        });
        setStats({
          totalViews: views,
          earnings: views * 0.002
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
      toast({ title: "Channel Created!", description: "Welcome to Monetize 2026!" });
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

      await addDoc(collection(db, 'videos'), videoData);
      
      await sendTelegramInteraction('COMMENT', videoTitle, {
        userName: channelData.name,
        commentText: `New Video Uploaded! \nTitle: ${videoTitle}\nURL: ${videoUrl}`
      });

      toast({ title: "Content Published!", description: "Your video is now live and synced to Telegram." });
      setVideoTitle("");
      setVideoUrl("");
      setThumbnailUrl("");
      setDescription("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Upload Failed", description: "Ensure your Telegram credentials are correct." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || (user && channelLoading)) {
    return <div className="flex items-center justify-center min-h-screen animate-pulse text-primary font-bold">MONETIZE 2026 STUDIO...</div>;
  }

  if (!user) {
    return (
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <AlertCircle className="h-16 w-16 text-muted-foreground/50" />
            <h1 className="text-2xl font-bold">Sign in to start creating</h1>
            <p className="text-muted-foreground">Join the Monetize 2026 community to upload and earn.</p>
          </main>
        </SidebarInset>
      </div>
    );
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
                <a href={`/channel/${user.uid}`}>
                  <Tv className="h-4 w-4" /> View My Channel
                </a>
              </Button>
            )}
          </div>

          {!channelData ? (
            <Card className="border-primary/20 bg-primary/5 shadow-2xl">
              <CardHeader>
                <CardTitle>Setup Your Channel</CardTitle>
                <CardDescription>Start your monetization journey by choosing a unique name.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateChannel} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Channel Name</label>
                    <Input 
                      placeholder="e.g. My Awesome Channel" 
                      value={channelName}
                      onChange={(e) => setChannelName(e.target.value)}
                      required
                      className="bg-background"
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full rounded-full h-12 font-bold text-lg">
                    {isSubmitting ? "Creating..." : "Launch Channel"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Stats Section */}
              <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <Card className="bg-secondary/20 border-white/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 p-3 rounded-xl"><Eye className="text-primary h-6 w-6" /></div>
                      <div>
                        <p className="text-xs text-muted-foreground font-bold uppercase">Total Views</p>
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
                        <p className="text-xs text-muted-foreground font-bold uppercase">Estimated Revenue</p>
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
                        <p className="text-xs text-muted-foreground font-bold uppercase">Growth Rate</p>
                        <h2 className="text-2xl font-bold">+12.4%</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Upload Form */}
              <Card className="lg:col-span-3 border-white/5 bg-secondary/10">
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
                            placeholder="A catchy title..." 
                            value={videoTitle}
                            onChange={(e) => setVideoTitle(e.target.value)}
                            required
                            className="bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Video URL (.mp4 direct)</label>
                          <Input 
                            placeholder="https://example.com/video.mp4" 
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                            className="bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Thumbnail URL</label>
                          <Input 
                            placeholder="https://example.com/image.jpg" 
                            value={thumbnailUrl}
                            onChange={(e) => setThumbnailUrl(e.target.value)}
                            className="bg-background"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea 
                          placeholder="What is this video about?" 
                          className="min-h-[190px] bg-background"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full gap-2 rounded-full h-12 text-lg font-bold shadow-lg shadow-primary/20">
                      <Upload className="h-5 w-5" /> 
                      {isSubmitting ? "Publishing..." : "Publish Content"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Ad Space */}
              <div className="lg:col-span-1 space-y-6">
                <div className="ad-placeholder h-[450px] flex-col gap-4">
                  <DollarSign className="h-10 w-10 opacity-10" />
                  <span className="text-[10px]">Premium Creator Ad Slot</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
}
