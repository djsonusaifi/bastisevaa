import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { User, Target, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Bastiseva</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your trusted delivery partner in Bulandshahr, committed to providing fast and reliable services
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 hover:shadow-xl transition-shadow animate-fade-in">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground text-lg">
                To provide fast, reliable, and affordable delivery services to every household in Bulandshahr. We aim to make essential items accessible to everyone with just a click.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground text-lg">
                To become the most trusted and preferred delivery service in Bulandshahr, setting new standards in customer satisfaction and service quality.
              </p>
            </Card>
          </div>

          {/* CEO Section */}
          <Card className="p-8 mb-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                <User className="w-16 h-16 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Mr Arbaz Khan</h2>
                <p className="text-xl text-primary mb-4">CEO & Founder</p>
                <p className="text-muted-foreground text-lg mb-4">
                  Under the leadership of Mr Arbaz Khan, Bastiseva has grown to become a reliable name in delivery services across Bulandshahr. His vision of accessible and affordable delivery for all has been the driving force behind our success.
                </p>
                <div className="flex items-center space-x-4">
                  <a 
                    href="tel:7895191482" 
                    className="text-primary hover:underline font-medium"
                  >
                    📞 7895191482
                  </a>
                  <a 
                    href="mailto:bastisevaa@gmail.com" 
                    className="text-primary hover:underline font-medium"
                  >
                    ✉️ bastisevaa@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* What We Do */}
          <div className="mb-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-4xl font-bold mb-8 text-center">What We Do</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Food Delivery",
                "Grocery Delivery",
                "Medicine Delivery",
                "Vegetables & Fruits Delivery",
                "Cosmetic Delivery",
                "Non-Veg Food Delivery"
              ].map((service, index) => (
                <Card key={service} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">🚚</div>
                  <h3 className="text-xl font-bold">{service}</h3>
                </Card>
              ))}
            </div>
          </div>

          {/* Digital Partner */}
          <Card className="p-8 bg-gradient-to-br from-muted/50 to-accent/10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-3xl font-bold mb-4 text-center">Our Digital Partner</h2>
            <p className="text-center text-lg text-muted-foreground">
              Digital Partner: <span className="font-bold text-foreground">Mr Sonu Saifi</span>
            </p>
            <p className="text-center text-muted-foreground mt-2">
              Website Developed by Sonu Saifi | Founder of{" "}
              <a 
                href="https://bulandtech.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Bulandtech.in
              </a>
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
