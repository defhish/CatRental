"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, getCountFromServer, limit, orderBy, query, where, Timestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Eye, TrendingUp, BarChart3 } from 'lucide-react';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [kpis, setKpis] = useState({ assets: 0, rented: 0, utilization: 0, demand30d: 0, idleFlagged: 0 });
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        setError('');
        setLoading(true);

        const assetsCol = collection(db, 'assets');
        const rentalsCol = collection(db, 'rentals');
        const usageCol = collection(db, 'usage_events');

        const [assetsCountSnap, rentedCountSnap] = await Promise.all([
          getCountFromServer(assetsCol),
          getCountFromServer(query(rentalsCol, where('status', '==', 'active'))),
        ]);

        const assetsCount = assetsCountSnap.data().count || 0;
        const rentedCount = rentedCountSnap.data().count || 0;
        const utilization = assetsCount ? Math.round((rentedCount / assetsCount) * 100) : 0;

        const since = Timestamp.fromDate(new Date(Date.now() - 30 * 24 * 3600 * 1000));
        const demandSnap = await getCountFromServer(query(rentalsCol, where('startAt', '>=', since)));
        const demand30d = demandSnap.data().count || 0;

        let idleFlagged = 0;
        try {
          const idleSnap = await getCountFromServer(query(assetsCol, where('idleHours', '>=', 1)));
          idleFlagged = idleSnap.data().count || 0;
        } catch (_) {
          idleFlagged = 0;
        }

        const actSnap = await getDocs(query(usageCol, orderBy('ts', 'desc'), limit(10)));
        const act = actSnap.docs.map(d => ({ id: d.id, ...d.data() }));

        setKpis({ assets: assetsCount, rented: rentedCount, utilization, demand30d, idleFlagged });
        setActivity(act);
      } catch (e) {
        setError(String(e?.message || e));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
            <nav className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
              <Link href="/properties" className="hover:text-foreground transition">Equipment</Link>
              <Link href="/rentals" className="hover:text-foreground transition">Rentals</Link>
              <Link href="/tenants" className="hover:text-foreground transition">Customers</Link>
              <Link href="/forecast" className="hover:text-foreground transition">Forecast</Link>
              <Link href="/insights" className="hover:text-foreground transition">Insights</Link>
            </nav>
          </div>
        </div>
        
        {/* KPI cards */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">Equipment rented now</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.rented}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">Utilization rate</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : `${kpis.utilization}%`}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">Predicted demand (30d)</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.demand30d}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">Idle equipment flagged</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.idleFlagged}</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent activity & Quick actions */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {loading && <li>Loading…</li>}
                {!loading && activity.length === 0 && <li>No activity yet.</li>}
                {!loading && activity.map(ev => (
                  <li key={ev.id} className="flex items-center justify-between">
                    <span>
                      Equipment {ev.assetId} • +{ev.runtimeDeltaMinutes || 0}m run, +{ev.idleDeltaMinutes || 0}m idle
                    </span>
                    <span className="text-xs text-muted-foreground">{ev.ts?.toDate ? ev.ts.toDate().toLocaleString() : ''}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button className="inline-flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add equipment
                </Button>
                <Button variant="outline" className="inline-flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Create rental
                </Button>
                <Button variant="outline" className="inline-flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  View demand forecast
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Forecast snapshot */}
        <Card>
          <CardHeader>
            <CardTitle>Forecast Snapshot</CardTitle>
            <CardDescription>30‑day demand forecast and utilization heatmap will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              <BarChart3 className="h-8 w-8 mr-2" />
              <span>Forecast data coming soon...</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


