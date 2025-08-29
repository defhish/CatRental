import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Send, Building2, Clock, Globe } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="mb-8 text-center">
          <Badge variant="secondary" className="mb-4">CATERPILLAR Dealer Support</Badge>
          <h1 className="text-2xl md:text-3xl font-bold">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">
            Get in touch with our dealer support team for equipment inquiries, parts, service, and more
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Building2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Dealer Support</CardTitle>
              <CardDescription>
                Our dedicated dealer support team is here to help you succeed with 
                CATERPILLAR equipment sales, rentals, and service operations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">dealer.support@cat.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">1-800-CAT-DEAL (1-800-228-3325)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">100 NE Adams St, Peoria, IL 61629</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Mon-Fri: 8AM-6PM CST</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Available in 200+ countries</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Send Message</CardTitle>
              <CardDescription>
                Fill out the form below and our dealer support team will get back to you 
                within 24 hours with personalized assistance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Input placeholder="Dealer name" />
                <Input placeholder="Company name" />
              </div>
              <Input placeholder="Dealer email" type="email" />
              <Input placeholder="Phone number" type="tel" />
              <div className="grid gap-4 md:grid-cols-2">
                <Input placeholder="Equipment type" />
                <Input placeholder="Location" />
              </div>
              <Input placeholder="Subject" />
              <textarea 
                placeholder="Tell us about your inquiry (equipment needs, parts, service, training, etc.)" 
                className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Additional Support Resources</CardTitle>
              <CardDescription>
                Access our comprehensive dealer resources and support channels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">Parts & Service</h4>
                  <p className="text-sm text-muted-foreground">
                    Access genuine CAT parts, service manuals, and technical support
                  </p>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">Training & Certification</h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive training programs for your sales and service teams
                  </p>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">Marketing Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Co-branded materials, digital assets, and promotional support
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
  