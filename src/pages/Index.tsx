import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import { Truck, ShoppingBag, Pill, Apple, Sparkles, UtensilsCrossed, Carrot, Package, Download } from "lucide-react";

const services = [
  {
    title: "Food Delivery",
    description: "Fresh and hot food delivered to your doorstep",
    icon: UtensilsCrossed,
    link: "/services/food",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Grocery Delivery",
    description: "Daily essentials delivered on time",
    icon: ShoppingBag,
    link: "/services/grocery",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Medicine Delivery",
    description: "Fast and reliable medicine delivery",
    icon: Pill,
    link: "/services/medicine",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Vegetables & Fruits",
    description: "Farm fresh vegetables and fruits",
    icon: Apple,
    link: "/services/vegetables",
    color: "from-lime-500 to-green-600"
  },
  {
    title: "Cosmetic Delivery",
    description: "Beauty and personal care products",
    icon: Sparkles,
    link: "/services/cosmetic",
    color: "from-pink-500 to-purple-500"
  },
  {
    title: "Non-Veg Food",
    description: "Fresh meat and seafood delivery",
    icon: Package,
    link: "/services/nonveg",
    color: "from-red-600 to-orange-600"
  }
];

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    setIsVisible(true);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SplashScreen />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className={`container mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
              Welcome to Bastiseva
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Your Trusted Delivery Partner in Bulandshahr
            </p>
            <p className="text-lg text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Fast, Reliable Delivery Services for Food, Grocery, Medicine, Vegetables, Fruits & More
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link to="/order">Order Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                <Link to="/services">Our Services</Link>
              </Button>
              <Button 
                onClick={handleInstallClick}
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground">Fast delivery across Bulandshahr</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={service.title} to={service.link}>
                  <Card 
                    className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Bastiseva?</h2>
            <p className="text-xl text-muted-foreground">Your satisfaction is our priority</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Quick and reliable delivery within Bulandshahr</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Quality Products</h3>
              <p className="text-muted-foreground">Fresh and quality assured products</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Carrot className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Affordable Prices</h3>
              <p className="text-muted-foreground">Transparent and competitive pricing</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Order?</h2>
          <p className="text-xl text-muted-foreground mb-8">Experience fast and reliable delivery in Bulandshahr</p>
          <Button asChild size="lg" className="text-lg px-12 py-6">
            <Link to="/order">Book Your Delivery Now</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
