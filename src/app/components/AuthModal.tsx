/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Image from "next/image";
import supabase from "../../../lib/supabaseClient";
import Button from "@mui/joy/Button";
import {
  Divider,
  IconButton,
  InputAdornment,
  OutlinedInput,
  TextField,
  Typography,
} from "@mui/material";
import { useAuth, useUpdateUser } from "../contexts/AuthContext";
import Box from "@mui/joy/Box";
import { Stack } from "@mui/joy";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import CustomTabs from "./CustomTabs";
import { useRouter } from "next/router";

export const handleLogout = async ({ closeDialog }: any) => {
  //const router = useRouter();
  const { error } = await supabase.auth.signOut();
  if (!error) {
    //setUser(null);  // Clear user context on successful logout
    closeDialog();
  } else {
    alert("Logout failed: " + error.message);
  }
};

function AuthModal({ closeDialog, logType }: any) {
  //const { user }: any = useAuth();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agent, setAgent] = useState(0);
  const [isLogin, setIsLogin] = useState(logType);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    setErrorMessage("");
    //const updateUser = useUpdateUser();
    console.log("email:", email, "password:", password, "isLogin:", isLogin);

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
      closeDialog(); // Close the dialog on successful authentication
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
            role: agent === 0 ? "individual" : "realtor",
          },
        ]);
      const { data, error } = await supabase.auth.refreshSession();
      if (insertError) {
        console.error("Error inserting new user:", insertError.message);
        setErrorMessage("Failed to create new account! try again later.");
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

      {!isLogin && (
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
      )}
      {!isLogin && (
        <>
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
          {agent === 1 && <OutlinedInput
            placeholder="Company Name"
            type="text"
            value={lastName}
            onChange={(e) => setCompanyName(e.target.value)}
            fullWidth
            sx={{
              borderRadius: "12px",
            }}
          />}
        </>
      )}
      <OutlinedInput
        //label="Email"
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        sx={{
          borderRadius: "12px",
        }}
      />
      <OutlinedInput
        //label="Password"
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
        sx={{ borderRadius: "12px" }}
      />
      {errorMessage && (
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
        {isLogin ? "Log In" : "Sign Up"}
      </Button>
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
    </Stack>
  );
}

export default AuthModal;
