import { useState, useEffect } from "react";
import { Link } from "wouter";
import logoImage from "@assets/IMG_20251030_112532_1761837936172.jpg";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b" : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center h-20 gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="link-logo">
              <img src={logoImage} alt="Plugg of Miami" className="h-10 w-auto" />
              <div className="flex flex-col leading-tight">
                <div className="text-lg font-bold text-primary">PLUGG</div>
                <div className={`text-[10px] font-semibold tracking-wide ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}>
                  OF MIAMI
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
