import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        {/* Top bar is now global via Header */}
        <div className="mb-12" />

        {/* Hero */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Real‑time asset tracking with demand forecasts and utilization insights
            </h1>
            <p className="mt-4 text-base md:text-lg text-zinc-600 dark:text-zinc-400">
              Monitor rented equipment live, predict demand peaks, flag under‑utilized assets, and optimize your rental operations end‑to‑end.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/login" className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition">Get started</Link>
              <Link href="/about" className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-5 py-2.5 text-sm hover:bg-foreground/5 transition">Learn more</Link>
            </div>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
              No credit card required. Free to start.
            </p>
          </div>

          {/* Feature preview */}
          <div className="rounded-xl border border-foreground/10 p-6 md:p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-foreground/10 p-4">
                <div className="text-2xl">📍</div>
                <h3 className="mt-2 font-semibold">Real‑time Tracking</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">See live location/status with QR or IoT trackers.</p>
              </div>
              <div className="rounded-lg border border-foreground/10 p-4">
                <div className="text-2xl">📈</div>
                <h3 className="mt-2 font-semibold">Demand Forecasting</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Predict demand to plan inventory and pricing.</p>
              </div>
              <div className="rounded-lg border border-foreground/10 p-4">
                <div className="text-2xl">🔥</div>
                <h3 className="mt-2 font-semibold">Utilization Alerts</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Flag idle or under‑utilized assets automatically.</p>
              </div>
              <div className="rounded-lg border border-foreground/10 p-4">
                <div className="text-2xl">🧠</div>
                <h3 className="mt-2 font-semibold">Optimization Suggestions</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Get smart recommendations on swaps and redeployments.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <section className="mt-16">
          <h2 className="text-xl md:text-2xl font-semibold">Why choose Smart Asset Rental Tracking?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-foreground/10 p-5">
              <h3 className="font-semibold">Reduce idle time</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Utilization alerts help redeploy assets faster.</p>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <h3 className="font-semibold">Maximize revenue</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Forecast demand to price and stock effectively.</p>
            </div>
            <div className="rounded-lg border border-foreground/10 p-5">
              <h3 className="font-semibold">Smarter operations</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Optimize dispatch and repositioning with data‑driven suggestions.</p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16">
          <h2 className="text-xl md:text-2xl font-semibold">How it works</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-lg border border-foreground/10 p-5">
              <span className="text-sm font-medium text-zinc-500">Step 1</span>
              <h3 className="mt-1 font-semibold">Connect your assets</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Onboard SKUs and attach QR/IoT trackers for live status.</p>
            </li>
            <li className="rounded-lg border border-foreground/10 p-5">
              <span className="text-sm font-medium text-zinc-500">Step 2</span>
              <h3 className="mt-1 font-semibold">Track usage & rentals</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Monitor check‑outs, returns, and utilization in real time.</p>
            </li>
            <li className="rounded-lg border border-foreground/10 p-5">
              <span className="text-sm font-medium text-zinc-500">Step 3</span>
              <h3 className="mt-1 font-semibold">Forecast & optimize</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">See demand forecasts and redeploy under‑utilized assets.</p>
            </li>
          </ol>
        </section>

        <footer className="mt-20 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Smart Asset Rental Tracking System. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
