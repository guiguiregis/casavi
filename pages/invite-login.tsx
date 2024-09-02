/* eslint-disable @next/next/no-img-element */
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import supabase from "../lib/supabaseClient";
import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";
import CustomTabs from "@/app/components/CustomTabs";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import { LayoutPageProps } from "@/app/utils/interfaces";

interface HomePageProps {
  layout: LayoutPageProps;
}

const InviteLoginPage = ({layout}:HomePageProps) => {
  const router = useRouter();
  const { locale } = router;
  const [email, setEmail] = useState("");
  const [createUser, setCreateUser] = useState(false);
  const [agent, setAgent] = useState(1);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordReset, setPasswordReset] = useState(false);

  useEffect(() => {
    // Perform any necessary validation or checks here
    const query = new URLSearchParams(router.asPath.split("?")[1]);

    const qemail = query.get("email");
    const qcompany = query.get("company");
    const qadmin = query.get("admin");
    const qFirstName = query.get("firstName");
    const qLastName = query.get("lastName");
    setEmail(qemail as string);
    setIsAdmin(qadmin === "Admin" ? true : false);
    setCompanyName(qcompany as string);
    setFirstName(qFirstName as string);
    setLastName(qLastName as string);
    // const role = query.get("role");
    // const is_admin = query.get("admin");

    // Example: Check if the user is already registered
    const checkUserRegistration = async () => {
      const { data, error } = await supabase
        .from("users")
        .select()
        .eq("email", email)
        .single();

      if (error?.code === "42P01") {
        console.error("Error checking user registration:", error);
        // Handle the error accordingly
        setCreateUser(true);
      } else if (data) {
        console.log("User is already registered:", data);
        setCreateUser(false);
        router.push("/");
      } else {
        console.log("User is not registered yet");
        setCreateUser(false);
        // Continue with the signup procedure
      }
    };

    if (email) {
      checkUserRegistration();
    }
  }, [email, router]);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleAuth = async () => {
    if (
      firstName === "" ||
      lastName === "" ||
      password === "" ||
      email === ""
    ) {
      setErrorMessage("Please fill in all fields");
      return;
    }
    const action = supabase.auth.signUp({ email, password });

    const { data, error } = await action;
    if (error) {
      console.log("error:", error);
      setErrorMessage(error.message);
    } else if (data.user) {
      console.log(" before User data:", data.user);
      await addUserToDatabase(data.user);
    } else {
      console.log("end User data:", data.user);
    }
  };

  const addUserToDatabase = async (user: any) => {
    const { data, error } = await supabase
      .from("Users")
      .select("email")
      .eq("email", user.email)
      .single();
    console.log("data:", data, user);

    if (error && error.code === "PGRST116") {
      // No user found, let's add them
      console.log("User not found, adding to database");
      console.log("User data:", user);

      const { data: insertData, error: insertError } = await supabase
        .from("Users")
        .insert([
          {
            user_id: user.id,
            first_name: firstName,
            last_name: lastName,
            email: email,
            company: companyName,
            contact_information: {
              phone_number: "",
              address: "",
              city: "",
              state: "",
              zip_code: "",
            },
            socials: {
              facebook: "",
              instagram: "",
              linkedin: "",
              twitter: "",
            },
            subscription: {
              plan: "",
              status: "inactive",
              start_date: "",
              end_date: "",
            },
            updated_at: new Date(),
            is_admin: isAdmin
          },
        ]);

        await updateCompanyToDatabase(companyName, user.id);

        await supabase.auth.refreshSession().then(() => {
            router.push("/");
          });

      if (insertError) {
        console.error("Error inserting new user:", insertError.message);
        setErrorMessage("Failed to create new account! try again later.");
      }
    }
  };

  const updateCompanyToDatabase = async (companyName: string, id: any) => {
    const { data, error } = await supabase
      .from('Companies')
      .select('*')
      .eq('name', companyName)
      .single();

    if (error) {
      console.error('Error fetching company', error.message);
      setErrorMessage('Failed to fetch company! Try again later.');
      return;
    }

    const updatedTeam = [...data!.team, id];

    const { error: updateError } = await supabase
      .from('Companies')
      .update({ team: updatedTeam })
      .eq('name', companyName);

    if (updateError) {
      console.error('Error updating company team', updateError.message);
      setErrorMessage('Failed to update company team! Try again later.');
      //this.setState({ errorMessage: 'Failed to update company team! Try again later.' });
    }

  };

  return (
    <Box sx={{ marginTop: "90px", marginX: "20px", paddingBottom: "90px" }}>
      <Container maxWidth="xs">
        <Stack
          sx={{
            display: "flex",
            alignItems: "center",
            py: "1rem",
          }}
          spacing={3}
        >
          <img src="/images/CasaviLogoPurple.png" alt="logo" width="100" />
          <Typography
            sx={{
              fontFamily: "Poppins",
            }}
            variant="h5"
          >
            {layout?.signupModal.title[locale as string]}
          </Typography>

          <Divider
            sx={{
              width: "100%",
            }}
          />

          <Box
            sx={{
              display: "flex",
              gap: "1.4rem",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                gap: ".4rem",
                textAlign: "center",
              }}
            >
              <OutlinedInput
                //label="First Name"
                placeholder= {layout.signupModal.first_name[locale as string]}
                type="text"
                value={firstName}
                disabled
                onChange={(e) => setFirstName(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <OutlinedInput
                //label="Last Name"
                placeholder={layout.signupModal.last_name[locale as string]}
                type="text"
                value={lastName}
                disabled
                onChange={(e) => setLastName(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
            </Box>

            <Box
              sx={{
                width: "100%",
                display: agent === 1 ? "flex" : "none",
                flexDirection: "column",
                gap: ".4rem",
                textAlign: "center",
              }}
            >
              <OutlinedInput
                placeholder= {layout.signupModal.company_name[locale as string]}
                type="text"
                value={companyName}
                disabled
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
            </Box>

            <OutlinedInput
              placeholder= {layout.signupModal.email[locale as string]}
              type="email"
              value={email}
              disabled
              fullWidth
              sx={{
                borderRadius: "12px",
              }}
            />

            <OutlinedInput
              placeholder= {layout.signupModal.password[locale as string]}
              type={showPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              sx={{
                borderRadius: "12px",
                display: passwordReset ? "none" : "",
              }}
            />
          </Box>

          {errorMessage !== "" && (
            <Typography color="error" textAlign="center">
              {errorMessage}
            </Typography>
          )}

          <Button
            sx={{
              borderRadius: "12px",
              height: "48px",
              width: "100%",
              backgroundColor: "#8771D1",
              color: "white",
            }}
            onClick={handleAuth}
          >
            {layout.signupModal.signup_button_text[locale as string]}
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export async function getStaticProps() {

  const data = await client.fetch(pageLayoutQuery);

  //console.log("look",data);


  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
};

export default InviteLoginPage;
