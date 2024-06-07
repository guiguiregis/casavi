import React, { useState, useEffect } from 'react';
import supabase from "../../../lib/supabaseClient";
import { Property, UserProfile } from '../utils/interfaces';

// Define a type for the props
interface UseUsersProps {
  id?: string;
}

const useUsers = ({ id }: UseUsersProps) => {
  const [user, setUser] = useState<UserProfile>();
  const [loadingUser, setLoadingUser] = useState(true);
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
        setLoadingUser(false);
      } else {
        setUser(data);
        setLoadingUser(false);
      }
    };

    fetchUser();
  }, [id,loadingUser]);

  // const updateUser = async (userData: UserProfile) => {
  //   const { data, error } = await supabase
  //     .from("Users")
  //     .update(userData)
  //     .eq("user_id", user?.user_id);

  //   if (error) {
  //     setError(error);
  //     console.log("Error updating user");
  //   } else {
  //     setUser(data);
  //     console.log("User updated successfully");
      
  //   }
  // }

  return { user, loadingUser,setLoadingUser, error };
};

export default useUsers;
