/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../../../lib/supabaseClient";
import { AuthContextType, UserProfile } from "../utils/interfaces";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: any }) {
  const [userProfile, setUser] = useState<null | any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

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
        setProfile(null);
        setLoadingProfile(false);
      }

      supabase.auth.onAuthStateChange((_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          fetchUserProfile(currentUser.id);
        } else {
          setProfile(null);
          setLoadingProfile(false);
        }
      });
    };

    fetchUser();
  }, [loadingProfile]);

  // Add a method to update the user
  const updateUser = async (userData: UserProfile) => {
    const { data, error } = await supabase
      .from("Users")
      .update(userData)
      .eq("user_id", profile?.user_id);

    if (error) {
      //setError(error);
      console.log("Error updating user", error);
    } else {
      setProfile(data);
      console.log("User updated successfully");
      supabase.auth.onAuthStateChange((_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          fetchUserProfile(currentUser.id);
        } else {
          setProfile(null);
        }
      });
    }
  };

  const fetchUserProfile = async (userId: any) => {
    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error) {
      console.error("Error fetching profile:", error.message);
      setLoadingProfile(false);
    } else {
      setProfile(data);
      setLoadingProfile(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        profile,
        updateUser,
        loadingProfile,
        setLoadingProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useUpdateUser = () => {
  const context = useContext(AuthContext);
  if (context === null)
    throw new Error("useUpdateUser must be used within a AuthProvider");
  return context.updateUser;
};

export const useAuth = () => useContext(AuthContext);
