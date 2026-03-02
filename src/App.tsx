import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductRange from "./pages/ProductRange";
import ProductDetail from "./pages/ProductDetail";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import RequestQuote from "./pages/RequestQuote";
import IndustrySolutions from "./pages/IndustrySolutions";
import Manufacturing from "./pages/Manufacturing";
import Catalogs from "./pages/Catalogs";
import Projects from "./pages/Projects";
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
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product-range" element={<ProductRange />} />
          <Route path="/product-range/:category" element={<ProductRange />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quote" element={<RequestQuote />} />
          <Route path="/solutions" element={<IndustrySolutions />} />
          <Route path="/solutions/:type" element={<IndustrySolutions />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/catalogs" element={<Catalogs />} />
          <Route path="/catalogs/:type" element={<Catalogs />} />
          <Route path="/projects" element={<Projects />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
