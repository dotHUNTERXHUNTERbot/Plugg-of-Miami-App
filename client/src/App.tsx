import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import SplashScreen from "@/components/SplashScreen";
import LoginPage from "@/pages/LoginPage";
import VehiclesPage from "@/pages/VehiclesPage";
import YachtsPage from "@/pages/YachtsPage";
import JetskisPage from "@/pages/JetskisPage";
import BookingPage from "@/pages/BookingPage";
import ProfilePage from "@/pages/ProfilePage";
import SocialMapPage from "@/pages/SocialMapPage";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
    if (hasSeenSplash) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem("hasSeenSplash", "true");
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show Login page for unauthenticated users or while loading
  if (isLoading || !isAuthenticated) {
    return (
      <Switch>
        <Route component={LoginPage} />
      </Switch>
    );
  }

  // Show main app for authenticated users
  return (
    <>
      <Header />
      <Switch>
        <Route path="/" component={VehiclesPage} />
        <Route path="/vehicles" component={VehiclesPage} />
        <Route path="/yachts" component={YachtsPage} />
        <Route path="/jetskis" component={JetskisPage} />
        <Route path="/booking" component={BookingPage} />
        <Route path="/map" component={SocialMapPage} />
        <Route path="/social" component={SocialMapPage} />
        <Route path="/profile" component={ProfilePage} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
      <BottomNav />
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
