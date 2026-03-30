"use client";

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { SidebarInset } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/firebase';
import { ShieldCheck, Users, Video, DollarSign, Lock, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { data: users } = useCollection(isAdmin ? collection(db, 'channels') : null);
  const { data: videos } = useCollection(isAdmin ? query(collection(db, 'videos'), orderBy('createdAt', 'desc')) : null);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "rajahribabakumar@gmail.com" && password === "Rajakumar96823161329682316132") {
      setIsAdmin(true);
      setError("");
    } else {
      setError("Invalid Admin Credentials. Access Denied.");
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-primary/20 shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline font-bold">Monetize 2026 Admin</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive text-xs p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" /> {error}
                </div>
              )}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase opacity-50">Admin Email</label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  className="bg-secondary/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase opacity-50">Admin Key</label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  className="bg-secondary/50"
                />
              </div>
              <Button type="submit" className="w-full h-12 font-bold text-lg rounded-xl shadow-lg shadow-primary/20">
                Unlock Panel
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 p-3 rounded-2xl">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold">Secure Master Control</h1>
            <p className="text-muted-foreground">Monitoring system for Rajakumar (Administrator)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-secondary/20 border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500/20 p-3 rounded-xl"><Users className="text-blue-500 h-6 w-6" /></div>
                <div>
                  <p className="text-xs font-bold opacity-50">TOTAL USERS</p>
                  <h2 className="text-2xl font-bold">{users?.length || 0}</h2>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-secondary/20 border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-purple-500/20 p-3 rounded-xl"><Video className="text-purple-500 h-6 w-6" /></div>
                <div>
                  <p className="text-xs font-bold opacity-50">TOTAL UPLOADS</p>
                  <h2 className="text-2xl font-bold">{videos?.length || 0}</h2>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-secondary/20 border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-500/20 p-3 rounded-xl"><DollarSign className="text-green-500 h-6 w-6" /></div>
                <div>
                  <p className="text-xs font-bold opacity-50">PLATFORM EARNINGS</p>
                  <h2 className="text-2xl font-bold">Calculated from Views</h2>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-white/5 bg-secondary/10">
          <CardHeader>
            <CardTitle>User & Payment List</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel Name</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Payment Mobile</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users?.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-bold">{u.name}</TableCell>
                    <TableCell className="text-xs opacity-50">{u.userId}</TableCell>
                    <TableCell className="text-primary font-black">{u.paymentNumber || 'NOT SET'}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-bold">Verified Creator</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}