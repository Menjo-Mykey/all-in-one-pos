import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { POS } from "./pages/POS";
import { Inventory } from "./pages/Inventory";
import { Reports } from "./pages/Reports";
import { Commission } from "./pages/Commission";
import { Users } from "./pages/Users";
import { Settings } from "./pages/Settings";
import { Services } from "./pages/Services";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { MainLayout } from "@/components/layout/MainLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <BusinessProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/pos" element={
              <MainLayout>
                <POS />
              </MainLayout>
            } />
            <Route path="/inventory" element={
              <MainLayout>
                <Inventory />
              </MainLayout>
            } />
            <Route path="/reports" element={
              <MainLayout>
                <Reports />
              </MainLayout>
            } />
            <Route path="/services" element={
              <MainLayout>
                <Services />
              </MainLayout>
            } />
            <Route path="/commissions" element={
              <MainLayout>
                <Commission />
              </MainLayout>
            } />
            <Route path="/users" element={
              <MainLayout>
                <Users />
              </MainLayout>
            } />
            <Route path="/settings" element={
              <MainLayout>
                <Settings />
              </MainLayout>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BusinessProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
