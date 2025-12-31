import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { number } = await req.json();

    if (!number || typeof number !== "string") {
      return new Response(
        JSON.stringify({ success: false, error: "number is required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const apiKey = "MANI272";
    
    const url = `https://subhxmouktik-osint-api.onrender.com/api?key=${apiKey}&type=mobile&term=${encodeURIComponent(number)}`;
    console.log("Fetching URL:", url); // Debug log
    const res = await fetch(url);

    if (!res.ok) {
      return new Response(
        JSON.stringify({ success: false, error: `Upstream error ${res.status}` }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const data = await res.json();

    const resultStatus =
      data?.result?.result?.status ?? (Array.isArray(data?.result?.result) ? "ok" : "error");
    const isRateLimited =
      typeof data?.result?.result?.message === "string" &&
      data.result.result.message.toLowerCase().includes("rate limit");

    if (resultStatus === "error" || isRateLimited) {
      const message =
        data?.result?.result?.message ??
        data?.message ??
        "No information found";
      return new Response(
        JSON.stringify({ success: false, error: message, result: data.result }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({ success: true, result: data.result }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Internal error";
    return new Response(
      JSON.stringify({ success: false, error: msg }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
