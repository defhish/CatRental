import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp, AlertTriangle, Brain, Building2, Users, Target } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        {/* Top bar is now global via Header */}
        <div className="mb-12" />

        {/* Hero */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Badge variant="secondary" className="mb-4">CATERPILLAR Dealer Portal</Badge>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Real‑time asset tracking with demand forecasts and utilization insights
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground">
              Monitor rented equipment live, predict demand peaks, flag under‑utilized assets, and optimize your rental operations end‑to‑end.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/login">Get started</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">Learn more</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              No credit card required. Free to start.
            </p>
          </div>

          {/* Feature preview */}
          <Card className="p-6 md:p-8">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <MapPin className="h-6 w-6 text-primary mb-2" />
                <h3 className="font-semibold">Real‑time Tracking</h3>
                <p className="mt-1 text-sm text-muted-foreground">See live location/status with QR or IoT trackers.</p>
              </Card>
              <Card className="p-4">
                <TrendingUp className="h-6 w-6 text-primary mb-2" />
                <h3 className="font-semibold">Demand Forecasting</h3>
                <p className="mt-1 text-sm text-muted-foreground">Predict demand to plan inventory and pricing.</p>
              </Card>
              <Card className="p-4">
                <AlertTriangle className="h-6 w-6 text-primary mb-2" />
                <h3 className="font-semibold">Utilization Alerts</h3>
                <p className="mt-1 text-sm text-muted-foreground">Flag idle or under‑utilized assets automatically.</p>
              </Card>
              <Card className="p-4">
                <Brain className="h-6 w-6 text-primary mb-2" />
                <h3 className="font-semibold">Optimization Suggestions</h3>
                <p className="mt-1 text-sm text-muted-foreground">Get smart recommendations on swaps and redeployments.</p>
              </Card>
            </div>
          </Card>
        </div>

        {/* Benefits */}
        <section className="mt-16">
          <h2 className="text-xl md:text-2xl font-semibold">Why choose Smart Asset Rental Tracking?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold">Reduce idle time</h3>
                <p className="mt-1 text-sm text-muted-foreground">Utilization alerts help redeploy assets faster.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold">Maximize revenue</h3>
                <p className="mt-1 text-sm text-muted-foreground">Forecast demand to price and stock effectively.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold">Smarter operations</h3>
                <p className="mt-1 text-sm text-muted-foreground">Optimize dispatch and repositioning with data‑driven suggestions.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16">
          <h2 className="text-xl md:text-2xl font-semibold">How it works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-5">
                <Badge variant="outline" className="mb-2">Step 1</Badge>
                <h3 className="mt-1 font-semibold">Connect your assets</h3>
                <p className="mt-1 text-sm text-muted-foreground">Onboard SKUs and attach QR/IoT trackers for live status.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <Badge variant="outline" className="mb-2">Step 2</Badge>
                <h3 className="mt-1 font-semibold">Track usage & rentals</h3>
                <p className="mt-1 text-sm text-muted-foreground">Monitor check‑outs, returns, and utilization in real time.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <Badge variant="outline" className="mb-2">Step 3</Badge>
                <h3 className="mt-1 font-semibold">Forecast & optimize</h3>
                <p className="mt-1 text-sm text-muted-foreground">See demand forecasts and redeploy under‑utilized assets.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <footer className="mt-20 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Smart Asset Rental Tracking System. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
