import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Download } from 'lucide-react';

export default function InsightsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Insights</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Business Insights</CardTitle>
            <CardDescription>View under‑utilized assets, suggested redeployments, and profitability by asset class.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button className="inline-flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                View utilization
              </Button>
              <Button variant="outline" className="inline-flex items-center gap-2">
                <Download className="h-4 w-4" />
                Download report
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


