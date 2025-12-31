import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { aadhar } = await req.json();

    if (!aadhar || typeof aadhar !== "string") {
      return new Response(
        JSON.stringify({ error: "Aadhar number is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate aadhar number format (12 digits only)
    const cleanAadhar = aadhar.trim().replace(/\s/g, "");
    if (!/^[0-9]{12}$/.test(cleanAadhar)) {
      return new Response(
        JSON.stringify({ error: "Invalid Aadhar number format (must be 12 digits)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const apiKey = Deno.env.get("AADHAR_API_KEY");
    if (!apiKey) {
      console.error("AADHAR_API_KEY not configured");
      return new Response(
        JSON.stringify({ error: "API not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Fetching info for Aadhar: ${cleanAadhar.substring(0, 4)}****${cleanAadhar.substring(8)}`);

    const response = await fetch(
      `https://subhxmouktik-osint-api.onrender.com/api?key=${apiKey}&type=id_number&term=${encodeURIComponent(cleanAadhar)}`
    );

    const data = await response.json();

    console.log(`API response status: ${response.status}, success: ${data.success}`);

    return new Response(
      JSON.stringify(data),
      { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in get-aadhar-info:", errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
