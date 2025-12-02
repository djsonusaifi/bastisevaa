import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get in touch with us for any queries or support. We're here to help!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-6 animate-fade-in">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Address</h3>
                    <p className="text-muted-foreground">
                      Town And Post Bugrasi<br />
                      District Bulandshahr 203403<br />
                      Uttar Pradesh, West India
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Phone Numbers</h3>
                    <div className="space-y-2">
                      <p className="text-muted-foreground">
                        CEO: <a href="tel:7895191482" className="text-primary hover:underline">7895191482</a>
                      </p>
                      <p className="text-muted-foreground">
                        Order WhatsApp: <a href="https://wa.me/919354875849" className="text-primary hover:underline">9354875849</a>
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Email</h3>
                    <a 
                      href="mailto:bastisevaa@gmail.com" 
                      className="text-primary hover:underline text-lg"
                    >
                      bastisevaa@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Working Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Sunday: 8:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Contact & Social */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
                <h3 className="text-2xl font-bold mb-6">Quick Order</h3>
                <p className="text-muted-foreground mb-6">
                  Click the button below to order directly via WhatsApp
                </p>
                <Button 
                  asChild 
                  size="lg" 
                  className="w-full text-lg"
                >
                  <a 
                    href="https://wa.me/919354875849?text=Hello%20Bastiseva%2C%20I%20would%20like%20to%20place%20an%20order" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Order on WhatsApp
                  </a>
                </Button>
              </Card>

              <Card className="p-8">
                <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                <div className="space-y-4">
                  <a
                    href="https://www.instagram.com/bastiseva?igsh=MzRlODBiNWFlZA=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Instagram</p>
                      <p className="text-sm text-muted-foreground">@bastiseva</p>
                    </div>
                  </a>

                  <a
                    href="https://www.facebook.com/share/1Fum4DD4zi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Facebook className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Facebook</p>
                      <p className="text-sm text-muted-foreground">Bastiseva</p>
                    </div>
                  </a>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-muted/50 to-accent/10">
                <h3 className="text-xl font-bold mb-4">CEO Contact</h3>
                <p className="text-lg mb-2">Mr Arbaz Khan</p>
                <a href="tel:7895191482" className="text-primary hover:underline font-medium">
                  📞 7895191482
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
