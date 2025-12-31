import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Phone, Loader2, StopCircle, Play, CheckCircle, AlertCircle } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Footer } from "@/components/Footer";

export default function CallBomberPage() {
  const [number, setNumber] = useState("");
  const [duration, setDuration] = useState("60");
  const [isLoading, setIsLoading] = useState(false);
  const [attackId, setAttackId] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>(["Ready to start..."]);

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev]);
  };

  const handleStart = async () => {
    if (!number.trim()) {
      toast.error("Please enter target number");
      return;
    }

    setIsLoading(true);
    addLog(`Initiating attack on ${number}...`);
    addLog(`Configuration: ${duration}s duration, ALL types`);

    try {
      const response = await fetch(
        `https://bomber-api-subh.onrender.com/bomb?phone=${number}&duration=${duration}&type=all&format=json`
      );

      const data = await response.json();
      
      if (response.ok && data.attack_id) {
        setAttackId(data.attack_id);
        addLog("Attack started successfully!");
        addLog(`Attack ID: ${data.attack_id}`);
        addLog("Server: ⚡ CALL BOMBING ACTIVATED - LIGHTNING SPEED");
        toast.success("Call bombing started!");
      } else {
        addLog(data.error || "Failed to start attack");
        toast.error(data.error || "Failed to start attack");
      }
    } catch (error) {
      console.error("Error:", error);
      addLog("Error connecting to server");
      toast.error("Error connecting to API");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = async () => {
    if (!number.trim() && !attackId) {
      toast.error("No active attack to stop");
      return;
    }

    const stopUrl = attackId 
      ? `https://bomber-api-subh.onrender.com/stop/${attackId}`
      : `https://bomber-api-subh.onrender.com/stop/number/${number}`;

    addLog(`Stopping attacks...`);

    try {
      const response = await fetch(stopUrl);
      const data = await response.json();

      if (response.ok) {
        addLog("Stop request sent successfully.");
        setAttackId(null);
        toast.success("Stop request sent!");
      } else {
        addLog(data.error || "Failed to stop attack");
        toast.error(data.error || "Failed to stop attack");
      }
    } catch (error) {
      console.error("Error:", error);
      addLog("Error stopping attack");
      toast.error("Error connecting to API");
    }
  };

  const durations = [
    { value: "30", label: "30s" },
    { value: "60", label: "60s" },
    { value: "120", label: "2min" },
    { value: "300", label: "5min" },
    { value: "0", label: "∞" },
  ];

  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        <section className="flex-1 relative py-8 sm:py-12 px-4">
          <div className="relative z-10 max-w-lg mx-auto">
          {/* Title */}
          <div className="text-center mb-6 sm:mb-8 relative">
            {/* Animated Glow Effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-16 bg-gradient-to-r from-green-500/40 via-emerald-500/40 to-green-500/40 blur-2xl animate-glow-pulse" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 relative z-10 animate-float">
              <span className="text-green-500">Call</span>
              <span className="text-foreground"> Bomber</span>
            </h1>
            <p className="text-muted-foreground text-sm relative z-10">
              Send unlimited calls to any number instantly
            </p>
          </div>

          {/* Form */}
          <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-4 sm:p-6 mb-4">
            <div className="space-y-5">
              {/* Phone Number Input */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Target Number
                </label>
                <Input
                  type="text"
                  placeholder="Enter phone number (e.g. 9876543210)"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50"
                />
              </div>

              {/* Duration Selection */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Duration
                </label>
                <div className="flex flex-wrap gap-2">
                  {durations.map((dur) => (
                    <button
                      key={dur.value}
                      type="button"
                      onClick={() => setDuration(dur.value)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        duration === dur.value
                          ? "bg-orange-500 text-white"
                          : "bg-[#2a3142] text-muted-foreground hover:bg-[#353d50]"
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  onClick={handleStart}
                  disabled={isLoading || !number.trim()}
                  className="h-11 bg-orange-500 hover:bg-orange-600 text-white font-medium"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-1 sm:mr-2" />
                      <span className="text-sm">Starting</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="text-sm">Start</span>
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleStop}
                  className="h-11 bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500/20 font-medium"
                >
                  <StopCircle className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="text-sm">Stop</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Logs Display */}
          <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-5">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Live Logs
            </h3>
            <div className="bg-[#0d1117] border border-[#2a3142] rounded-lg p-3 h-40 overflow-y-auto font-mono text-xs space-y-1">
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={`${
                    log.includes("successfully") || log.includes("ACTIVATED")
                      ? "text-green-500"
                      : log.includes("Error") || log.includes("Failed")
                      ? "text-red-500"
                      : "text-muted-foreground"
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>

          </div>
        </section>
        <Footer />
      </div>
    </Layout>
  );
}
