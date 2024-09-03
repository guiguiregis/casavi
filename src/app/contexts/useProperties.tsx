import React, { useState, useEffect } from "react";
import supabase from "../../../lib/supabaseClient";
import { Property } from "../utils/interfaces";
import router from "next/router";
import { tables } from "../utils/data";

interface Props {
  page?: any;
  limit?: any;
  filter?: string;
  filters?: any;
  setTotalPages?: any;
  index?: number;
  query?: string;
  _query?: any;
  status?: string;
  rentalOptions?: string;
  priceRange?: number[];
  sizeRange?: number[];
  stat?: string;
  bedrooms?: number;
  bathrooms?: number;
  selectedAmenities?: string[];
  property?: any;
}

const useProperties = ({
  page,
  limit,
  filter,
  setTotalPages,
  index,
  query,
  _query,
  status,
  rentalOptions,
  priceRange,
  sizeRange,
  stat,
  bedrooms,
  bathrooms,
  selectedAmenities,
  property,
}: Props) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchProperties = async () => {
      let queryProperty = supabase
        .from(`${tables.properties}`)
        .select("*", { count: "exact" });

        if(property === undefined){
          queryProperty = queryProperty.range(
            (page - 1) * limit,
            page * limit - 1
          );
        }

        // Dynamic filters
        if (filter !== "" && filter !== undefined) {
          //console.log("filter", filter);
          queryProperty = queryProperty.contains("type", [filter]);
        }

        if (query !== undefined && query !== "") {
          //console.log("query", query);
          queryProperty = queryProperty.or(`title.ilike.%${query}%,description.ilike.%${query}%,address->>street.ilike.%${query}%,address->>city.ilike.%${query}%,address->>state.ilike.%${query}%,address->>zip.ilike.%${query}%,address->>country.ilike.%${query}%`);
          
        }

        if (status !== "" && status !== undefined) {
          //console.log("status", status);
          queryProperty = queryProperty.ilike("status", status!);
        }

        if (rentalOptions !== "" && rentalOptions !== undefined) {
          //console.log("rentalOptions", rentalOptions);
          queryProperty = queryProperty.ilike("rental_option", rentalOptions!);
        }

        if (stat) {
          //console.log("stat", stat);
          queryProperty = queryProperty.ilike("state", stat);
        }

        if (bedrooms! > 0) {
          //console.log("bedrooms", bedrooms);
          if (bedrooms === 6)
            queryProperty = queryProperty.gte("bedrooms", bedrooms);
          else queryProperty = queryProperty.eq("bedrooms", bedrooms);
        }

        if (bathrooms! > 0) {
          //console.log("bathrooms", bathrooms);
          if (bathrooms === 6)
            queryProperty = queryProperty.gte("bathrooms", bathrooms);
          else queryProperty = queryProperty.eq("bathrooms", bathrooms);
        }

        if ((priceRange ?? []).length > 0 && priceRange![0] > 0) {
          //console.log("priceRange", priceRange);
          queryProperty = queryProperty.or(`price->>0.lte.${priceRange![0]}`);
        }

        if ((sizeRange ?? []).length > 0 && sizeRange![0] > 0) {
          //console.log("sizeRange", sizeRange);
          queryProperty = queryProperty.lte("size", sizeRange![0]);
          
        }

        if (selectedAmenities && selectedAmenities.length > 0) {
          //console.log("selectedAmenities", selectedAmenities);
          queryProperty = queryProperty.overlaps(
            "amenities",
            selectedAmenities
          );
        }

        queryProperty = queryProperty.eq("draft", false);
        queryProperty = queryProperty.eq("listing_status", "listed");

      const { data, error, count }: any = await queryProperty;

      if (error) {
        setError(error);
        setLoading(false);
      } else {
        //console.log("data", data);

        setProperties(data);
        if(!property && limit && page && setTotalPages)
          setTotalPages(Math.ceil(count / limit));
        setLoading(false);
      }
    };

    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    limit,
    page,
    filter,
    setTotalPages,
    query,
    index,
    status,
    rentalOptions,
    priceRange,
    sizeRange,
    stat,
    bedrooms,
    bathrooms,
    selectedAmenities,
    property,
  ]);

  return { properties, loading, setLoading, error };
};

export default useProperties;
