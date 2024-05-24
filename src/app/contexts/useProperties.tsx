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
      // let orConditions = `price[0].gt.%${filters.priceRange[0]}%,price[1].lt.%${filters.priceRange[1]}%,size.gt.%${filters.sizeRange[0]}%,size.lt.%${filters.sizeRange[1]}%`;

      // if (filters.bedrooms !== 0) {
      //   orConditions += `,bedrooms.lte.%${filters.bedrooms}%`;
      // }
      // if (filters.bathrooms !== 0) {
      //   orConditions += `,bathrooms.lte.%${filters.bathrooms}%`;
      // }
      // if (filters.rentalOptions !== "") {
      //   orConditions += `,rental_option.ilike.%${filters.rentalOptions}%`;
      // }
      // if (filters.stat !== "") {
      //   orConditions += `,state.ilike.%${filters.stat}%`;
      // }
      // if (filters.status !== "") {
      //   orConditions += `,status.ilike.%${filters.status}%`;
      // }
      // filters.selectedAmenities.forEach((amenity) => {
      //   orConditions += `,amenities.ilike.%${amenity}%`;
      // });
      // if (filters.type !== "") {
      //   // eslint-disable-next-line react-hooks/exhaustive-deps
      //   filter = filters.type;
      // }

      // if (query !== undefined && query !== "") {
      //   orConditions += `,title.ilike.%${query}%,description.ilike.%${query}%,address->>street.ilike.%${query}%,address->>city.ilike.%${query}%,address->>state.ilike.%${query}%,address->>zip.ilike.%${query}%,address->>country.ilike.%${query}%`;
      // }

      //orConditions += `,title.ilike.%${query}%,description.ilike.%${query}%,address->>street.ilike.%${query}%,address->>city.ilike.%${query}%,address->>state.ilike.%${query}%,address->>zip.ilike.%${query}%,address->>country.ilike.%${query}%`;

      //console.log("query or filter condition", orConditions);

      //orConditions += `bedrooms.ilike.%${filters.bedrooms}%,bathrooms.ilike.%${filters.bathrooms}%,price[0].gte.${filters.priceRange[0]},price[1].lte.${filters.priceRange[1]},size.gte.${filters.sizeRange[0]},size.lte.${filters.sizeRange[1]},status.ilike.%${filters.status}%,rental_option.ilike.%${filters.rentalOptions}%`;

      // Adding amenity conditions dynamically
      // filters.selectedAmenities.forEach((amenity) => {
      //   orConditions += `,amenities.ilike.%${amenity}%`;
      // });

      //if (query === undefined || query === "") {

      // const { data, error, count }: any = await supabase
      //   .from("Properties_duplicate") // Replace 'properties' with your actual table name
      //   .select("*", { count: "exact" })
      //   //.or(orConditions)
      //   .contains("type", [filter])
      //   .range((page - 1) * limit, page * limit - 1);

      setLoading(true);

      let queryProperty = supabase
        .from("Properties_duplicate")
        .select("*", { count: "exact" })
        .or(`price->>0.gte.${priceRange[0]}`)
        .or(`price->>1.lte.${priceRange[1]}`)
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
        queryProperty = queryProperty.ilike('rental_option', rentalOptions);
      }

      if (stat) {
        queryProperty = queryProperty.ilike('state', stat);
      }

      if (bedrooms > 0) {
        console.log('bedrooms');
        console.log(bedrooms);
        if(bedrooms === 6)
          queryProperty = queryProperty.gte('bedrooms', bedrooms);
        else
          queryProperty = queryProperty.eq('bedrooms', bedrooms);
      }

      if (bathrooms > 0) {
        console.log('bathrooms');
        console.log(bathrooms);
        if(bathrooms === 6)
          queryProperty = queryProperty.gte('bathrooms', bathrooms);
        else
          queryProperty = queryProperty.eq('bathrooms', bathrooms);
      }

      // if (priceRange) {
      //   console.log(priceRange);
      //   //queryProperty = queryProperty.or(`price[0].gte.%${priceRange[0]}%`);
      //   //queryProperty = queryProperty.rangeAdjacent('price', range);
      //   //queryProperty = queryProperty.lte('price', priceRange[priceRange.length - 1]);
      // }

      if (sizeRange) {
        console.log(sizeRange);
        queryProperty = queryProperty.gte('size', sizeRange[0]).lte('size', sizeRange[1]);
      }

      if (selectedAmenities && selectedAmenities.length > 0) {
        console.log(selectedAmenities);
        queryProperty = queryProperty.overlaps('amenities', selectedAmenities);
      }

      const { data, error, count }:any = await queryProperty;

      if (error) {
        setError(error);
        setLoading(false);
        console.log("error", error);
        
      } else {
        
        // const _data = data.filter((property: Property) => {
        //   return (
        //     (property.price[0] >= priceRange[0] && property.price[1] <= priceRange[1])
        //     //||
        //     //data
        //   );
        // });

        console.log("data",Math.ceil(count / limit), data);

        setProperties(data);
        setTotalPages(Math.ceil(count / limit));
        setLoading(false);
      }
      // } else {
      //   console.log("query filter condition", filters,orConditions);
      //   const { data, error, count }: any = await supabase
      //     .from("Properties_duplicate") // Replace 'properties' with your actual table name
      //     .select("*")
      //     .or(
      //       orConditions
      //     )
      //     .contains("type", [filter])
      //     .range((page - 1) * limit, page * limit - 1);

      //   if (error) {
      //     setError(error);
      //     setLoading(false);
      //   } else {
      //     setProperties(data);
      //     setTotalPages(Math.ceil(count / limit));
      //     setLoading(false);
      //   }
      // }
    };

    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, page, filter, setTotalPages, query,index, status, rentalOptions, priceRange, sizeRange, stat, bedrooms, bathrooms, selectedAmenities]);

  return { properties, loading, setLoading, error };
};

export default useProperties;
