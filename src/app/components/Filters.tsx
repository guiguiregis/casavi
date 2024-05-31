import * as React from "react";
import Chip from "@mui/joy/Chip";
import Tabs from "@mui/joy/Tabs";
import TabList from "@mui/joy/TabList";
import Tab, { tabClasses } from "@mui/joy/Tab";
import TabPanel from "@mui/joy/TabPanel";
import { FC } from "react";
import {
  AppBar,
  InputLabel,
  MenuItem,
  OutlinedInput,
  TextField,
  Typography,
  useMediaQuery,
  Select,
  InputAdornment,
  //Chip,
} from "@mui/material";
import Button from "@mui/joy/Button";
import TuneIcon from "@mui/icons-material/Tune";
import Drawer from "@mui/joy/Drawer";
import List from "@mui/joy/List";
import Divider from "@mui/joy/Divider";
import ListItem from "@mui/joy/ListItem";
import ListItemButton from "@mui/joy/ListItemButton";
import DialogTitle from "@mui/joy/DialogTitle";
import DialogContent from "@mui/joy/DialogContent";
import ModalClose from "@mui/joy/ModalClose";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import FormHelperText from "@mui/joy/FormHelperText";
import Stack from "@mui/joy/Stack";
import RadioGroup from "@mui/joy/RadioGroup";
import Radio from "@mui/joy/Radio";
import Sheet from "@mui/joy/Sheet";
import Switch from "@mui/joy/Switch";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import MeetingRoomRoundedIcon from "@mui/icons-material/MeetingRoomRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import Done from "@mui/icons-material/Done";
import AspectRatio from "@mui/joy/AspectRatio";
import Checkbox from "@mui/joy/Checkbox";
import { Card, CardContent, Box, Container } from "@mui/joy";
import { CssVarsProvider } from "@mui/joy/styles";
import Skeleton from "@mui/joy/Skeleton";
import Slider, { sliderClasses } from "@mui/joy/Slider";
import { useSearch } from "../contexts/SearchContext";
import Badge from "@mui/joy/Badge";
//import Select from "@mui/joy/Select";
//import Option from "@mui/joy/Option";

interface FilterProps {
  filters: { id: string; text: { en: string; es: string }; icon: any }[];
  index: number;
  setIndex: (index: number) => void;
  setPage: (index: number) => void;
  setLoading: any;
  loading?: boolean;
  searchLoading?: boolean;
  setSearchLoading?: any;
  locale: any;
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
  const [_status, set_Status] = React.useState(status);
  const [_rentalOptions, set_RentalOptions] = React.useState("");
  const [_type, set_Type] = React.useState(type);
  const [price, setPrice] = React.useState([0, 100]);
  const [_priceRange, set_PriceRange] = React.useState(priceRange);
  const [size, setSize] = React.useState([0, 100]);
  const [_sizeRange, set_SizeRange] = React.useState(sizeRange);
  const [_stat, set_Stat] = React.useState(stat);
  const [_bedrooms, set_Bedrooms] = React.useState(bedrooms);
  const [_bathrooms, set_Bathrooms] = React.useState(bathrooms);
  const [_selectedAmenities, set_SelectedAmenities] = React.useState<string[]>(
    selectedAmenities
  );
  const [_customAmenity, set_CustomAmenity] = React.useState("");
  const [amenities, setAmenities] = React.useState([
    "Free Parking",
    "Home security",
    "Gym",
    "Pool",
    "24 Hour Security",
    "Access Control",
  ]);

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

  const handlePriceChange = (event: any, newValue: any) => {
    setPrice(newValue);
    set_PriceRange([
      mapSliderValueToPrice(newValue[0]),
      mapSliderValueToPrice(newValue[1]),
    ]);
  };

  const handleSizeChange = (event: any, newValue: any) => {
    setSize(newValue);
    set_SizeRange([
      mapSliderValueToSize(newValue[0]),
      mapSliderValueToSize(newValue[1]),
    ]);
  };

  const valueText = (value: any) => {
    // Map the slider value to actual price range
    const realValue = mapSliderValueToPrice(value);
    return `${realValue} USD`;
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

  const applyFilters = () => {
    let updatedFilterCount = 0;
    if(_status !== ""){
      updatedFilterCount++;
    }
    setStatus(_status);
    if(_rentalOptions !== ""){
      updatedFilterCount++;
    }
    setRentalOptions(_rentalOptions);
    if(_type !== ""){
      updatedFilterCount++;
    }
    setType(_type);
    if(_priceRange[0] !== 100000 || _priceRange[1] !== 500000){
      updatedFilterCount++;
    }
    setPriceRange(_priceRange);
    if(_sizeRange[0] !== 100 || _sizeRange[1] !== 6900){
      updatedFilterCount++;
    }
    setSizeRange(_sizeRange);
    if(_stat !== ""){
      updatedFilterCount++;
    }
    setStat(_stat);
    if(_bedrooms > 0){
      updatedFilterCount++;
    }
    setBedrooms(_bedrooms);
    if(_bathrooms > 0){
      updatedFilterCount++;
    }
    setBathrooms(_bathrooms);
    if(_selectedAmenities.length > 0){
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

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          flexGrow: 1,
          mt: "80px",
          //overflowX: "hidden",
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
                  <Skeleton
                    key={i}
                    variant="circular"
                    width={40}
                    loading={loading}
                  >
                    {filter.icon}
                  </Skeleton>
                  {/* <Skeleton key={i} variant="text" width={50} loading={loading}> */}
                  <Skeleton
                    key={i}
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
                      {locale === "en" ? filter.text.en : filter.text.es}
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
            {/* <Badge>
              
            </Badge> */}
            <Button
              startDecorator={
                <Badge size="md" badgeContent={filterCount} invisible={filterCount>0?false:true}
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
                border: filterCount > 0 ? "2px solid #7b6cd8" : "1px solid #A2A0B0",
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
        size={matches ? "lg" : "md"}
        sx={{
          zIndex: 10000,
        }}
      >
        <Sheet
          sx={{
            p: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            height: "100%",
            overflow: "auto",
            mt: 4,
            width: "100%",
          }}
        >
          <ModalClose />
          <DialogTitle>Filters</DialogTitle>
          <Divider inset="none" />
          <DialogContent sx={{ gap: 2 }}>

            <FormControl>
              <FormLabel sx={{ typography: "title-md", fontWeight: "bold" }}>
                Property Selling Status
              </FormLabel>
              <RadioGroup
                value={_status || ""}
                onChange={(event) => {
                  //event.target.value
                  const selectedValue = event.target.value;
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
                  {[
                    {
                      name: "For Sale",
                      icon: <HomeRoundedIcon />,
                    },
                    {
                      name: "For Rent",
                      icon: <ApartmentRoundedIcon />,
                    },
                  ].map((item) => (
                    <Card
                      key={item.name}
                      sx={{
                        ...(_status === item.name && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                      }}
                    >
                      <CardContent>
                        <Typography>{item.name}</Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_status === item.name}
                        variant="outlined"
                        value={item.name}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_status === item.name && {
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
                    sx={{ typography: "title-sm", fontWeight: "bold" }}
                  >
                    Rental Options
                  </FormLabel>
                  <RadioGroup
                    value={_rentalOptions || ""}
                    onChange={(event) => {
                      set_RentalOptions((prevStatus) =>
                        prevStatus === event.target.value
                          ? ""
                          : event.target.value
                      );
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
                      ].map((item) => (
                        <Card
                          key={item.name}
                          sx={{
                            ...(_rentalOptions === item.name && {
                              color: "white",
                              backgroundColor: "#7b6cd8",
                            }),
                            boxShadow: "none",
                            "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                          }}
                        >
                          <CardContent>
                            <Typography sx={{}}>{item.name}</Typography>
                          </CardContent>
                          <Radio
                            disableIcon
                            overlay
                            checked={_rentalOptions === item.name}
                            variant="outlined"
                            //color="neutral"
                            value={item.name}
                            sx={{ mt: -2 }}
                            slotProps={{
                              action: {
                                sx: {
                                  ...(_rentalOptions === item.name && {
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
              <FormLabel sx={{ typography: "title-md", fontWeight: "bold" }}>
                Property Type
              </FormLabel>
              <RadioGroup
                value={_type || ""}
                onChange={(event) => {
                  set_Type((prevStatus) =>
                    prevStatus === event.target.value ? "" : event.target.value
                  );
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
                  {filters.map((item) => (
                    <Card
                      key={item.id}
                      sx={{
                        ...(_type === item.id && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                      }}
                    >
                      <CardContent>
                        {item.icon}
                        <Typography>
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
              <FormLabel sx={{ typography: "title-md", fontWeight: "bold" }}>
                Price
              </FormLabel>
              <Box
                sx={{
                  display: "flex",
                  gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",

                  alignItems: "flex-start",
                  justifyContent: "center",
                  flexDirection: "column",
                  mx: 3,
                }}
              >
                <Typography>
                  {`Price range: ${mapSliderValueToPrice(
                    price[0]
                  )} USD - ${mapSliderValueToPrice(price[1])} USD`}
                </Typography>
                <Slider
                  getAriaLabel={() => "Price range"}
                  defaultValue={[10, 20]}
                  value={price}
                  marks={[
                    {
                      value: 0,
                      label: "USD 100 000",
                    },
                    {
                      value: 100,
                      label: "USD 500 000",
                    },
                  ]}
                  onChange={handlePriceChange}
                  getAriaValueText={valueText}
                  sx={{
                    color: "#7b6cd8",
                    [`& [style*="left:0%"], & [style*="left: 0%"]`]: {
                      [`&.${sliderClasses.markLabel}`]: {
                        transform: "none",
                      },
                      [`& .${sliderClasses.valueLabel}`]: {
                        left: "calc(var(--Slider-thumbSize) / 2)",
                        borderBottomLeftRadius: 0,
                        "&::before": {
                          left: 0,
                          transform: "translateY(100%)",
                          borderLeftColor: "currentColor",
                        },
                      },
                    },
                    [`& [style*="left:100%"], & [style*="left: 100%"]`]: {
                      [`&.${sliderClasses.markLabel}`]: {
                        transform: "translateX(-100%)",
                      },
                      [`& .${sliderClasses.valueLabel}`]: {
                        right: "calc(var(--Slider-thumbSize) / 2)",
                        borderBottomRightRadius: 0,
                        "&::before": {
                          left: "initial",
                          right: 0,
                          transform: "translateY(100%)",
                          borderRightColor: "currentColor",
                        },
                      },
                    },
                  }}
                />
              </Box>
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{ typography: "title-md", fontWeight: "bold", mt: 2 }}
              >
                Status
              </FormLabel>
              <RadioGroup
                value={_stat || ""}
                onChange={(event) => {
                  set_Stat((prevStatus) =>
                    prevStatus === event.target.value ? "" : event.target.value
                  );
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
                  ].map((item) => (
                    <Card
                      key={item.name}
                      sx={{
                        ...(_stat === item.name && {
                          color: "white",
                          backgroundColor: "#7b6cd8",
                        }),
                        boxShadow: "none",
                        "&:hover": { bgcolor: "#7b6cd8", color: "white" },
                      }}
                    >
                      <CardContent>
                        <Typography>{item.name}</Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={_stat === item.name}
                        variant="outlined"
                        //color="neutral"
                        value={item.name}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(_stat === item.name && {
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
              <FormLabel sx={{ typography: "title-md", fontWeight: "bold" }}>
                Size
              </FormLabel>
              <Box
                sx={{
                  display: "flex",
                  gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",

                  alignItems: "flex-start",
                  justifyContent: "center",
                  flexDirection: "column",
                  mx: 3,
                }}
              >
                <Typography>
                  {`Size range: ${mapSliderValueToSize(
                    size[0]
                  )}m2 - ${mapSliderValueToSize(size[1])}m2`}
                </Typography>
                <Slider
                  getAriaLabel={() => "Size range"}
                  defaultValue={[0, 100]}
                  value={size}
                  marks={[
                    {
                      value: 0,
                      label: "100m2",
                    },
                    {
                      value: 100,
                      label: "6900m2",
                    },
                  ]}
                  onChange={handleSizeChange}
                  getAriaValueText={valueText}
                  sx={{
                    color: "#7b6cd8",
                    [`& [style*="left:0%"], & [style*="left: 0%"]`]: {
                      [`&.${sliderClasses.markLabel}`]: {
                        transform: "none",
                      },
                      [`& .${sliderClasses.valueLabel}`]: {
                        left: "calc(var(--Slider-thumbSize) / 2)",
                        borderBottomLeftRadius: 0,
                        "&::before": {
                          left: 0,
                          transform: "translateY(100%)",
                          borderLeftColor: "currentColor",
                        },
                      },
                    },
                    [`& [style*="left:100%"], & [style*="left: 100%"]`]: {
                      [`&.${sliderClasses.markLabel}`]: {
                        transform: "translateX(-100%)",
                      },
                      [`& .${sliderClasses.valueLabel}`]: {
                        right: "calc(var(--Slider-thumbSize) / 2)",
                        borderBottomRightRadius: 0,
                        "&::before": {
                          left: "initial",
                          right: 0,
                          transform: "translateY(100%)",
                          borderRightColor: "currentColor",
                        },
                      },
                    },
                  }}
                />
              </Box>
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{ typography: "title-md", fontWeight: "bold", mt: 2 }}
              >
                Bedrooms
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
                  {[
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
                  ].map((item) => (
                    <Card
                      key={item.name}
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
                      }}
                    >
                      <CardContent>
                        <Typography>{item.name}</Typography>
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
                sx={{ typography: "title-md", fontWeight: "bold", mt: 2 }}
              >
                Bathrooms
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
                  {[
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
                  ].map((item) => (
                    <Card
                      key={item.name}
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
                      }}
                    >
                      <CardContent>
                        <Typography>{item.name}</Typography>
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
                sx={{ typography: "title-md", fontWeight: "bold", mt: 2 }}
              >
                Amenities
              </FormLabel>
              <Select
                multiple
                value={_selectedAmenities}
                onChange={handleAmenityChange}
                input={<OutlinedInput id="select-multiple-chip" />}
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
                    },
                  },
                }}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                    {(selected as unknown as string[]).map((amenity) => (
                      <Chip
                        key={amenity}
                        size="sm"
                        variant="soft"
                        color="primary"
                        sx={{ m: 0.5 }}
                      >
                        {amenity}
                      </Chip>
                    ))}
                  </Box>
                )}
              >
                {amenities.map((amenity) => (
                  <MenuItem key={amenity} value={amenity}>
                    {amenity}
                  </MenuItem>
                ))}
                <MenuItem value={"Custom"}>Custom</MenuItem>
              </Select>
              {_selectedAmenities.includes("Custom") && (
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
              }}
              onClick={() => {
                setType("");
                setAmenities([
                  "Free Parking",
                  "Home security",
                  "Gym",
                  "Pool",
                  "24 Hour Security",
                  "Access Control",
                ]);
                setBedrooms(0);
                set_Bedrooms(0);
                set_Bathrooms(0);
                setBathrooms(0);
                setPrice([0, 100]);
                setSize([0, 100]);
                setPriceRange([100000, 500000]);
                setSizeRange([100, 6900]);
                set_PriceRange([100000, 500000]);
                set_SizeRange([100, 6900]);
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
              {locale === "en" ? "Clear" : "Limpiar Filtros"}
            </Button>
            <Button
              sx={{
                width: "100%",
                backgroundColor: "#7b6cd8",
              }}
              onClick={() => {
                applyFilters();
              }}
            >
              {locale === "en" ? "Apply Filters" : "Apply filters"}
            </Button>
          </Stack>
        </Sheet>
      </Drawer>
    </>
  );
};

export default Filters;
