import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import {
  Car,
  Copy
} from "lucide-react";

interface APIResponse {
  success: boolean;
  result?: Record<string, unknown>;
  owner?: string;
  message?: string;
  error?: string;
}

interface HistoryItem {
  term: string;
  timestamp: Date;
  success: boolean;
}

const VehicleInfoPage = () => {
  const [term, setTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [rawResponse, setRawResponse] = useState<APIResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("response");
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleSearch = async () => {
    if (!term.trim()) {
      toast.error("Please enter a vehicle number");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setRawResponse(null);

    try {
      const res = await fetch(
        `https://subhxmouktik-osint-api.onrender.com/api?key=MANI272&type=vehicle&term=${encodeURIComponent(term.trim())}`
      );

      const data: APIResponse = await res.json();
      
      // Create a clean response object to strictly control output
      const cleanData: APIResponse = {
        ...data,
        owner: "Mani 272"
      };

      setRawResponse(cleanData);

      if (cleanData.success && cleanData.result) {
        setResult(cleanData.result);

        setHistory(prev => [
          {
            term: term.trim(),
            timestamp: new Date(),
            success: true
          },
          ...prev.slice(0, 19)
        ]);

        toast.success("Found information");
      } else {
        const msg = cleanData.message || cleanData.error || "No results";
        setError(msg);

        setHistory(prev => [
          {
            term: term.trim(),
            timestamp: new Date(),
            success: false
          },
          ...prev.slice(0, 19)
        ]);

        toast.error(msg);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "API failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  const copyJSON = () => {
    if (rawResponse) {
      navigator.clipboard.writeText(JSON.stringify(rawResponse, null, 2));
      toast.success("JSON copied");
    }
  };

  const renderField = (label: string, value: unknown, icon?: React.ReactNode) => {
    if (!value) return null;
    const v = typeof value === "object" ? JSON.stringify(value) : String(value);

    return (
      <div className="flex gap-2 py-2 border-b last:border-0">
        {icon}
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="break-all">{v}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => copyText(v)}>
          <Copy className="h-3 w-3" />
        </Button>
      </div>
    );
  };

  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        <section className="flex-1 relative py-8 sm:py-12 px-4">
          <div className="relative z-10 max-w-lg mx-auto">
            {/* Title */}
            <div className="text-center mb-6 sm:mb-8 relative">
              {/* Animated Glow Effect */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-16 bg-gradient-to-r from-cyan-500/40 via-blue-500/40 to-cyan-500/40 blur-2xl animate-glow-pulse" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2 relative z-10 animate-float">
                <span className="text-cyan-500">Vehicle</span>
                <span className="text-foreground"> Info</span>
              </h1>
              <p className="text-muted-foreground text-sm relative z-10">
                Get information about any vehicle
              </p>
            </div>

            {/* Form */}
            <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6 mb-4">
              <div className="space-y-4">
                {/* Input */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Vehicle Number
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter vehicle number (e.g. MP04...)"
                    value={term}
                    onChange={e => setTerm(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSearch()}
                    className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    onClick={handleSearch}
                    disabled={loading}
                    className="col-span-1 h-11 bg-cyan-500 hover:bg-cyan-600 text-white font-medium text-sm"
                  >
                    {loading ? <span className="animate-spin">⌛</span> : "SEARCH"}
                  </Button>
                  <Button 
                    onClick={() => setTerm("")}
                    className="col-span-1 h-11 bg-[#2a3142] hover:bg-[#353d50] text-muted-foreground font-medium text-sm"
                  >
                    CLR
                  </Button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setActiveTab("response")}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === "response"
                    ? "bg-cyan-500 text-white"
                    : "bg-[#2a3142] text-muted-foreground hover:bg-[#353d50]"
                }`}
              >
                Response
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === "history"
                    ? "bg-cyan-500 text-white"
                    : "bg-[#2a3142] text-muted-foreground hover:bg-[#353d50]"
                }`}
              >
                History
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === "response" ? (
              <div className="space-y-3">
                {/* Error Display */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                    <p className="text-red-500 text-sm font-medium">{error}</p>
                  </div>
                )}

                {/* Result Display */}
                {result && (
                  <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-lg overflow-hidden">
                    <div className="p-4 border-b border-[#2a3142] flex justify-between items-center">
                      <span className="text-cyan-500 font-bold font-mono">
                        Result
                      </span>
                      <Button
                        onClick={copyJSON}
                        size="sm"
                        className="h-8 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30 text-xs"
                      >
                        <Copy className="w-3.5 h-3.5 mr-1.5" />
                        JSON
                      </Button>
                    </div>

                    <div className="p-4 space-y-2 bg-[#0d1117]">
                      {Object.entries(result).map(([key, value]) => (
                        renderField(key, value, <Car className="w-4 h-4 text-muted-foreground" />)
                      ))}
                    </div>
                  </div>
                )}

                {!loading && !error && !result && (
                  <div className="text-center text-muted-foreground py-8 text-sm">
                    Enter a vehicle number to search
                  </div>
                )}
              </div>
            ) : (
              /* History Tab */
              <div className="space-y-2">
                {history.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8 text-sm">
                    No search history yet
                  </p>
                ) : (
                  history.map((h, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setTerm(h.term);
                        setActiveTab("response");
                      }}
                      className="flex items-center justify-between bg-[#1a1f2e] border border-[#2a3142] rounded-lg px-4 py-3 cursor-pointer hover:bg-[#252b3d] transition-colors"
                    >
                      <div>
                        <span className="font-mono text-cyan-500 font-medium text-sm block truncate max-w-[180px]">
                          {h.term}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {h.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          h.success ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {h.success ? "Found" : "Failed"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default VehicleInfoPage;