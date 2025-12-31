import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FileEdit, Loader2, CheckCircle, AlertCircle, Trash2 } from "lucide-react";

import { useToast } from "@/hooks/use-toast";

interface PlayerInfo {
  nickname?: string;
  uid?: string;
  account_id?: string;
  region?: string;
}

interface BioResult {
  success: boolean;
  data?: PlayerInfo;
  error?: string;
}

export const BioUpdater = () => {
  const [accessToken, setAccessToken] = useState("");
  const [bioText, setBioText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<BioResult | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken.trim() || !bioText.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      // Using new API endpoint
      const response = await fetch(`https://long.sukhdaku.qzz.io/bio?key=${accessToken.trim()}&bio=${encodeURIComponent(bioText)}`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update bio");
      }

      setResult({
        success: data.success || response.ok,
        data: data.data || data, // Handle various response structures
        error: data.error
      });

      if (data.success || response.ok) {
        toast({
          title: "Bio Updated!",
          description: "Your Free Fire bio has been updated successfully",
        });
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to update bio",
          variant: "destructive",
        });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update bio";
      setResult({ success: false, error: message });
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setAccessToken("");
    setBioText("");
    setResult(null);
  };

  return (
    <section className="relative py-8 sm:py-12 px-4">
      <div className="relative z-10 max-w-lg mx-auto">
        {/* Title */}
        <div className="text-center mb-6 sm:mb-8 relative">
          {/* Animated Glow Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-16 bg-gradient-to-r from-green-500/40 via-emerald-500/40 to-green-500/40 blur-2xl animate-glow-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 relative z-10 animate-float">
            <span className="text-green-500">Long Bio</span>
            <span className="text-foreground"> Update</span>
          </h1>
          <p className="text-muted-foreground text-sm relative z-10">
            Update your Free Fire bio with custom styling
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6 mb-4">
          <div className="space-y-5">
            {/* Access Token Input */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Access Token
              </label>
              <Input
                type="text"
                placeholder="Enter your access token"
                value={accessToken}
                onChange={(e) => setAccessToken(e.target.value)}
                className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50"
              />
            </div>

            {/* Bio Text Input */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Bio Text
              </label>
              <Textarea
                placeholder={`Enter your bio text here...
Example:
[b][c][FFAA44] ← Your ⌐ [i][FFFFFF] Love Is [FFFF00]Fragile[FFFFFF]...[/i]`}
                value={bioText}
                onChange={(e) => setBioText(e.target.value)}
                className="min-h-[120px] bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50 font-mono text-sm"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                type="submit"
                disabled={isLoading || !accessToken.trim() || !bioText.trim()}
                className="flex-1 h-11 bg-orange-500 hover:bg-orange-600 text-white font-medium"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    <span className="truncate">Updating...</span>
                  </>
                ) : (
                  <>
                    <FileEdit className="w-4 h-4 mr-2 shrink-0" />
                    <span className="truncate">UPDATE BIO</span>
                  </>
                )}
              </Button>
              <Button
                type="button"
                onClick={handleClear}
                className="h-11 sm:px-5 bg-[#2a3142] hover:bg-[#353d50] text-muted-foreground font-medium"
              >
                <Trash2 className="w-4 h-4 mr-2 shrink-0" />
                <span>CLEAR</span>
              </Button>
            </div>
          </div>
        </form>

        {/* Result Display */}
        {result && (
          <div className={`bg-[#1a1f2e] border rounded-xl p-5 ${result.success
            ? "border-green-500/30"
            : "border-red-500/30"
            }`}>
            {result.success ? (
              <div className="text-center">
                <CheckCircle className="w-12 h-12 mx-auto text-green-500 mb-3" />
                <h3 className="text-xl font-bold text-green-500 mb-2">
                  Bio Updated Successfully!
                </h3>
                {result.data && (
                  <div className="space-y-2 mt-3 p-3 rounded-lg bg-[#0d1117]">
                    {result.data.nickname && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Player: </span>
                        <span className="text-orange-500 font-medium">{result.data.nickname}</span>
                      </p>
                    )}
                    {(result.data.uid || result.data.account_id) && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">UID: </span>
                        <span className="text-orange-500 font-medium">{result.data.uid || result.data.account_id}</span>
                      </p>
                    )}
                    {result.data.region && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Region: </span>
                        <span className="text-orange-500 font-medium">{result.data.region}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <AlertCircle className="w-12 h-12 mx-auto text-red-500 mb-3" />
                <h3 className="text-lg font-bold text-red-500 mb-2">
                  Failed to Update Bio
                </h3>
                <p className="text-sm text-muted-foreground">{result.error}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
