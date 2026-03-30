"use client";

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { useUser } from '@/firebase/auth/use-user';
import { db, auth } from '@/firebase';
import { doc, setDoc, collection, addDoc, query, where, getDocs, updateDoc } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useDoc } from '@/firebase/firestore/use-doc';
import { 
  Upload, 
  Tv, 
  LayoutDashboard, 
  PlusCircle, 
  DollarSign, 
  Eye, 
  TrendingUp, 
  LogIn, 
  LogOut, 
  ShieldCheck, 
  UserCircle, 
  PlaySquare, 
  Video as VideoIcon, 
  ShieldAlert,
  Phone,
  CheckCircle2
} from 'lucide-react';
import { sendTelegramInteraction } from '@/app/lib/telegram-api';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function DashboardPage() {
  const { user, loading: authLoading } = useUser();
  const { toast } = useToast();
  
  const [channelName, setChannelName] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [description, setDescription] = useState("");
  const [paymentNumber, setPaymentNumber] = useState("");
  const [contentType, setContentType] = useState<"video" | "short">("video");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stats, setStats] = useState({ totalViews: 0, earnings: 0 });

  const channelRef = React.useMemo(() => 
    user ? doc(db, 'channels', user.uid) : null
  , [user]);
  const { data: channelData, loading: channelLoading } = useDoc(channelRef);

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
      if (channelData?.paymentNumber) {
        setPaymentNumber(channelData.paymentNumber);
      }
    }
  }, [user, channelData]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Welcome back!", description: "Logged in successfully." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Login Failed", description: error.message });
    }
  };

  const handleLogout = () => signOut(auth);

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

  const handleSavePaymentNumber = async () => {
    if (!user || !paymentNumber.trim()) return;
    try {
      await updateDoc(doc(db, 'channels', user.uid), {
        paymentNumber: paymentNumber
      });
      toast({ title: "Payment Info Saved!", description: "Admin will use this for payouts." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Update Failed", description: error.message });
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
        type: contentType,
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'videos'), videoData);
      
      await sendTelegramInteraction('COMMENT', `[${contentType.toUpperCase()}] ${videoTitle}`, {
        userName: channelData.name,
        commentText: `New ${contentType} Published! \nTitle: ${videoTitle}\nURL: ${videoUrl}`
      });

      toast({ title: "Content Published!", description: `${contentType === 'short' ? 'Short' : 'Video'} is now live.` });
      setVideoTitle("");
      setVideoUrl("");
      setThumbnailUrl("");
      setDescription("");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Upload Failed", description: "Telegram Sync error." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || (user && channelLoading)) {
    return <div className="flex items-center justify-center min-h-screen animate-pulse text-primary font-bold tracking-widest uppercase">Initializing Studio 2026...</div>;
  }

  if (!user) {
    return (
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto">
            <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-primary/20">
              <UserCircle className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-4xl font-headline font-bold mb-4 tracking-tight uppercase">Creator Gateway</h1>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Sign in with your Google Account to unlock full-scale monetization features and start uploading today.
            </p>
            <Button 
              onClick={handleLogin} 
              className="w-full h-14 rounded-2xl text-lg font-bold gap-3 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
            >
              <LogIn className="h-6 w-6" />
              Sign In with Google
            </Button>
            <div className="mt-12 flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-[0.2em]">
              <ShieldCheck className="h-4 w-4" /> Secure 2026 Blockchain Verified
            </div>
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-xl">
                <LayoutDashboard className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-headline font-bold">Monetization Hub</h1>
            </div>
            <div className="flex gap-2">
              {channelData && (
                <Button variant="outline" className="gap-2 rounded-full h-10 px-6 border-white/10 hover:bg-secondary" asChild>
                  <a href={`/channel/${user.uid}`}>
                    <Tv className="h-4 w-4" /> View My Channel
                  </a>
                </Button>
              )}
              <Button variant="ghost" onClick={handleLogout} className="rounded-full h-10 px-6 gap-2 text-muted-foreground hover:text-foreground">
                <LogOut className="h-4 w-4" /> Exit
              </Button>
            </div>
          </div>

          {!channelData ? (
            <Card className="border-primary/20 bg-primary/5 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-primary/5 pb-8">
                <CardTitle className="text-3xl font-headline">Launch Your Channel</CardTitle>
                <CardDescription className="text-lg">Set your official creator name to begin your 2026 earning journey.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <form onSubmit={handleCreateChannel} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-primary">Channel Name</label>
                    <Input 
                      placeholder="e.g. Official Gaming" 
                      value={channelName}
                      onChange={(e) => setChannelName(e.target.value)}
                      required
                      className="bg-background h-14 rounded-2xl border-white/5 focus-visible:ring-primary text-lg"
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full rounded-2xl h-16 font-bold text-xl shadow-lg shadow-primary/20">
                    {isSubmitting ? "Syncing..." : "Initialize Channel"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Security Policy Alert */}
              <div className="lg:col-span-4">
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-foreground rounded-3xl p-6">
                  <ShieldAlert className="h-6 w-6 text-destructive" />
                  <AlertTitle className="font-black text-destructive uppercase tracking-widest mb-3 text-lg">
                    STRICT CONTENT POLICY & MONETIZATION
                  </AlertTitle>
                  <AlertDescription className="text-sm space-y-3 font-medium opacity-90">
                    <p>• केवल अपने फोन से रिकॉर्ड किया गया ओरिजिनल कंटेंट ही अपलोड करें।</p>
                    <p>• किसी दूसरी वेबसाइट, यूट्यूब या सोशल मीडिया का वीडियो अपलोड करने पर चैनल मोनेटाइज नहीं होगा और अकाउंट तुरंत डिलीट कर दिया जाएगा।</p>
                    <p>• Only high-quality original content is eligible for payouts.</p>
                  </AlertDescription>
                </Alert>
              </div>

              {/* Stats & Payment Section */}
              <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-secondary/20 border-white/5 rounded-2xl shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 p-3 rounded-xl"><Eye className="text-primary h-6 w-6" /></div>
                      <div>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Total Views</p>
                        <h2 className="text-2xl font-black">{stats.totalViews.toLocaleString()}</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-secondary/20 border-white/5 rounded-2xl shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-green-500/20 p-3 rounded-xl"><DollarSign className="text-green-500 h-6 w-6" /></div>
                      <div>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Available Balance</p>
                        <h2 className="text-2xl font-black">${stats.earnings.toFixed(2)}</h2>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Payout System Box */}
                <Card className="md:col-span-2 bg-primary/10 border-primary/20 rounded-2xl border shadow-xl">
                  <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="bg-primary/30 p-3 rounded-xl"><Phone className="text-primary h-6 w-6" /></div>
                      <div className="flex-1 w-full space-y-2">
                        <p className="text-[10px] text-primary font-black uppercase tracking-widest">Payment Mobile Number</p>
                        <div className="flex gap-2">
                          <Input 
                            placeholder="For UPI / Bank Transfer"
                            value={paymentNumber}
                            onChange={(e) => setPaymentNumber(e.target.value)}
                            className="bg-background/50 h-10 border-white/10"
                          />
                          <Button size="sm" onClick={handleSavePaymentNumber} className="h-10 gap-2">
                            <CheckCircle2 className="h-4 w-4" /> Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Content Creation Form */}
              <Card className="lg:col-span-3 border-white/5 bg-secondary/10 rounded-3xl shadow-2xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PlusCircle className="h-5 w-5 text-primary" />
                      <CardTitle className="uppercase tracking-tight">Create 2026 Content</CardTitle>
                    </div>
                    <Tabs defaultValue="video" className="w-[200px]" onValueChange={(v) => setContentType(v as any)}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="video" className="gap-2">
                           <VideoIcon className="h-3 w-3" /> Long
                        </TabsTrigger>
                        <TabsTrigger value="short" className="gap-2">
                           <PlaySquare className="h-3 w-3" /> Short
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUploadVideo} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase opacity-50">Content Title</label>
                          <Input 
                            placeholder="Catchy headline..." 
                            value={videoTitle}
                            onChange={(e) => setVideoTitle(e.target.value)}
                            required
                            className="bg-background rounded-xl border-white/5 h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase opacity-50">MP4 Direct Link</label>
                          <Input 
                            placeholder="Direct .mp4 or stream URL" 
                            value={videoUrl}
                            onChange={(e) => setVideoUrl(e.target.value)}
                            className="bg-background rounded-xl border-white/5 h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase opacity-50">Custom Thumbnail URL</label>
                          <Input 
                            placeholder="Image link (Leave empty for default)" 
                            value={thumbnailUrl}
                            onChange={(e) => setThumbnailUrl(e.target.value)}
                            className="bg-background rounded-xl border-white/5 h-12"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase opacity-50">Description & Meta</label>
                        <Textarea 
                          placeholder="Tell your viewers what this video is about..." 
                          className="min-h-[200px] bg-background rounded-xl border-white/5 resize-none p-4"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full gap-3 rounded-2xl h-16 text-xl font-black shadow-xl shadow-primary/20">
                      <Upload className="h-6 w-6" /> 
                      {isSubmitting ? "SYNCING..." : `PUBLISH TO ${contentType === 'short' ? 'SHORTS' : 'FEED'}`}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Sidebar Ads */}
              <div className="lg:col-span-1 space-y-6">
                <div className="ad-placeholder h-[500px] flex-col gap-4 bg-secondary/10 rounded-3xl border-dashed border-white/10 shadow-inner">
                  <div className="bg-primary/5 p-6 rounded-full">
                    <DollarSign className="h-10 w-10 text-primary/20" />
                  </div>
                  <span className="text-[9px] text-center px-6 font-black opacity-20 uppercase tracking-[0.3em]">AdSense: Sidebar Display Zone</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </SidebarInset>
    </div>
  );
}