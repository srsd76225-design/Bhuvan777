import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import LikesPage from "./pages/LikesPage";
import BioPage from "./pages/BioPage";
import StopPage from "./pages/StopPage";
import CallBomberPage from "./pages/CallBomberPage";
import NumberInfoPage from "./pages/NumberInfoPage";
import AadharFamilyPage from "./pages/AadharFamilyPage";
import EmailInfoPage from "./pages/EmailInfoPage";
import VehicleInfoPage from "./pages/VehicleInfoPage";
import PanInfoPage from "./pages/PanInfoPage";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/AdminPage";
import WhitelistPage from "./pages/WhitelistPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
            <Route path="/likes" element={<ProtectedRoute><LikesPage /></ProtectedRoute>} />
            <Route path="/bio" element={<ProtectedRoute><BioPage /></ProtectedRoute>} />
            <Route path="/stop" element={<ProtectedRoute><StopPage /></ProtectedRoute>} />
            <Route path="/call-bomber" element={<ProtectedRoute><CallBomberPage /></ProtectedRoute>} />
            <Route path="/number-info" element={<ProtectedRoute><NumberInfoPage /></ProtectedRoute>} />
            <Route path="/aadhar-family" element={<ProtectedRoute><AadharFamilyPage /></ProtectedRoute>} />
            <Route path="/email-info" element={<ProtectedRoute><EmailInfoPage /></ProtectedRoute>} />
            <Route path="/vehicle-info" element={<ProtectedRoute><VehicleInfoPage /></ProtectedRoute>} />
            <Route path="/pan-info" element={<ProtectedRoute><PanInfoPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
            <Route path="/whitelist" element={<ProtectedRoute><WhitelistPage /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
