import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Target, Globe, Award, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="mb-8 text-center">
          <Badge variant="secondary" className="mb-4">CATERPILLAR Dealer Network</Badge>
          <h1 className="text-2xl md:text-3xl font-bold">About CATERPILLAR</h1>
          <p className="mt-2 text-muted-foreground">
            World&apos;s leading manufacturer of construction and mining equipment
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          <Card>
            <CardHeader>
              <Building2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Global Manufacturing</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                CATERPILLAR operates manufacturing facilities in over 20 countries, 
                producing world-class construction and mining equipment trusted by 
                professionals worldwide.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <Target className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                To enable economic growth through infrastructure and energy development, 
                helping our customers build a better world through sustainable solutions 
                and innovative technology.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Dealer Network</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Our global network of independent dealers provides local expertise, 
                parts, service, and support to ensure maximum uptime and productivity 
                for your CAT equipment.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <Globe className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Global Presence</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                With operations in nearly 200 countries, CATERPILLAR serves customers 
                in construction, mining, energy, transportation, and industrial sectors. 
                Our equipment powers the infrastructure that connects communities and 
                drives economic progress worldwide.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <Award className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Innovation Leadership</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                For around 100 years, CATERPILLAR has been at the forefront of equipment 
                innovation. From the first track-type tractor to today&apos;s autonomous 
                mining trucks and connected job sites, we continue to push boundaries 
                in construction and mining technology.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <Shield className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Why Choose CATERPILLAR?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-2">Reliability & Durability</h4>
                <p className="text-sm text-muted-foreground">
                  CAT machines are built to last in the toughest working conditions, 
                  providing consistent performance and reduced downtime.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Comprehensive Support</h4>
                <p className="text-sm text-muted-foreground">
                  Our dealer network provides 24/7 support, genuine parts, and expert 
                  service to keep your equipment running at peak efficiency.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Technology Integration</h4>
                <p className="text-sm text-muted-foreground">
                  Advanced telematics, automation, and connectivity features help 
                  optimize operations and improve safety on every job site.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Sustainability Focus</h4>
                <p className="text-sm text-muted-foreground">
                We&apos;re committed to reducing environmental impact through cleaner 
                engines, alternative fuels, and sustainable manufacturing practices.
              </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
  