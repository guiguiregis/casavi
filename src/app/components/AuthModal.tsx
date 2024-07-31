/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import supabase from "../../../lib/supabaseClient";
import Button from "@mui/joy/Button";
import {
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Typography,
} from "@mui/material";
import Box from "@mui/joy/Box";
import { Stack } from "@mui/joy";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import CustomTabs from "./CustomTabs";
import { useRouter } from "next/router";
import useCompany from "../contexts/useCompany";
import CloseIcon from "@mui/icons-material/Close";
import { pricing } from "../utils/data";
import { loadStripe } from "@stripe/stripe-js";

export const handleLogout = async ({ closeDialog }: any) => {
  const { error } = await supabase.auth.signOut();
  if (!error) {
    closeDialog();
  } else {
    alert("Logout failed: " + error.message);
  }
};

function AuthModal({ closeDialog, logType }: any) {
  //const { user }: any = useAuth();
  const { companies, loadingCompanies, error } = useCompany();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agent, setAgent] = useState(0);
  const [isLogin, setIsLogin] = useState(logType);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [companyExists, setCompanyExists] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [passwordReset, setPasswordReset] = useState(false);
  const [signStep, setSignStep] = useState(0);
  const router = useRouter();

  const { locale } = router;

  const agents = ["Individual", "Realtor"];

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleAuth = async () => {
    const action = isLogin
      ? supabase.auth.signInWithPassword({ email, password })
      : supabase.auth.signUp({ email, password });

    const { data, error } = await action;
    if (error) {
      console.log("error:", error);
      setErrorMessage(error.message);
    } else if (data.user && !isLogin) {
      console.log(" before User data:", data.user);
      await addUserToDatabase(data.user);
      setSignStep(1);
      //closeDialog(); // Close the dialog on successful authentication
    } else {
      console.log("end User data:", data.user);
      closeDialog(); // Close the dialog on successful login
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
            email: user.email,
            first_name: firstName,
            last_name: lastName,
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
            company: companyName,
            role: agent === 0 ? "individual" : "realtor",
            is_admin: agent === 0 ? false : true,
          },
        ]);

      if (agent === 1 && !companyExists) {
        await addCompanyToDatabase(companyName, user.id);
      }
      const { data, error } = await supabase.auth.refreshSession();
      if (insertError) {
        console.error("Error inserting new user:", insertError.message);
        setErrorMessage("Failed to create new account! try again later.");
      }
    }
  };

  const addCompanyToDatabase = async (companyName: string, id: any) => {
    const { data: insertData, error: insertError } = await supabase
      .from("Companies")
      .insert([
        {
          name: companyName,
          owner_id: id,
          team: [id],
          tokens: 0,
          contact_information: {
            phone_number: "",
            address: "",
            city: "",
            state: "",
            zip_code: "",
          },
        },
      ]);
    if (insertError) {
      console.error("Error inserting new company:", insertError.message);
      setErrorMessage("Failed to create new company! try again later.");
    }
  };

  const handleRequestInvite = async () => {
    const { data: insertData, error: insertError } = await supabase
      .from("invites")
      .insert([
        {
          email: email,
          admin: adminEmail,
          first_name: firstName,
          last_name: lastName,
          status: "pending",
          updated_at: new Date(),
        },
      ]);

    if (insertError) {
      console.error("Error sending invites:", insertError.message);
      setErrorMessage("Failed to send an invite! try again later.");
    } else {
      const matchingCompany = companies.find(
        (c) => c.name.toLowerCase() === companyName.toLowerCase()
      );
      if (matchingCompany) {
        console.log("matchingCompany:", matchingCompany);

        const id = matchingCompany.owner_id;
        if (id) {
          console.log("id:", id);
          const { error: notificationError } = await supabase
            .from("notifications")
            .insert([
              {
                user_id: id,
                title: "Invitation Request",
                message: {
                  tag: "invite",
                  first_name: firstName,
                  last_name: lastName,
                  email: email,
                  message: `You have received a new invite request from ${email}.`,
                },
                is_read: false,
              },
            ]);
        }
      }
    }
    closeDialog();
    setCompanyExists(false);
    setCompanyName("");
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const getOwner = async (id: any) => {
    const { data, error } = await supabase
      .from("Users")
      .select("email")
      .eq("user_id", id)
      .single();
    if (error) {
      console.error("Error getting owner email:", error.message);
      setErrorMessage("Failed to get owner email! try again later.");
    }
    return data?.email;
  };

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string
  );

  const handleSubscribe = async (plan:any) => {
    console.log("plan:", plan,email);
    
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email, plan: plan}),
    });

    const { sessionId } = await res.json();
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  };

  const SubscriptionPlanBox = ({ title, price, features, priceFrequency, priceDetails, description,type,index }: any) => {
    return (
      <Box
        sx={{
          border: type.includes('popular') ?"1px solid #F2CC8F" : "1px solid #e4e4e4",
          borderRadius: "12px",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          justifyContent: "left",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="h6"
        >
          {title.en}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="h5"
        >
          {price}{priceFrequency.en}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="body1"
        >
          {priceDetails.en}
        </Typography>
        <Typography
          sx={{
            fontFamily: "Poppins",
            textAlign: "left",
          }}
          variant="body1"
        >
          {description.en}
        </Typography>
       
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {features.map((feature: any, index: any) => (
            <Typography key={index}>{feature.en}</Typography>
          ))}
        </Box>
        <Button
          sx={{
            borderRadius: "12px",
            height: "48px",
            width: "100%",
            backgroundColor: "#8771D1",
            color: "white",
          }}
          onClick={() => {
            handleSubscribe(index);
          }}
        >
          Select Plan
        </Button>
      </Box>
    );
  
  }

  useEffect(() => {
    if (companyExists) {
      const matchingCompany = companies.find(
        (c) => c.name.toLowerCase() === companyName.toLowerCase()
      );
      if (matchingCompany) {
        const id = matchingCompany.owner_id;
        if (id) {
          getOwner(id).then((adminEmail) => {
            setAdminEmail(adminEmail);
          });
        }
      }
    } else {
      setAdminEmail("");
    }
  }, [companies, companyExists, companyName, getOwner, setAdminEmail]);

  useEffect(() => {
    if (companyName === "") return;
    else if (companies.length === 0) return;
    else if (companyName !== "") {
      const exist = companies.some(
        (c) => c.name.toLowerCase() === companyName.toLowerCase()
      );
      setCompanyExists(exist);
    }
  }, [companyName, companies, setCompanyExists]);

  const sendResetPasswordEmail = async () => {
    if (!email || email === "" || !password || password === "") {
      setErrorMessage(
        locale === "es"
          ? "Por favor, rellene todos los campos"
          : "Please fill in all fields correctly"
      );
    } else {
      const { data, error } = await supabase.auth.updateUser({
        email: email,
        password: password,
        data: { hello: "world" },
      });

      if (error) {
        setErrorMessage("Failed to reset! try again later or contact support");
      } else {
        setErrorMessage(`Password reset`);
        setPasswordReset(false);
      }
    }
  };

  return (
    <Stack
      sx={{
        display: "flex",
        alignItems: "center",
        py: "1rem",
      }}
      spacing={3}
    >
      <img src="/images/CasaviLogoPurple.png" alt="logo" width="100" />
      {signStep === 0 && (
        <>
          <Typography
            sx={{
              fontFamily: "Poppins",
            }}
            variant="h5"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </Typography>
          <Divider
            sx={{
              width: "100%",
            }}
          />
          <Box
            sx={{
              display: isLogin ? "none" : "flex",
              gap: "1.4rem",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: ".4rem",
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  textAlign: "left",
                  width: "100%",
                  pl: "1rem",
                }}
              >
                {locale === "es"
                  ? "Selecciona tu tipo de cuenta"
                  : "Select your account type"}
              </Typography>
              <CustomTabs data={agents} value={agent} setValue={setAgent} />
            </Box>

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
                placeholder="First Name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <OutlinedInput
                //label="Last Name"
                placeholder="Last Name"
                type="text"
                value={lastName}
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
                placeholder="Company Name"
                type="text"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                }}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
            </Box>
          </Box>
          <OutlinedInput
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={{
              borderRadius: "12px",
            }}
          />
          {!companyExists && (
            <OutlinedInput
              placeholder="Password"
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
          )}

          <Box
            sx={{
              display: isLogin ? "" : "none",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                gap: "0.5rem",
                mt: "0.5rem",
              }}
            >
              <Typography
                mt={-1}
                ml={1}
                sx={{
                  cursor: "pointer",
                  textAlign: "left",
                }}
                onClick={() => setPasswordReset(true)}
              >
                Forgot your password?
              </Typography>
              <IconButton
                sx={{
                  ml: "auto",
                  mt: -1,
                  display: passwordReset ? "" : "none",
                }}
                aria-label="reset password"
                onClick={() => setPasswordReset(false)}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Box
              sx={{
                width: "100%",
                display: passwordReset ? "flex" : "none",
                flexDirection: "column",
                gap: ".4rem",
                textAlign: "center",
                border: "1px solid #8771D1",
                padding: ".5rem",
                borderRadius: "12px",
              }}
            >
              <OutlinedInput
                //label="Password"
                placeholder="New Password"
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
                sx={{ borderRadius: "12px" }}
              />
              <Button
                sx={{
                  borderRadius: "12px",
                  height: "48px",
                  width: "100%",
                  backgroundColor: "#8771D1",
                  color: "white",
                }}
                onClick={sendResetPasswordEmail}
              >
                Reset Password
              </Button>
            </Box>
          </Box>

          {errorMessage !== "" && (
            <Typography color="error" textAlign="center">
              {errorMessage}
            </Typography>
          )}

          {companyExists ? (
            <>
              <Typography textAlign="center">
                {locale === "es"
                  ? "La empresa ya existe, por favor, solicita una invitación al administrador."
                  : "Company already exists, please request an invitation to the admin."}
              </Typography>
              <Button
                sx={{
                  borderRadius: "12px",
                  height: "48px",
                  width: "100%",
                  backgroundColor: "#8771D1",
                  color: "white",
                }}
                onClick={handleRequestInvite}
              >
                {locale === "es" ? "Solicitar invitación" : "Request Invite"}
              </Button>
            </>
          ) : (
            <>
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
                {isLogin ? "Log In" : "Sign Up"}
              </Button>
              {!isLogin && agent === 1 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "0.5rem",
                    width: "100%",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      height: "5px",
                      width: "100%",
                      backgroundColor: "#8871d1a9",
                      borderRadius: "12px",
                    }}
                  />
                  <Box
                    sx={{
                      height: "5px",
                      width: "100%",
                      backgroundColor: "#e4e4e4",
                      borderRadius: "12px",
                    }}
                  />
                </Box>
              )}
            </>
          )}

          <Divider
            sx={{
              width: "100%",
            }}
          />
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <Typography variant="body2">
              {isLogin ? "Need an account? " : "Already have an account? "}
            </Typography>
            <Typography
              sx={{
                color: "#8771D1",
                cursor: "pointer",
                fontWeight: "bold",
              }}
              variant="body2"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrorMessage("");
              }}
            >
              {isLogin ? " Sign Up" : " Log In"}
            </Typography>
          </Box>
        </>
      )}
      {signStep === 1 && (
        <>
        <Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Poppins",
                textAlign: "center",
                mt: "2rem",
                mb: "1rem",
              }}
              variant="h5"
            >
              Subscription Plans
            </Typography>
            
            <Grid container spacing={3}>
              {pricing.map((plan,index:number) => (
                <Grid item xs={12} sm={6} md={6} key={index}>
                  <SubscriptionPlanBox
                    description={plan.description}
                    priceFrequency={plan.priceFrequency}
                    priceDetails={plan.priceDetails}
                    title={plan.title}
                    price={plan.price}
                    features={plan.features}
                    type={plan.type}
                    index={index}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
        {!isLogin && agent === 1 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "0.5rem",
              width: "100%",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                height: "5px",
                width: "100%",
                backgroundColor: "#e4e4e4",
                borderRadius: "12px",
              }}
            />
            <Box
              sx={{
                height: "5px",
                width: "100%",
                backgroundColor: "#8871d1a9",
                borderRadius: "12px",
              }}
            />
          </Box>
        )}
      </>
      )}
    </Stack>
  );
}

export default AuthModal;
