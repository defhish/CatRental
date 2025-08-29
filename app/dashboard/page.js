"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, getCountFromServer, limit, orderBy, query, where, Timestamp } from 'firebase/firestore';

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
            <nav className="hidden md:flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
              <Link href="/properties" className="hover:text-foreground transition">Assets</Link>
              <Link href="/rentals" className="hover:text-foreground transition">Rentals</Link>
              <Link href="/tenants" className="hover:text-foreground transition">Customers</Link>
              <Link href="/forecast" className="hover:text-foreground transition">Forecast</Link>
              <Link href="/insights" className="hover:text-foreground transition">Insights</Link>
            </nav>
          </div>
          
        </div>
        
          {/* KPI cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-foreground/10 p-5">
              <div className="text-xs text-zinc-500">Assets rented now</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.rented}</div>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <div className="text-xs text-zinc-500">Utilization rate</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : `${kpis.utilization}%`}</div>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <div className="text-xs text-zinc-500">Predicted demand (30d)</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.demand30d}</div>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <div className="text-xs text-zinc-500">Idle assets flagged</div>
              <div className="mt-1 text-2xl font-semibold">{loading ? '…' : kpis.idleFlagged}</div>
            </div>
          </div>

          {/* Recent activity & Quick actions */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-lg border border-foreground/10 p-5">
              <h2 className="font-semibold">Recent activity</h2>
              <ul className="mt-3 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                {loading && <li>Loading…</li>}
                {!loading && activity.length === 0 && <li>No activity yet.</li>}
                {!loading && activity.map(ev => (
                  <li key={ev.id} className="flex items-center justify-between">
                    <span>
                      Asset {ev.assetId} • +{ev.runtimeDeltaMinutes || 0}m run, +{ev.idleDeltaMinutes || 0}m idle
                    </span>
                    <span className="text-xs text-zinc-500">{ev.ts?.toDate ? ev.ts.toDate().toLocaleString() : ''}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <h2 className="font-semibold">Quick actions</h2>
              <div className="mt-3 flex flex-col gap-2">
                <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Add asset</button>
                <button className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-4 py-2 text-sm hover:bg-foreground/5 transition" type="button">Create rental</button>
                <button className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-4 py-2 text-sm hover:bg-foreground/5 transition" type="button">View demand forecast</button>
              </div>
            </div>
          </div>

          {/* Forecast snapshot */}
          <div className="mt-8 rounded-lg border border-foreground/10 p-5">
            <h2 className="font-semibold">Forecast snapshot</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">30‑day demand forecast and utilization heatmap will appear here.</p>
          </div>
        
      </section>
    </main>
  );
}


