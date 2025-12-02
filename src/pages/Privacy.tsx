import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground">
              Your privacy is important to us
            </p>
          </div>

          <Card className="p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                We collect information that you provide directly to us when using our delivery services:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Name and contact information (phone number, email address)</li>
                <li>Delivery address and location data</li>
                <li>Order details and preferences</li>
                <li>Payment information (processed securely through third-party payment gateways)</li>
                <li>Communication history with our customer service</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Processing and delivering your orders</li>
                <li>Calculating delivery charges based on your location</li>
                <li>Communicating order status and updates</li>
                <li>Providing customer support</li>
                <li>Improving our services and user experience</li>
                <li>Sending promotional offers (with your consent)</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">3. Location Data</h2>
              <p className="text-muted-foreground mb-6">
                We request access to your location to calculate accurate delivery charges and provide better service. Your location data is used only for delivery purposes and is not shared with third parties except our delivery personnel for order fulfillment.
              </p>

              <h2 className="text-2xl font-bold mb-4">4. Data Sharing and Disclosure</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>With delivery personnel to fulfill your orders</li>
                <li>With payment processors for transaction processing</li>
                <li>When required by law or to protect our legal rights</li>
                <li>With vendors to fulfill specific product orders</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">5. WhatsApp Communication</h2>
              <p className="text-muted-foreground mb-6">
                Orders are processed through WhatsApp messaging. By placing an order, you consent to receive order-related communications via WhatsApp. Your WhatsApp data is handled in accordance with WhatsApp's privacy policy.
              </p>

              <h2 className="text-2xl font-bold mb-4">6. Data Security</h2>
              <p className="text-muted-foreground mb-6">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
              </p>

              <h2 className="text-2xl font-bold mb-4">7. Data Retention</h2>
              <p className="text-muted-foreground mb-6">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this privacy policy and to comply with legal obligations. Order history may be retained for accounting and legal purposes.
              </p>

              <h2 className="text-2xl font-bold mb-4">8. Your Rights</h2>
              <p className="text-muted-foreground mb-4">
                You have the following rights regarding your personal data:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Access your personal information we hold</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of promotional communications</li>
                <li>Withdraw consent for location access</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">9. Cookies and Tracking</h2>
              <p className="text-muted-foreground mb-6">
                Our website may use cookies and similar tracking technologies to enhance user experience. You can control cookie preferences through your browser settings.
              </p>

              <h2 className="text-2xl font-bold mb-4">10. Third-Party Links</h2>
              <p className="text-muted-foreground mb-6">
                Our website may contain links to third-party websites (such as WhatsApp, Instagram, Facebook). We are not responsible for the privacy practices of these external sites.
              </p>

              <h2 className="text-2xl font-bold mb-4">11. Children's Privacy</h2>
              <p className="text-muted-foreground mb-6">
                Our services are not directed to children under 18. We do not knowingly collect personal information from children. If you believe we have collected data from a child, please contact us immediately.
              </p>

              <h2 className="text-2xl font-bold mb-4">12. Changes to Privacy Policy</h2>
              <p className="text-muted-foreground mb-6">
                We may update this privacy policy from time to time. Significant changes will be notified through our website or via email. Continued use of our services constitutes acceptance of the updated policy.
              </p>

              <h2 className="text-2xl font-bold mb-4">13. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions or concerns about this privacy policy or how we handle your data, please contact us:
              </p>
              <ul className="list-none text-muted-foreground mb-6 space-y-2">
                <li>📧 Email: bastisevaa@gmail.com</li>
                <li>📱 Phone: 7895191482 (CEO: Mr Arbaz Khan)</li>
                <li>📍 Address: Town And Post Bugrasi, District Bulandshahr 203403, Uttar Pradesh, West India</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4">14. Consent</h2>
              <p className="text-muted-foreground mb-6">
                By using Bastiseva's services, you consent to the collection and use of your information as described in this privacy policy.
              </p>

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

export default Privacy;
