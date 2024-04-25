/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../../../lib/supabaseClient";
import { AuthContextType, UserProfile } from "../utils/interfaces";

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
        console.log("currentUser", currentUser);
        
        if (currentUser) {
          fetchUserProfile(currentUser.id);
        } else {
          setProfile(null);
        }
      });
    };

    fetchUser();
}, []);

// Add a method to update the user
const updateUser = (userData:any) => {
    setUser(userData);
    // Fetch additional profile data if needed
    fetchUserProfile(userData?.id);
  };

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
    <AuthContext.Provider value={{ user,profile, updateUser }}>{children}</AuthContext.Provider>
  );
}

export const useUpdateUser = () => {
    const context = useContext(AuthContext);
    if (context === null) throw new Error('useUpdateUser must be used within a AuthProvider');
    return context.updateUser;
  };

export const useAuth = () => useContext(AuthContext);
