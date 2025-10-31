import { Link, useLocation } from "wouter";
import { Car, Anchor, Waves, Calendar, User } from "lucide-react";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/vehicles", label: "Vehicles", icon: Car, testId: "nav-vehicles" },
    { path: "/yachts", label: "Yachts", icon: Anchor, testId: "nav-yachts" },
    { path: "/jetskis", label: "Jetskis", icon: Waves, testId: "nav-jetskis" },
    { path: "/booking", label: "Book", icon: Calendar, testId: "nav-booking" },
    { path: "/profile", label: "Profile", icon: User, testId: "nav-profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t" data-testid="bottom-nav">
      <div className="flex items-center justify-around h-16 max-w-7xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <button
                className={`flex flex-col items-center justify-center gap-1 px-4 py-2 min-w-[60px] transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={item.testId}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
