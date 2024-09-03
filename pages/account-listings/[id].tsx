import { LayoutPageProps, Property } from "@/app/utils/interfaces";
import { GetServerSideProps } from "next";
import useProperties from "@/app/contexts/useProperties";
import supabase from "../../lib/supabaseClient";
import { useRouter } from "next/router";
import { Box, Container, FormControlLabel, FormGroup, Typography } from "@mui/material";
import PropertyCard from "@/app/components/PropertyCard";
import { Grid, Stack } from "@mui/joy";
import { useState } from "react";
import { tables } from "@/app/utils/data";
import "../../src/app/globals.css";
import Swal from 'sweetalert2'
import { styled } from '@mui/material/styles';
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";

interface AccountListingsProps {
  properties: Property[];
  layout: LayoutPageProps;
}

interface HomePageProps {
  layout: LayoutPageProps;
}

const AccountListings = ({ properties,layout }: AccountListingsProps) => {
  const router = useRouter();
  const { locale } = router;
  const [open, setOpen] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(['all']);
  

  const BpIcon = styled('span')(({ theme }) => ({
    borderRadius: 3,
    width: 16,
    height: 16,
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 0 0 1px rgb(16 22 26 / 40%)'
        : 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
    backgroundColor: theme.palette.mode === 'dark' ? '#394b59' : '#f5f8fa',
    backgroundImage:
      theme.palette.mode === 'dark'
        ? 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))'
        : 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
    '.Mui-focusVisible &': {
      outline: '2px auto rgba(19,124,189,.6)',
      outlineOffset: 2,
    },
    'input:hover ~ &': {
      backgroundColor: theme.palette.mode === 'dark' ? '#30404d' : '#ebf1f5',
    },
    'input:disabled ~ &': {
      boxShadow: 'none',
      background:
        theme.palette.mode === 'dark' ? 'rgba(57,75,89,.5)' : 'rgba(206,217,224,.5)',
    },
  }));
  
  const BpCheckedIcon = styled(BpIcon)({
    backgroundColor: '#8771D1',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
    '&::before': {
      display: 'block',
      width: 16,
      height: 16,
      backgroundImage:
        "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
        " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
        "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
      content: '""',
    },
    'input:hover ~ &': {
      backgroundColor: '#8771D1',
    },
  });

  function BpCheckbox(props: CheckboxProps) {
    return (
      <Checkbox
        sx={{
          '&:hover': { bgcolor: 'transparent' },
        }}
        disableRipple
        color="default"
        checkedIcon={<BpCheckedIcon />}
        icon={<BpIcon />}
        inputProps={{ 'aria-label': 'Checkbox demo' }}
        {...props}
      />
    );
  }

  const handleStatusChange = (status: string) => {
    if (status === 'all') {
      setSelectedStatuses(['all']);
    } else {
      setSelectedStatuses((prevStatuses) => {
        if (prevStatuses.includes(status)) {
          return prevStatuses.filter((s) => s !== status);
        } else {
          const updatedStatuses = prevStatuses.filter((s) => s !== 'all');
          return [...updatedStatuses, status];
        }
      });
    }
  };

  const filteredProperties = properties.filter((property) => {
    if (selectedStatuses.includes('all')) {
      return true;
    }
    if (selectedStatuses.includes('draft') && property.draft) {
      return true;
    }
    if (selectedStatuses.includes('undraft') && !property.draft) {
      return true;
    }
    if (selectedStatuses.includes(property.listing_status)) {
      return true;
    }
    return false;
  });

  const handleDraft = async (property: Property) => {
    if (property.draft === true) {
      await supabase
        .from("properties")
        .update({ draft: false })
        .eq("id", property.id);

        Swal.fire({
          icon: "success",
          title: "Listing is now live!",
          text: "Your listing is now live and visible to the public.",
        });
      
    } else {
      await supabase
        .from("properties")
        .update({ draft: true })
        .eq("id", property.id);

        Swal.fire({
          icon: "success",
          title: "Listing is now hidden!",
          text: "Your listing is now hidden and not visible to the public.",
        });
    }
  };

  const handleDelistEnlist = async (property: Property) => {
    if (property.listing_status === "listed") {
      await supabase
        .from(`${tables.properties}`)
        .update({ listing_status: "delisted", updated_at: new Date() })
        .eq("id", property.id);

        Swal.fire({
          icon: "success",
          title: "Listing is now delisted!",
          text: "Your listing is now delisted and not visible to the public.",
        });
        
    } else if (property.listing_status === "delisted") {

      const company = await supabase
        .from(`${tables.companies}`)
        .select('tokens')
        .eq('owner_id', property.owner_id);

        if (company.data)
          console.log(company.data[0]);
        
      if (company.data && company.data[0].tokens === 0) {

        Swal.fire({
          icon: "error",
          title: "Insufficient tokens!",
          text: "You do not have enough tokens to list this property.",
        });

        return;
      }else if (company.data && company.data[0].tokens > 0) {
        await supabase
        .from(`${tables.companies}`)
        .update({ 
          tokens: company.data[0].tokens - 1,
          updated_at: new Date(),
         })
        .eq('owner_id', property.owner_id);

        await supabase
        .from(`${tables.properties}`)
        .update({ 
          listing_status: 'listed',
          updated_at: new Date(), 
        })
        .eq('id', property.id);

        Swal.fire({
          icon: "success",
          title: "Listing is now live!",
          text: "Your listing is now live and visible to the public.",
        });
      }
    }
  };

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
          {layout?.listings_title[locale as string]}
        </Typography>
      </Box>
      <Box
        sx={{
          marginTop: "20px",
          borderRadius: "12px",
          backgroundColor: "white",
          padding: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          fontSize: "20px",
          fontFamily: "Poppins",
          fontWeight: "medium",
          
        }}
      >
        <Typography sx={{
          fontFamily: "Poppins",
          fontWeight: "medium",
          fontSize: "18px",
          color: "#A2A0B0",
        }}>{layout?.filters.filterTitle[locale as string]}</Typography>
        <FormGroup row >
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('all')}
                onChange={() => handleStatusChange('all')}
                // sx={{
                //   '& .MuiSvgIcon-root': {
                //     borderRadius: '10px', // Customize border radius here
                //   },
                //   color: '#A2A0B0', // Default color
                //   '&.Mui-checked': {
                //     color: '#8771D1', // Customize selected color here
                //   },
                  
                // }}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_all_text[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('listed')}
                onChange={() => handleStatusChange('listed')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_listed_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('delisted')}
                onChange={() => handleStatusChange('delisted')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_delisted_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('draft')}
                onChange={() => handleStatusChange('draft')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_draft_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedStatuses.includes('undraft')}
                onChange={() => handleStatusChange('undraft')}
                sx={{
                  '&:hover': { bgcolor: 'transparent' },
                }}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
              />
            }
            label={layout?.filter_undraft_title[locale as string]}
            sx={{
              fontWeight: 'bold',
              color: '#A2A0B0',
              '& .MuiFormControlLabel-label': {
                fontSize: '1rem',
                color: '#A2A0B0',
              },
            }}
          />
        </FormGroup>
      </Box>
      <Box>
        <Stack
          sx={{
            width: "100%",
            marginTop: "40px",
          }}
        >
          <Grid
            container
            rowSpacing={4}
            columnSpacing={{ xs: 2, md: 2 }}
            sx={{
              width: "100%",
            }}
            columns={{ xs: 5, sm: 6, md: 6, lg: 12 }}
          >
            {filteredProperties.map((property, index) => (
              <Grid xs={5} sm={2} md={2} lg={2} key={index}>
                <PropertyCard
                  property={property}
                  locale={locale}
                  setOpen={setOpen}
                  realtorMode={true}
                  onDraft={handleDraft}
                  onDelistEnlist={handleDelistEnlist}
                  texts={layout}

                />
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Box>
    </Container>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string };
  const data = await client.fetch(pageLayoutQuery);
  

  const { data: properties, error } = await supabase
    .from(`${tables.properties}`)
    .select("*")
    .eq("owner_id", id);

  if (error) {
    console.error("Error fetching listings:", error);
    return { props: { 
      properties: [],
      layout: data[0],
     } };
  }

  if (!data) {
    return {
      notFound: true,
    };
  }

  return { props: { 
    properties, 
    layout: data[0],
  } };
};

export default AccountListings;
