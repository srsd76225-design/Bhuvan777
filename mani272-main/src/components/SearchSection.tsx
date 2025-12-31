import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";

interface SearchSectionProps {
  onSearch: (uid: string) => void;
  isLoading: boolean;
}

export const SearchSection = ({ onSearch, isLoading }: SearchSectionProps) => {
  const [uid, setUid] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uid.trim()) {
      onSearch(uid.trim());
    }
  };

  return (
    <section className="relative py-8 sm:py-12 px-4">
      <div className="relative z-10 max-w-lg mx-auto text-center">
        {/* Logo/Title */}
        <div className="mb-6 sm:mb-8 relative">
          {/* Animated Glow Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-16 bg-gradient-to-r from-cyan-500/40 via-purple-500/40 to-cyan-500/40 blur-2xl animate-glow-pulse" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 relative z-10 animate-float">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">FF</span>
            <span className="text-foreground"> INFO</span>
          </h1>
          <p className="text-muted-foreground text-sm relative z-10">
            Free Fire Player Statistics Lookup
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Enter Player UID..."
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50 pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
            <Button 
              type="submit" 
              disabled={isLoading || !uid.trim()}
              className="w-full h-11 bg-cyan-500 hover:bg-cyan-600 text-white font-medium"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  SEARCH
                </>
              )}
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Enter a valid Free Fire UID to view player statistics
          </p>
        </form>
      </div>
    </section>
  );
};
