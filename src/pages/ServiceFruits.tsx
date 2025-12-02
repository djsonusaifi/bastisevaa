import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Apple } from "lucide-react";

const ServiceFruits = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mx-auto mb-6">
              <Apple className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Fruits Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fresh, seasonal fruits delivered to your doorstep daily
            </p>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">Fresh & Healthy Fruits</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Enjoy fresh, seasonal fruits delivered daily to your home in Bulandshahr. We source the best quality fruits to ensure you get nutritious and delicious produce every time.
              </p>
              <p>
                From everyday fruits like bananas and apples to seasonal favorites and exotic varieties - we deliver them all fresh and ready to enjoy.
              </p>
            </div>
          </Card>

          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">Available Fruits</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Apples",
                "Bananas",
                "Oranges",
                "Mangoes (Seasonal)",
                "Grapes",
                "Watermelon",
                "Papaya",
                "Pomegranate",
                "Guava",
                "Pineapple",
                "Strawberries",
                "Kiwi",
                "Dragon Fruit",
                "Pears",
                "Plums",
                "Peaches",
                "Cherries",
                "Litchi (Seasonal)",
                "Muskmelon",
                "Coconut",
                "Dates",
                "Figs",
                "Avocado",
                "Mixed Fruit Box"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-8 mb-16 bg-gradient-to-br from-primary/5 to-accent/5 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-2xl font-bold mb-4 text-center">Why Choose Our Fruits?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🌱</div>
                <h4 className="font-bold mb-2">Farm Fresh</h4>
                <p className="text-sm text-muted-foreground">Directly sourced from farms</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">✨</div>
                <h4 className="font-bold mb-2">Quality Checked</h4>
                <p className="text-sm text-muted-foreground">Each fruit is inspected</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🚚</div>
                <h4 className="font-bold mb-2">Quick Delivery</h4>
                <p className="text-sm text-muted-foreground">Fresh delivery to your door</p>
              </div>
            </div>
          </Card>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Fruits Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceFruits;
