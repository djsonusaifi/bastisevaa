import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle, Phone, Mail, Clock, Download, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Support = () => {
  const { toast } = useToast();

  const handleDownloadApp = () => {
    toast({
      title: "Coming Soon!",
      description: "Our mobile app is currently under development. Stay tuned for the launch!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Support Center</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're here to help! Find answers to common questions or reach out to our support team.
            </p>
          </div>

          {/* Download App Section */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-accent/10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="text-center">
              <Smartphone className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-3xl font-bold mb-4">Download Our App</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get the Bastiseva mobile app for a better ordering experience with exclusive app-only features and notifications.
              </p>
              <Button size="lg" onClick={handleDownloadApp} className="text-lg px-8">
                <Download className="w-5 h-5 mr-2" />
                Download App
              </Button>
            </div>
          </Card>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">WhatsApp Support</h3>
              <p className="text-muted-foreground mb-4">Chat with us instantly</p>
              <Button asChild variant="outline" className="w-full">
                <a href="https://wa.me/919354875849" target="_blank" rel="noopener noreferrer">
                  Chat Now
                </a>
              </Button>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-4">Speak to our team</p>
              <Button asChild variant="outline" className="w-full">
                <a href="tel:7895191482">7895191482</a>
              </Button>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">Send us a message</p>
              <Button asChild variant="outline" className="w-full">
                <a href="mailto:bastisevaa@gmail.com">Send Email</a>
              </Button>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="text-center mb-8">
              <HelpCircle className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h2 className="text-4xl font-bold mb-2">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">What areas do you deliver to?</h3>
                <p className="text-muted-foreground">
                  We currently deliver within 10 kilometers from Bugrasi, Bulandshahr. Our service area covers most parts of Bulandshahr district.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">How are delivery charges calculated?</h3>
                <p className="text-muted-foreground">
                  Delivery charges are based on distance: ₹54 for 0-5 km and ₹71 for 5-10 km. Additional booking charges apply (₹5 for 0-5 km, ₹10 for 5-10 km) unless you pay online. COD orders have an extra ₹2 charge.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground">
                  We accept both online payments and Cash on Delivery (COD). Online payments receive a discount as booking charges are waived.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">How long does delivery take?</h3>
                <p className="text-muted-foreground">
                  Typical delivery time is 30-60 minutes depending on distance and order volume. We'll provide an estimated delivery time when you place your order.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">Can I cancel my order?</h3>
                <p className="text-muted-foreground">
                  Yes, orders can be cancelled before dispatch without any charges. Once dispatched, cancellation may not be possible. Contact us immediately if you need to cancel.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">What if I receive damaged items?</h3>
                <p className="text-muted-foreground">
                  Please check items upon delivery and report any damage immediately. Contact our support team within 24 hours with photos for resolution.
                </p>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">Is the mobile app available?</h3>
                <p className="text-muted-foreground">
                  Our mobile app is currently under development and will be available soon. You can place orders through our website via WhatsApp in the meantime.
                </p>
              </Card>
            </div>
          </div>

          {/* Business Hours */}
          <Card className="p-8 bg-gradient-to-br from-muted/50 to-accent/10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-3xl font-bold">Business Hours</h2>
            </div>
            <p className="text-center text-xl text-muted-foreground mb-4">
              Monday - Sunday: 8:00 AM - 10:00 PM
            </p>
            <p className="text-center text-muted-foreground">
              Our support team is available during business hours to assist you with any questions or concerns.
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Support;
