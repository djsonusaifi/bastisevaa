import { useEffect, useState } from "react";

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center animate-fade-in">
      <div className="text-center space-y-8 animate-fade-in">
        <div className="space-y-6">
          <img 
            src="/ceo.jpg" 
            alt="Mr Arbaz Khan - CEO" 
            className="w-40 h-40 mx-auto rounded-full object-cover border-4 border-primary shadow-2xl animate-scale-in"
          />
          <div className="space-y-4">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto px-6">
              To provide fast, reliable, and affordable delivery services to every household in Bulandshahr
            </p>
          </div>
          <p className="text-xl font-bold text-primary">
            Mr Arbaz Khan - CEO
          </p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
