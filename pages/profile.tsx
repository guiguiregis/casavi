import React, { useEffect, useState } from "react";
import "../src/app/globals.css";
import Box from "@mui/joy/Box";
import {
  Avatar,
  Button,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/router";
import { useAuth } from "@/app/contexts/AuthContext";
import { tables } from "@/app/utils/data";
import supabase from "lib/supabaseClient";
import { deepOrange, deepPurple } from "@mui/material/colors";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import IconComponent from "@/app/components/IconComponent";
import DeleteIcon from "@mui/icons-material/Delete";
import { v4 as uuidv4 } from "uuid";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import {
  LayoutPageProps,
  ProfileLayoutPageProps,
} from "@/app/utils/interfaces";
import { profilePageLayoutQuery } from "helpers/queries/profileLayoutQuery";

interface HomePageProps {
  layout: LayoutPageProps;
  profileLayout: ProfileLayoutPageProps;
}

const ProfilePage = ({ layout, profileLayout }: HomePageProps) => {
  const router = useRouter();
  const { locale } = router;
  const {
    userProfile,
    profile,
    updateUser,
    setLoadingProfile,
    loadingProfile,
  }: any = useAuth();

  const [formData, setFormData] = useState({
    firstName: profile?.first_name || "",
    lastName: profile?.last_name || "",
    //email: profile?.email || "",
    phoneNumber: profile?.contact_information?.phone_number || "",
    address: profile?.contact_information?.address || "",
    city: profile?.contact_information?.city || "",
    state: profile?.contact_information?.state || "",
    zipCode: profile?.contact_information?.zip_code || "",
    avatarUrl: profile?.avatar || "",
    socials: {
      twitter: profile?.socials?.twitter || "",
      facebook: profile?.socials?.facebook || "",
      linkedin: profile?.socials?.linkedin || "",
      instagram: profile?.socials?.instagram || "",
    },
  });

  const [authFormData, setAuthFormData] = useState({
    email: profile?.email || "",
    newPassword: "",
    confirmPassword: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [emailUpdated, setEmailUpdated] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    if (!userProfile && !loadingProfile) {
      router.push("/"); // Redirect to home if user is not logged in
    } else {
      setFormData({
        firstName: profile?.first_name || "",
        lastName: profile?.last_name || "",
        //email: profile?.email || "",
        phoneNumber: profile?.contact_information?.phone_number || "",
        address: profile?.contact_information?.address || "",
        city: profile?.contact_information?.city || "",
        state: profile?.contact_information?.state || "",
        zipCode: profile?.contact_information?.zip_code || "",
        avatarUrl: profile?.avatar || "",
        socials: {
          twitter: profile?.socials?.twitter || "",
          facebook: profile?.socials?.facebook || "",
          linkedin: profile?.socials?.linkedin || "",
          instagram: profile?.socials?.instagram || "",
        },
      });

      setAuthFormData({
        email: profile?.email || "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  }, [
    userProfile,
    router,
    loadingProfile,
    profile?.first_name,
    profile?.last_name,
    profile?.contact_information?.phone_number,
    profile?.avatar,
    profile?.socials?.twitter,
    profile?.socials?.facebook,
    profile?.socials?.linkedin,
    profile?.socials?.instagram,
    profile?.contact_information?.address,
    profile?.contact_information?.city,
    profile?.contact_information?.state,
    profile?.contact_information?.zip_code,
    profile?.email,
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      socials: {
        ...formData.socials,
        [name]: value,
      },
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      // Preview the new avatar immediately
      const objectUrl = URL.createObjectURL(e.target.files[0]);
      setFormData({
        ...formData,
        avatarUrl: objectUrl,
      });
    }
  };

  const handleDeleteAvatar = () => {
    setFormData({
      ...formData,
      avatarUrl: "", // Remove the current avatar URL
    });
    setSelectedFile(null); // Clear the selected file if any
  };

  const handleAuthInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuthFormData({
      ...authFormData,
      [e.target.name]: e.target.value,
    });
  };

  const generateRandomFileName = (file: File): string => {
    const extension = file.name.split(".").pop(); // Extract the file extension
    return `${uuidv4()}.${extension}`; // Combine UUID and extension
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingProfile(true);

    let avatarUrl = formData.avatarUrl;

    if (selectedFile) {
      setUploading(true);
      const newFileName = generateRandomFileName(selectedFile);
      // const fileExt = selectedFile.name.split(".").pop();
      // const fileName = `${userProfile.id}.${fileExt}`;
      // const filePath = `${fileName}`;

      const { data, error: uploadError } = await supabase.storage
        .from(`${tables.avatars}`) // Ensure this is your storage bucket name
        .upload(newFileName, selectedFile, {
          upsert: false,
          cacheControl: "3600",
        });

      if (uploadError) {
        console.error("Error uploading image:", uploadError);
        // Handle upload error
      } else {
        const { data: publicUrl } = supabase.storage
          .from(`${tables.avatars}`)
          .getPublicUrl(data.path);
        avatarUrl = publicUrl.publicUrl;
      }
      setUploading(false);
    }

    const updatedProfile = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      avatar: avatarUrl,
      contact_information: {
        phone_number: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zipCode,
      },
      socials: formData.socials,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from(`${tables.users}`) // Adjust to your Supabase table name
      .update({ ...updatedProfile })
      .eq("user_id", profile.user_id);

    if (error) {
      console.error("Error updating profile:", error);
      // Handle error (e.g., show notification)
    } else {
      //updateUser(data![0]); // Update the context with the new user data
      // Handle success (e.g., show success notification)
    }

    setLoadingProfile(false);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingProfile(true);

    // Update email if it's changed
    //if (authFormData.email !== formData.email) {
    const { error: emailError } = await supabase.auth.updateUser({
      email: authFormData.email,
    });

    if (emailError) {
      console.error("Error updating email:", emailError);
    } else {
      setEmailUpdated(true);
    }

    const updatedProfile = {
      email: authFormData.email,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from(`${tables.users}`) // Adjust to your Supabase table name
      .update({ ...updatedProfile })
      .eq("user_id", profile.user_id);

    if (error) {
      console.error("Error updating profile:", error);
      // Handle error (e.g., show notification)
    } else {
      //updateUser(data![0]); // Update the context with the new user data
      // Handle success (e.g., show success notification)
    }
    //}

    // Update password if it's provided and matches confirmation
    if (
      authFormData.newPassword &&
      authFormData.newPassword === authFormData.confirmPassword
    ) {
      const { error: passwordError } = await supabase.auth.updateUser({
        password: authFormData.newPassword,
      });

      if (passwordError) {
        console.error("Error updating password:", passwordError);
      } else {
        setPasswordUpdated(true);
      }
    }

    setLoadingProfile(false);
  };

  if (loadingProfile || uploading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ marginTop: "90px", textAlign: "center" }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container
      maxWidth="xl"
      sx={{
        paddingTop: "120px",
      }}
    >
      <Box>
        <Typography
          sx={{
            fontFamily: "Poppins",
            fontWeight: "medium",
            fontSize: "24px",
            color: "#2d2d2d",
          }}
        >
          {profileLayout?.profile_title[locale as string]}
        </Typography>
      </Box>
      <Box
        sx={{
          marginTop: "20px",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          fontFamily: "Poppins",
          gap: "20px",
        }}
      >
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              maxWidth: "545px",
              mb: 8,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 4,
                mt: 2,
              }}
            >
              {profile && (
                <Avatar
                  src={formData.avatarUrl}
                  alt={`${profile.first_name} ${profile.last_name}`}
                  sx={{
                    width: 80,
                    height: 80,
                    marginRight: 2,
                    bgcolor: deepPurple[500],
                  }}
                />
              )}
              <Box>
                <Button
                  component="label"
                  sx={{
                    borderRadius: "12px",
                    backgroundColor: "#8771D1",
                    color: "#fff",
                    padding: "8px",
                    textTransform: "none",
                    fontSize: "16px",
                    fontFamily: "Poppins",
                    "&:hover": {
                      backgroundColor: "#594698",
                    },
                  }}
                >
                  {profileLayout?.change_picture_button_text[locale as string]}
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Button>
                {/* {formData.avatarUrl && (
                  <IconButton
                    onClick={handleDeleteAvatar}
                    sx={{ color: "red" }}
                  >
                    <DeleteIcon />
                  </IconButton>
                )} */}
              </Box>
            </Box>
            <TextField
              fullWidth
              //label="First Name"
              placeholder={profileLayout?.first_name_title[locale as string]}
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              //label="Last Name"
              placeholder={profileLayout?.last_name_title[locale as string]}
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            {/* <TextField
              fullWidth
              //label="Email"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            /> */}
            <TextField
              fullWidth
              //label="Phone Number"
              placeholder={profileLayout?.phone_number_title[locale as string]}
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              //label="Address"
              placeholder={profileLayout?.adress_title[locale as string]}
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              //label="City"
              placeholder={profileLayout?.city_title[locale as string]}
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              //label="State"
              placeholder={profileLayout?.state_title[locale as string]}
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              //label="Zip Code"
              placeholder={profileLayout?.zip_title[locale as string]}
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
              sx={{
                marginBottom: 4,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            {/* Socials Section */}
            <Box sx={{ marginTop: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  marginBottom: 2,
                  fontFamily: "Poppins",
                  fontSize: "20px",
                  color: "#6C7077",
                }}
              >
                {profileLayout?.socials.title[locale as string]}
              </Typography>
              <TextField
                fullWidth
                //label="X"
                name="twitter"
                value={formData.socials.twitter}
                onChange={handleSocialChange}
                sx={{
                  marginBottom: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    color: "#6C7077",
                    "&:hover fieldset": {
                      borderColor: "#8771D1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#8771D1",
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <IconComponent
                        src="/images/logo-blue.png"
                        alt="Discover"
                        width={16}
                        height={16}
                      />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                //label="Facebook"
                name="facebook"
                value={formData.socials.facebook}
                onChange={handleSocialChange}
                sx={{
                  marginBottom: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    color: "#6C7077",
                    "&:hover fieldset": {
                      borderColor: "#8771D1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#8771D1",
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FacebookIcon
                        sx={{
                          color: "#8771D1",
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                //label="LinkedIn"
                name="linkedin"
                value={formData.socials.linkedin}
                onChange={handleSocialChange}
                sx={{
                  marginBottom: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    color: "#6C7077",
                    "&:hover fieldset": {
                      borderColor: "#8771D1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#8771D1",
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LinkedInIcon
                        sx={{
                          color: "#8771D1",
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                //label="Instagram"
                name="instagram"
                value={formData.socials.instagram}
                onChange={handleSocialChange}
                sx={{
                  marginBottom: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    color: "#6C7077",
                    "&:hover fieldset": {
                      borderColor: "#8771D1",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#8771D1",
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <InstagramIcon
                        sx={{
                          color: "#8771D1",
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            <Button
              type="submit"
              sx={{
                borderRadius: "12px",
                //border: "1px solid #8771D1",
                backgroundColor: "#8771D1",
                color: "#fff",
                width: "100%",
                padding: "12px",
                textTransform: "none",
                fontSize: "16px",
                fontFamily: "Poppins",
                "&:hover": {
                  backgroundColor: "#594698",
                },
              }}
            >
              {profileLayout?.update_button_text[locale as string]}
            </Button>
          </Box>
        </form>

        {/* Authentication Form */}
        <form onSubmit={handleAuthSubmit}>
          <Box sx={{ maxWidth: "545px", marginTop: "40px" }}>
            <Typography
              variant="h6"
              sx={{
                marginBottom: 2,
                fontFamily: "Poppins",
                fontSize: "20px",
                color: "#6C7077",
              }}
            >
              {profileLayout?.password_title[locale as string]}
            </Typography>
            <TextField
              fullWidth
              placeholder="New Email"
              name="email"
              value={authFormData.email}
              onChange={handleAuthInputChange}
              required
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              placeholder={profileLayout?.new_password_title[locale as string]}
              name="newPassword"
              type="password"
              value={authFormData.newPassword}
              onChange={handleAuthInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <TextField
              fullWidth
              placeholder={
                profileLayout?.confirm_password_title[locale as string]
              }
              name="confirmPassword"
              type="password"
              value={authFormData.confirmPassword}
              onChange={handleAuthInputChange}
              sx={{
                marginBottom: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  fontFamily: "Poppins",
                  fontSize: "16px",
                  color: "#6C7077",
                  "&:hover fieldset": {
                    borderColor: "#8771D1",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#8771D1",
                  },
                },
              }}
            />
            <Button
              type="submit"
              sx={{
                borderRadius: "12px",
                backgroundColor: "#8771D1",
                color: "#fff",
                width: "100%",
                padding: "12px",
                textTransform: "none",
                fontSize: "16px",
                fontFamily: "Poppins",
                "&:hover": {
                  backgroundColor: "#594698",
                },
              }}
            >
              {profileLayout?.password_button_text[locale as string]}
            </Button>
            {emailUpdated && (
              <Typography
                variant="body2"
                sx={{
                  marginTop: 2,
                  color: "green",
                  fontFamily: "Poppins",
                }}
              >
                Email updated successfully!
              </Typography>
            )}
            {passwordUpdated && (
              <Typography
                variant="body2"
                sx={{
                  marginTop: 2,
                  color: "green",
                  fontFamily: "Poppins",
                }}
              >
                Password updated successfully!
              </Typography>
            )}
          </Box>
        </form>
      </Box>
    </Container>
  );
};

export async function getStaticProps() {
  const data = await client.fetch(pageLayoutQuery);
  const profileData = await client.fetch(profilePageLayoutQuery);
  //console.log("look",data);

  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
      profileLayout: profileData[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
}

export default ProfilePage;
