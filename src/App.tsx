import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Order from "./pages/Order";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";
import ServiceFood from "./pages/ServiceFood";
import ServiceGrocery from "./pages/ServiceGrocery";
import ServiceMedicine from "./pages/ServiceMedicine";
import ServiceVegetables from "./pages/ServiceVegetables";
import ServiceCosmetic from "./pages/ServiceCosmetic";
import ServiceVeg from "./pages/ServiceVeg";
import ServiceNonVeg from "./pages/ServiceNonVeg";
import ServiceFruits from "./pages/ServiceFruits";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/support" element={<Support />} />
          <Route path="/services/food" element={<ServiceFood />} />
          <Route path="/services/grocery" element={<ServiceGrocery />} />
          <Route path="/services/medicine" element={<ServiceMedicine />} />
          <Route path="/services/vegetables" element={<ServiceVegetables />} />
          <Route path="/services/cosmetic" element={<ServiceCosmetic />} />
          <Route path="/services/veg" element={<ServiceVeg />} />
          <Route path="/services/nonveg" element={<ServiceNonVeg />} />
          <Route path="/services/fruits" element={<ServiceFruits />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
