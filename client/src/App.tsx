import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Home from "@/pages/Home";
import Booking from "@/pages/Booking";
import SocialMap from "@/pages/SocialMap";
import Landing from "@/pages/Landing";
import NotFound from "@/pages/not-found";
import MobileBottomNav from "@/components/MobileBottomNav";
import AIChatbot from "@/components/AIChatbot";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show Landing page for unauthenticated users or while loading
  if (isLoading || !isAuthenticated) {
    return (
      <Switch>
        <Route component={Landing} />
      </Switch>
    );
  }

  // Show main app for authenticated users
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/booking" component={Booking} />
        <Route path="/social" component={SocialMap} />
        <Route component={NotFound} />
      </Switch>
      <MobileBottomNav />
      <AIChatbot />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
