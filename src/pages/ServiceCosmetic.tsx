import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const ServiceCosmetic = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Cosmetic Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beauty and personal care products delivered to your home
            </p>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6">About Our Cosmetic Delivery</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Shop for all your beauty and personal care needs from the comfort of your home. Bastiseva delivers cosmetics, skincare, haircare, and grooming products across Bulandshahr.
              </p>
              <p>
                From daily essentials to premium beauty products, we bring everything you need to look and feel your best.
              </p>
            </div>
          </Card>

          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">What We Deliver</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Skincare Products",
                "Face Wash & Cleansers",
                "Moisturizers & Creams",
                "Sunscreen & SPF",
                "Face Masks",
                "Makeup Products",
                "Lipsticks & Lip Care",
                "Foundation & Concealer",
                "Eye Makeup",
                "Hair Care",
                "Shampoo & Conditioner",
                "Hair Oil & Serum",
                "Hair Styling Products",
                "Body Care",
                "Body Wash & Soap",
                "Body Lotion",
                "Perfumes & Deodorants",
                "Men's Grooming",
                "Shaving Products",
                "Beard Care",
                "Nail Care",
                "Bath & Body"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Cosmetics Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceCosmetic;
