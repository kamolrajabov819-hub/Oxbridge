import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FloatingCTA } from "@/components/cta/FloatingCTA";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import Index from "./pages/Index";
import OurApproach from "./pages/OurApproach";
import CampusMirzoUlugbek from "./pages/CampusMirzoUlugbek";
import CampusYashnobod from "./pages/CampusYashnobod";
import EarlyYears from "./pages/EarlyYears";
import Primary from "./pages/Primary";
import HighSchool from "./pages/HighSchool";
import TuitionFees from "./pages/TuitionFees";
import HowToApply from "./pages/HowToApply";
import Graduates from "./pages/Graduates";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import OurTeam from "./pages/OurTeam";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollProgress />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/campus/mirzo-ulugbek" element={<CampusMirzoUlugbek />} />
          <Route path="/campus/yashnobod" element={<CampusYashnobod />} />
          <Route path="/early-years" element={<EarlyYears />} />
          <Route path="/primary" element={<Primary />} />
          <Route path="/high-school" element={<HighSchool />} />
          <Route path="/tuition-fees" element={<TuitionFees />} />
          <Route path="/how-to-apply" element={<HowToApply />} />
          <Route path="/graduates" element={<Graduates />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingCTA />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
