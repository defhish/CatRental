import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, DollarSign } from 'lucide-react';

export default function PaymentsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Payments</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Payment Management</CardTitle>
            <CardDescription>Record rental charges and track outstanding invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <CreditCard className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No payments yet.</p>
            </div>
            <div className="flex justify-center">
              <Button className="inline-flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Record payment
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


