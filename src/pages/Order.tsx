import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { MapPin, ShoppingBag, CreditCard, Smartphone } from "lucide-react";

const categories = [
  "Food Delivery",
  "Veg Food",
  "Non-Veg Food",
  "Grocery",
  "Vegetables",
  "Fruits",
  "Medicine",
  "Cosmetics"
];

const Order = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [orderItems, setOrderItems] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const { toast } = useToast();

  const baseLat = 28.4089; // Bulandshahr approximate coordinates
  const baseLng = 77.8495;

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          setLocation({ lat: userLat, lng: userLng });
          
          // Calculate distance using Haversine formula
          const R = 6371; // Earth's radius in km
          const dLat = (userLat - baseLat) * Math.PI / 180;
          const dLng = (userLng - baseLng) * Math.PI / 180;
          const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(baseLat * Math.PI / 180) * Math.cos(userLat * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
          const calculatedDistance = R * c;
          
          setDistance(calculatedDistance);
        },
        () => {
          toast({
            title: "Location Access Denied",
            description: "Please enable location access to calculate delivery charges accurately.",
            variant: "destructive"
          });
        }
      );
    }
  }, [toast]);

  const calculateCharges = () => {
    if (!distance) return null;

    let deliveryCharge = 0;
    let bookingCharge = 0;
    const codCharge = paymentMethod === "cod" ? 2 : 0;

    if (distance <= 5) {
      deliveryCharge = 54;
      bookingCharge = paymentMethod === "online" ? 0 : 5;
    } else if (distance <= 10) {
      deliveryCharge = 71;
      bookingCharge = paymentMethod === "online" ? 0 : 10;
    } else {
      // For distances beyond 10km, calculate proportionally
      deliveryCharge = 71 + Math.ceil((distance - 10) * 10);
      bookingCharge = paymentMethod === "online" ? 0 : 15;
    }

    const total = deliveryCharge + bookingCharge + codCharge;
    return { deliveryCharge, bookingCharge, codCharge, total };
  };

  const handleOrder = () => {
    if (!selectedCategory || !orderItems.trim()) {
      toast({
        title: "Incomplete Order",
        description: "Please select a category and add items to your order.",
        variant: "destructive"
      });
      return;
    }

    if (!location) {
      toast({
        title: "Location Required",
        description: "Please enable location access to place an order.",
        variant: "destructive"
      });
      return;
    }

    const charges = calculateCharges();
    if (!charges) {
      toast({
        title: "Location Required",
        description: "Please enable location access to calculate delivery charges.",
        variant: "destructive"
      });
      return;
    }

    const message = `
╔════════════════════════════╗
    *BASTISEVA ORDER BILL*
╚════════════════════════════╝

📦 *CATEGORY:* ${selectedCategory}

📝 *ITEMS ORDERED:*
${orderItems}

━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 *DELIVERY DETAILS:*
• Distance: ${distance?.toFixed(2)} km from Bugrasi
• Delivery Charge: ₹${charges.deliveryCharge}
• Booking Charge: ₹${charges.bookingCharge}
• COD Charge: ₹${charges.codCharge}

━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 *TOTAL AMOUNT: ₹${charges.total}*

💳 Payment Method: ${paymentMethod === "cod" ? "Cash on Delivery (COD)" : "Online Payment"}

📍 Customer Location:
https://maps.google.com/?q=${location.lat},${location.lng}

━━━━━━━━━━━━━━━━━━━━━━━━━━
🚚 Bastiseva - Fast Delivery Service
📞 Contact: 7895191482
    `.trim();

    const whatsappUrl = `https://wa.me/919354875849?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    toast({
      title: "Order Sent Successfully! ✅",
      description: "Your order bill has been sent via WhatsApp. We'll contact you shortly."
    });
  };

  const charges = calculateCharges();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Place Your Order</h1>
            <p className="text-xl text-muted-foreground">
              Select category, add items, and get instant delivery to your doorstep
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Form */}
            <div className="lg:col-span-2 space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <ShoppingBag className="w-6 h-6 mr-2" />
                  Select Category
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className="w-full"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Add Items</h2>
                <Label htmlFor="items" className="text-base mb-2 block">
                  List all items you want to order (one per line)
                </Label>
                <Textarea
                  id="items"
                  placeholder="Example:&#10;2 kg Tomatoes&#10;1 kg Onions&#10;500g Paneer&#10;..."
                  className="min-h-[200px] font-mono"
                  value={orderItems}
                  onChange={(e) => setOrderItems(e.target.value)}
                />
              </Card>

              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <CreditCard className="w-6 h-6 mr-2" />
                  Payment Method
                </h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted transition-colors">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer">
                      Cash on Delivery (COD) - ₹2 extra
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted transition-colors">
                    <RadioGroupItem value="online" id="online" />
                    <Label htmlFor="online" className="flex-1 cursor-pointer">
                      Online Payment - Booking charge waived!
                    </Label>
                  </div>
                </RadioGroup>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Card className="p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                
                {location ? (
                  <div className="space-y-4">
                    <div className="flex items-start space-x-2 text-green-600">
                      <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-medium">Location Detected</p>
                        {distance && (
                          <p className="text-muted-foreground">
                            Distance: {distance.toFixed(2)} km from Bugrasi
                          </p>
                        )}
                      </div>
                    </div>

                    {charges ? (
                      <>
                        <div className="border-t pt-4 space-y-2">
                          <div className="flex justify-between">
                            <span>Delivery Charge</span>
                            <span>₹{charges.deliveryCharge}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Booking Charge</span>
                            <span className={charges.bookingCharge === 0 ? "text-green-600" : ""}>
                              {charges.bookingCharge === 0 ? "FREE" : `₹${charges.bookingCharge}`}
                            </span>
                          </div>
                          {charges.codCharge > 0 && (
                            <div className="flex justify-between">
                              <span>COD Charge</span>
                              <span>₹{charges.codCharge}</span>
                            </div>
                          )}
                        </div>
                        <div className="border-t pt-4">
                          <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>₹{charges.total}</span>
                          </div>
                        </div>
                      </>
                    ) : null}

                    <Button 
                      className="w-full text-lg py-6"
                      onClick={handleOrder}
                      disabled={!charges || !selectedCategory || !orderItems.trim()}
                    >
                      <Smartphone className="w-5 h-5 mr-2" />
                      Send Order via WhatsApp
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MapPin className="w-12 h-12 mx-auto mb-4 text-muted-foreground animate-pulse" />
                    <p className="text-muted-foreground">
                      Detecting your location to calculate delivery charges...
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-6 border-t text-sm text-muted-foreground">
                  <p className="font-medium mb-2">Delivery Charges:</p>
                  <ul className="space-y-1">
                    <li>• 0-5 km: ₹54 delivery + booking charge</li>
                    <li>• 5-10 km: ₹71 delivery + booking charge</li>
                    <li>• Above 10 km: ₹71 + ₹10 per extra km</li>
                    <li>• Online payment: No booking charge!</li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Order;
