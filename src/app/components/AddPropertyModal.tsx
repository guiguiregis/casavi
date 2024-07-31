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
} from "@mui/material";
import React, { useRef, useState } from "react";
import { Property } from "../utils/interfaces";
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

interface AddPropertyModalProps {
  onClose: () => void;
  open: boolean;
  filters: any[];
}

const propertyTypes = [
  { label: "House", value: "house" },
  { label: "Apartment", value: "apartment" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const AddPropertyModal: React.FC<AddPropertyModalProps> = ({
  onClose,
  open,
  filters,
}) => {
  const [propertyData, setPropertyData] = useState<Property>();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [type, setType] = useState("");
  const [value, setValue] = useState("");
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
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [status, setStatus] = useState("");
  const [rentalOptions, setRentalOptions] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [amenities, setAmenities] = React.useState([
    "Free Parking",
    "Home security",
    "Gym",
    "Pool",
    "24 Hour Security",
    "Access Control",
  ]);
  const [customAmenity, setCustomAmenity] = React.useState("");
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<File | null>(null);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number | null>(
    null
  );
  const [isMediaModalOpen, setIsMediaModalOpen] = useState<boolean>(false);
  let { locale } = useRouter();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    //console.log(e.target.value);

    const { name, value } = e.target;
    console.log("HANDLE", name, value);

    // setPropertyData((prevData) => ({
    //     ...prevData,
    //     [name]: value,
    // }));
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
    if (event.target.name === "rentalOptions") {
      setRentalOptions(event.target.value);
    }
    if (event.target.name === "bedrooms") {
      setBedrooms(parseInt(event.target.value));
    }

    if (event.target.name === "bathrooms") {
      setBathrooms(parseInt(event.target.value));
    }
    //setHelperText(' ');
    //setError(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your logic to handle the form submission here
    // You can access the property data using the propertyData state
    // Don't forget to call onClose() to close the modal after submission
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
    //addCustomAmenity();
  };

  const addCustomAmenity = () => {
    if (customAmenity && !amenities.includes(customAmenity)) {
      setAmenities([...amenities, customAmenity]);
      setSelectedAmenities([...selectedAmenities, customAmenity]);
      setCustomAmenity("");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages(filesArray);
      //   setPropertyData((prevData) => ({
      //     ...prevData,
      //     images: filesArray,
      //   }));
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setVideos(filesArray);
      //   setPropertyData((prevData) => ({
      //     ...prevData,
      //     videos: filesArray,
      //   }));
    }
  };

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const validExtensions = [
        "image/png",
        "image/jpeg",
        "video/mp4",
        "video/webm",
        "video/ogg",
      ];
      const newFiles = Array.from(e.target.files).filter((file) =>
        validExtensions.includes(file.type)
      );
      if (newFiles.length > 0) {
        setMediaFiles((prevFiles) => [...prevFiles, ...newFiles]);
        // setPropertyData((prevData) => ({
        //   ...prevData,
        //   media: [...prevData.media, ...newFiles],
        // }));
      }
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

  return (
    <>
      <Modal
        open={open}
        sx={{
          zIndex: 11000,
          overflow: "scroll",
          margin: "1rem",
          borderRadius: "1rem",
        }}
        onClose={onClose}
      >
        <ModalDialog
          size="lg"
          title="Add Property"
          sx={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <DialogContent
            sx={{
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              width: "100%",
              maxWidth: "800px",
            }}
          >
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Property Name
                  </FormLabel>
                  <TextField
                    fullWidth
                    //label="Property Name"
                    name="title"
                    //value={propertyData.title}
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Location
                  </FormLabel>
                  <AutoCompleteInput setAddress={setAddress} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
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
                    Description
                  </FormLabel>
                  <TextareaAutosize
                    //label="Description"
                    name="description"
                    //value={propertyData.description}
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Property Type
                  </FormLabel>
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
                              "&:hover": { bgcolor: "#7b6cd8", color: "white" },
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Property Status
                  </FormLabel>
                  <RadioGroup
                    name="status"
                    value={status}
                    onChange={handleRadioChange}
                    row
                    aria-required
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
                              "&:hover": { bgcolor: "#7b6cd8", color: "white" },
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
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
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
                    <FormLabel
                      required
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "24px",
                        fontWeight: "medium",
                      }}
                    >
                      Size (m²)
                    </FormLabel>
                    <TextField
                      fullWidth
                      //label="Size"
                      type="number"
                      name="size"
                      //value={propertyData.size}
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
                    <FormLabel
                      required
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "24px",
                        fontWeight: "medium",
                      }}
                    >
                      Price
                    </FormLabel>
                    <TextField
                      fullWidth
                      //label="Price"
                      type="number"
                      name="price"
                      //value={propertyData.price}
                      onChange={handleInputChange}
                      required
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Bedrooms
                  </FormLabel>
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
                              "&:hover": { bgcolor: "#7b6cd8", color: "white" },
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Bathrooms
                  </FormLabel>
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
                              "&:hover": { bgcolor: "#7b6cd8", color: "white" },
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Amenities
                  </FormLabel>

                  <Select
                    multiple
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
                  <FormLabel
                    required
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "24px",
                      fontWeight: "medium",
                    }}
                  >
                    Add Photos/Videos
                  </FormLabel>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: "1rem",
                    }}
                  >
                    <input
                      type="file"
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
                        PNG, JPG, MP4, WEBM, OGG
                      </Typography>
                    </Button>
                  </Box>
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
                <Button type="submit">Publish</Button>
              </FormControl>
            </form>
          </DialogContent>
        </ModalDialog>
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
