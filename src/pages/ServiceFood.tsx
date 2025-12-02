import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Clock, Shield, Truck } from "lucide-react";

const ServiceFood = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-6">
              <UtensilsCrossed className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Food Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Order delicious meals from local restaurants and get them delivered fresh and hot to your doorstep
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Card className="p-6 text-center">
              <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Quick delivery within 30-60 minutes</p>
            </Card>
            <Card className="p-6 text-center">
              <Shield className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Hygiene Maintained</h3>
              <p className="text-muted-foreground">Safe and hygienic food handling</p>
            </Card>
            <Card className="p-6 text-center">
              <Truck className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Hot & Fresh</h3>
              <p className="text-muted-foreground">Food delivered hot and fresh</p>
            </Card>
          </div>

          {/* Description */}
          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-6">About Our Food Delivery Service</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Craving your favorite meal but don't want to step out? Bastiseva's food delivery service brings delicious food from local restaurants right to your doorstep in Bulandshahr.
              </p>
              <p>
                We partner with the best restaurants in the area to offer you a wide variety of cuisines - from traditional Indian dishes to modern fast food, from street food favorites to restaurant-style meals.
              </p>
              <p>
                Whether it's breakfast, lunch, dinner, or midnight cravings, we're here to serve you hot and fresh meals with our fast delivery service.
              </p>
            </div>
          </Card>

          {/* What You Can Order */}
          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">Popular Food Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "North Indian Cuisine",
                "South Indian Dishes",
                "Chinese Food",
                "Fast Food & Burgers",
                "Pizza & Pasta",
                "Biryani & Rice",
                "Snacks & Starters",
                "Desserts & Sweets"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Food Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceFood;
