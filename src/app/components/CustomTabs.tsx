import React, { FC } from "react";
import { Tabs, Tab, Box } from "@mui/material";

interface TabsProps {
    data: string[];
    setValue: any;
    value: any;
}

const CustomTabs: FC<TabsProps> = ({data, setValue, value}) => {
  //const [value, setValue] = React.useState(0);
  const agents = data;
  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="agent tabs"
        variant="fullWidth"
        TabIndicatorProps={{
          style: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          backgroundColor: "#e4e4e4",
          py: 0.5,
          height: "20px",
          borderRadius: "29px",
          //color: "#ffffff",
          ".MuiTabs-flexContainer": {
            justifyContent: "space-around",
          },
          ".MuiTab-root": {
            color: '#4a4a4a',
            borderRadius: "25px",
            margin: "0 6px",
            fontSize: "14px",
            minHeight: "32px", // Reduced height for the tab items
            padding: "6px 12px", // Adjust padding to reduce height further if necessary
            textTransform: 'none',
            "&.Mui-selected": {
              backgroundColor: "#8771D1",
              color: '#ffffff',
              
            },
          },
          
          minHeight: '40px', // Reduced height for the overall tabs container
        }}
      >
        {agents.map((agent, index) => (
          <Tab
            label={agent.replace("_", " ")}
            {...a11yProps(index)}
            key={agent}
          />
        ))}
      </Tabs>
    </Box>
  );
}

function a11yProps(index: any) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default CustomTabs;
