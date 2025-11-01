import { Link, useLocation } from "wouter";
import { Car, Anchor, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/vehicles", label: "Vehicles", icon: Car, testId: "nav-vehicles" },
    { path: "/yachts", label: "Yachts", icon: Anchor, testId: "nav-yachts" },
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
              <motion.button
                className={`flex flex-col items-center justify-center gap-1 px-4 py-2 min-w-[60px] transition-all button-press relative ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                data-testid={item.testId}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                <span className="text-xs font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-8 h-0.5 bg-primary rounded-full"
                    layoutId="activeTab"
                    initial={{ x: "-50%" }}
                    animate={{ x: "-50%" }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
