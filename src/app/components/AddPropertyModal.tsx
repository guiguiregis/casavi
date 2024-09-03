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
  Avatar,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { v4 as uuidv4 } from "uuid"; // If you're using the uuid library
import supabase from "../../../lib/supabaseClient";
import React, { use, useEffect, useRef, useState } from "react";
import {
  Company,
  LayoutPageProps,
  Property,
  UserProfile,
} from "../utils/interfaces";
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
import Swal from "sweetalert2";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";

interface AddPropertyModalProps {
  onClose: (updateMode?: boolean) => void;
  open: boolean;
  filters: any[];
  companies: Company[];
  user: any;
  locale: any;
  layout: LayoutPageProps;
  updateMode?: boolean;
  property?: Property;
}

const propertyTypes = [
  { label: "Home", value: "home" },
  { label: "Apartment", value: "apartment" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const AddPropertyModal: React.FC<AddPropertyModalProps> = ({
  onClose,
  open,
  filters,
  companies,
  user,
  layout,
  locale,
  updateMode = false,
  property,
}) => {
  const data = layout.addPropertyModal;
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
  const [amenities, setAmenities] = React.useState(
    layout.filters.amenities.options.map((option) => option.label[locale])
  );
  const [realtor, setRealtor] = useState("");
  const [customAmenity, setCustomAmenity] = React.useState("");
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<
    { link: string; featured: boolean }[]
  >(property?.images || []);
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
  //const [movingDate, setMovingDate] = useState(dayjs());
  const [movingDate, setMovingDate] = useState<dayjs.Dayjs | null>(null);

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
      if (event.target.value === "For Sale") {
        setRentalOptions("");
      }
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

      if (existingImages.length > 0) {
        media = existingImages;
      }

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
        const data = updateMode
          ? {
              title,
              description,
              type: [value],
              status,
              rental_option: rentalOptions === "" ? null : rentalOptions,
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
              updated_at: new Date().toISOString(),
              parking: false,
              listing_status: property?.listing_status,
              moving_date: movingDate ? movingDate.toISOString() : null,
            }
          : {
              title,
              description,
              type: [value],
              status,
              rental_option: rentalOptions === "" ? null : rentalOptions,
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
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
              parking: false,
              listing_status: "listed",
              moving_date: movingDate ? movingDate.toISOString() : null,
            };

        setPropertyData(data);
        console.log("Property Data", data);
        if (updateMode) {
          //Update the property data in the database
          const { error: propertyError } = await supabase
            .from(`${tables.properties}`)
            .update({
              ...data,
            })
            .eq("id", property!.id);
          if (propertyError) {
            console.error("Error updating property:", propertyError);
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Error updating property. Please try again or contact support",
            });
            throw propertyError; // Throw error to skip further processing
          }
        } else {
          //upload the property data to the database
          const { error: propertyError } = await supabase
            .from(`${tables.properties}`)
            .insert([data]);
          if (propertyError) {
            console.error("Error inserting property:", propertyError);
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Error inserting property. Please try again or contact support",
            });

            throw propertyError; // Throw error to skip further processing
          }
          // Update the company tokens
          const { data: companyData, error: companyError } = await supabase
            .from("Companies")
            .update({ tokens: company!.tokens - 1 })
            .eq("id", company!.id);
          if (companyError) {
            console.error("Error updating company:", companyError);
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Error updating company. Please try again or contact support",
            });
            throw companyError; // Throw error to skip further processing
          }
        }
      } catch (error) {
        console.error("Submission failed:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Submission failed. Please try again or contact support",
        });
      } finally {
        setIsLoading(false); // Set loading to false after the submission is complete
        onClose(updateMode);
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please fill in all required fields.",
      });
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

    if (movingDate !== null && !movingDate.isValid()) {
      requiredFields.push("");
    }

    // Include rentalOptions in the check only if status is "For Rent"
    if (status === "For Rent") {
      requiredFields.push(rentalOptions);
    }

    if (updateMode && property && existingImages.length > 0) {
      requiredFields.push(existingImages.length > 0);
    } else if (updateMode && property && existingImages.length === 0) {
      requiredFields.push(mediaFiles.length > 0);
    }

    // Check if all required fields have a value
    return requiredFields.every(
      (field) => field !== "" && field !== null && field !== undefined
    );
  };

  const VALID_EXTENSIONS = ["png", "jpeg", "jpg", "mp4", "webm", "ogg"];
  const MAX_FILENAME_LENGTH = 100; // Example max length
  const VALID_FILENAME_REGEX = /^[a-zA-Z0-9_-]+$/;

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

  const handleExistingImageDelete = (index: number) => {
    setExistingImages((prevImages) => prevImages.filter((_, i) => i !== index));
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

  const resetFormFields = (
    updateMode: boolean,
    setPropertyData: React.Dispatch<React.SetStateAction<{}>>,
    setImages: React.Dispatch<React.SetStateAction<File[]>>,
    setVideos: React.Dispatch<React.SetStateAction<File[]>>,
    setMediaFiles: React.Dispatch<React.SetStateAction<File[]>>,
    setSelectedMedia: React.Dispatch<React.SetStateAction<File | null>>,
    setSelectedMediaIndex: React.Dispatch<React.SetStateAction<number | null>>,
    setError: React.Dispatch<React.SetStateAction<string | null>>,
    setErrorVid: React.Dispatch<React.SetStateAction<string | null>>,
    setType: React.Dispatch<React.SetStateAction<string>>,
    setValue: React.Dispatch<React.SetStateAction<string>>,
    setSize: React.Dispatch<React.SetStateAction<number>>,
    setPrice: React.Dispatch<React.SetStateAction<number>>,
    setTitle: React.Dispatch<React.SetStateAction<string>>,
    setDescription: React.Dispatch<React.SetStateAction<string>>,
    setAddress: React.Dispatch<
      React.SetStateAction<{
        street: string;
        city: string;
        state: string;
        zip: string;
        country: string;
      }>
    >,
    setBedrooms: React.Dispatch<React.SetStateAction<number>>,
    setBathrooms: React.Dispatch<React.SetStateAction<number>>,
    setStatus: React.Dispatch<React.SetStateAction<string>>,
    setRentalOptions: React.Dispatch<React.SetStateAction<string>>,
    setSelectedAmenities: React.Dispatch<React.SetStateAction<string[]>>,
    setAmenities: React.Dispatch<React.SetStateAction<string[]>>,
    setCustomAmenity: React.Dispatch<React.SetStateAction<string>>,
    setCurrency: React.Dispatch<React.SetStateAction<string>>,
    setRealtor: React.Dispatch<React.SetStateAction<string>>,
    setState: React.Dispatch<React.SetStateAction<string>>,
    setGeolocation: React.Dispatch<
      React.SetStateAction<{ lat: number; lng: number }>
    >,
    property: Property | undefined
  ) => {
    if (!updateMode) {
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
    } else {
      if (property) {
        setTitle(property?.title);
        setDescription(property?.description as string);
        setValue(property?.type[0]);
        setStatus(property?.status as string);
        setRentalOptions(property?.rental_option as string);
        setPrice(property?.price[0]);
        setSize(property?.size);
        setBedrooms(property?.bedrooms);
        setBathrooms(property?.bathrooms);
        setAddress(property?.address);
        setGeolocation(property?.geolocation);
        setRealtor(property?.owner_id);
        setSelectedAmenities(property?.amenities);
        //setMediaFiles(property?.images);
        setState(property?.state as string);
      }
    }
  };

  useEffect(() => {
    if (updateMode && property) {
      setTitle(property?.title);
      setDescription(property?.description as string);
      setValue(property?.type[0]);
      setStatus(property?.status as string);
      setRentalOptions(property?.rental_option as string);
      setPrice(property?.price[0]);
      setSize(property?.size);
      setBedrooms(property?.bedrooms);
      setBathrooms(property?.bathrooms);
      setAddress(property?.address);
      setGeolocation(property?.geolocation);
      setRealtor(property?.owner_id);
      setSelectedAmenities(property?.amenities);
      setExistingImages(property.images || []);
      setState(property?.state as string);
      setIsDraft(property?.draft as boolean);
      if (property?.moving_date) {
        const dateObject = dayjs(property.moving_date);
        // Check if the dayjs object is valid
        if (dateObject.isValid()) {
          console.log("Date Object", dateObject.toDate());
          setMovingDate(dateObject);
        } else {
          console.error("Invalid date:", property.moving_date);
        }
      }
      // console.log("Property", property);
      // console.log("Existing date", dayjs(property.moving_date).toDate());
    }
  }, [property, updateMode]);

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
        }}
        onClose={() => {
          if (!updateMode) {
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
            setAmenities(
              layout.filters.amenities.options.map(
                (option) => option.label[locale]
              )
            );
            setCustomAmenity("");
            setCurrency("USD");
            setRealtor("");
            setState("");
            setGeolocation({
              lat: 18.483402,
              lng: -69.929611,
            });
          }
          onClose(false);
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
                  width: { xs: "100%", sm: "100%", md: "100%", lg: "100%" },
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
                    onClick={() => onClose(false)}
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
                      {data.back_button_text[locale]}
                    </Typography>
                  </Box>

                  {!updateMode && (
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
                      {data.token_text[locale]}
                    </Typography>
                  )}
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
                  {data.title[locale]}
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
                          {data.propertyName[locale]}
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
                        sx={{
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
                          {data.location.title[locale]}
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
                        address={address}
                        geolocation={geolocation}
                        setGeolocation={setGeolocation}
                        data={data.location}
                        locale={locale}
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
                            fontSize: "19px",
                            fontWeight: "medium",
                          }}
                        >
                          {data.description[locale]}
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
                      <Box
                        sx={{
                          width: "100%",

                          borderRadius: "12px",
                          border: "1px solid #ccc",
                          fontFamily: "Poppins",
                        }}
                      >
                        <TextareaAutosize
                          //label="Description"
                          name="description"
                          value={description}
                          placeholder={data.description_placeholder[locale]}
                          onChange={handleInputChange}
                          required
                          minRows={8}
                          style={{
                            margin: ".5rem",
                            width: "97%",
                            backgroundColor: "transparent",
                            border: "none",
                          }}
                        />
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
                          {layout.filters.propertyType.title[locale]}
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
                                  borderRadius: "12px",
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
                                  <Typography>{filter.text[locale]}</Typography>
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
                          {layout.filters.propertySellingStatus.title[locale]}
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
                            name: layout.filters.propertySellingStatus
                              .options[0].label[locale],
                            value:
                              layout.filters.propertySellingStatus.options[0]
                                .label["en"],
                            icon: <HomeRoundedIcon />,
                          },
                          {
                            name: layout.filters.propertySellingStatus
                              .options[1].label[locale],
                            value:
                              layout.filters.propertySellingStatus.options[1]
                                .label["en"],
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
                                  ...(status === item.value && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                  borderRadius: "12px",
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
                                  checked={status === item.value}
                                  value={item.value}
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
                              {layout.filters.rentalOptions.title[locale]}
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
                                name: layout.filters.rentalOptions.options[0]
                                  .label[locale],
                                value:
                                  layout.filters.rentalOptions.options[0].label[
                                    "en"
                                  ],
                                icon: <HomeRoundedIcon />,
                              },
                              {
                                name: layout.filters.rentalOptions.options[1]
                                  .label[locale],
                                value:
                                  layout.filters.rentalOptions.options[1].label[
                                    "en"
                                  ],
                                icon: <ApartmentRoundedIcon />,
                              },
                              {
                                name: layout.filters.rentalOptions.options[2]
                                  .label[locale],
                                value:
                                  layout.filters.rentalOptions.options[2].label[
                                    "en"
                                  ],
                                icon: <MeetingRoomRoundedIcon />,
                              },
                            ].map((item, index) => (
                              <FormControlLabel
                                key={index}
                                value={item.value}
                                sx={{ ml: 0.2 }}
                                control={
                                  <Card
                                    sx={{
                                      ...(rentalOptions === item.value && {
                                        color: "white",
                                        backgroundColor: "#7b6cd8",
                                      }),
                                      boxShadow: "none",
                                      "&:hover": {
                                        bgcolor: "#7b6cd8",
                                        color: "white",
                                      },
                                      mb: 1.5,
                                      borderRadius: "12px",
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
                                      checked={rentalOptions === item.value}
                                      value={item.value}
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
                          {layout.filters.status.title[locale]}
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
                            name: layout.filters.status.options[0].label[
                              locale
                            ],
                            value: layout.filters.status.options[0].label["en"],
                            icon: <HomeRoundedIcon />,
                          },
                          {
                            name: layout.filters.status.options[1].label[
                              locale
                            ],
                            value: layout.filters.status.options[1].label["en"],
                            icon: <ApartmentRoundedIcon />,
                          },
                          {
                            name: layout.filters.status.options[2].label[
                              locale
                            ],
                            value: layout.filters.status.options[2].label["en"],
                            icon: <MeetingRoomRoundedIcon />,
                          },
                        ].map((item, index) => (
                          <FormControlLabel
                            key={index}
                            value={item.value}
                            labelPlacement="end"
                            sx={{ ml: 0.2 }}
                            control={
                              <Card
                                sx={{
                                  ...(state === item.value && {
                                    color: "white",
                                    backgroundColor: "#7b6cd8",
                                  }),
                                  boxShadow: "none",
                                  "&:hover": {
                                    bgcolor: "#7b6cd8",
                                    color: "white",
                                  },
                                  mb: 1.5,
                                  borderRadius: "12px",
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
                                  checked={state === item.value}
                                  value={item.value}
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
                            {layout.filters.sizeTitle[locale]}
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
                          sx={{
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
                            {layout.filters.priceTitle[locale]}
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
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "12px",
                                
                              },
                            }}
                          />
                          <Select
                            fullWidth
                            value={currency}
                            onChange={handleCurrencyChange}
                            required
                            sx={{
                              borderRadius: "12px",
                            }}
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
                          {layout.filters.bedroomTitle[locale]}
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
                                  borderRadius: "12px",
                                  width: "50px",
                                  height: "50px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  padding: "0",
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
                          {layout.filters.bathroomTitle[locale]}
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
                                  borderRadius: "12px",
                                  width: "50px",
                                  height: "50px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  padding: "0",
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
                          {layout.filters.amenities.amenitiesTitle[locale]}
                        </FormLabel>
                        <IconButton
                          onClick={() => {
                            setAmenities(
                              layout.filters.amenities.options.map(
                                (option) => option.label[locale]
                              )
                            );
                            setSelectedAmenities([]);
                            setCustomAmenity("");
                          }}
                          sx={{ color: "gray" }}
                          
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
                        input={<OutlinedInput />}
                        sx={{
                          borderRadius: "12px",
                        }}
                        MenuProps={{
                          sx: {
                            zIndex: 20001,
                          },
                          PaperProps: {
                            style: {
                              maxHeight: 324, // You can change this value to fit your design
                              width: 250, // Adjust width to match the input field or other UI elements
                              borderRadius: "12px",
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
                        {amenities
                          .filter((c) => c !== amenities[amenities.length - 1])
                          .map((amenity, index) => (
                            <MenuItem key={index} value={amenity}>
                              {amenity}
                            </MenuItem>
                          ))}
                        <MenuItem value={amenities[amenities.length - 1]}>
                          {amenities[amenities.length - 1]}
                        </MenuItem>
                      </Select>
                      {/* {selectedAmenities.includes("Custom") && ( */}
                      <TextField
                        //label="Custom Amenity"
                        placeholder={layout.filters.custom_text[locale]}
                        value={customAmenity}
                        onChange={handleCustomAmenityChange}
                        sx={{
                          mt: 2,
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "12px",
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                          },
                        }}
                        InputProps={{
                          endAdornment: customAmenity && (
                            <InputAdornment position="end">
                              <Button onClick={addCustomAmenity}>Add</Button>
                            </InputAdornment>
                          ),
                        }}
                      />
                      {/* )} */}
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
                          {layout.filters.movingDateTitle[locale]}
                        </FormLabel>
                        <IconButton
                          onClick={() => setMovingDate(dayjs)}
                          sx={{ color: "gray" }}
                          aria-label="clear-moving-date"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      </Box>

                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          //label="Select Moving Date"
                          value={movingDate}
                          onChange={(newDate: any) => setMovingDate(newDate)}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px", // Set the desired border radius here
                            },
                          }}
                        />
                      </LocalizationProvider>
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
                          {data.add_photo.title[locale as string]}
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
                          <Typography>
                            {data.add_photo.subtitle[locale]}
                          </Typography>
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
                        id="image-section"
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          flexWrap: "wrap",
                          gap: "1rem",
                        }}
                      >
                        {updateMode &&
                          existingImages.map((image, index) => (
                            <Box
                              key={`existing-${index}`}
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
                                onClick={() => handleExistingImageDelete(index)}
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                              {image.link.endsWith(".mp4") ||
                              image.link.endsWith(".webm") ||
                              image.link.endsWith(".ogg") ? (
                                <video
                                  src={image.link}
                                  controls
                                  style={{ width: "100%", height: "100%" }}
                                  onClick={() => {
                                    setSelectedMediaIndex(index);
                                    setIsMediaModalOpen(true);
                                  }}
                                />
                              ) : (
                                <img
                                  src={image.link}
                                  alt={`Existing Media ${index}`}
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
                                  onClick={() => {
                                    setSelectedMediaIndex(index);
                                    setIsMediaModalOpen(true);
                                  }}
                                />
                              )}
                            </Box>
                          ))}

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
                          {data.contact_title[locale]}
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
                        id="realtor"
                        value={realtor}
                        onChange={handleRealtorChange}
                        required
                        sx={{
                          borderRadius: "12px",
                        }}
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
                              borderRadius: "12px",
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
                                <Avatar
                                  src={realtor.avatar}
                                  sx={{ width: 50, height: 50 }}
                                />
                                {/* <img
                                  src={realtor.avatar}
                                  alt="Realtor"
                                  style={{
                                    width: "35px",
                                    height: "35px",
                                    borderRadius: "50%",
                                  }}
                                /> */}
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
                      {isLoading ? (
                        <CircularProgress />
                      ) : (
                        data.submit_button_text[locale]
                      )}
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
                    resetFormFields(
                      updateMode,
                      setPropertyData,
                      setImages,
                      setVideos,
                      setMediaFiles,
                      setSelectedMedia,
                      setSelectedMediaIndex,
                      setError,
                      setErrorVid,
                      setType,
                      setValue,
                      setSize,
                      setPrice,
                      setTitle,
                      setDescription,
                      setAddress,
                      setBedrooms,
                      setBathrooms,
                      setStatus,
                      setRentalOptions,
                      setSelectedAmenities,
                      setAmenities,
                      setCustomAmenity,
                      setCurrency,
                      setRealtor,
                      setState,
                      setGeolocation,
                      property
                    );
                  }}
                >
                  {data.clear_button_text[locale]}
                </Button>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" }, // Column on small screens
                    gap: "1rem",
                    justifyContent: "right",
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
                      resetFormFields(
                        updateMode,
                        setPropertyData,
                        setImages,
                        setVideos,
                        setMediaFiles,
                        setSelectedMedia,
                        setSelectedMediaIndex,
                        setError,
                        setErrorVid,
                        setType,
                        setValue,
                        setSize,
                        setPrice,
                        setTitle,
                        setDescription,
                        setAddress,
                        setBedrooms,
                        setBathrooms,
                        setStatus,
                        setRentalOptions,
                        setSelectedAmenities,
                        setAmenities,
                        setCustomAmenity,
                        setCurrency,
                        setRealtor,
                        setState,
                        setGeolocation,
                        property
                      );
                    }}
                  >
                    {data.clear_button_text[locale]}
                  </Button>
                  {!updateMode && (
                    <>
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
                        {data.preview_button_text[locale]}
                      </Button>
                      <FormControlLabel
                        control={<IOSSwitch sx={{ m: 1 }} defaultChecked />}
                        label={data.draft_text[locale]}
                        value={isDraft}
                        onChange={handleDraftChange}
                        sx={{
                          whiteSpace: "nowrap",
                        }}
                      />
                    </>
                  )}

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
                      data.submit_button_text[locale]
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
                  {locale === "en"
                    ? "You do not have enough tokens to add a new property."
                    : "No tienes suficientes tokens para agregar una nueva propiedad."}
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
              {/* <StripeSubscriptionView
                  email={user.email}
                  data={data}
                  locale={locale}              /> */}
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
                {locale === "en"
                  ? "Reach out to your admin to update your subscription"
                  : "Comuníquese con su administrador para actualizar su suscripción."}
              </Typography>
            </DialogContent>
          </ModalDialog>
        )}
      </Modal>
      {selectedMediaIndex !== null && (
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
              onClick={() => setIsMediaModalOpen(false)}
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
              onClick={() =>
                setSelectedMediaIndex((prevIndex) =>
                  prevIndex! > 0 ? prevIndex! - 1 : prevIndex
                )
              }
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
              onClick={() =>
                setSelectedMediaIndex((prevIndex) =>
                  prevIndex! < existingImages.length + mediaFiles.length - 1
                    ? prevIndex! + 1
                    : prevIndex
                )
              }
              disabled={
                selectedMediaIndex ===
                existingImages.length + mediaFiles.length - 1
              }
            >
              <ArrowForwardIosIcon />
            </IconButton>
            {selectedMediaIndex! < existingImages.length ? (
              existingImages[selectedMediaIndex!].link.endsWith(".mp4") ||
              existingImages[selectedMediaIndex!].link.endsWith(".webm") ||
              existingImages[selectedMediaIndex!].link.endsWith(".ogg") ? (
                <video
                  src={existingImages[selectedMediaIndex!].link}
                  controls
                  style={{ maxHeight: "90%", maxWidth: "90%" }}
                />
              ) : (
                <img
                  src={existingImages[selectedMediaIndex!].link}
                  alt="Selected Media"
                  style={{ maxHeight: "90%", maxWidth: "90%" }}
                />
              )
            ) : mediaFiles[
                selectedMediaIndex! - existingImages.length
              ].type.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(
                  mediaFiles[selectedMediaIndex! - existingImages.length]
                )}
                alt="Selected Media"
                style={{ maxHeight: "90%", maxWidth: "90%" }}
              />
            ) : (
              <video
                src={URL.createObjectURL(
                  mediaFiles[selectedMediaIndex! - existingImages.length]
                )}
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
