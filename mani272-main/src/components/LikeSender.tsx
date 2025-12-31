import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Loader2, Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface LikeResponse {
  API: string;
  LikesGivenByAPI: number;
  LikesafterCommand: number;
  LikesbeforeCommand: number;
  PlayerNickname: string;
  UID: number;
  TokensUsed: number;
  status: number;
}

interface LikeResult {
  success: boolean;
  data?: LikeResponse;
  error?: string;
}

export const LikeSender = () => {
  const [uid, setUid] = useState("");
  const [serverName, setServerName] = useState("ind");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LikeResult | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('send-likes', {
        body: { uid: uid.trim(), server_name: serverName },
      });

      if (error) {
        throw new Error(error.message);
      }

      setResult(data);

      if (data.success) {
        toast({
          title: "Likes Sent!",
          description: `${data.data.LikesGivenByAPI} likes sent to ${data.data.PlayerNickname}`,
        });
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to send likes",
          variant: "destructive",
        });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to send likes";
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

  const servers = [
    { value: "ind", label: "India" },
    { value: "br", label: "Brazil" },
    { value: "sg", label: "Singapore" },
    { value: "id", label: "Indonesia" },
    { value: "th", label: "Thailand" },
    { value: "vn", label: "Vietnam" },
    { value: "tw", label: "Taiwan" },
    { value: "ru", label: "Russia" },
    { value: "me", label: "Middle East" },
    { value: "pk", label: "Pakistan" },
    { value: "bd", label: "Bangladesh" },
  ];

  return (
    <section className="relative py-8 sm:py-12 px-4">
      <div className="relative z-10 max-w-lg mx-auto">
        {/* Title */}
        <div className="text-center mb-6 sm:mb-8 relative">
          {/* Animated Glow Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-16 bg-gradient-to-r from-red-500/40 via-pink-500/40 to-red-500/40 blur-2xl animate-glow-pulse" />
          </div>
          <div className="inline-flex items-center gap-2 mb-2 relative z-10 animate-float">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 fill-current" />
            <h1 className="text-2xl sm:text-3xl font-bold">
              <span className="text-red-500">Like</span>
              <span className="text-foreground"> Sender</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-sm relative z-10">
            Send likes to any Free Fire player instantly
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="space-y-5">
            {/* UID Input */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Player UID
              </label>
              <Input
                type="text"
                placeholder="Enter Player UID..."
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50"
              />
            </div>

            {/* Server Selection */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Server
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {servers.map((server) => (
                  <button
                    key={server.value}
                    type="button"
                    onClick={() => setServerName(server.value)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      serverName === server.value
                        ? "bg-orange-500 text-white"
                        : "bg-[#2a3142] text-muted-foreground hover:bg-[#353d50]"
                    }`}
                  >
                    {server.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              disabled={isLoading || !uid.trim()}
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-medium"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Sending Likes...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Send Likes
                </>
              )}
            </Button>
          </div>
        </form>

        {result && (
          <div className={`bg-[#1a1f2e] border rounded-xl p-4 sm:p-5 ${
            result.success 
              ? "border-green-500/30" 
              : "border-red-500/30"
          }`}>
            {result.success && result.data ? (
              <div className="text-center">
                <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-green-500 mb-3" />
                <h3 className="text-lg sm:text-xl font-bold text-green-500 mb-2">
                  Likes Sent Successfully!
                </h3>
                <p className="text-sm text-foreground mb-4">
                  To: <span className="font-bold text-orange-500">{result.data.PlayerNickname}</span>
                </p>
                
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="bg-[#0d1117] rounded-lg p-2 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-muted-foreground mb-1">Likes Sent</p>
                    <p className="text-base sm:text-lg font-bold text-red-500">
                      +{result.data.LikesGivenByAPI}
                    </p>
                  </div>
                  <div className="bg-[#0d1117] rounded-lg p-2 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-muted-foreground mb-1">Before</p>
                    <p className="text-base sm:text-lg font-bold text-muted-foreground">
                      {result.data.LikesbeforeCommand.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-[#0d1117] rounded-lg p-2 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-muted-foreground mb-1">After</p>
                    <p className="text-base sm:text-lg font-bold text-foreground">
                      {result.data.LikesafterCommand.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <AlertCircle className="w-12 h-12 mx-auto text-red-500 mb-3" />
                <h3 className="text-lg font-bold text-red-500 mb-2">
                  Failed to Send Likes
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
