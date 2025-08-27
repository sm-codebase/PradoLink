import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Placeholder from "./pages/Placeholder";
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
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />

          {/* Navigation placeholder routes */}
          <Route path="/men" element={<Placeholder title="Men's Collection" description="Explore our premium men's footwear collection." />} />
          <Route path="/women" element={<Placeholder title="Women's Collection" description="Discover stylish women's shoes for every occasion." />} />
          <Route path="/kids" element={<Placeholder title="Kids' Collection" description="Comfortable and fun footwear for children." />} />
          <Route path="/sale" element={<Placeholder title="Sale" description="Amazing deals on premium footwear." />} />

          {/* Additional placeholder routes */}
          <Route path="/register" element={<Placeholder title="Register" description="Create your STRIDE account." />} />
          <Route path="/forgot-password" element={<Placeholder title="Forgot Password" description="Reset your account password." />} />
          <Route path="/contact" element={<Placeholder title="Contact Us" description="Get in touch with our support team." />} />

          {/* Catch-all route - keep this last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
