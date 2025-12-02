import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, ShoppingBag, Pill, Apple, Sparkles, Package, Carrot, Drumstick } from "lucide-react";

const services = [
  {
    title: "Food Delivery",
    description: "Order your favorite meals from local restaurants and get them delivered fresh and hot to your doorstep. From traditional Indian cuisine to modern fast food, we deliver it all.",
    icon: UtensilsCrossed,
    link: "/services/food",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Veg Food Delivery",
    description: "Delicious vegetarian meals prepared with fresh ingredients. Perfect for health-conscious individuals and vegetarian food lovers.",
    icon: Apple,
    link: "/services/veg",
    color: "from-lime-500 to-green-500"
  },
  {
    title: "Non-Veg Food Delivery",
    description: "Fresh and tasty non-vegetarian dishes including chicken, mutton, fish, and seafood. Delivered with utmost care and hygiene.",
    icon: Drumstick,
    link: "/services/nonveg",
    color: "from-red-600 to-orange-600"
  },
  {
    title: "Grocery Delivery",
    description: "All your daily essentials delivered to your home. From rice and pulses to spices and cooking oil, shop for everything you need.",
    icon: ShoppingBag,
    link: "/services/grocery",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Vegetables Delivery",
    description: "Farm-fresh vegetables delivered daily. Get the best quality produce at affordable prices right at your doorstep.",
    icon: Carrot,
    link: "/services/vegetables",
    color: "from-green-600 to-lime-600"
  },
  {
    title: "Fruits Delivery",
    description: "Fresh, seasonal fruits delivered with care. Enjoy healthy and delicious fruits without leaving your home.",
    icon: Apple,
    link: "/services/fruits",
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Medicine Delivery",
    description: "Fast and reliable medicine delivery service. Order your prescribed medicines and health products with complete safety and privacy.",
    icon: Pill,
    link: "/services/medicine",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Cosmetic Delivery",
    description: "Beauty and personal care products delivered to your home. Shop for cosmetics, skincare, and grooming products.",
    icon: Sparkles,
    link: "/services/cosmetic",
    color: "from-pink-500 to-purple-500"
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fast and reliable delivery services across Bulandshahr. From food to groceries, medicines to cosmetics - we deliver it all!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={service.title}
                  className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={service.link}>Learn More</Link>
                  </Button>
                </Card>
              );
            })}
          </div>

          {/* Pricing Section */}
          <div className="mt-20 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
              <h2 className="text-3xl font-bold mb-6 text-center">Delivery Charges</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="p-6 rounded-lg bg-background border border-border">
                  <h3 className="text-2xl font-bold mb-4">0 - 5 KM</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Delivery Charge: ₹54</li>
                    <li>• Booking Charge: ₹5</li>
                    <li>• COD Charge: ₹2 (if applicable)</li>
                    <li className="text-primary font-medium">• Online Payment: Booking charge waived!</li>
                  </ul>
                </div>
                <div className="p-6 rounded-lg bg-background border border-border">
                  <h3 className="text-2xl font-bold mb-4">5 - 10 KM</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Delivery Charge: ₹71</li>
                    <li>• Booking Charge: ₹10</li>
                    <li>• COD Charge: ₹2 (if applicable)</li>
                    <li className="text-primary font-medium">• Online Payment: Booking charge waived!</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '1s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
