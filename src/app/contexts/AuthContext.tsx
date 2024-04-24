/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../../../lib/supabaseClient";

interface UserProfile {
    user_id: any;
    first_name: string;
    last_name: string;
    email: string;
    role: string;
    contact_information: {
      phone_number: string;
      address: string;
      city: string;
      state: string;
      zip_code: string;
    };
    created_at: any;
    updated_at: any;
    avatar: string;
  }
  
  interface AuthContextType {
    user: any | null;
    profile: UserProfile | null;
  }

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: any }) {
const [user, setUser] = useState<null | any>(null);
const [profile, setProfile] = useState<UserProfile | null>(null);

useEffect(() => {
    const fetchUser = async () => {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (user) {
            setUser(user);
            
            fetchUserProfile(user.id);
          } else {
            setUser(null);
          }

        supabase.auth.onAuthStateChange((_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        
        if (currentUser) {
          fetchUserProfile(currentUser.id);
        } else {
          setProfile(null);
        }
      });
    };

    fetchUser();
}, []);

const fetchUserProfile = async (userId: any) => {
    
    const { data, error } = await supabase
      .from('Users')
        .select('*')
        .eq('user_id', userId)
        .single();
      
    if (error) {
      console.error('Error fetching profile:', error.message);
    } else {
      setProfile(data);
    }
  };

  return (
    <AuthContext.Provider value={{ user,profile }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
