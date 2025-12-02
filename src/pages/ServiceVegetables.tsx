import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carrot, Apple } from "lucide-react";

const ServiceVegetables = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-600 to-lime-600 flex items-center justify-center mx-auto mb-6">
              <Carrot className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Vegetables & Fruits Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Farm-fresh vegetables and seasonal fruits delivered daily to your doorstep
            </p>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">Fresh from Farm to Your Home</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Get the freshest vegetables and fruits delivered to your home in Bulandshahr. We source directly from local farmers to ensure you get the best quality produce at affordable prices.
              </p>
              <p>
                Whether you need vegetables for your daily cooking or fresh fruits for healthy snacking, we deliver it all with care to maintain freshness.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center mb-4">
                <Carrot className="w-8 h-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold">Fresh Vegetables</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Tomatoes", "Onions", "Potatoes", "Cauliflower",
                  "Cabbage", "Spinach", "Brinjal", "Okra",
                  "Green Beans", "Peas", "Carrots", "Radish",
                  "Cucumber", "Bottle Gourd", "Bitter Gourd", "Pumpkin"
                ].map((item) => (
                  <div key={item} className="text-sm p-2 bg-muted/30 rounded">
                    • {item}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center mb-4">
                <Apple className="w-8 h-8 text-primary mr-3" />
                <h2 className="text-2xl font-bold">Fresh Fruits</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Apples", "Bananas", "Oranges", "Mangoes",
                  "Grapes", "Watermelon", "Papaya", "Pomegranate",
                  "Guava", "Pineapple", "Strawberries", "Kiwi",
                  "Pears", "Plums", "Peaches", "Seasonal Fruits"
                ].map((item) => (
                  <div key={item} className="text-sm p-2 bg-muted/30 rounded">
                    • {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Fresh Produce Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceVegetables;
