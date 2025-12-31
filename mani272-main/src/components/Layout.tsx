import { AppSidebar } from "@/components/AppSidebar";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full">
      <AppSidebar />
      {/* Main content - no left margin on mobile, with bottom padding for nav */}
      <div className="flex-1 md:ml-16 pb-20 md:pb-0">
        {/* Top bar with logout */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border/30 px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="text-sm md:text-base font-orbitron font-bold gradient-text">
            Ｍａｎｉ２７２
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Logout</span>
          </Button>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
