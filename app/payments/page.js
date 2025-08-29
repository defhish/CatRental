import Link from 'next/link';

export default function PaymentsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Payments</h1>
        </div>
        
          <div className="rounded-lg border border-foreground/10 p-6">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">No payments yet. Record rental charges and track outstanding invoices.</p>
            <div className="mt-4">
              <button className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition" type="button">Record payment</button>
            </div>
          </div>
        
      </section>
    </main>
  );
}


