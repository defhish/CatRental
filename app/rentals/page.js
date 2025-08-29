"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getDocs, orderBy, query, where, Timestamp } from 'firebase/firestore';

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

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Rentals</h1>
        </div>

        {error && (
          <div className="mb-6 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">{error}</div>
        )}

        {/* Rentals vs Dates chart (last 30 days) */}
        <div className="rounded-lg border border-foreground/10 p-6">
          <h2 className="font-semibold">Number of rentals per day (last 30 days)</h2>
          <div className="mt-4 grid grid-cols-30 gap-1 items-end" style={{ gridTemplateColumns: `repeat(${series.length || 30}, minmax(6px, 1fr))` }}>
            {loading && <div className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</div>}
            {!loading && series.map((p) => (
              <div key={p.date} className="flex flex-col items-center justify-end gap-1">
                <div className="w-full bg-foreground/10 rounded" style={{ height: '120px' }}>
                  <div className="w-full bg-foreground rounded" style={{ height: maxCount ? `${(p.count / maxCount) * 100}%` : '0%' }} />
                </div>
                <div className="text-[10px] text-zinc-500 rotate-45 origin-top-left translate-y-2 whitespace-nowrap">{p.date.slice(5)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-6 rounded-lg border border-foreground/10 p-6">
          <h2 className="font-semibold">Quick actions</h2>
          <div className="mt-3 flex gap-2">
            <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Create rental</button>
            <button className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-4 py-2 text-sm hover:bg-foreground/5 transition" type="button">View active rentals</button>
          </div>
        </div>
      </section>
    </main>
  );
}


