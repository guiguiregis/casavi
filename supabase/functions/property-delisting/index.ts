// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

console.log("Property Delisting Function Started");

Deno.serve(async (req) => {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"); // Use the service role key to allow updating the database
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Query to update properties older than 30 days
  const { data, error } = await supabase
    .from("properties")
    .update({ listing_status: "delisted", updated_at: new Date().toISOString() })
    .eq("listing_status", "listed")
    .lt("created_at", new Date(new Date().setDate(new Date().getDate() - 30)).toISOString())
    .select();

  if (error) {
    console.error("Error delisting properties:", error);
    return new Response(
      JSON.stringify({ error: "Failed to delist properties", details: error.message }),
      { headers: { "Content-Type": "application/json" }, status: 500 },
    );
  }

  console.log(`${data.length} properties delisted`);

  return new Response(
    JSON.stringify({ message: `${data.length} properties delisted`, data }),
    { headers: { "Content-Type": "application/json" }, status: 200 },
  );
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/property-delisting' \
    --header 'Authorization: Bearer YOUR_ANON_KEY' \
    --header 'Content-Type: application/json'

*/

