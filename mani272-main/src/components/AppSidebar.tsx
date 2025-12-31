import { useLocation, Link } from "react-router-dom";
import { User, Heart, FileText, Phone, Search, Shield, Users, Mail, Car, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Player Info", url: "/", icon: User },
  { title: "Like Sender", url: "/likes", icon: Heart },
  { title: "Bio Update", url: "/bio", icon: FileText },
  { title: "Call Bomber", url: "/call-bomber", icon: Phone },
  { title: "Number Info", url: "/number-info", icon: Search },
  { title: "Aadhar Family", url: "/aadhar-family", icon: Users },
  { title: "Email Info", url: "/email-info", icon: Mail },
  { title: "Vehicle Info", url: "/vehicle-info", icon: Car },
  { title: "Pan Card", url: "/pan-info", icon: CreditCard },
  { title: "Whitelist", url: "/whitelist", icon: Shield, isSpecial: true },
];

export function AppSidebar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar - Hidden on mobile */}
      <aside className="fixed left-0 top-0 h-screen w-16 hidden md:flex flex-col items-center py-6 bg-sidebar border-r border-border/30 z-40">
        <nav className="flex flex-col items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.url}
              to={item.url}
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200",
                isActive(item.url)
                  ? "bg-primary text-primary-foreground shadow-[0_0_12px_hsla(185,100%,50%,0.4)]"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                item.isSpecial && !isActive(item.url) && "text-orange-500 hover:text-orange-400"
              )}
              title={item.title}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-sidebar border-t border-border/30 z-50 px-2 py-2 safe-area-pb">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <Link
              key={item.url}
              to={item.url}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 min-w-[48px]",
                isActive(item.url)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
                item.isSpecial && !isActive(item.url) && "text-orange-500"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] mt-1 font-medium truncate">{item.title.split(" ")[0]}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
