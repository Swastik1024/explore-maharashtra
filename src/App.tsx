import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Explore from "./pages/Explore.tsx";
import CategoryPage from "./pages/CategoryPage.tsx";
import SpecialTourCategory from "./pages/SpecialTourCategory.tsx";
import LocationDetail from "./pages/LocationDetail.tsx";
import TravelOptions from "./pages/TravelOptions.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/explore/:category" element={<CategoryPage />} />
          <Route path="/explore/special-tour/:subCategory" element={<SpecialTourCategory />} />
          <Route path="/explore/special-tour/:subCategory/:locationId" element={<LocationDetail />} />
          <Route path="/explore/special-tour/:subCategory/:locationId/travel" element={<TravelOptions />} />
          <Route path="/explore/:category/:locationId" element={<LocationDetail />} />
          <Route path="/explore/:category/:locationId/travel" element={<TravelOptions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
