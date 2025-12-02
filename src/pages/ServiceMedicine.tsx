import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Shield, Clock, Lock, AlertTriangle } from "lucide-react";

const ServiceMedicine = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
              <Pill className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Medicine Delivery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fast and reliable medicine delivery service with complete privacy and safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Card className="p-6 text-center">
              <Clock className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Quick Delivery</h3>
              <p className="text-muted-foreground">Urgent medicines delivered fast</p>
            </Card>
            <Card className="p-6 text-center">
              <Lock className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Privacy Protected</h3>
              <p className="text-muted-foreground">Your health information is safe</p>
            </Card>
            <Card className="p-6 text-center">
              <Shield className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Quality Assured</h3>
              <p className="text-muted-foreground">Genuine medicines only</p>
            </Card>
          </div>

          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold mb-6">About Our Medicine Delivery</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                Health emergencies don't wait. That's why Bastiseva offers fast and reliable medicine delivery in Bulandshahr. Order prescribed medicines and health products with complete safety and privacy.
              </p>
              <p>
                We understand the importance of getting the right medicine on time. Our service ensures that you receive genuine medicines delivered with care and discretion.
              </p>
              <p className="text-destructive font-medium">
                Important: Please have a valid prescription ready for prescription medicines.
              </p>
            </div>
          </Card>

          <Card className="p-8 mb-16 bg-destructive/10 border-destructive/50 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold mb-4 text-destructive">Important Notice</h3>
                <p className="text-lg font-semibold mb-3">
                  The following medicines are NOT delivered by this company:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Anxiety Medicines</li>
                  <li>Cough Syrup (with codeine or controlled substances)</li>
                  <li>Depression Medicines</li>
                  <li>Sleeping Pills</li>
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">
                  We comply with legal regulations and safety guidelines. For these medicines, please consult your doctor and visit a pharmacy directly.
                </p>
              </div>
            </div>
          </Card>

          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center">What We Deliver</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Prescription Medicines",
                "OTC Medicines",
                "Health Supplements",
                "Vitamins & Minerals",
                "First Aid Supplies",
                "Baby Care Products",
                "Diabetes Care",
                "Blood Pressure Monitors",
                "Thermometers",
                "Pain Relief",
                "Cold & Flu Medicine",
                "Digestive Health"
              ].map((item) => (
                <Card key={item} className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-medium">{item}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Button asChild size="lg" className="text-lg px-12 py-6">
              <Link to="/order">Order Medicines Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceMedicine;
