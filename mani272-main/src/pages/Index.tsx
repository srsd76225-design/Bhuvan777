import { useState } from "react";
import { Layout } from "@/components/Layout";
import { SearchSection } from "@/components/SearchSection";
import { PlayerProfile } from "@/components/PlayerProfile";
import { ErrorDisplay } from "@/components/ErrorDisplay";
import { Footer } from "@/components/Footer";
import { PlayerResponse } from "@/types/player";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "https://info.sukhdaku.qzz.io/info";

const Index = () => {
  const [playerData, setPlayerData] = useState<PlayerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSearchedUid, setLastSearchedUid] = useState<string>("");
  const { toast } = useToast();

  const searchPlayer = async (uid: string) => {
    setIsLoading(true);
    setError(null);
    setLastSearchedUid(uid);

    try {
      const response = await fetch(`${API_BASE_URL}?uid=${uid}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch player data. Please check the UID and try again.");
      }

      const data: PlayerResponse = await response.json();
      
      if (!data.playerData || !data.playerData.accountId) {
        throw new Error("Invalid player data received. Please check the UID.");
      }

      setPlayerData(data);
      toast({
        title: "Player Found!",
        description: `Loaded stats for ${data.playerData.nickname}`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
      setPlayerData(null);
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastSearchedUid) {
      searchPlayer(lastSearchedUid);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        {/* Hero/Search Section */}
        <SearchSection onSearch={searchPlayer} isLoading={isLoading} />

        {/* Results */}
        <div className="flex-1">
          {error && <ErrorDisplay message={error} onRetry={handleRetry} />}
          {playerData && !error && <PlayerProfile data={playerData} />}
          
          {/* Empty state */}
          {!playerData && !error && !isLoading && (
            <div className="py-20 text-center">
              <div className="max-w-md mx-auto px-4">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted/30 flex items-center justify-center">
                  <svg 
                    className="w-12 h-12 text-muted-foreground" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                    />
                  </svg>
                </div>
                <h3 className="font-orbitron text-xl font-bold text-muted-foreground mb-2">
                  Search for a Player
                </h3>
                <p className="text-sm text-muted-foreground">
                  Enter a Free Fire UID above to view player statistics, rank, and more.
                </p>
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </Layout>
  );
};

export default Index;
