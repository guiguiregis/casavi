import React, { useState, useEffect } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Property, UserProfile } from '../utils/interfaces';

// Define a type for the props
interface Props {
  name: string;
  filter: string;
  id: string;
}

const useFindById = ({ name,filter,id }: Props) => {
  const [db, setDB] = useState();
  const [loadingDB, setLoading] = useState(true);
  const [errorDB, setError] = useState(null);

  useEffect(() => {
    const fetchDB = async () => {
      const { data, error }:any = await supabase
        .from(name)
        .select("*")
        // Filters
        .eq(filter, id)
        .eq("status", "active")
        
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        setDB(data);
        setLoading(false);
      }
    };

    fetchDB();
  }, [filter, id, name]);

  return { db, loadingDB, errorDB };
};

export default useFindById;
