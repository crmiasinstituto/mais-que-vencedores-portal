import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { MembersLayout } from "./components/members/MembersLayout";
import { MembershipProvider } from "./contexts/MembershipContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import MembersDashboard from "./pages/members/MembersDashboard";
import MembersPortfolio from "./pages/members/MembersPortfolio";
import MembersTraining from "./pages/members/MembersTraining";
import MembersEvents from "./pages/members/MembersEvents";
import MembersAdvertising from "./pages/members/MembersAdvertising";
import MembersOnboarding from "./pages/members/MembersOnboarding";
import MembersReferrals from "./pages/members/MembersReferrals";
import MembersProfile from "./pages/members/MembersProfile";
import MembersSettings from "./pages/members/MembersSettings";
import MembersSales from "./pages/members/MembersSales";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMembers from "./pages/admin/AdminMembers";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminTrainings from "./pages/admin/AdminTrainings";
import AdminDeals from "./pages/admin/AdminDeals";
import AdminAdvertisements from "./pages/admin/AdminAdvertisements";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              
              {/* Auth Routes */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/cadastro" element={<Signup />} />
              <Route path="/convite/:code" element={<Signup />} />
              
              {/* Admin Area */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="membros" element={<AdminMembers />} />
                <Route path="eventos" element={<AdminEvents />} />
                <Route path="treinamentos" element={<AdminTrainings />} />
                <Route path="vendas" element={<AdminDeals />} />
                <Route path="anuncios" element={<AdminAdvertisements />} />
              </Route>
              
              {/* Members Area */}
              <Route path="/membros" element={<MembersLayout />}>
                <Route index element={<Navigate to="/membros/dashboard" replace />} />
                <Route path="dashboard" element={<MembersDashboard />} />
                <Route path="portfolio" element={<MembersPortfolio />} />
                <Route path="treinamentos" element={<MembersTraining />} />
                <Route path="eventos" element={<MembersEvents />} />
                <Route path="publicidade" element={<MembersAdvertising />} />
                <Route path="indicacoes" element={<MembersReferrals />} />
                <Route path="vendas" element={<MembersSales />} />
                <Route path="perfil" element={<MembersProfile />} />
                <Route path="configuracoes" element={<MembersSettings />} />
              </Route>
              <Route 
                path="/membros/onboarding" 
                element={
                  <ProtectedRoute>
                    <MembershipProvider>
                      <MembersOnboarding />
                    </MembershipProvider>
                  </ProtectedRoute>
                } 
              />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
