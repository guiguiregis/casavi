import { NextApiRequest, NextApiResponse } from "next";
const { createClient } = require("@supabase/supabase-js");

// Initialize Supabase client
// const supabase = createClient('YOUR_SUPABASE_URL', 'YOUR_SUPABASE_API_KEY');
//const supabaseUrl = `${process.env.SUPABASE_URL}` as string;
const supabaseUrl = "https://qsyevgkpdfujmkiecfxe.supabase.co";
//const supabaseAnonKey = `${process.env.SUPABASE_ANON_KEY}`
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzeWV2Z2twZGZ1am1raWVjZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTM0MDg5MDYsImV4cCI6MjAyODk4NDkwNn0.XT9RmSqHyXjpnIhFEbcmOPRf5DhqEQqeGC2vfYWLQks";

const service_role_key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzeWV2Z2twZGZ1am1raWVjZnhlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxMzQwODkwNiwiZXhwIjoyMDI4OTg0OTA2fQ.b1eJ1r4PX4WHyhBApNISI_nD_gjWuJlmF4nA9RBBxJI";

//const supabase = createClient(supabaseUrl, supabaseAnonKey);

const supabase = createClient(supabaseUrl, service_role_key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Access auth admin api
const adminAuthClient = supabase.auth.admin;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { email, company, isAdmin, firstName, lastName } = req.body;

    //console.log("email", email, company, isAdmin);

    const { data } = await adminAuthClient.inviteUserByEmail(email, {
      data: {
        role: "realtor",
        is_admin: isAdmin,
        company: company,
        first_name: firstName,
        last_name: lastName,
        email: email,
      },
      redirectTo: `http://localhost:3000/invite-login?email=${email}&role=realtor&admin=${isAdmin}&company=${company}&firstName=${firstName}&lastName=${lastName}`,
    });

    // const { error } = await supabase.from("Users").insert({
    //   // user_id: data.id,
    //   first_name: firstName,
    //   last_name: lastName,
    //   email: email,
    //   company: company,
    //   role: "realtor",
    //   is_admin: isAdmin === "Admin" ? true : false,
    // });
  } catch (error: any) {
    return res.status(400).json({ error: error.message });
  }

  res.status(200).json({ message: "Invite sent successfully" });
}
