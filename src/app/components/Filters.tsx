import * as React from "react";
import Chip from "@mui/joy/Chip";
import Tabs from "@mui/joy/Tabs";
import TabList from "@mui/joy/TabList";
import Tab, { tabClasses } from "@mui/joy/Tab";
import TabPanel from "@mui/joy/TabPanel";
import { FC } from "react";
import { AppBar, Typography, useMediaQuery } from "@mui/material";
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

interface FilterProps {
  filters: { text: { en: string; es: string }; icon: any }[];
  index: number;
  setIndex: (index: number) => void;
  setPage: (index: number) => void;
  setLoading: any;
  loading?: boolean;
  searchLoading?: boolean;
  setSearchLoading?: any;
  locale: any;
  scrollBack:any;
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
    scrollBack
  } = props;
  // const [index, setIndex] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [type, setType] = React.useState("Guesthouse");
  const [amenities, setAmenities] = React.useState([0, 6]);

  const toggleDrawer =
    (inOpen: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setOpen(inOpen);
    };

  const matches = useMediaQuery("(max-width:950px)");
  const matchesFilter = useMediaQuery("(max-width:475px)");
  const matchesFilter2 = useMediaQuery("(max-width:590px)");

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          flexGrow: 1,
          mt: "80px",
          //overflowX: "hidden",
          //boxShadow: "none",
          backgroundColor: "#f8f5f5",
          width: "100%",
          pl: matches ? 0 : "68px",
          display:'flex',
          flexDirection:'row',
          alignItems:'center',
          justifyContent:'space-between'
        }}
      >
        <Tabs
          value={index}
          
          sx={{
            marginTop: "5px",
            marginLeft: "10px",
            backgroundColor: "transparent",
            width: matchesFilter ? '55vw' : '70vw',
          }}
          onChange={(event, value) => {
            setIndex(value as number);
            setSearchLoading(true);
            setPage(1);
            scrollBack();
          }}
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
                    width={50}
                    loading={loading}
                  >
                    {filter.icon}
                  </Skeleton>
                  <Skeleton key={i} variant="text" width={60} loading={loading}>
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
            startDecorator={<TuneIcon />}
            sx={{
              mx: 4,
              mb: 0.6,
              height: 40,
              backgroundColor: "#f8f5f5",
              border: matchesFilter ? "none" : "1px solid #A2A0B0",
              color: "#A2A0B0",
              "&:hover": {
                backgroundColor: "#7b6cd8",
                border: matchesFilter ? "none" :  "1px solid #7b6cd8",
                color: "white",
              },
            }}
            onClick={toggleDrawer(true)}
          >
            {matchesFilter ? "" : locale === "en" ? "Filters" : "Filtros"}
          </Button>
        </Skeleton>
      </AppBar>
      <Drawer
        open={open}
        onClose={toggleDrawer(false)}
        anchor="right"
        sx={{
          zIndex: 10000,
        }}
      >
        <Sheet
          sx={{
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            height: "100%",
            overflow: "auto",
          }}
        >
          <ModalClose />
          <DialogTitle>Filters</DialogTitle>
          <Divider inset="none" />
          <DialogContent sx={{ gap: 2 }}>
            <FormControl>
              <FormLabel sx={{ typography: "title-md", fontWeight: "bold" }}>
                Property type
              </FormLabel>
              <RadioGroup
                value={type || ""}
                onChange={(event) => {
                  setType(event.target.value);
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
                      name: "House",
                      icon: <HomeRoundedIcon />,
                    },
                    {
                      name: "Apartment",
                      icon: <ApartmentRoundedIcon />,
                    },
                    {
                      name: "Guesthouse",
                      icon: <MeetingRoomRoundedIcon />,
                    },
                    {
                      name: "Hotel",
                      icon: <HotelRoundedIcon />,
                    },
                  ].map((item) => (
                    <Card
                      key={item.name}
                      sx={{
                        boxShadow: "none",
                        "&:hover": { bgcolor: "background.level1" },
                      }}
                    >
                      <CardContent>
                        {item.icon}
                        <Typography>{item.name}</Typography>
                      </CardContent>
                      <Radio
                        disableIcon
                        overlay
                        checked={type === item.name}
                        variant="outlined"
                        color="neutral"
                        value={item.name}
                        sx={{ mt: -2 }}
                        slotProps={{
                          action: {
                            sx: {
                              ...(type === item.name && {
                                borderWidth: 2,
                                borderColor:
                                  "var(--joy-palette-primary-outlinedBorder)",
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

            <Typography fontWeight="bold" sx={{ mt: 1 }}>
              Amenities
            </Typography>
            <div role="group" aria-labelledby="rank">
              <List
                orientation="horizontal"
                size="sm"
                sx={{
                  "--List-gap": "12px",
                  "--ListItem-radius": "20px",
                }}
              >
                {["Wi-fi", "Washer", "A/C", "Kitchen"].map((item, index) => {
                  const selected = amenities.includes(index);
                  return (
                    <ListItem key={item}>
                      <AspectRatio
                        variant={selected ? "solid" : "outlined"}
                        color={selected ? "primary" : "neutral"}
                        ratio={1}
                        sx={{ width: 20, borderRadius: 20, ml: -0.5, mr: 0.75 }}
                      >
                        <div>{selected && <Done />}</div>
                      </AspectRatio>
                      <Checkbox
                        size="sm"
                        color="neutral"
                        disableIcon
                        overlay
                        label={item}
                        variant="outlined"
                        checked={selected}
                        onChange={(event) =>
                          setAmenities((prev) => {
                            const set = new Set([...prev, index]);
                            if (!event.target.checked) {
                              set.delete(index);
                            }
                            // @ts-ignore
                            return [...set];
                          })
                        }
                        slotProps={{
                          action: {
                            sx: {
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            },
                          },
                        }}
                      />
                    </ListItem>
                  );
                })}
              </List>
            </div>

            <Typography fontWeight="bold" sx={{ mt: 2 }}>
              Booking options
            </Typography>
            <FormControl orientation="horizontal">
              <Box sx={{ flex: 1, pr: 1 }}>
                <FormLabel sx={{ typography: "title-sm" }}>
                  Instant booking
                </FormLabel>
                <FormHelperText sx={{ typography: "body-sm" }}>
                  Listings that you can book without waiting for host approval.
                </FormHelperText>
              </Box>
              <Switch />
            </FormControl>

            <FormControl orientation="horizontal">
              <Box sx={{ flex: 1, mt: 1, mr: 1 }}>
                <FormLabel sx={{ typography: "title-sm" }}>
                  Self check-in
                </FormLabel>
                <FormHelperText sx={{ typography: "body-sm" }}>
                  Easy access to the property when you arrive.
                </FormHelperText>
              </Box>
              <Switch />
            </FormControl>
          </DialogContent>
        </Sheet>
      </Drawer>
    </>
  );
};

export default Filters;
