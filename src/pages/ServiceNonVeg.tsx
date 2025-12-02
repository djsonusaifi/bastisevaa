import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Drumstick, AlertCircle } from "lucide-react";

const ServiceNonVeg = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center mx-auto mb-6">
              <Drumstick className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Non-Veg Food Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fresh meat, seafood, and tasty non-vegetarian dishes delivered with care
            </p>
          </div>

          <Card className="p-6 mb-8 bg-destructive/10 border-destructive/20 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-destructive mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-destructive mb-1">Important Note</h3>
                <p className="text-sm text-muted-foreground">
                  All non-vegetarian products are handled with proper hygiene and delivered with care. Please ensure someone is available to receive fresh meat/seafood items.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">Fresh & Hygienic Non-Veg Food</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Craving chicken biryani, mutton curry, or fish fry? Bastiseva delivers fresh non-vegetarian food and raw meat products across Bulandshahr with proper hygiene and care.
              </p>
              <p>
                From cooked non-veg dishes to fresh meat and seafood, we ensure quality and freshness in every delivery.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl font-bold mb-6">Cooked Non-Veg Dishes</h3>
              <div className="space-y-2">
                {[
                  "Chicken Biryani",
                  "Mutton Biryani",
                  "Chicken Curry",
                  "Mutton Curry",
                  "Butter Chicken",
                  "Chicken Tikka Masala",
                  "Tandoori Chicken",
                  "Chicken Korma",
                  "Fish Curry",
                  "Prawns Masala",
                  "Chicken Fried Rice",
                  "Egg Dishes"
                ].map((item) => (
                  <div key={item} className="text-sm p-2 bg-muted/30 rounded">
                    • {item}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-2xl font-bold mb-6">Fresh Meat & Seafood</h3>
              <div className="space-y-2">
                {[
                  "Fresh Chicken",
                  "Chicken Breast",
                  "Chicken Legs",
                  "Chicken Wings",
                  "Mutton",
                  "Goat Meat",
                  "Fish",
                  "Prawns",
                  "Eggs",
                  "Processed Meat",
                  "Sausages",
                  "Kebabs"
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
              <Link to="/order">Order Non-Veg Food Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceNonVeg;
