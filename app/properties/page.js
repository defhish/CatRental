"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebaseClient';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Plus } from 'lucide-react';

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
          <h1 className="text-2xl md:text-3xl font-bold">Equipment</h1>
          <Badge variant="secondary" className="text-sm">
            {loading ? '…' : `Total: ${total}`}
          </Badge>
        </div>

        {error && (
          <Alert className="mb-6 border-red-500/40 bg-red-500/10">
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            <AlertDescription className="text-red-600 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Type distribution chart */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Equipment by Type</CardTitle>
            <CardDescription>Distribution of CAT machinery across different categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {loading && (
                <div className="text-center py-8">
                  <div className="text-sm text-muted-foreground">Loading…</div>
                </div>
              )}
              {!loading && counts.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">No equipment yet. Add your first CAT machinery and attach a tracker.</p>
              )}
              {!loading && counts.map((row) => (
                <div key={row.type} className="grid grid-cols-[140px_1fr_auto] items-center gap-3">
                  <div className="text-sm font-medium">{row.type}</div>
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
            <CardDescription>Manage your CAT equipment inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add equipment
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


