import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Apple } from "lucide-react";

const ServiceVeg = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-lime-500 to-green-500 flex items-center justify-center mx-auto mb-6">
              <Apple className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Veg Food Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Delicious vegetarian meals prepared with fresh ingredients
            </p>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">Pure Vegetarian Delights</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Enjoy wholesome and delicious vegetarian food delivered to your doorstep. Our veg food delivery service offers a wide variety of pure vegetarian dishes made with fresh, quality ingredients.
              </p>
              <p>
                From traditional Indian vegetarian cuisine to modern veg dishes, salads, and healthy options - we have something for every vegetarian food lover in Bulandshahr.
              </p>
            </div>
          </Card>

          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">Popular Veg Dishes</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Paneer Dishes",
                "Dal Makhani",
                "Rajma Chawal",
                "Chole Bhature",
                "Veg Biryani",
                "Veg Pulao",
                "Aloo Paratha",
                "Paneer Paratha",
                "Veg Thali",
                "South Indian Meals",
                "Idli & Dosa",
                "Uttapam",
                "Veg Noodles",
                "Veg Fried Rice",
                "Veg Manchurian",
                "Veg Pizza",
                "Veg Burger",
                "Sandwiches",
                "Pasta",
                "Salads",
                "Veg Soup",
                "Snacks & Starters"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Veg Food Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceVeg;
