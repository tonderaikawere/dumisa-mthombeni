import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ServicesIndex from "./pages/services";
import NailArtistry from "./pages/services/NailArtistry";
import MakeupServices from "./pages/services/MakeupServices";
import MassageTherapy from "./pages/services/MassageTherapy";
import SkincareTreatment from "./pages/services/SkincareTreatment";
import Booking from "./pages/Booking";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Services Routes */}
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/nail-artistry" element={<NailArtistry />} />
          <Route path="/services/makeup-services" element={<MakeupServices />} />
          <Route path="/services/massage-therapy" element={<MassageTherapy />} />
          <Route path="/services/skincare-treatment" element={<SkincareTreatment />} />
          
          {/* Booking Route */}
          <Route path="/booking" element={<Booking />} />
          
          {/* 404 Route - Keep this at the bottom */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
