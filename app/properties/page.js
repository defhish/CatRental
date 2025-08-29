"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';

const ASSET_TYPES = ['Excavator','Generator','Loader','Forklift','Compressor','Bulldozer','Crane'];

export default function PropertiesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [counts, setCounts] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        setError('');
        setLoading(true);
        const assetsCol = collection(db, 'assets');
        const totalSnap = await getCountFromServer(assetsCol);
        const totalCount = totalSnap.data().count || 0;
        const typeCounts = [];
        for (const t of ASSET_TYPES) {
          try {
            const c = await getCountFromServer(query(assetsCol, where('type','==', t)));
            typeCounts.push({ type: t, count: c.data().count || 0 });
          } catch (_) {
            typeCounts.push({ type: t, count: 0 });
          }
        }
        const typedSum = typeCounts.reduce((s, x) => s + x.count, 0);
        const other = Math.max(0, totalCount - typedSum);
        const withOther = other > 0 ? [...typeCounts, { type: 'Other', count: other }] : typeCounts;
        setCounts(withOther.sort((a,b) => b.count - a.count));
        setTotal(totalCount);
      } catch (e) {
        setError(String(e?.message || e));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const maxCount = counts.length ? Math.max(...counts.map(c => c.count)) : 0;

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Assets</h1>
          <div className="text-sm text-zinc-600 dark:text-zinc-400">{loading ? '…' : `Total: ${total}`}</div>
        </div>

        {error && (
          <div className="mb-6 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">{error}</div>
        )}

        {/* Type distribution chart */}
        <div className="rounded-lg border border-foreground/10 p-6">
          <h2 className="font-semibold">Assets by type</h2>
          <div className="mt-4 space-y-3">
            {loading && <div className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</div>}
            {!loading && counts.length === 0 && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">No assets yet. Add your first equipment SKU and attach a tracker.</p>
            )}
            {!loading && counts.map((row) => (
              <div key={row.type} className="grid grid-cols-[140px_1fr_auto] items-center gap-3">
                <div className="text-sm">{row.type}</div>
                <div className="h-3 rounded bg-foreground/10">
                  <div
                    className="h-3 rounded bg-foreground"
                    style={{ width: maxCount ? `${Math.max(4, (row.count / maxCount) * 100)}%` : '0%' }}
                  />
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
            <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Add asset</button>
          </div>
        </div>
      </section>
    </main>
  );
}


