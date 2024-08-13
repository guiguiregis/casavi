/* eslint-disable @next/next/no-img-element */
import {
  Box,
  //Button,
  Card,
  CardContent,
  Chip,
  DialogContent,
  Modal,
  ModalDialog,
  Textarea,
} from "@mui/joy";
import {
  Autocomplete,
  FormControlLabel,
  InputLabel,
  RadioGroup,
  Radio,
  FormControl,
  TextareaAutosize,
  TextField,
  Typography,
  FormLabel,
  IconButton,
  Button,
  Select,
  OutlinedInput,
  MenuItem,
  InputAdornment,
  CircularProgress,
  Switch,
  SwitchProps,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { v4 as uuidv4 } from "uuid"; // If you're using the uuid library
import supabase from "../../../lib/supabaseClient";
import React, { useEffect, useRef, useState } from "react";
import { Company, Property, UserProfile } from "../utils/interfaces";
import ClearIcon from "@mui/icons-material/Clear";
import AutoCompleteInput from "./AutoCompleteInput";
import { useRouter } from "next/router";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import StripeSubscriptionView from "./StripeSubscriptionView";
import { tables } from "../utils/data";

interface AddPropertyModalProps {
  onClose: () => void;
  open: boolean;
  filters: any[];
  companies: Company[];
  user: any;
}

const propertyTypes = [
  { label: "House", value: "house" },
  { label: "Apartment", value: "Apartement" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const AddPropertyModal: React.FC<AddPropertyModalProps> = ({
  onClose,
  open,
  filters,
  companies,
  user,
}) => {
  const [propertyData, setPropertyData] = useState({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const submitRef = useRef<HTMLButtonElement | null>(null);
  const [type, setType] = useState("");
  const [value, setValue] = useState("");
  const [state, setState] = useState("");
  const [size, setSize] = useState(0);
  const [price, setPrice] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });
  const [geolocation, setGeolocation] = useState({
    lat: 18.483402,
    lng: -69.929611,
  });
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [status, setStatus] = useState("");
  const [rentalOptions, setRentalOptions] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [currency, setCurrency] = useState("USD");
  const [amenities, setAmenities] = React.useState([
    "Free Parking",
    "Home security",
    "Gym",
    "Pool",
    "24 Hour Security",
    "Access Control",
  ]);
  const [realtor, setRealtor] = useState("");
  const [customAmenity, setCustomAmenity] = React.useState("");
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<File | null>(null);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number | null>(
    null
  );
  const [isMediaModalOpen, setIsMediaModalOpen] = useState<boolean>(false);
  const [company, setCompny] = useState<Company>();
  const [realtors, setRealtors] = useState<UserProfile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [errorVid, setErrorVid] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDraft, setIsDraft] = useState(false);
  let { locale } = useRouter();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "title") {
      console.log("title", value);

      setTitle(value);
    }
    if (name === "description") {
      setDescription(value);
    }
    if (name === "size") {
      setSize(parseInt(value));
    }
    if (name === "price") {
      setPrice(parseInt(value));
    }
  };

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.name === "type") {
      setValue((prevStatus) =>
        prevStatus === event.target.value ? "" : event.target.value
      );
    }
    if (event.target.name === "status") {
      setStatus(event.target.value);
    }
    if (event.target.name === "state") {
      setState(event.target.value);
    }
    if (event.target.name === "rentalOptions") {
      setRentalOptions(event.target.value);
    }
    if (event.target.name === "bedrooms") {
      setBedrooms(parseInt(event.target.value));
    }

    if (event.target.name === "bathrooms") {
      setBathrooms(parseInt(event.target.value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);

      let media: { link: string; featured: boolean }[] = [];

      try {
        // Upload mediaFiles list to supabase storage with new names
        await Promise.all(
          mediaFiles.map(async (file) => {
            const newFileName = generateRandomFileName(file); // Generate the new file name
            const { error: propertyError, data: storageData } =
              await supabase.storage
                .from("properties")
                .upload(newFileName, file, {
                  cacheControl: "3600",
                  upsert: false,
                });
            if (propertyError) {
              console.error("Error uploading file: ", propertyError);
              alert(
                "Error uploading Media files. Please try again or contact support"
              );
              throw propertyError; // Throw error to skip further processing
            } else {
              console.log("storageData", storageData.path);
              // Retrieve the public URL for the uploaded file
              const { data: publicUrlData } = supabase.storage
                .from("properties")
                .getPublicUrl(storageData.path);

              if (publicUrlData) {
                console.log("Public URL:", publicUrlData.publicUrl);
                media.push({
                  link: publicUrlData.publicUrl,
                  featured: media.length === 0,
                });
              } else {
                console.error("Error getting public URL");
              }
            }
          })
        );

        // If all uploads succeed, set the property data
        const data = {
          title,
          description,
          type: [value],
          status,
          rental_option: rentalOptions,
          price: [price],
          size,
          bedrooms,
          bathrooms,
          address,
          geolocation,
          owner_id: realtor,
          amenities: selectedAmenities,
          images: media,
          sold: false,
          date_sold: null,
          state,
          draft: isDraft,
          created_at: new Date(),
          updated_at: new Date(),
          parking: false,
        };
        setPropertyData(data);
        console.log("Property Data", data);
        //upload the property data to the database
        const { error: propertyError } = await supabase
          .from(`${tables.properties}`)
          .insert([data]);
        if (propertyError) {
          console.error("Error inserting property:", propertyError);
          alert(
            "Error inserting property. Please try again or contact support"
          );
          throw propertyError; // Throw error to skip further processing
        }
        // Update the company tokens
        const { data: companyData, error: companyError } = await supabase
          .from("Companies")
          .update({ tokens: company!.tokens - 1 })
          .eq("id", company!.id);
        if (companyError) {
          console.error("Error updating company:", companyError);
          alert("Error updating company. Please try again or contact support");
          throw companyError; // Throw error to skip further processing
        }
      } catch (error) {
        console.error("Submission failed:", error);
      } finally {
        setIsLoading(false); // Set loading to false after the submission is complete
        onClose();
      }
    } else {
      alert("Please fill in all required fields.");
    }
  };

  const handleReview = () => {
    if (validateForm()) {
      const media: { link: string; featured: boolean }[] = mediaFiles.map(
        (file, index) => {
          return {
            link: URL.createObjectURL(file),
            featured: index === 0,
          };
        }
      );

      const data = {
        title,
        description,
        type: [value],
        status,
        state,
        rental_option: rentalOptions,
        price: [price],
        size,
        bedrooms,
        bathrooms,
        address,
        geolocation,
        owner_id: realtor,
        amenities: selectedAmenities,
        images: media,
        sold: false,
        user,
      };

      //setPropertyData(data);
      const newTabUrl = `/review?data=${encodeURIComponent(
        JSON.stringify(data)
      )}`;
      window.open(newTabUrl, "_blank");
      //onClose();
    } else {
      //   console.log(
      //     title,
      //     description,
      //     value,
      //     status,
      //     state,
      //     currency,
      //     price,
      //     size,
      //     bedrooms,
      //     bathrooms,
      //     realtor,
      //     selectedAmenities,
      //     mediaFiles
      //   );

      alert("Please fill in all required fields.");
    }
  };

  const handleRealtorChange = (event: any) => {
    setRealtor(event.target.value);
  };

  const handleAmenityChange = (event: any) => {
    const {
      target: { value },
    } = event;
    setSelectedAmenities(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
  };

  const handleCustomAmenityChange = (event: any) => {
    setCustomAmenity(event.target.value);
  };

  const addCustomAmenity = () => {
    if (customAmenity && !amenities.includes(customAmenity)) {
      setAmenities([...amenities, customAmenity]);
      setSelectedAmenities([...selectedAmenities, customAmenity]);
      setCustomAmenity("");
    }
  };

  const validateForm = () => {
    const requiredFields = [
      title,
      description,
      value, // Property Type
      address,
      geolocation,
      status,
      state,
      currency,
      price,
      selectedAmenities.length > 0,
      mediaFiles.length > 0,
    ];

    // Include rentalOptions in the check only if status is "For Rent"
    if (status === "For Rent") {
      requiredFields.push(rentalOptions);
    }

    // Check if all required fields have a value
    return requiredFields.every(
      (field) => field !== "" && field !== null && field !== undefined
    );
  };

  const VALID_EXTENSIONS = ["png", "jpeg", "jpg", "mp4", "webm", "ogg"];
  const MAX_FILENAME_LENGTH = 100; // Example max length
  const VALID_FILENAME_REGEX = /^[a-zA-Z0-9_-]+$/;

  const isValidFileName = (fileName: any) => {
    const [name, extension] = fileName.split(".").slice(-2);
    const isValidExtension = VALID_EXTENSIONS.includes(extension.toLowerCase());
    const isValidName = VALID_FILENAME_REGEX.test(name);
    const isWithinLengthLimit = name.length <= MAX_FILENAME_LENGTH;

    return isValidExtension && isValidName && isWithinLengthLimit;
  };

  // Helper function to generate a random file name
  const generateRandomFileName = (file: File): string => {
    const extension = file.name.split(".").pop(); // Extract the file extension
    return `${uuidv4()}.${extension}`; // Combine UUID and extension
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setError(null); // Clear previous error message

      const newFiles = Array.from(e.target.files).filter((file) => {
        // const isValid = isValidFileName(file.name);
        // if (!isValid) {
        //   setError(`Invalid file name: ${file.name}`);
        //   return false;
        // }
        return true;
      });

      if (newFiles.length === 0) return;

      // Separate existing images and videos
      const currentImages = mediaFiles.filter((file) =>
        file.type.startsWith("image/")
      );
      const currentVideos = mediaFiles.filter((file) =>
        file.type.startsWith("video/")
      );

      // Separate new images and videos
      const newImages = newFiles.filter((file) =>
        file.type.startsWith("image/")
      );
      const newVideos = newFiles.filter((file) =>
        file.type.startsWith("video/")
      );

      // Check limits
      if (currentImages.length + newImages.length > 10) {
        setError("You can only upload up to 10 images.");
        return;
      }
      if (currentVideos.length + newVideos.length > 1) {
        setError("You can only upload 1 video.");
        return;
      }

      // Update media files state if validation passes
      setMediaFiles((prevFiles) => [...prevFiles, ...newFiles]);
      setError(null);
    }
  };

  const handleMediaClick = (index: number) => {
    setSelectedMediaIndex(index);
    setIsMediaModalOpen(true);
  };

  const handleMediaClose = () => {
    setIsMediaModalOpen(false);
    setSelectedMedia(null);
  };

  const handleMediaDelete = (index: number) => {
    const newMediaFiles = mediaFiles.filter((_, i) => i !== index);
    setMediaFiles(newMediaFiles);
    // setPropertyData((prevData) => ({
    //   ...prevData,
    //   media: newMediaFiles,
    // }));
  };

  const showPreviousMedia = () => {
    if (selectedMediaIndex !== null && selectedMediaIndex > 0) {
      setSelectedMediaIndex(selectedMediaIndex - 1);
    }
  };

  const showNextMedia = () => {
    if (
      selectedMediaIndex !== null &&
      selectedMediaIndex < mediaFiles.length - 1
    ) {
      setSelectedMediaIndex(selectedMediaIndex + 1);
    }
  };

  const handleCurrencyChange = (event: any) => {
    setCurrency(event.target.value as string);
  };

  const handleDraftChange = (event: any) => {
    setIsDraft(event.target.checked);
  };

  const IOSSwitch = styled((props: SwitchProps) => (
    <Switch
      focusVisibleClassName=".Mui-focusVisible"
      disableRipple
      {...props}
    />
  ))(({ theme }) => ({
    width: 42,
    height: 26,
    padding: 0,
    "& .MuiSwitch-switchBase": {
      padding: 0,
      margin: 2,
      transitionDuration: "300ms",
      "&.Mui-checked": {
        transform: "translateX(16px)",
        color: "#fff",
        "& + .MuiSwitch-track": {
          backgroundColor: "#7b6cd8",
          opacity: 1,
          border: 0,
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.5,
        },
      },
      "&.Mui-focusVisible .MuiSwitch-thumb": {
        color: "#33cf4d",
        border: "6px solid #fff",
      },
      "&.Mui-disabled .MuiSwitch-thumb": {
        color:
          theme.palette.mode === "light"
            ? theme.palette.grey[100]
            : theme.palette.grey[600],
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: theme.palette.mode === "light" ? 0.7 : 0.3,
      },
    },
    "& .MuiSwitch-thumb": {
      boxSizing: "border-box",
      width: 22,
      height: 22,
    },
    "& .MuiSwitch-track": {
      borderRadius: 26 / 2,
      backgroundColor: theme.palette.mode === "light" ? "#E9E9EA" : "#39393D",
      opacity: 1,
      transition: theme.transitions.create(["background-color"], {
        duration: 500,
      }),
    },
  }));

  useEffect(() => {
    const fetchRealtors = async () => {
      const companyRealtors = companies.filter((company) =>
        company.team.includes(user.user_id)
      )[0].team;
      setCompny(
        companies.filter((company) => company.team.includes(user.user_id))[0]
      );
      //get the list of users from the company team
      const { data: users, error } = await supabase
        .from("Users")
        .select("*")
        .in("user_id", companyRealtors);
      if (error) {
        console.error("Error fetching realtors:", error);
      } else {
        setRealtors(users);
      }
    };

    fetchRealtors();
  }, [companies, user]);

  return (
    <>
      <Modal
        open={open}
        sx={{
          zIndex: 11000,
          overflow: "scroll",
          // margin: "1rem",
          // borderRadius: "1rem",
        }}
        onClose={() => {
          setPropertyData({});
          setImages([]);
          setVideos([]);
          setMediaFiles([]);
          setSelectedMedia(null);
          setSelectedMediaIndex(null);
          setError(null);
          setErrorVid(null);
          setType("");
          setValue("");
          setSize(0);
          setPrice(0);
          setTitle("");
          setDescription("");
          setAddress({
            street: "",
            city: "",
            state: "",
            zip: "",
            country: "",
          });
          setBedrooms(0);
          setBathrooms(0);
          setStatus("");
          setRentalOptions("");
          setSelectedAmenities([]);
          setAmenities([
            "Free Parking",
            "Home security",
            "Gym",
            "Pool",
            "24 Hour Security",
            "Access Control",
          ]);
          setCustomAmenity("");
          setCurrency("USD");
          setRealtor("");
          setState("");
          setGeolocation({
            lat: 18.483402,
            lng: -69.929611,
          });
          onClose();
        }}
      >
        {user.subscription.status === "active" ? (
          company! && company.tokens > 0 ? (
            <ModalDialog size="lg" title="Add Property">
              <DialogContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  paddingRight: ".5rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    width: "100%",
                  }}
                >
                  <Box
                    onClick={onClose}
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: ".5rem",
                      alignItems: "center",
                      pointer: "cursor",
                    }}
                  >
                    <IconButton
                      sx={{
                        ":hover": {
                          backgroundColor: "transparent",
                        },
                      }}
                    >
                      <ArrowBackIosNewIcon />
                    </IconButton>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        textAlign: "left",
                        fontSize: "16px",
                        fontWeight: "medium",
                      }}
                      variant="h5"
                    >
                      Back
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "left",
                      fontSize: "10px",
                      fontWeight: "regular",
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "34px",
                        fontWeight: "medium",
                        color: "#a8f31e",
                      }}
                    >
                      {company?.tokens}
                    </Typography>
                    tokens
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    textAlign: "left",
                    fontSize: "25px",
                    fontWeight: "medium",
                  }}
                  variant="h5"
                >
                  Add a New property
                </Typography>

                <form onSubmit={handleSubmit}>
                  <FormControl
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "2rem",
                      width: "100%",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Property Name
                        </FormLabel>
                        <IconButton
                          onClick={() => setTitle("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-title"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <TextField
                        fullWidth
                        //label="Property Name"
                        name="title"
                        value={title}
                        onChange={handleInputChange}
                        required
                        
                      />
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Location
                        </FormLabel>
                        <IconButton
                          onClick={() => {
                            setAddress({
                              street: "",
                              city: "",
                              state: "",
                              zip: "",
                              country: "",
                            });
                            setGeolocation({
                              lat: 18.483402,
                              lng: -69.929611,
                            });
                          }}
                          sx={{ color: "gray" }}
                          aria-label="clear-price"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <AutoCompleteInput
                        setAddress={setAddress}
                        geolocation={geolocation}
                        setGeolocation={setGeolocation}
                      />
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Description
                        </FormLabel>
                        <IconButton
                          onClick={() => setDescription("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-description"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <TextareaAutosize
                        //label="Description"
                        name="description"
                        value={description}
                        placeholder="Write Text"
                        onChange={handleInputChange}
                        required
                        minRows={8}
                        style={{
                          width: "100%",
                          paddingTop: ".5rem",
                          paddingLeft: ".5rem",
                          paddingRight: ".5rem",
                          paddingBottom: ".5rem",
                          borderRadius: "0.5rem",
                          border: "1px solid #ccc",
                          fontFamily: "Poppins",
                        }}
                      ></TextareaAutosize>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Property Type
                        </FormLabel>
                        <IconButton
                          onClick={() => setValue("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-type"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>
                      <RadioGroup
                        row
                        name="type"
                        value={value}
                        onChange={handleRadioChange}
                        aria-required
                      >
                        {filters.map((filter, index) => (
                          <FormControlLabel
                            key={index}
                            value={filter.id}
                            labelPlacement="top"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(value === filter.id && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                }}
                              >
                                <CardContent
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  {filter.icon}
                                  <Typography>
                                    {
                                      (locale = "en"
                                        ? filter.text.en
                                        : filter.text.es)
                                    }
                                  </Typography>
                                </CardContent>
                                <Radio
                                  disableRipple
                                  checked={value === filter.id}
                                  value={filter.id}
                                  sx={{ mt: -2, display: "none" }}
                                />
                              </Card>
                            }
                            label=""
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Property Selling Status
                        </FormLabel>
                        <IconButton
                          onClick={() => setStatus("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-price"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>
                      <RadioGroup
                        name="status"
                        value={status}
                        onChange={handleRadioChange}
                        row
                      >
                        {[
                          {
                            name: "For Sale",
                            icon: <HomeRoundedIcon />,
                          },
                          {
                            name: "For Rent",
                            icon: <ApartmentRoundedIcon />,
                          },
                        ].map((item, index) => (
                          <FormControlLabel
                            key={index}
                            value={item.name}
                            labelPlacement="end"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(status === item.name && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                }}
                              >
                                <CardContent
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <Typography>{item.name}</Typography>
                                </CardContent>
                                <Radio
                                  disableRipple
                                  checked={status === item.name}
                                  value={item.name}
                                  sx={{ mt: -2, display: "none" }}
                                />
                              </Card>
                            }
                            label=""
                          />
                        ))}
                      </RadioGroup>
                      {status === "For Rent" && (
                        <>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "1rem",
                              width: "100%",
                            }}
                          >
                            <FormLabel
                              required
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: "24px",
                                fontWeight: "medium",
                              }}
                            >
                              Rental Status
                            </FormLabel>
                            <IconButton
                              onClick={() => setRentalOptions("")}
                              sx={{ color: "gray" }}
                              aria-label="clear-bedrooms"
                              size="small"
                            >
                              <ClearIcon />
                            </IconButton>
                          </Box>

                          <RadioGroup
                            name="rentalOptions"
                            value={rentalOptions}
                            onChange={handleRadioChange}
                            row
                          >
                            {[
                              {
                                name: "Rental Unfurnished",
                                icon: <HomeRoundedIcon />,
                              },
                              {
                                name: "Rental Furnished",
                                icon: <ApartmentRoundedIcon />,
                              },
                              {
                                name: "Temporary Vacation Rental",
                                icon: <MeetingRoomRoundedIcon />,
                              },
                            ].map((item, index) => (
                              <FormControlLabel
                                key={index}
                                value={item.name}
                                sx={{ ml: 0.2 }}
                                control={
                                  <Card
                                    sx={{
                                      ...(rentalOptions === item.name && {
                                        color: "white",
                                        backgroundColor: "#7b6cd8",
                                      }),
                                      boxShadow: "none",
                                      "&:hover": {
                                        bgcolor: "#7b6cd8",
                                        color: "white",
                                      },
                                      mb: 1.5,
                                    }}
                                  >
                                    <CardContent
                                      sx={{
                                        display: "flex",
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                      }}
                                    >
                                      <Typography>{item.name}</Typography>
                                    </CardContent>
                                    <Radio
                                      disableRipple
                                      checked={rentalOptions === item.name}
                                      value={item.name}
                                      sx={{ mt: -2, display: "none" }}
                                    />
                                  </Card>
                                }
                                label=""
                              />
                            ))}
                          </RadioGroup>
                        </>
                      )}
                    </Box>
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          State
                        </FormLabel>
                        <IconButton
                          onClick={() => setState("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-state"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>
                      <RadioGroup
                        row
                        name="state"
                        value={state}
                        onChange={handleRadioChange}
                        aria-required
                      >
                        {[
                          {
                            name: "New",
                            icon: <HomeRoundedIcon />,
                          },
                          {
                            name: "Pre-construction",
                            icon: <ApartmentRoundedIcon />,
                          },
                          {
                            name: "Living",
                            icon: <MeetingRoomRoundedIcon />,
                          },
                        ].map((item, index) => (
                          <FormControlLabel
                            key={index}
                            value={item.name}
                            labelPlacement="end"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(state === item.name && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                }}
                              >
                                <CardContent
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <Typography>{item.name}</Typography>
                                </CardContent>
                                <Radio
                                  disableRipple
                                  checked={state === item.name}
                                  value={item.name}
                                  sx={{ mt: -2, display: "none" }}
                                />
                              </Card>
                            }
                            label=""
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: "1rem",
                        width: "100%",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "1rem",
                            width: "100%",
                          }}
                        >
                          <FormLabel
                            required
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "19px",
                              fontWeight: "medium",
                            }}
                          >
                            Size (m²)
                          </FormLabel>
                          <IconButton
                            onClick={() => setSize(0)}
                            sx={{ color: "gray" }}
                            aria-label="clear-size"
                            size="small"
                          >
                            <ClearIcon />
                          </IconButton>
                        </Box>
                        <TextField
                          fullWidth
                          //label="Size"
                          type="number"
                          name="size"
                          value={size}
                          onChange={handleInputChange}
                          required
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "1rem",
                            width: "100%",
                          }}
                        >
                          <FormLabel
                            required
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "18px",
                              fontWeight: "medium",
                            }}
                          >
                            Price
                          </FormLabel>
                          <IconButton
                            onClick={() => setPrice(0)}
                            sx={{ color: "gray" }}
                            aria-label="clear-price"
                            size="small"
                          >
                            <ClearIcon />
                          </IconButton>
                        </Box>
                        {/* Add a dropdown for 3 currency USD,CAD and the dominican republic currency */}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            gap: "1rem",
                          }}
                        >
                          <TextField
                            fullWidth
                            //label="Price"
                            type="number"
                            name="price"
                            value={price}
                            onChange={handleInputChange}
                            required
                          />
                          <Select
                            fullWidth
                            value={currency}
                            onChange={handleCurrencyChange}
                            required
                            MenuProps={{
                              sx: {
                                zIndex: 20001,
                              },
                              PaperProps: {
                                style: {
                                  maxHeight: 324, // You can change this value to fit your design
                                  width: 250, // Adjust width to match the input field or other UI elements
                                  borderRadius: 12,
                                  boxShadow: "0 2px 10px 0 rgba(0,0,0,0.1)",
                                  padding: "8px",
                                },
                              },
                            }}
                          >
                            <MenuItem value="DOP">DOP</MenuItem>
                            <MenuItem value="USD">USD</MenuItem>
                            <MenuItem value="CAD">CAD</MenuItem>
                          </Select>
                        </Box>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Bedrooms
                        </FormLabel>
                        <IconButton
                          onClick={() => setBedrooms(0)}
                          sx={{ color: "gray" }}
                          aria-label="clear-media"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <RadioGroup
                        row
                        name="bedrooms"
                        value={bedrooms}
                        onChange={handleRadioChange}
                        aria-required
                      >
                        {[1, 2, 3, 4, 5, 6].map((item, index) => (
                          <FormControlLabel
                            key={index}
                            value={item}
                            labelPlacement="top"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(bedrooms === item && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                  width: "50px",
                                  height: "50px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                }}
                              >
                                <CardContent
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <Typography>
                                    {item === 6 ? "6+" : item}
                                  </Typography>
                                </CardContent>
                                <Radio
                                  disableRipple
                                  checked={bedrooms === item}
                                  value={item}
                                  sx={{ mt: -2, display: "none" }}
                                />
                              </Card>
                            }
                            label=""
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Bathrooms
                        </FormLabel>
                        <IconButton
                          onClick={() => setBathrooms(0)}
                          sx={{ color: "gray" }}
                          aria-label="clear-media"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>
                      <RadioGroup
                        row
                        name="bathrooms"
                        value={bathrooms}
                        onChange={handleRadioChange}
                        aria-required
                      >
                        {[1, 2, 3, 4, 5, 6].map((item, index) => (
                          <FormControlLabel
                            key={index}
                            value={item}
                            labelPlacement="top"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(bathrooms === item && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                  width: "50px",
                                  height: "50px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                }}
                              >
                                <CardContent
                                  sx={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <Typography>
                                    {item === 6 ? "6+" : item}
                                  </Typography>
                                </CardContent>
                                <Radio
                                  disableRipple
                                  checked={bathrooms === item}
                                  value={item}
                                  sx={{ mt: -2, display: "none" }}
                                />
                              </Card>
                            }
                            label=""
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Amenities
                        </FormLabel>
                        <IconButton
                          onClick={() => {
                            setAmenities([
                              "Free Parking",
                              "Home security",
                              "Gym",
                              "Pool",
                              "24 Hour Security",
                              "Access Control",
                            ]);
                            setSelectedAmenities([]);
                            setCustomAmenity("");
                          }}
                          sx={{ color: "gray" }}
                          aria-label="clear-realtor"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <Select
                        multiple
                        required
                        value={selectedAmenities}
                        onChange={handleAmenityChange}
                        input={<OutlinedInput id="select-multiple-chip" />}
                        MenuProps={{
                          sx: {
                            zIndex: 20001,
                          },
                          PaperProps: {
                            style: {
                              maxHeight: 324, // You can change this value to fit your design
                              width: 250, // Adjust width to match the input field or other UI elements
                              borderRadius: 12,
                              boxShadow: "0 2px 10px 0 rgba(0,0,0,0.1)",
                              padding: "8px",
                            },
                          },
                        }}
                        renderValue={(selected) => (
                          <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                            {(selected as unknown as string[]).map(
                              (amenity, index) => (
                                <Chip
                                  key={index}
                                  size="sm"
                                  variant="soft"
                                  color="primary"
                                  sx={{ m: 0.5 }}
                                >
                                  {amenity}
                                </Chip>
                              )
                            )}
                          </Box>
                        )}
                      >
                        {amenities.map((amenity, index) => (
                          <MenuItem key={index} value={amenity}>
                            {amenity}
                          </MenuItem>
                        ))}
                        <MenuItem value={"Custom"}>Custom</MenuItem>
                      </Select>
                      {selectedAmenities.includes("Custom") && (
                        <TextField
                          label="Custom Amenity"
                          value={customAmenity}
                          onChange={handleCustomAmenityChange}
                          sx={{ mt: 2 }}
                          InputProps={{
                            endAdornment: customAmenity && (
                              <InputAdornment position="end">
                                <Button onClick={addCustomAmenity}>Add</Button>
                              </InputAdornment>
                            ),
                          }}
                        />
                      )}
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Add Photos/Videos
                        </FormLabel>
                        <IconButton
                          onClick={() => {
                            setMediaFiles([]);
                            setError(null);
                            setErrorVid(null);
                          }}
                          sx={{ color: "gray" }}
                          aria-label="clear-media"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "1rem",
                        }}
                      >
                        <input
                          type="file"
                          //required
                          ref={fileInputRef}
                          accept="video/mp4,video/webm,video/ogg,image/png,image/jpeg" //accept="image/*,video/*"
                          multiple
                          onChange={handleMediaChange}
                          style={{ display: "none" }}
                        />
                        <Button
                          startIcon={<CloudUploadIcon />}
                          onClick={() => fileInputRef.current?.click()}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                            textTransform: "none",
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                            width: "158px",
                            height: "98px",
                            borderRadius: "8px",
                            backgroundColor: "#fafafa",
                            border: "1px solid #e6eaec",
                            color: "#5a5d72",
                          }}
                        >
                          <Typography>Add Media</Typography>
                          <Typography
                            style={{
                              fontSize: "11px",
                              color: "#81849d",
                              fontWeight: "regular",
                            }}
                          >
                            PNG, JPG, MP4, WEBM, OGG, 50MB max
                          </Typography>
                        </Button>
                      </Box>
                      {error && (
                        <Typography color="error" sx={{ mt: 1 }}>
                          {error}
                        </Typography>
                      )}
                      {errorVid && (
                        <Typography color="error" sx={{ mt: 1 }}>
                          {errorVid}
                        </Typography>
                      )}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          flexWrap: "wrap",
                          gap: "1rem",
                        }}
                      >
                        {mediaFiles.map((file, index) => (
                          <Box
                            key={index}
                            sx={{
                              position: "relative",
                              display: "inline-block",
                              width: "100px",
                              height: "100px",
                              overflow: "hidden",
                              borderRadius: "8px",
                              cursor: "pointer",
                            }}
                          >
                            <IconButton
                              sx={{
                                position: "absolute",
                                top: 0,
                                right: 0,
                                zIndex: 1,
                                color: "white",
                                backgroundColor: "rgba(0, 0, 0, 0.5)",
                                borderRadius: "50%",
                                padding: "2px",
                                "&:hover": {
                                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                                },
                              }}
                              onClick={() => handleMediaDelete(index)}
                            >
                              <CloseIcon fontSize="small" />
                            </IconButton>
                            {file.type.startsWith("image/") ? (
                              <img
                                src={URL.createObjectURL(file)}
                                alt={`Uploaded Preview ${index}`}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                                onClick={() => handleMediaClick(index)}
                              />
                            ) : (
                              <video
                                src={URL.createObjectURL(file)}
                                controls
                                style={{ width: "100%", height: "100%" }}
                                onClick={() => handleMediaClick(index)}
                              />
                            )}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          width: "100%",
                        }}
                      >
                        <FormLabel
                          required
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          Contact
                        </FormLabel>
                        <IconButton
                          onClick={() => setRealtor("")}
                          sx={{ color: "gray" }}
                          aria-label="clear-realtor"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <Select
                        fullWidth
                        //label="Realtor"
                        value={realtor}
                        onChange={handleRealtorChange}
                        required
                        MenuProps={{
                          sx: {
                            zIndex: 20001,
                          },
                          PaperProps: {
                            style: {
                              maxHeight: 324, // You can change this value to fit your design
                              width: 250, // Adjust width to match the input field or other UI elements
                              borderRadius: 12,
                              boxShadow: "0 2px 10px 0 rgba(0,0,0,0.1)",
                              padding: "8px",
                            },
                          },
                        }}
                      >
                        {realtors.map((realtor, index) => (
                          <MenuItem
                            key={index}
                            value={realtor.user_id}
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "16px",
                              fontWeight: "medium",
                              height: "90px",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: "1rem",

                                alignItems: "center",
                              }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                }}
                              >
                                <img
                                  src={realtor.avatar}
                                  alt="Realtor"
                                  style={{
                                    width: "35px",
                                    height: "35px",
                                    borderRadius: "50%",
                                  }}
                                />
                              </Box>
                              <Box>
                                <Typography>
                                  {realtor.first_name} {realtor.last_name}
                                </Typography>
                                <Typography
                                  sx={{
                                    color: "#afacc0",
                                    fontWeight: "medium",
                                    fontSize: "12px",
                                  }}
                                >
                                  {realtor.email}
                                </Typography>
                                <Typography
                                  sx={{
                                    color: "#afacc0",
                                    fontWeight: "medium",
                                    fontSize: "12px",
                                  }}
                                >
                                  {realtor.contact_information.phone_number}
                                </Typography>
                              </Box>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </Box>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      ref={submitRef}
                      sx={{
                        //width: "100%",
                        display: "none",
                        backgroundColor: "#7b6cd8",
                        color: "white",
                        fontFamily: "Poppins",
                        //fontSize: "20px",
                        fontWeight: "medium",
                        textTransform: "none",
                        borderRadius: "8px",
                        padding: ".5rem",
                        paddingInline: "2rem",
                        "&:hover": {
                          backgroundColor: "#554a9f",
                        },
                      }}
                    >
                      {isLoading ? <CircularProgress /> : "Publish"}
                    </Button>
                  </FormControl>
                </form>
              </DialogContent>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "1rem",
                  justifyContent: "space-between",
                  paddingRight: ".5rem",
                  //flexWrap: "wrap", // Allows wrapping to new lines when needed
                }}
              >
                <Button
                    sx={{
                      display: { xs: "none", sm: "flex" }, // Block on small screens
                      backgroundColor: "#e6eaec",
                      color: "black",
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      textTransform: "none",
                      borderRadius: "8px",
                      padding: ".5rem",
                      paddingInline: "2rem",
                      textAlign: "left",
                      "&:hover": {
                        backgroundColor: "#abacac",
                      },
                    }}
                    disabled={isLoading}
                    onClick={() => {
                      // Resetting form fields
                      setPropertyData({});
                      setImages([]);
                      setVideos([]);
                      setMediaFiles([]);
                      setSelectedMedia(null);
                      setSelectedMediaIndex(null);
                      setError(null);
                      setErrorVid(null);
                      setType("");
                      setValue("");
                      setSize(0);
                      setPrice(0);
                      setTitle("");
                      setDescription("");
                      setAddress({
                        street: "",
                        city: "",
                        state: "",
                        zip: "",
                        country: "",
                      });
                      setBedrooms(0);
                      setBathrooms(0);
                      setStatus("");
                      setRentalOptions("");
                      setSelectedAmenities([]);
                      setAmenities([
                        "Free Parking",
                        "Home security",
                        "Gym",
                        "Pool",
                        "24 Hour Security",
                        "Access Control",
                      ]);
                      setCustomAmenity("");
                      setCurrency("USD");
                      setRealtor("");
                      setState("");
                      setGeolocation({
                        lat: 18.483402,
                        lng: -69.929611,
                      });
                    }}
                  >
                    Clear
                  </Button>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" }, // Column on small screens
                    gap: "1rem",
                    justifyContent: 'right',
                    width: "100%",
                  }}
                >
                  <Button
                    sx={{
                      display: { xs: "flex", sm: "none" }, // Block on small screens
                      backgroundColor: "#e6eaec",
                      color: "black",
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      textTransform: "none",
                      borderRadius: "8px",
                      padding: ".5rem",
                      paddingInline: "2rem",
                      textAlign: "left",
                      "&:hover": {
                        backgroundColor: "#abacac",
                      },
                    }}
                    disabled={isLoading}
                    onClick={() => {
                      // Resetting form fields
                      setPropertyData({});
                      setImages([]);
                      setVideos([]);
                      setMediaFiles([]);
                      setSelectedMedia(null);
                      setSelectedMediaIndex(null);
                      setError(null);
                      setErrorVid(null);
                      setType("");
                      setValue("");
                      setSize(0);
                      setPrice(0);
                      setTitle("");
                      setDescription("");
                      setAddress({
                        street: "",
                        city: "",
                        state: "",
                        zip: "",
                        country: "",
                      });
                      setBedrooms(0);
                      setBathrooms(0);
                      setStatus("");
                      setRentalOptions("");
                      setSelectedAmenities([]);
                      setAmenities([
                        "Free Parking",
                        "Home security",
                        "Gym",
                        "Pool",
                        "24 Hour Security",
                        "Access Control",
                      ]);
                      setCustomAmenity("");
                      setCurrency("USD");
                      setRealtor("");
                      setState("");
                      setGeolocation({
                        lat: 18.483402,
                        lng: -69.929611,
                      });
                    }}
                  >
                    Clear
                  </Button>
                  <Button
                    sx={{
                      display: "flex",
                      backgroundColor: "#e6eaec",
                      color: "black",
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      textTransform: "none",
                      borderRadius: "8px",
                      padding: ".5rem",
                      paddingInline: "2rem",
                      "&:hover": {
                        backgroundColor: "#abacac",
                      },
                    }}
                    disabled={isLoading}
                    onClick={handleReview}
                  >
                    Preview
                  </Button>

                  <FormControlLabel
                    control={<IOSSwitch sx={{ m: 1 }} defaultChecked />}
                    label="Set As Draft"
                    value={isDraft}
                    onChange={handleDraftChange}
                    sx={{
                      whiteSpace: "nowrap",
                    }}
                  />

                  <Button
                    onClick={() => submitRef.current?.click()}
                    disabled={isLoading}
                    sx={{
                      backgroundColor: "#7b6cd8",
                      color: "white",
                      fontFamily: "Poppins",
                      fontWeight: "medium",
                      textTransform: "none",
                      borderRadius: "8px",
                      padding: ".5rem",
                      paddingInline: "2rem",
                      width: { xs: "100%", sm: "auto" }, // Full width on small screens
                      "&:hover": {
                        backgroundColor: "#554a9f",
                      },
                    }}
                  >
                    {isLoading ? (
                      <CircularProgress
                        sx={{
                          color: "white",
                        }}
                        size={12}
                      />
                    ) : (
                      "Publish"
                    )}
                  </Button>
                </Box>
              </Box>
            </ModalDialog>
          ) : (
            <ModalDialog>
              <DialogContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem",
                  width: "100%",
                  height: "100%",
                }}
              >
                <ErrorOutlineRoundedIcon
                  sx={{ color: "red", fontSize: "100px" }}
                />
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "14px",
                    fontWeight: "medium",
                  }}
                >
                  You do not have enough tokens to add a new property
                </Typography>
              </DialogContent>
            </ModalDialog>
          )
        ) : user.is_admin === true ? (
          <ModalDialog>
            <DialogContent
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem",
                width: "100%",
                height: "100%",
              }}
            >
              <StripeSubscriptionView
                email={user.email}
                setEmail={function (email: string): void {
                  throw new Error("Function not implemented.");
                }}
              />
            </DialogContent>
          </ModalDialog>
        ) : (
          <ModalDialog>
            <DialogContent
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem",
                width: "100%",
                height: "100%",
              }}
            >
              <WarningIcon sx={{ color: "#746abb", fontSize: "100px" }} />
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  fontWeight: "medium",
                }}
              >
                Reach out to your admin to update your subscription
              </Typography>
            </DialogContent>
          </ModalDialog>
        )}
      </Modal>
      {selectedMediaIndex !== null && mediaFiles[selectedMediaIndex] && (
        <Modal
          open={isMediaModalOpen}
          onClose={handleMediaClose}
          sx={{
            zIndex: 22000,
          }}
        >
          <DialogContent
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              overflow: "hidden",
            }}
          >
            <IconButton
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                color: "white",
              }}
              onClick={handleMediaClose}
            >
              <CloseIcon />
            </IconButton>
            <IconButton
              sx={{
                position: "absolute",
                left: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                },
              }}
              onClick={showPreviousMedia}
              disabled={selectedMediaIndex === 0}
            >
              <ArrowBackIosNewIcon />
            </IconButton>

            <IconButton
              sx={{
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "white",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                },
              }}
              onClick={showNextMedia}
              disabled={selectedMediaIndex === mediaFiles.length - 1}
            >
              <ArrowForwardIosIcon />
            </IconButton>
            {mediaFiles[selectedMediaIndex!].type.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(mediaFiles[selectedMediaIndex!])}
                alt="Selected Media"
                style={{ maxHeight: "90%", maxWidth: "90%" }}
              />
            ) : (
              <video
                src={URL.createObjectURL(mediaFiles[selectedMediaIndex!])}
                controls
                style={{ maxHeight: "90%", maxWidth: "90%" }}
              />
            )}
          </DialogContent>
        </Modal>
      )}
    </>
  );
};

export default AddPropertyModal;
