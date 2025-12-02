import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-xl text-muted-foreground">
              Please read these terms carefully before using our services
            </p>
          </div>

          <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-6">
                By accessing and using Bastiseva's delivery services, you accept and agree to be bound by the terms and provision of this agreement.
              </p>

              <h2 className="text-2xl font-bold mb-4">2. Service Description</h2>
              <p className="text-muted-foreground mb-6">
                Bastiseva provides delivery services for food, groceries, medicines, vegetables, fruits, cosmetics, and other items within Bulandshahr district. We strive to deliver orders within the specified time frame, but delivery times may vary based on various factors.
              </p>

              <h2 className="text-2xl font-bold mb-4">3. Service Area</h2>
              <p className="text-muted-foreground mb-6">
                Our delivery services are currently available within 10 kilometers from our base location in Bugrasi, Bulandshahr. Orders outside this area may not be accepted.
              </p>

              <h2 className="text-2xl font-bold mb-4">4. Pricing and Charges</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Delivery charges are calculated based on distance: ₹54 for 0-5 km and ₹71 for 5-10 km</li>
                <li>Booking charges: ₹5 for 0-5 km orders and ₹10 for 5-10 km orders (waived for online payments)</li>
                <li>Cash on Delivery (COD) attracts an additional charge of ₹2</li>
                <li>Prices are subject to change without prior notice</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">5. Order Placement and Confirmation</h2>
              <p className="text-muted-foreground mb-6">
                Orders can be placed through our website via WhatsApp. Once an order is placed, you will receive a confirmation message. We reserve the right to refuse or cancel any order for any reason.
              </p>

              <h2 className="text-2xl font-bold mb-4">6. Payment Terms</h2>
              <p className="text-muted-foreground mb-6">
                We accept both online payments and Cash on Delivery (COD). Online payments receive a discount on booking charges. For COD orders, payment must be made at the time of delivery.
              </p>

              <h2 className="text-2xl font-bold mb-4">7. Cancellation and Refund Policy</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Orders can be cancelled before dispatch without any charges</li>
                <li>Once dispatched, cancellation may not be possible</li>
                <li>Refunds for cancelled orders will be processed within 7-10 business days</li>
                <li>Damaged or incorrect items must be reported within 24 hours of delivery</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">8. User Responsibilities</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Provide accurate delivery address and contact information</li>
                <li>Be available at the delivery location during the estimated delivery time</li>
                <li>Check items upon delivery and report any issues immediately</li>
                <li>Handle delivery personnel with respect and courtesy</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-6">
                Bastiseva shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. We are not responsible for delays caused by unforeseen circumstances beyond our control.
              </p>

              <h2 className="text-2xl font-bold mb-4">10. Product Quality</h2>
              <p className="text-muted-foreground mb-6">
                While we strive to ensure the best quality products, we act as an intermediary between vendors and customers. Quality complaints should be reported immediately upon delivery.
              </p>

              <h2 className="text-2xl font-bold mb-4">11. Prohibited Items</h2>
              <p className="text-muted-foreground mb-6">
                We do not deliver illegal items, hazardous materials, or items that violate local laws and regulations. Orders containing such items will be cancelled without refund.
              </p>

              <h2 className="text-2xl font-bold mb-4">12. Privacy and Data Protection</h2>
              <p className="text-muted-foreground mb-6">
                Your personal information will be handled in accordance with our Privacy Policy. We collect only necessary information for order processing and delivery.
              </p>

              <h2 className="text-2xl font-bold mb-4">13. Modifications to Terms</h2>
              <p className="text-muted-foreground mb-6">
                Bastiseva reserves the right to modify these terms and conditions at any time. Continued use of our services after changes constitutes acceptance of the modified terms.
              </p>

              <h2 className="text-2xl font-bold mb-4">14. Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                For any questions or concerns regarding these terms, please contact us:
              </p>
              <ul className="list-none text-muted-foreground mb-6 space-y-2">
                <li>📧 Email: bastisevaa@gmail.com</li>
                <li>📱 Phone: 7895191482</li>
                <li>📍 Address: Town And Post Bugrasi, District Bulandshahr 203403, Uttar Pradesh</li>
              </ul>

              <p className="text-sm text-muted-foreground mt-8">
                Last Updated: December 2025
              </p>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Terms;
