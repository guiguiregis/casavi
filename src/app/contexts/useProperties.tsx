import React, { useState, useEffect } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Property } from '../utils/interfaces';

interface Props {
  page: any;
  limit: any;
  setTotalPages: any;

}

const useProperties = ({ page, limit,setTotalPages }: Props) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      const { data, error,count }:any = await supabase
        .from('Properties_duplicate') // Replace 'properties' with your actual table name
        .select('*', { count: 'exact' })
        .range((page - 1) * limit, page * limit - 1);
        
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        setProperties(data);
        setTotalPages(Math.ceil(count / limit));
        setLoading(false);
        console.log('RES',Math.ceil(count / limit));
        
      }
    };

    fetchProperties();
  }, [limit, page, setTotalPages]);

  return { properties, loading, setLoading, error };
};

export default useProperties;
