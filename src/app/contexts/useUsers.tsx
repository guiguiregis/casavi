import React, { useState, useEffect } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Property, UserProfile } from '../utils/interfaces';

// Define a type for the props
interface UseUsersProps {
  id?: string;
}

const useUsers = ({ id }: UseUsersProps) => {
  const [user, setUser] = useState<UserProfile>();
  const [loadingUser, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error }:any = await supabase
        .from("Users")
        .select("*")
        // Filters
        .eq("user_id", id).single();
        
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        setUser(data);
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  return { user, loadingUser, error };
};

export default useUsers;
