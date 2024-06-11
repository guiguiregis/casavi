/* eslint-disable @next/next/no-img-element */
import { use, useEffect, useState } from "react";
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
import { Link, Stack } from "@mui/joy";
import { VisibilityOff, Visibility, Close } from "@mui/icons-material";
import CustomTabs from "./CustomTabs";
import { useRouter } from "next/router";
import useCompany from "../contexts/useCompany";
import { UserProfile } from "../utils/interfaces";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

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

function AuthModal({
  closeDialog,
  logType,
}: any) {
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

  const generateMailToLink = (adminEmail:any) => {
    if (
      email !== "" &&
      firstName !== "" &&
      lastName !== "" &&
      companyName !== ""
    ) {
      const subject =
        locale === "es"
          ? encodeURIComponent(`Invitación a Casavi-${companyName}`)
          : encodeURIComponent(`Invitation to Casavi-${companyName}`);

      const body =
        locale === "es"
          ? encodeURIComponent(`Hola, me gustaría unirme a tu empresa '${companyName}' en Casavi, con ${email}.\n\nBest regards,\n${firstName} ${lastName},\n`)
          : encodeURIComponent(`Hello, I would like to join your company '${companyName}' on Casavi with this adress ${email}.\n\nBest regards,\n${firstName} ${lastName},\n`);

     
      return `mailto:${adminEmail}?subject=${subject}&body=${body}`;
    } else {
      
      setErrorMessage(
        locale === "es"
          ? "Por favor, rellene todos los campos"
          : "Please fill in all fields correctly"
      );

      return "";
    }
  };

  const handleRequestInvite = () => {
    const mailtoLink = generateMailToLink(adminEmail);
    if(mailtoLink !== ""){
      closeDialog();
      setCompanyExists(false);
      setCompanyName("");
      window.location.href = mailtoLink;
    }
      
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

  useEffect(() => {
    if (companyExists) {
      const matchingCompany = companies.find((c) => c.name.toLowerCase() === companyName.toLowerCase());
      if (matchingCompany) {
        const id = matchingCompany.owner_id;
        if (id) {
          getOwner(id).then((adminEmail) => {
            setAdminEmail(adminEmail);
          });
        }
      }
    } else {
      setAdminEmail('');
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
      //let { data, error } = await supabase.auth.resetPasswordForEmail(email);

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
        sx={{ borderRadius: "12px", display: passwordReset ? "none" : "" }}
      />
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
            sx={{ ml: "auto", mt: -1, display: passwordReset ? "" : "none" }}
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
            onClick={() =>handleRequestInvite()}
          >
            {locale === "es" ? "Solicitar invitación" : "Request Invite"}
          </Button>
        </>
      ) : (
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
      )}

      {/* <Link
          sx={{
            display: companyExists ? "flex" : "none",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "12px",
            height: "48px",
            width: "100%",
            backgroundColor: "#8771D1",
            color: "white",
          }}
          href={generateMailToLink(adminEmail)}
        >
          {locale === "es" ? "Solicitar invitación" : "Request Invite"}
        </Link> */}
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
