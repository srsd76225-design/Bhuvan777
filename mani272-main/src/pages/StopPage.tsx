import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { StopCircle, Loader2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Footer } from "@/components/Footer";

export default function StopPage() {
  const [number, setNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleStop = async () => {
    if (!number.trim()) {
      toast.error("Please enter a number");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://bomber-api-subh.onrender.com/stop/number/${number}`,
        { method: "GET" }
      );

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message || "Stop request sent successfully!");
      } else {
        toast.error("Failed to send stop request");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error connecting to API");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen">
        <section className="flex-1 relative py-12 px-4">
          <div className="relative z-10 max-w-lg mx-auto">
            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2 animate-float">
                <span className="text-red-500">Stop</span>
                <span className="text-foreground"> Bomber</span>
              </h1>
              <p className="text-muted-foreground text-sm">
                Stop all active bombing on a number
              </p>
            </div>

            {/* Form */}
            <div className="bg-[#1a1f2e] border border-[#2a3142] rounded-xl p-6">
              <div className="space-y-5">
                {/* Phone Number Input */}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter phone number..."
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className="h-12 bg-[#0d1117] border-[#2a3142] text-foreground placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Stop Button */}
                <Button
                  onClick={handleStop}
                  disabled={isLoading}
                  className="w-full h-11 bg-red-500 hover:bg-red-600 text-white font-medium"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Stopping...
                    </>
                  ) : (
                    <>
                      <StopCircle className="w-4 h-4 mr-2" />
                      Stop All Attacks
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </Layout>
  );
}
