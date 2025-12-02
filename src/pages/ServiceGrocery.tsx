import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

const ServiceGrocery = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Grocery Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              All your daily essentials delivered to your home. Shop for everything you need without leaving your house
            </p>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">About Our Grocery Service</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Save time and energy with Bastiseva's grocery delivery service. We deliver all your household essentials right to your doorstep in Bulandshahr.
              </p>
              <p>
                From staples like rice, wheat, and pulses to cooking oils, spices, and packaged foods - we have everything you need for your kitchen and home.
              </p>
            </div>
          </Card>

          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">What We Deliver</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Rice & Wheat",
                "Pulses & Dals",
                "Cooking Oils",
                "Spices & Masalas",
                "Tea & Coffee",
                "Sugar & Salt",
                "Flour & Atta",
                "Packaged Foods",
                "Snacks & Biscuits",
                "Personal Care",
                "Cleaning Products",
                "Kitchen Essentials"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Groceries Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceGrocery;
