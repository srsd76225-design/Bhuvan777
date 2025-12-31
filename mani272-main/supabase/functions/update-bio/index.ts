import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { access_token, bio_text } = await req.json();

    if (!access_token) {
      return new Response(
        JSON.stringify({ success: false, error: 'Access token is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate access token format (should be a hex string of reasonable length)
    const tokenRegex = /^[a-fA-F0-9]{32,128}$/;
    if (!tokenRegex.test(access_token)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid access token format. Please check your token and try again.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!bio_text) {
      return new Response(
        JSON.stringify({ success: false, error: 'Bio text is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Calling Bio Update API...');

    // API expects 'bio' parameter, not 'bio_text'
    const apiUrl = `https://bio.sukhdaku.qzz.io/update_bio?access_token=${encodeURIComponent(access_token)}&bio=${encodeURIComponent(bio_text)}`;

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    // Check for HTTP errors
    if (!response.ok) {
      console.error('Bio API HTTP Error:', response.status, response.statusText);
      return new Response(
        JSON.stringify({ success: false, error: `API error: ${response.status} - Please check your access token` }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    console.log('Bio API Response:', JSON.stringify(data));

    // Check if API returned an error or invalid token response
    if (data.error) {
      return new Response(
        JSON.stringify({ success: false, error: data.error }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check for token-specific errors in response
    if (data.status === 'error' || data.status === 'failed' || data.message?.toLowerCase().includes('invalid')) {
      return new Response(
        JSON.stringify({ success: false, error: data.message || 'Invalid access token. Please generate a new token.' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, data }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in update-bio function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to update bio';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
