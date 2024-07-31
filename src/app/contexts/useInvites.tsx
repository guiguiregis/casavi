import supabase from "../../../lib/supabaseClient";
import { use, useEffect, useState } from "react";

const useInvites = () => {
  const [invites, setInvites] = useState<any[]>([]);
  const [loadingInvites, setLoadingInvites] = useState(true);
  const [errorInvites, setError] = useState<unknown>(null);

  useEffect(() => {
    const fetchInvites = async () => {
      try {
        const { data, error } = await supabase.from("invites").select("*");
        if(!error)
          setInvites(data);

        setLoadingInvites(false);
      } catch (error) {
        console.log("Error fetching invites", error);
        setError(error);
        setLoadingInvites(false);
      }
    };

    fetchInvites();

    const channels = supabase
      .channel("invites-all-channel")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "invites" },
        (payload) => {
          console.log("Change received!", payload);
          setInvites((prevInvites) => [payload.new, ...prevInvites]);
        }
      )
      .subscribe();

    const del_channels = supabase
      .channel("invite-delete-channel")
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "invites" },
        (payload) => {
          console.log("Change received!", payload);
          setInvites((prevInvites) =>
            prevInvites.filter((invite) => invite.id !== payload.old.id)
          );
        }
      )
      .subscribe();

    //if (loadingInvites) {
      const update_channels = supabase
        .channel("invite-update-channel")
        .on(
          "postgres_changes",
          { event: "UPDATE", schema: "public", table: "invites" },
          (payload) => {
            console.log("Change received!", payload);
            setInvites((prevInvites) =>
              prevInvites.map((invite) =>
                invite.id === payload.new.id ? payload.new : invite
              )
            );
          }
        )
        .subscribe();
    //}

    return () => {
      //supabase.removeAllChannels();
      channels.unsubscribe();
      del_channels.unsubscribe();
      update_channels.unsubscribe();
    };
  }, [loadingInvites]);

  return { invites, loadingInvites, errorInvites, setLoadingInvites };
};

export default useInvites;
