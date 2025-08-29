"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, orderBy, query, where, Timestamp } from 'firebase/firestore';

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
          <div className="mb-6 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">{error}</div>
        )}

        {/* Top customers by rentals (last 30 days) */}
        <div className="rounded-lg border border-foreground/10 p-6">
          <h2 className="font-semibold">Top customers by rentals (last 30 days)</h2>
          <div className="mt-4 space-y-3">
            {loading && <div className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</div>}
            {!loading && series.length === 0 && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">No recent rentals found.</p>
            )}
            {!loading && series.map(row => (
              <div key={row.customerId} className="grid grid-cols-[220px_1fr_auto] items-center gap-3">
                <div className="truncate text-sm" title={row.name}>{row.name}</div>
                <div className="h-3 rounded bg-foreground/10">
                  <div className="h-3 rounded bg-foreground" style={{ width: maxCount ? `${Math.max(4, (row.count / maxCount) * 100)}%` : '0%' }} />
                </div>
                <div className="text-sm tabular-nums">{row.count}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-6 rounded-lg border border-foreground/10 p-6">
          <h2 className="font-semibold">Quick actions</h2>
          <div className="mt-3">
            <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Add customer</button>
          </div>
        </div>
      </section>
    </main>
  );
}


