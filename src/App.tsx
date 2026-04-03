import { useState } from 'react';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Challenges from './pages/Challenges';
import SubmitProof from './pages/SubmitProof';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import RecruiterDashboard from './pages/RecruiterDashboard';
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Navbar walletAddress={walletAddress} onConnect={setWalletAddress} />
          <Routes>
            <Route path="/" element={<Dashboard walletAddress={walletAddress} />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/submit" element={<SubmitProof walletAddress={walletAddress} />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile walletAddress={walletAddress} />} />
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
