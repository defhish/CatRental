import Link from 'next/link';

export default function ForecastPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Forecast</h1>
        </div>
        
          <div className="rounded-lg border border-foreground/10 p-6">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Upload historical rentals or connect a data source to generate 30‑ and 90‑day demand forecasts.</p>
            <div className="mt-4 flex gap-2">
              <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Upload data</button>
              <button className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-4 py-2 text-sm hover:bg-foreground/5 transition" type="button">Run forecast</button>
            </div>
          </div>
        
      </section>
    </main>
  );
}


