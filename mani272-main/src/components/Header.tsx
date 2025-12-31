import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const navItems = [
  { name: "Player Info", path: "/" },
  { name: "Like Sender", path: "/likes" },
  { name: "Bio Update", path: "/bio" },
];

export const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src={logo} alt="Mani272 Logo" className="w-10 h-10 rounded-full" />
            <span className="font-orbitron text-xl font-bold gradient-text">
              Ｍａｎｉ２７２
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-lg font-rajdhani font-semibold text-sm uppercase tracking-wider transition-all duration-300",
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_hsla(185,100%,50%,0.4)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
