import React, { useState, useEffect } from "react";
import supabase from "../../../lib/supabaseClient";
import { Property } from "../utils/interfaces";
import router from "next/router";

interface Props {
  page: any;
  limit: any;
  filter: string;
  filters?: any;
  setTotalPages: any;
  index: number;
  query?: string;
  _query?: any;
  status: string;
  rentalOptions: string;
  priceRange: number[];
  sizeRange: number[];
  stat: string;
  bedrooms: number;
  bathrooms: number;
  selectedAmenities: string[];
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
}: Props) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchProperties = async () => {

      let queryProperty = supabase
        .from("Properties_duplicate")
        .select("*", { count: "exact" })
        .range((page - 1) * limit, page * limit - 1);

      // Dynamic filters
      if (filter !== "") {
        console.log("filter", filter);
        queryProperty = queryProperty.contains('type', [filter]);
      }

      if (status !== "") {
        console.log("status", status);
        queryProperty = queryProperty.ilike('status', status);
      }

      if (rentalOptions !== "") {
        console.log("rentalOptions", rentalOptions);
        queryProperty = queryProperty.ilike('rental_option', rentalOptions);
      }

      if (stat) {
        console.log('stat', stat);
        queryProperty = queryProperty.ilike('state', stat);
      }

      if (bedrooms > 0) {
        console.log('bedrooms',bedrooms);
        if(bedrooms === 6)
          queryProperty = queryProperty.gte('bedrooms', bedrooms);
        else
          queryProperty = queryProperty.eq('bedrooms', bedrooms);
      }

      if (bathrooms > 0) {
        console.log('bathrooms',bathrooms);
        if(bathrooms === 6)
          queryProperty = queryProperty.gte('bathrooms', bathrooms);
        else
          queryProperty = queryProperty.eq('bathrooms', bathrooms);
      }

      if (priceRange.length > 0) {
        console.log('priceRange',priceRange);
        queryProperty = queryProperty.or(`price->>0.gte.${priceRange[0]}`)
        queryProperty = queryProperty.or(`price->>1.lte.${priceRange[1]}`)
      }

      if (sizeRange.length > 0) {
        console.log('sizeRange',sizeRange);
        queryProperty = queryProperty.gte('size', sizeRange[0]).lte('size', sizeRange[1]);
      }

      if (selectedAmenities && selectedAmenities.length > 0) {
        console.log('selectedAmenities',selectedAmenities);
        queryProperty = queryProperty.overlaps('amenities', selectedAmenities);
      }

      const { data, error, count }:any = await queryProperty;

      if (error) {
        setError(error);
        setLoading(false);
        console.log("error", error);
        
      } else {
      
        console.log("data",Math.ceil(count / limit), data);

        setProperties(data);
        setTotalPages(Math.ceil(count / limit));
        setLoading(false);
      }
    };

    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, page, filter, setTotalPages, query,index, status, rentalOptions, priceRange, sizeRange, stat, bedrooms, bathrooms, selectedAmenities]);

  return { properties, loading, setLoading, error };
};

export default useProperties;
