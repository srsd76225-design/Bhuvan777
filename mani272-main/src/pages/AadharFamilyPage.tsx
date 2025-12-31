import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Loader2, Copy, Code, ChevronDown, ChevronUp, Users } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface PersonInfo {
  id: number;
  mobile: string;
  name: string;
  father_name: string;
  address: string;
  alt_mobile: string;
  circle: string;
  id_number: string;
  email: string;
}

interface APIResponse {
  success: boolean;
  result: {
    success: boolean;
    result: PersonInfo[];
  };
}

interface HistoryItem {
  aadhar: string;
  timestamp: string;
  success: boolean;
  resultsCount: number;
}

export default function AadharFamilyPage() {
  const [aadhar, setAadhar] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<PersonInfo[]>([]);
  const [rawResponse, setRawResponse] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"response" | "history">("response");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleSearch = async () => {
    if (!aadhar.trim()) {
      toast.error("Please enter an Aadhar number");
      return;
    }

    const cleanAadhar = aadhar.trim().replace(/\s/g, "");
    if (!/^[0-9]{12}$/.test(cleanAadhar)) {
      toast.error("Aadhar number must be 12 digits");
      return;
    }

    setIsLoading(true);
    setResults([]);
    setError(null);
    setRawResponse("");
    setExpandedIndex(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke("get-aadhar-info", {
        body: { aadhar: cleanAadhar },
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      const cleanData = {
        ...data,
        owner: "Mani 272"
      };

      setRawResponse(JSON.stringify(cleanData, null, 2));

      const historyItem: HistoryItem = {
        aadhar: `${cleanAadhar.substring(0, 4)}****${cleanAadhar.substring(8)}`,
        timestamp: new Date().toLocaleTimeString(),
        success: false,
        resultsCount: 0,
      };

      if (data.success && data.result?.result?.length > 0) {
        setResults(data.result.result);
        historyItem.success = true;
        historyItem.resultsCount = data.result.result.length;
        toast.success(`Found ${data.result.result.length} family member(s)!`);
      } else {
        setError("No family information found");
        toast.error("No family information found");
      }

      setHistory((prev) => [historyItem, ...prev.slice(0, 9)]);
    } catch (err) {
      console.error("Error:", err);
      setError("Error connecting to server");
      setRawResponse(JSON.stringify({ status: 500, statusText: "Connection Error" }, null, 2));
      toast.error("Error connecting to API");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setAadhar("");
    setResults([]);
    setError(null);
    setRawResponse("");
    setExpandedIndex(null);
  };

  const handleDemo = () => {
    setAadhar("123456789012");
    toast.info("Demo Aadhar loaded");
  };

  const copyText = (person: PersonInfo) => {
    const textContent = `Name: ${person.name}
Mobile: ${person.mobile}
Father Name: ${person.father_name}
Address: ${person.address}
Alt Mobile: ${person.alt_mobile}
Circle: ${person.circle}
ID Number: ${person.id_number}
Email: ${person.email}`;

    navigator.clipboard.writeText(textContent);
    toast.success("Text copied!");
  };

  const copyJSON = (person: PersonInfo) => {
    navigator.clipboard.writeText(JSON.stringify(person, null, 2));
    toast.success("JSON copied!");
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const formatAadharInput = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, "");
    // Limit to 12 digits
    return digits.substring(0, 12);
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
                <div className="w-48 h-16 bg-gradient-to-r from-purple-500/40 via-pink-500/40 to-purple-500/40 blur-2xl animate-glow-pulse" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2 relative z-10 animate-float">
                <span className="text-purple-500">Aadhar</span>
                <span className="text-foreground"> to Family</span>
              </h1>
              <p className="text-muted-foreground text-sm relative z-10">
                Get family information from Aadhar number
              </p>
            </div>

            {/* Form */}
            <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6 mb-4">
              <div className="space-y-4">
                {/* Input */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Aadhar Number
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter 12-digit Aadhar number..."
                    value={aadhar}
                    onChange={(e) => setAadhar(formatAadharInput(e.target.value))}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50 text-center tracking-widest font-mono text-lg"
                    maxLength={12}
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-center">
                    {aadhar.length}/12 digits
                  </p>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="col-span-1 h-11 bg-purple-500 hover:bg-purple-600 text-white font-medium text-sm"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "RUN"}
                  </Button>
                  <Button
                    onClick={handleClear}
                    className="col-span-1 h-11 bg-[#2a3142] hover:bg-[#353d50] text-muted-foreground font-medium text-sm"
                  >
                    CLR
                  </Button>
                  <Button
                    onClick={handleDemo}
                    className="col-span-1 h-11 bg-[#2a3142] hover:bg-[#353d50] text-muted-foreground font-medium text-sm"
                  >
                    Demo
                  </Button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setActiveTab("response")}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${activeTab === "response"
                    ? "bg-purple-500 text-white"
                    : "bg-[#2a3142] text-muted-foreground hover:bg-[#353d50]"
                  }`}
              >
                Response
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${activeTab === "history"
                    ? "bg-purple-500 text-white"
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

                {/* Clickable Results */}
                {results.map((person, index) => (
                  <div
                    key={person.id || index}
                    className="bg-[#1a1f2e] border border-[#2a3142] rounded-lg overflow-hidden"
                  >
                    {/* Clickable Header */}
                    <button
                      onClick={() => toggleExpand(index)}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#252b3d] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-purple-500" />
                        <span className="text-purple-500 font-bold">
                          {person.name || "Unknown"}
                        </span>
                      </div>
                      {expandedIndex === index ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>

                    {/* Expanded Details */}
                    {expandedIndex === index && (
                      <div className="p-4 border-t border-[#2a3142]">
                        {/* Copy Options */}
                        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                          <Button
                            onClick={() => copyText(person)}
                            className="h-10 sm:h-11 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30 text-xs sm:text-sm font-medium"
                          >
                            <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
                            COPY TEXT
                          </Button>
                          <Button
                            onClick={() => copyJSON(person)}
                            className="h-10 sm:h-11 bg-purple-500/20 border border-purple-500/50 text-purple-400 hover:bg-purple-500/30 text-xs sm:text-sm font-medium"
                          >
                            <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
                            COPY JSON
                          </Button>
                        </div>

                        {/* Info Details */}
                        <div className="space-y-2 bg-[#0d1117] rounded-lg p-4">
                          {[
                            { label: "Name", value: person.name },
                            { label: "Mobile", value: person.mobile },
                            { label: "Father Name", value: person.father_name },
                            { label: "Address", value: person.address },
                            { label: "Alt Mobile", value: person.alt_mobile },
                            { label: "Circle", value: person.circle },
                            { label: "ID Number", value: person.id_number },
                            { label: "Email", value: person.email },
                          ].map((item) => (
                            <div key={item.label} className="flex text-sm">
                              <span className="text-muted-foreground w-24 shrink-0 font-medium">
                                {item.label}:
                              </span>
                              <span className="text-foreground break-all">
                                {item.value || "N/A"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Raw JSON Response */}
                {rawResponse && (
                  <div className="bg-[#0d1117] border border-[#2a3142] rounded-lg p-4">
                    <pre className="text-xs text-muted-foreground font-mono whitespace-pre-wrap overflow-x-auto">
                      {rawResponse}
                    </pre>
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
                  history.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-[#1a1f2e] border border-[#2a3142] rounded-lg px-4 py-3"
                    >
                      <div>
                        <span className="font-mono text-purple-500 font-medium text-sm">
                          {item.aadhar}
                        </span>
                        <span className="text-xs text-muted-foreground ml-3">
                          {item.timestamp}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium ${item.success ? "text-green-500" : "text-red-500"
                          }`}
                      >
                        {item.success ? `${item.resultsCount} found` : "Failed"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        </section>
        <Footer />
      </div>
    </Layout>
  );
}
