"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, orderBy, query, where, Timestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Plus, Eye, TrendingUp, Calendar } from 'lucide-react';

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function RentalsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [series, setSeries] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        setError('');
        setLoading(true);
        const rentalsCol = collection(db, 'rentals');
        const since = Timestamp.fromDate(new Date(Date.now() - 30 * 24 * 3600 * 1000));
        const snap = await getDocs(query(rentalsCol, where('startAt', '>=', since), orderBy('startAt', 'asc')));
        const counts = new Map();
        snap.docs.forEach(d => {
          const r = d.data();
          const dt = r.startAt?.toDate ? r.startAt.toDate() : new Date();
          const key = formatDateKey(dt);
          counts.set(key, (counts.get(key) || 0) + 1);
        });
        const days = Array.from({ length: 30 }, (_, i) => {
          const dt = new Date(Date.now() - (29 - i) * 24 * 3600 * 1000);
          const key = formatDateKey(dt);
          return { date: key, count: counts.get(key) || 0 };
        });
        setSeries(days);
      } catch (e) {
        setError(String(e?.message || e));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const maxCount = useMemo(() => series.reduce((m, x) => Math.max(m, x.count), 0), [series]);
  const totalRentals = useMemo(() => series.reduce((sum, x) => sum + x.count, 0), [series]);

  return (
    <main className="min-h-dvh bg-gradient-to-br from-background via-background to-muted/20">
      <section className="container mx-auto px-6 py-12 md:py-16">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Rental Management
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Monitor rental activity, track performance, and manage your equipment fleet
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="lg" className="shadow-lg hover:shadow-xl">
              <Plus className="h-5 w-5 mr-2" />
              New Rental
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Rentals</p>
                  <p className="text-2xl font-bold text-foreground">{totalRentals}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Calendar className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Period</p>
                  <p className="text-2xl font-bold text-foreground">30 days</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Peak Day</p>
                  <p className="text-2xl font-bold text-foreground">{maxCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {error && (
          <Alert className="mb-8 border-red-500/40 bg-red-500/10 shadow-lg">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            <AlertDescription className="text-red-600 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Rentals vs Dates chart (last 30 days) */}
        <Card className="mb-8 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Rental Activity</CardTitle>
                <CardDescription className="text-base">Number of rentals per day over the last 30 days</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-30 gap-1 items-end" style={{ gridTemplateColumns: `repeat(${series.length || 30}, minmax(6px, 1fr))` }}>
              {loading && (
                <div className="col-span-full text-center py-12">
                  <div className="inline-flex items-center gap-2 text-muted-foreground">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
                    Loading rental data...
                  </div>
                </div>
              )}
              {!loading && series.map((p, index) => (
                <div key={p.date} className="flex flex-col items-center justify-end gap-2 group">
                  <div className="w-full bg-muted/50 rounded-t transition-all duration-300 hover:bg-muted/70" style={{ height: '120px' }}>
                    <div 
                      className="w-full bg-gradient-to-t from-primary to-primary/80 rounded-t transition-all duration-500 ease-out hover:from-primary/90 hover:to-primary/70 group-hover:shadow-lg group-hover:shadow-primary/25" 
                      style={{ height: maxCount ? `${(p.count / maxCount) * 100}%` : '0%' }} 
                    />
                  </div>
                  <div className="text-[10px] text-muted-foreground rotate-45 origin-top-left translate-y-2 whitespace-nowrap group-hover:text-foreground transition-colors">
                    {p.date.slice(5)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Plus className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
                <CardDescription className="text-base">Manage your rental properties and operations</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="shadow-md hover:shadow-lg transition-all duration-200">
                <Plus className="h-5 w-5 mr-2" />
                Create New Rental
              </Button>
              <Button variant="outline" size="lg" className="shadow-md hover:shadow-lg transition-all duration-200">
                <Eye className="h-5 w-5 mr-2" />
                View Active Rentals
              </Button>
              <Button variant="secondary" size="lg" className="shadow-md hover:shadow-lg transition-all duration-200">
                <TrendingUp className="h-5 w-5 mr-2" />
                Analytics Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


