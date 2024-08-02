import { Property } from "@/app/utils/interfaces";
import { GetServerSideProps } from "next";
import useProperties from "@/app/contexts/useProperties";
import supabase from "../../lib/supabaseClient";
import { useRouter } from "next/router";
import { Box, Container } from "@mui/material";
import PropertyCard from "@/app/components/PropertyCard";
import { Grid, Stack } from "@mui/joy";
import { useState } from "react";
import { tables } from "@/app/utils/data";

interface AccountListingsProps {
  properties: Property[];
}

const AccountListings = ({ properties }: AccountListingsProps) => {
  const router = useRouter();
  const { locale } = router;
  const [open, setOpen] = useState(false);
  // const { id } = router.query;
  //   const listing = properties.filter((property) => property.owner_id === id);
  return (
    <Container
      maxWidth="xl"
      sx={{
        marginTop: "90px",
      }}
    >
      <h1>Your Listings</h1>
      <p>Here are the listings you have created.</p>
      <Box>
        <Stack
          sx={{
            width: "100%",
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
            {properties.map((property, index) => (
              <Grid xs={5} sm={2} md={2} lg={2} key={index}>
                <PropertyCard
                  property={property}
                  locale={locale}
                  setOpen={setOpen}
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

  const { data: properties, error } = await supabase
    .from(`${tables.properties}`)
    .select("*")
    .eq("owner_id", id);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  // const { properties, loading, setLoading, error } = useProperties({
  //     property: true,
  //   });

  if (error) {
    console.error("Error fetching listings:", error);
    return { props: { properties: [] } };
  }

  return { props: { properties } };
};

export default AccountListings;
