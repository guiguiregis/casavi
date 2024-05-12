import React, { useState, useEffect } from "react";
import supabase from "../../../lib/supabaseClient";
import { Property } from "../utils/interfaces";
import router from "next/router";

interface Props {
  page: any;
  limit: any;
  filter: string;
  setTotalPages: any;
  index: number;
  query?: string;
}

const useProperties = ({
  page,
  limit,
  filter,
  setTotalPages,
  index,
  query,
}: Props) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      if (query === undefined || query === "") {
        console.log('index',index,filter);

        const { data, error, count }: any = await supabase
          .from("Properties_duplicate") // Replace 'properties' with your actual table name
          .select("*", { count: "exact" })
          .contains("type", [filter])
          .range((page - 1) * limit, page * limit - 1);
        if (error) {
          setError(error);
          setLoading(false);
        } else {
          setProperties(data);
          setTotalPages(Math.ceil(count / limit));
          setLoading(false);
        }
      } else {
        console.log("query", query, filter);
        const { data, error, count }: any = await supabase
          .from("Properties_duplicate") // Replace 'properties' with your actual table name
          .select("*")
          .or(
            `title.ilike.%${query}%,description.ilike.%${query}%,address->>street.ilike.%${query}%,address->>city.ilike.%${query}%,address->>state.ilike.%${query}%,address->>zip.ilike.%${query}%,address->>country.ilike.%${query}%`
          )
          .contains("type", [filter])
          .range((page - 1) * limit, page * limit - 1);

        if (error) {
          setError(error);
          setLoading(false);
        } else {
          setProperties(data);
          setTotalPages(Math.ceil(count / limit));
          setLoading(false);
        }
      }
    };

    fetchProperties();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, page, filter, setTotalPages, index, query]);

  return { properties, loading, setLoading, error };
};

export default useProperties;
