import React, { useState, useEffect } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Property } from '../utils/interfaces';

const useProperties = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      const { data, error }:any = await supabase
        .from('Properties_duplicate') // Replace 'properties' with your actual table name
        .select('*');
        
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        setProperties(data);
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return { properties, loading, error };
};

export default useProperties;
