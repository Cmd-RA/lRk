
"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { useUser } from '@/firebase/auth/use-user';
import { db } from '@/firebase';
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useDoc } from '@/firebase/firestore/use-doc';
import { Upload, Tv, LayoutDashboard, PlusCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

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

  // Fetch existing channel if any
  const channelRef = user ? doc(db, 'channels', user.uid) : null;
  const { data: channelData, loading: channelLoading } = useDoc(channelRef);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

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
      toast({ title: "Channel Created!", description: `Welcome to Monetize 2026, ${channelName}!` });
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
      await addDoc(collection(db, 'videos'), {
        userId: user.uid,
        channelName: channelData.name,
        title: videoTitle,
        description: description,
        videoUrl: videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: thumbnailUrl || `https://picsum.photos/seed/${Math.random()}/640/360`,
        views: "0",
        timestamp: "Just now",
        createdAt: new Date().toISOString()
      });
      toast({ title: "Video Uploaded!", description: "Your content is now live in the global feed." });
      setVideoTitle("");
      setVideoUrl("");
      setThumbnailUrl("");
      setDescription("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || (user && channelLoading)) {
    return <div className="flex items-center justify-center min-h-screen">Loading Dashboard...</div>;
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full pb-24">
          <div className="flex items-center gap-3 mb-8">
            <LayoutDashboard className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-headline font-bold">Creator Studio</h1>
          </div>

          {!channelData ? (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle>Create Your Channel</CardTitle>
                <CardDescription>Give your channel a unique name to start sharing content.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateChannel} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Channel Name</label>
                    <Input 
                      placeholder="e.g. Tech With Monetize" 
                      value={channelName}
                      onChange={(e) => setChannelName(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? "Creating..." : "Start My Channel"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Channel Stats */}
              <Card className="md:col-span-1 h-fit">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl mb-4">
                    {channelData.name.charAt(0)}
                  </div>
                  <CardTitle>{channelData.name}</CardTitle>
                  <CardDescription>Manage your monetization channel.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a href={`/channel/${user?.uid}`}>
                      <Tv className="h-4 w-4" /> View Public Page
                    </a>
                  </Button>
                  <div className="ad-placeholder h-40">
                    Your Channel Ad Slot
                  </div>
                </CardContent>
              </Card>

              {/* Upload Form */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-primary" />
                    <CardTitle>Upload New Content</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUploadVideo} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Video Title</label>
                      <Input 
                        placeholder="What is your video about?" 
                        value={videoTitle}
                        onChange={(e) => setVideoTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Video URL (MP4 Link)</label>
                      <Input 
                        placeholder="https://example.com/video.mp4" 
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Thumbnail URL (Image Link)</label>
                      <Input 
                        placeholder="https://picsum.photos/seed/1/640/360" 
                        value={thumbnailUrl}
                        onChange={(e) => setThumbnailUrl(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description</label>
                      <Textarea 
                        placeholder="Tell your viewers about your video..." 
                        className="min-h-[120px]"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full gap-2">
                      <Upload className="h-4 w-4" /> 
                      {isSubmitting ? "Uploading..." : "Publish to Monetize 2026"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
}
