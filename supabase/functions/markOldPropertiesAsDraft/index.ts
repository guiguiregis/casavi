// import { serve } from 'https://deno.land/x/sift@0.4.3/mod.ts';
// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = Deno.env.get('SUPABASE_URL');
// const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
// const supabase = createClient(supabaseUrl, supabaseKey);

// serve(async () => {
//   const { data: properties, error } = await supabase
//     .from('properties')
//     .select('id, created_at, draft');

//   if (error) {
//     return new Response(JSON.stringify({ error: 'Error fetching properties' }), {
//       status: 500,
//     });
//   }

//   const today = new Date();

//   const propertiesToUpdate = properties.filter((property) => {
//     const createdAt = new Date(property.created_at);
//     const diffInDays = Math.floor((today - createdAt) / (1000 * 60 * 60 * 24));
//     return diffInDays > 30 && !property.draft;
//   });

//   for (const property of propertiesToUpdate) {
//     const { error: updateError } = await supabase
//       .from('properties')
//       .update({ draft: true })
//       .eq('id', property.id);

//     if (updateError) {
//       console.error(`Error updating property ${property.id}:`, updateError);
//     }
//   }

//   return new Response('Properties updated successfully', { status: 200 });
// });



// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
// import "jsr:@supabase/functions-js/edge-runtime.d.ts"

// console.log("Hello from Functions!")

// Deno.serve(async (req) => {
//   const { name } = await req.json()
//   const data = {
//     message: `Hello ${name}!`,
//   }

//   return new Response(
//     JSON.stringify(data),
//     { headers: { "Content-Type": "application/json" } },
//   )
// })

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/markOldPropertiesAsDraft' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
