import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, TrendingUp } from 'lucide-react';

export default function ForecastPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Forecast</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Demand Forecasting</CardTitle>
            <CardDescription>Upload historical rentals or connect a data source to generate 30‑ and 90‑day demand forecasts.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button className="inline-flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload data
              </Button>
              <Button variant="outline" className="inline-flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Run forecast
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


