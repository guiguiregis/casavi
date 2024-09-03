import * as React from "react";
import Chip from "@mui/joy/Chip";
import Tabs from "@mui/joy/Tabs";
import TabList from "@mui/joy/TabList";
import Tab, { tabClasses } from "@mui/joy/Tab";
import { FC, useState } from "react";
import {
  AppBar,
  MenuItem,
  OutlinedInput,
  TextField,
  Typography,
  useMediaQuery,
  Select,
  InputAdornment,
  IconButton,
  //Chip,
} from "@mui/material";
import Button from "@mui/joy/Button";
import TuneIcon from "@mui/icons-material/Tune";
import Drawer from "@mui/joy/Drawer";
import Divider from "@mui/joy/Divider";
import DialogTitle from "@mui/joy/DialogTitle";
import DialogContent from "@mui/joy/DialogContent";
import ModalClose from "@mui/joy/ModalClose";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Stack from "@mui/joy/Stack";
import RadioGroup from "@mui/joy/RadioGroup";
import Radio from "@mui/joy/Radio";
import Sheet from "@mui/joy/Sheet";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import { Card, CardContent, Box, Container, Tooltip } from "@mui/joy";
import Skeleton from "@mui/joy/Skeleton";
import { useSearch } from "../contexts/SearchContext";
import Badge from "@mui/joy/Badge";
import { Filter, LocaleString } from "../utils/interfaces";
import CloseIcon from "@mui/icons-material/Close";

interface FilterProps {
  filters: { id: string; text: LocaleString; icon: any }[];
  index: number;
  setIndex: (index: number) => void;
  setPage: (index: number) => void;
  setLoading: any;
  loading?: boolean;
  searchLoading?: boolean;
  setSearchLoading?: any;
  locale: any;
  data: Filter;
  text: any;
  scrollBack: any;
}

const Filters: FC<FilterProps> = (props) => {
  const {
    filters,
    index,
    setIndex,
    setPage,
    setLoading,
    loading,
    setSearchLoading,
    searchLoading,
    locale,
    scrollBack,
    data,
    text,
  } = props;
  const {
    openFilter,
    setOpenFilter,
    status,
    setStatus,
    rentalOptions,
    setRentalOptions,
    type,
    setType,
    priceRange,
    setPriceRange,
    sizeRange,
    setSizeRange,
    stat,
    setStat,
    bedrooms,
    setBedrooms,
    bathrooms,
    setBathrooms,
    selectedAmenities,
    setSelectedAmenities,
    customAmenity,
    setCustomAmenity,
    filterCount,
    setFilterCount,
  } = useSearch();
  const selectRef = React.useRef<any>(null);
  const [_status, set_Status] = React.useState(status);
  //const [_status, set_Status] = useState<string[]>([status]);
  const [_rentalOptions, set_RentalOptions] = useState("");
  const [_type, set_Type] = useState(type);
  const [price, setPrice] = useState([0]);
  const [_priceRange, set_PriceRange] = useState(priceRange);
  const [size, setSize] = useState([0]);
  const [_sizeRange, set_SizeRange] = useState(sizeRange);
  const [_stat, set_Stat] = useState(stat);
  const [_bedrooms, set_Bedrooms] = useState(bedrooms);
  const [_bathrooms, set_Bathrooms] = useState(bathrooms);
  const [_selectedAmenities, set_SelectedAmenities] =
    React.useState<string[]>(selectedAmenities);
  const [_customAmenity, set_CustomAmenity] = useState("");
  const [amenities, setAmenities] = useState(
    data.amenities.options.map((option) => option.label[locale])
  );

  const handleAmenityChange = (event: any) => {
    const {
      target: { value },
    } = event;
    set_SelectedAmenities(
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

  const toggleDrawer =
    (inOpen: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setOpenFilter(inOpen);
    };

  const handlePriceChange = (event: any) => {
    const value = event.target.value;
    console.log("value", value);

    setPrice(value);
    set_PriceRange([value]);
  };

  const handleSizeChange = (event: any) => {
    const value = event.target.value;
    setSize(value);
    set_SizeRange([value]);
  };

  const valueText = (value: any) => {
    // Map the slider value to actual price range
    const realValue = mapSliderValueToPrice(value);
    return `${realValue} USD`;
  };

  const handleClose = () => {
    if (selectRef.current) {
      selectRef.current.close();
    }
  };

  const mapSliderValueToPrice = (sliderValue: any) => {
    // Convert slider value (0-100) to real price range (100,000 - 500,000)
    return Math.round(100000 + (sliderValue / 100) * 400000);
  };

  const mapSliderValueToSize = (sliderValue: any) => {
    // Convert slider value (0-100) to real price range (100,000 - 500,000)
    return Math.round(100 + (sliderValue / 100) * 6800);
  };

  const handleChange = (event: any, newValue: any) => {
    setIndex(newValue);
    setSearchLoading(true);
    setPage(1);
    scrollBack();
  };

  //http://localhost:3000/?type=home
  const applyFilters = () => {
    let updatedFilterCount = 0;
    if (_status !== "") {
      updatedFilterCount++;
    }
    setStatus(_status);
    if (_rentalOptions !== "") {
      updatedFilterCount++;
    }
    setRentalOptions(_rentalOptions);
    if (_type !== "") {
      updatedFilterCount++;
    }
    setType(_type);
    if (_priceRange[0] > 0) {
      updatedFilterCount++;
    }
    setPriceRange(_priceRange);
    if (_sizeRange[0] > 1) {
      updatedFilterCount++;
    }
    setSizeRange(_sizeRange);
    if (_stat !== "") {
      updatedFilterCount++;
    }
    setStat(_stat);
    if (_bedrooms > 0) {
      updatedFilterCount++;
    }
    setBedrooms(_bedrooms);
    if (_bathrooms > 0) {
      updatedFilterCount++;
    }
    setBathrooms(_bathrooms);
    if (_selectedAmenities.length > 0) {
      updatedFilterCount++;
    }
    setSelectedAmenities(_selectedAmenities);
    setCustomAmenity(_customAmenity);
    setFilterCount(updatedFilterCount);
    setOpenFilter(false);
    setLoading(true);
    setPage(1);
    scrollBack();
  };

  const matches = useMediaQuery("(max-width:950px)");
  const matchesFilter = useMediaQuery("(max-width:768px)");
  const matchesFilter2 = useMediaQuery("(max-width:590px)");

  const sellingStatusOptions = [
    {
      name: data.propertySellingStatus.options[0].label[locale],
      value: "For Sale",
      icon: <HomeRoundedIcon />,
    },
    {
      name: data.propertySellingStatus.options[1].label[locale],
      value: "For Rent",
      icon: <ApartmentRoundedIcon />,
    },
  ];
  const rentalOptionsLabels = [
    {
      name: data.rentalOptions.options[0].label[locale],
      value: data.rentalOptions.options[0].label["en"],
      icon: <HomeRoundedIcon />,
    },
    {
      name: data.rentalOptions.options[1].label[locale],
      value: data.rentalOptions.options[1].label["en"],
      icon: <ApartmentRoundedIcon />,
    },
    {
      name: data.rentalOptions.options[2].label[locale],
      value: data.rentalOptions.options[2].label["en"],
      icon: <MeetingRoomRoundedIcon />,
    },
  ];
  const propertyStatusOptions = [
    {
      name: data.status.options[0].label[locale],
      value: data.status.options[0].label["en"],
      tip: data.status.tips[0].label[locale],
      icon: <HomeRoundedIcon />,
    },
    {
      name: data.status.options[1].label[locale],
      value: data.status.options[1].label["en"],
      tip: data.status.tips[1].label[locale],
      icon: <ApartmentRoundedIcon />,
    },
    {
      name: data.status.options[2].label[locale],
      value: data.status.options[2].label["en"],
      tip: data.status.tips[2].label[locale],
      icon: <MeetingRoomRoundedIcon />,
    },
  ];
  const bedRoomsOptions = [
    {
      name: "1",
      qty: "1",
      icon: <HomeRoundedIcon />,
    },
    {
      name: "2",
      qty: "2",
      icon: <ApartmentRoundedIcon />,
    },
    {
      name: "3",
      qty: "3",
      icon: <MeetingRoomRoundedIcon />,
    },
    {
      name: "4",
      qty: "4",
      icon: <HotelRoundedIcon />,
    },
    {
      name: "5",
      qty: "5",
      icon: <HotelRoundedIcon />,
    },
    {
      name: "6+",
      qty: "6",
      icon: <HotelRoundedIcon />,
    },
  ];
  const bathroomsOptions = [
    {
      name: "1",
      qty: "1",
      icon: <HomeRoundedIcon />,
    },
    {
      name: "2",
      qty: "2",
      icon: <ApartmentRoundedIcon />,
    },
    {
      name: "3",
      qty: "3",
      icon: <MeetingRoomRoundedIcon />,
    },
    {
      name: "4",
      qty: "4",
      icon: <HotelRoundedIcon />,
    },
    {
      name: "5",
      qty: "5",
      icon: <HotelRoundedIcon />,
    },
    {
      name: "6+",
      qty: "6",
      icon: <HotelRoundedIcon />,
    },
  ];
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          flexGrow: 1,
          mt: "80px",
          boxShadow: "none",
          backgroundColor: "#f8f5f5",
          width: "100%",
          pl: matches ? 0 : "68px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Tabs
          value={index}
          sx={{
            marginTop: "5px",
            //marginLeft: "10px",
            backgroundColor: "transparent",
            width: "100%",
          }}
          onChange={handleChange}
        >
          <TabList
            sx={{
              pl: matches ? 0 : 3,
              justifyContent: "space-between",
              alignItems: "center",
              overflow: "auto",
              scrollSnapType: "x mandatory",
              "&::-webkit-scrollbar": { display: "none" },
              [`&& .${tabClasses.root}`]: {
                flex: "initial",
                bgcolor: "transparent",
                color: "#A2A0B0",
                "&:hover": {
                  bgcolor: "transparent",
                  color: "#7b6cd8",
                },
                [`&.${tabClasses.selected}`]: {
                  color: "#7b6cd8",
                  "&::after": {
                    height: 2,
                    borderTopLeftRadius: 3,
                    borderTopRightRadius: 3,
                    bgcolor: loading ? "transparent" : "#7b6cd8",
                  },
                },
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              {filters.map((filter, i) => (
                <Tab
                  key={i}
                  indicatorInset
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    paddingBottom: "10px",
                    flex: "none",
                    scrollSnapAlign: "start",
                  }}
                >
                  <Skeleton variant="circular" width={40} loading={loading}>
                    {filter.icon}
                  </Skeleton>
                  {/* <Skeleton key={i} variant="text" width={50} loading={loading}> */}
                  <Skeleton
                    variant="rectangular"
                    width={50}
                    sx={{ borderRadius: "8px" }}
                    loading={loading}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "12px",
                        fontWeight: "regular",
                        //color: "#A2A0B0",
                        lineHeight: "14px",
                        marginTop: "5px",
                      }}
                    >
                      {filter.text[locale]}
                    </Typography>
                  </Skeleton>
                </Tab>
              ))}
            </Box>
          </TabList>
        </Tabs>
        {!matchesFilter && (
          <Skeleton
            variant="rectangular"
            width={100}
            height={40}
            loading={loading}
            sx={{
              mx: 4,
            }}
          >
            <Button
              startDecorator={
                <Badge
                  size="md"
                  badgeContent={filterCount}
                  invisible={filterCount > 0 ? false : true}
                  // anchorOrigin={{
                  //   vertical: 'top',
                  //   horizontal: 'left',
                  // }}
                  badgeInset="-8% -220%"
                  slotProps={{
                    badge: {
                      sx: {
                        bgcolor: "#7b6cd8",
                        color: "white",
                      },
                    },
                  }}
                >
                  <TuneIcon />
                </Badge>
              }
              sx={{
                mx: 3,
                mb: 0.6,
                height: 40,
                backgroundColor: "#f8f5f5",
                border:
                  filterCount > 0 ? "2px solid #7b6cd8" : "1px solid #A2A0B0",
                color: filterCount > 0 ? "#7b6cd8" : "#A2A0B0",
                "&:hover": {
                  backgroundColor: "#7b6cd8",
                  border: matchesFilter ? "none" : "1px solid #7b6cd8",
                  color: "white",
                },
              }}
              onClick={toggleDrawer(true)}
            >
              {matchesFilter ? "" : locale === "en" ? "Filters" : "Filtros"}
            </Button>
          </Skeleton>
        )}
      </AppBar>
      <Drawer
        open={openFilter}
        onClose={toggleDrawer(false)}
        anchor="right"
        size="lg"
        sx={{
          zIndex: 10000,
          "& .MuiDrawer-paper": {
            width: matchesFilter2 ? "100%" : "400px",
            backgroundColor: "#f8f5f5",
            border: "none",
            boxShadow: "none",
          },
        }}
        slotProps={{
          content: {
            sx: {
              bgcolor: "transparent",
              boxShadow: "none",
              maxWidth: "715px",
            },
          },
        }}
      >
        <Sheet
          sx={{
            borderRadius: "16px 0 0 16px",
            p: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            height: "100%",
            width: "100%",
          }}
        >
          <ModalClose />
          <DialogTitle>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "24px",
                fontWeight: "medium",
                color: "#6e6e6e",
                pr: 2,
              }}
            >
              {data.filterTitle[locale]}
            </Typography>
          </DialogTitle>
          <Divider inset="none" />
          <DialogContent sx={{ gap: 2, pr: 2 }}>
            <FormControl>
              <FormLabel
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "19px",
                  fontWeight: "medium",
                  color: "#6e6e6e",
                }}
              >
                {data.propertySellingStatus.title[locale]}
              </FormLabel>
              <RadioGroup
                value={_status || ""}
                onChange={(event) => {
                  set_Status(event.target.value);
                  set_RentalOptions("");
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(140px, 1fr))",
                    gap: 1.5,
                  }}
                >
                  {sellingStatusOptions.map((item, index) => (
                    <Card
                      key={index}
                      onClick={() =>
                        set_Status((prevStatus) =>
                          prevStatus === item.value ? "" : item.value
                        )
                      }
                      sx={{
                        borderRadius: "12px",
                        ...(_status === item.name && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                      }}
                    >
                      <CardContent>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                          }}
                        >
                          {item.name}
                        </Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_status === item.name}
                        variant="outlined"
                        value={item.value}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_status === item.value && {
                                borderWidth: 2,
                                borderColor: "#7b6cd8",
                              }),
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            },
                          },
                        }}
                      />
                    </Card>
                  ))}
                </Box>
              </RadioGroup>
              {_status === "For Rent" && (
                <>
                  <FormLabel
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "19px",
                      fontWeight: "medium",
                      color: "#6e6e6e",
                    }}
                  >
                    {data.rentalOptions.title[locale]}
                  </FormLabel>
                  <RadioGroup
                    value={_rentalOptions || ""}
                    onChange={(event) => {
                      set_RentalOptions(event.target.value);
                    }}
                  >
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(140px, 1fr))",
                        gap: 1.5,
                      }}
                    >
                      {rentalOptionsLabels.map((item, index) => (
                        <Card
                          key={index}
                          onClick={() =>
                            set_RentalOptions((prevStatus) =>
                              prevStatus === item.value ? "" : item.value
                            )
                          }
                          sx={{
                            ...(_rentalOptions === item.value && {
                              color: "white",
                              backgroundColor: "#7b6cd8",
                            }),
                            boxShadow: "none",
                            "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                            borderRadius: "12px",
                          }}
                        >
                          <CardContent
                            sx={{
                              display: "flex",
                              justifyContent: "center", // Centers the content horizontally
                              alignItems: "center", // Centers the content vertically
                              textAlign: "left",
                              height: "100%", // Ensures the CardContent takes the full height of the Card
                            }}
                          >
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: "14px",
                                fontWeight: "medium",
                              }}
                            >
                              {item.name}
                            </Typography>
                          </CardContent>
                          <Radio
                            disableIcon
                            overlay
                            checked={_rentalOptions === item.value}
                            variant="outlined"
                            //color="neutral"
                            value={item.value}
                            sx={{ mt: -2 }}
                            slotProps={{
                              action: {
                                sx: {
                                  ...(_rentalOptions === item.value && {
                                    borderWidth: 2,
                                    borderColor: "#7b6cd8",
                                  }),
                                  "&:hover": {
                                    bgcolor: "transparent",
                                  },
                                },
                              },
                            }}
                          />
                        </Card>
                      ))}
                    </Box>
                  </RadioGroup>
                </>
              )}
            </FormControl>

            <FormControl>
              <FormLabel>
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "19px",
                    fontWeight: "medium",
                    color: "#6e6e6e",
                  }}
                >
                  {data.propertyType.title[locale]}
                </Typography>
              </FormLabel>
              <RadioGroup
                value={_type || ""}
                onChange={(event) => {
                  set_Type(event.target.value);
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(120px, 1fr))",
                    gap: 1.5,
                  }}
                >
                  {filters.map((item, index) => (
                    <Card
                      key={index}
                      onClick={() =>
                        set_Type((prevStatus) =>
                          prevStatus === item.id ? "" : item.id
                        )
                      }
                      sx={{
                        ...(_type === item.id && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                        borderRadius: "12px",
                      }}
                    >
                      <CardContent>
                        {item.icon}
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                          }}
                        >
                          {locale === "en" ? item.text.en : item.text.es}
                        </Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_type === item.id}
                        variant="outlined"
                        //color="neutral"
                        value={item.id}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_type === item.id && {
                                borderWidth: 2,
                                borderColor: "#7b6cd8",
                              }),
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            },
                          },
                        }}
                      />
                    </Card>
                  ))}
                </Box>
              </RadioGroup>
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "19px",
                  fontWeight: "medium",
                  color: "#6e6e6e",
                }}
              >
                {data.status.title[locale]}
              </FormLabel>
              <RadioGroup
                value={_stat || ""}
                onChange={(event) => {
                  set_Stat(event.target.value);
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(140px, 1fr))",
                    gap: 1.5,
                  }}
                >
                  {propertyStatusOptions.map((item, index) => (
                    <Tooltip
                      key={index}
                      title={item.tip}
                      arrow
                      placement="top"
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "medium",
                        zIndex: 10000,
                      }}
                    >
                      <Card
                        key={index}
                        onClick={() =>
                          set_Stat((prevStatus) =>
                            prevStatus === item.value ? "" : item.value
                          )
                        }
                        sx={{
                          ...(_stat === item.value && {
                            color: "white",
                            backgroundColor: "#7b6cd8",
                          }),
                          boxShadow: "none",
                          "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                          borderRadius: "12px",
                        }}
                      >
                        <CardContent
                          sx={{
                            display: "flex",
                            justifyContent: "center", // Centers the content horizontally
                            alignItems: "center", // Centers the content vertically
                            textAlign: "left",
                            height: "100%", // Ensures the CardContent takes the full height of the Card
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "14px",
                              fontWeight: "medium",
                            }}
                          >
                            {item.name}
                          </Typography>
                        </CardContent>
                        <Radio
                          disableIcon
                          overlay
                          checked={_stat === item.value}
                          variant="outlined"
                          //color="neutral"
                          value={item.value}
                          sx={{ mt: -2 }}
                          slotProps={{
                            action: {
                              sx: {
                                ...(_stat === item.value && {
                                  borderWidth: 2,
                                  borderColor: "#7b6cd8",
                                }),
                                "&:hover": {
                                  bgcolor: "transparent",
                                },
                              },
                            },
                          }}
                        />
                      </Card>
                    </Tooltip>
                  ))}
                </Box>
              </RadioGroup>
            </FormControl>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" }, // Stack in column on small screens, row on larger screens
                gap: 2,
                justifyContent: "space-between",
                width: "100%", // Ensure the Box takes the full width
              }}
            >
              <FormControl sx={{ flex: 1 }}>
                {" "}
                {/* Flex 1 makes it occupy equal space */}
                <FormLabel
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "19px",
                    fontWeight: "medium",
                    color: "#6e6e6e",
                  }}
                >
                  {data.priceTitle[locale]}
                </FormLabel>
                <Box
                  sx={{
                    display: "flex",
                    width: "100%",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <TextField
                    value={price}
                    onChange={handlePriceChange}
                    placeholder="Enter maximum price"
                    type="number"
                    InputProps={{
                      inputProps: { min: 0 },
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "medium",
                      },
                    }}
                  />
                </Box>
              </FormControl>

              <FormControl sx={{ flex: 1, mt: { xs: 2, sm: 0 } }}>
                {" "}
                {/* Flex 1 for equal space and margin top for spacing in small screens */}
                <FormLabel
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "19px",
                    fontWeight: "medium",
                    color: "#6e6e6e",
                  }}
                >
                  {data.sizeTitle[locale]}
                </FormLabel>
                <Box
                  sx={{
                    display: "flex",
                    width: "100%",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <TextField
                    value={size}
                    onChange={handleSizeChange}
                    placeholder="Enter Size"
                    type="number"
                    InputProps={{
                      inputProps: { min: 0 },
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "medium",
                      },
                    }}
                  />
                </Box>
              </FormControl>
            </Box>

            <FormControl>
              <FormLabel
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "19px",
                  fontWeight: "medium",
                  color: "#6e6e6e",
                }}
              >
                {data.bedroomTitle[locale]}
              </FormLabel>
              <RadioGroup
                value={_bedrooms || 1}
                onChange={(event) => {
                  set_Bedrooms(event.target.value as unknown as number);
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
                    gap: 1.5,
                  }}
                >
                  {bedRoomsOptions.map((item, index) => (
                    <Card
                      key={index}
                      onClick={() =>
                        set_Bedrooms((prevStatus: unknown) =>
                          prevStatus === item.qty ? 0 : parseInt(item.qty)
                        )
                      }
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        ...(_bedrooms === (item.qty as unknown as number) && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                        borderRadius: "12px",
                      }}
                    >
                      <CardContent>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                          }}
                        >
                          {item.name}
                        </Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_bedrooms === (item.qty as unknown as number)}
                        variant="outlined"
                        //color="neutral"
                        value={item.qty}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_bedrooms ===
                                (item.qty as unknown as number) && {
                                borderWidth: 2,
                                borderColor: "#7b6cd8",
                              }),
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            },
                          },
                        }}
                      />
                    </Card>
                  ))}
                </Box>
              </RadioGroup>
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "19px",
                  fontWeight: "medium",
                  color: "#6e6e6e",
                }}
              >
                {data.bathroomTitle[locale]}
              </FormLabel>
              <RadioGroup
                value={_bathrooms || 1}
                onChange={(event) => {
                  set_Bathrooms(event.target.value as unknown as number);
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
                    gap: 1.5,
                  }}
                >
                  {bathroomsOptions.map((item, index) => (
                    <Card
                      key={index}
                      onClick={() =>
                        set_Bathrooms((prevStatus: unknown) =>
                          prevStatus === item.qty ? 0 : parseInt(item.qty)
                        )
                      }
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        ...(_bathrooms === (item.qty as unknown as number) && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                        borderRadius: "12px",
                      }}
                    >
                      <CardContent>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            fontWeight: "medium",
                          }}
                        >
                          {item.name}
                        </Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_bathrooms === (item.qty as unknown as number)}
                        variant="outlined"
                        //color="neutral"
                        value={item.qty}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_bathrooms ===
                                (item.qty as unknown as number) && {
                                borderWidth: 2,
                                borderColor: "#7b6cd8",
                              }),
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            },
                          },
                        }}
                      />
                    </Card>
                  ))}
                </Box>
              </RadioGroup>
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "19px",
                  fontWeight: "medium",
                  color: "#6e6e6e",
                }}
              >
                {data.amenities.amenitiesTitle[locale]}
              </FormLabel>
              <Select
                multiple
                value={_selectedAmenities}
                onChange={handleAmenityChange}
                input={<OutlinedInput id="select-multiple-chip" />}
                sx={{
                  borderRadius: "12px",
                }}
                MenuProps={{
                  sx: {
                    zIndex: 10001,
                  },
                  PaperProps: {
                    style: {
                      maxHeight: 324, // You can change this value to fit your design
                      width: 250, // Adjust width to match the input field or other UI elements
                      borderRadius: 12,
                      boxShadow: "0 2px 10px 0 rgba(0,0,0,0.1)",
                      padding: "8px",
                      fontFamily: "Poppins",
                      fontSize: "14px",
                      fontWeight: "medium",
                      color: "#6e6e6e",
                    },
                  },
                }}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                    {(selected as unknown as string[]).map((amenity, index) => (
                      <Chip
                        key={index}
                        size="sm"
                        variant="soft"
                        color="primary"
                        sx={{
                          m: 0.5,
                          fontFamily: "Poppins",
                          fontSize: "11px",
                          fontWeight: "medium",
                          padding: "4px 10px",
                        }}
                      >
                        {amenity}
                      </Chip>
                    ))}
                  </Box>
                )}
                ref={selectRef}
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
              {/* {_selectedAmenities.includes("Custom") && ( */}
              <TextField
                //label="Custom Amenity"
                placeholder={data.custom_text[locale]}
                value={customAmenity}
                onChange={handleCustomAmenityChange}
                sx={{
                  mt: 2,
                  mb: 2,
                  width: "100%",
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
                      <Button
                        sx={{
                          //borderRadius: "px",
                          ontFamily: "Poppins",
                          fontSize: "14px",
                          fontWeight: "medium",

                          backgroundColor: "#ffffff",
                          color: "#7b6cd8",
                          "&:hover": {
                            backgroundColor: "#dadada",
                            color: "#ffffff",
                          },
                        }}
                        onClick={addCustomAmenity}
                      >
                        {data.add_button_text[locale]}
                      </Button>
                    </InputAdornment>
                  ),
                }}
              />
              {/* )} */}
            </FormControl>
          </DialogContent>
          <Divider sx={{ mt: "auto" }} />
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            useFlexGap
            spacing={1}
          >
            <Button
              variant="outlined"
              color="neutral"
              sx={{
                width: "100%",
                borderRadius: "12px",
                padding: "12px",
              }}
              onClick={() => {
                setType("");
                setAmenities(
                  data.amenities.options.map((option) => option.label[locale])
                );
                setBedrooms(0);
                set_Bedrooms(0);
                set_Bathrooms(0);
                setBathrooms(0);
                setPrice([0]);
                setSize([0]);
                setPriceRange([0]);
                setSizeRange([0]);
                set_PriceRange([0]);
                set_SizeRange([0]);
                setStatus("");
                set_Status("");
                setStat("");
                set_Stat("");
                setRentalOptions("");
                set_RentalOptions("");
                setType("");
                set_Type("");
                setSelectedAmenities([]);
                setCustomAmenity("");
                setFilterCount(0);
                setOpenFilter(false);
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  fontWeight: "medium",
                }}
              >
                {text.clear[locale]}
              </Typography>
            </Button>
            <Button
              sx={{
                width: "100%",
                backgroundColor: "#7b6cd8",
                borderRadius: "12px",
                padding: "12px",
              }}
              onClick={() => {
                applyFilters();
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  fontWeight: "medium",
                  color: "white",
                }}
              >
                {text.apply[locale]}
              </Typography>
            </Button>
          </Stack>
        </Sheet>
      </Drawer>
    </>
  );
};

export default Filters;
