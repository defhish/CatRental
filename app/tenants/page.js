"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, orderBy, query, where, Timestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Plus, Users } from 'lucide-react';

export default function TenantsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [series, setSeries] = useState([]); // { name, customerId, count }

  useEffect(() => {
    const load = async () => {
      try {
        setError('');
        setLoading(true);
        const rentalsCol = collection(db, 'rentals');
        const customersCol = collection(db, 'customers');
        const since = Timestamp.fromDate(new Date(Date.now() - 30 * 24 * 3600 * 1000));
        // Get last 30 days rentals
        const rSnap = await getDocs(query(rentalsCol, where('startAt', '>=', since), orderBy('startAt', 'asc')));
        const counts = new Map();
        rSnap.docs.forEach(d => {
          const r = d.data();
          const id = r.customerId || 'unknown';
          counts.set(id, (counts.get(id) || 0) + 1);
        });
        // Resolve names
        const cSnap = await getDocs(customersCol);
        const nameMap = new Map(cSnap.docs.map(d => [d.id, (d.data().name || d.id)]));
        const rows = Array.from(counts.entries()).map(([customerId, count]) => ({
          customerId,
          count,
          name: nameMap.get(customerId) || customerId,
        }));
        rows.sort((a,b) => b.count - a.count);
        setSeries(rows.slice(0, 10));
      } catch (e) {
        setError(String(e?.message || e));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const maxCount = useMemo(() => series.reduce((m, x) => Math.max(m, x.count), 0), [series]);

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Customers</h1>
        </div>

        {error && (
          <Alert className="mb-6 border-red-500/40 bg-red-500/10">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            <AlertDescription className="text-red-600 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Top customers by rentals (last 30 days) */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Top Customers by Rentals</CardTitle>
            <CardDescription>Most active customers in the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {loading && (
                <div className="text-center py-8">
                  <div className="text-sm text-muted-foreground">Loading…</div>
                </div>
              )}
              {!loading && series.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No recent rentals found.</p>
                </div>
              )}
              {!loading && series.map(row => (
                <div key={row.customerId} className="grid grid-cols-[220px_1fr_auto] items-center gap-3">
                  <div className="truncate text-sm font-medium" title={row.name}>{row.name}</div>
                  <div className="h-3 rounded bg-muted">
                    <div 
                      className="h-3 rounded bg-primary transition-all duration-300" 
                      style={{ width: maxCount ? `${Math.max(4, (row.count / maxCount) * 100)}%` : '0%' }} 
                    />
                  </div>
                  <Badge variant="outline" className="tabular-nums">{row.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your customer relationships</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add customer
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


