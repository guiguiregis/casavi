import { useEffect, useState } from "react";
import supabase from "../../../lib/supabaseClient";
import {
  Badge,
  Box,
  Dropdown,
  IconButton,
  ListDivider,
  Menu,
  MenuButton,
  MenuItem,
} from "@mui/joy";
import IconComponent from "./IconComponent";
import { NotificationTag } from "../utils/interfaces";
import { Typography } from "@mui/material";
import router from "next/router";
import useInvites from "../contexts/useInvites";

export default function NotificationCenter({ userId }: { userId: string }) {
  const [notifications, setNotifications] = useState<any[]>([]);
  const { setLoadingInvites } =
    useInvites();

  useEffect(() => {
    const fetchNotifications = async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userId);

      if (error) {
        console.error(error);
      } else {
        setNotifications(data);
      }
    };

    fetchNotifications();

    const notificationSubscription = supabase
      .channel("notifications-channel")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        (payload) => {
          console.log("Change received!", payload);
          setNotifications((prevNotifications) => [
            payload.new,
            ...prevNotifications,
          ]);
          setLoadingInvites(true);
        }
      )
      .subscribe();

    const channels = supabase
      .channel("custom-delete-channel")
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "notifications" },
        (payload) => {
          console.log("delete received!", payload);
          setNotifications((prevNotifications) =>
            prevNotifications.filter(
              (notification) => notification.id !== payload.old.id
            )
          );
        }
      )
      .subscribe();

    //   const notificationSubscriptionUpdate = supabase
    //   .from("notifications")
    //   .update({ other_column: "otherValue" })
    //   .eq("some_column", "someValue")
    //   .select();

    return () => {
      supabase.removeAllChannels();
    };
  }, [userId, notifications]);

  function getTimeDifference(created_at: any): import("react").ReactNode {
    const currentTime = new Date();
    const createdAt = new Date(created_at);
    const diffInMinutes = Math.floor(
      (currentTime.getTime() - createdAt.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 1) {
      return "Just now";
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`;
    } else if (diffInMinutes < 1440) {
      const diffInHours = Math.floor(diffInMinutes / 60);
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    } else {
      const diffInDays = Math.floor(diffInMinutes / 1440);
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    }
  }
  return (
    <Dropdown>
      <MenuButton
        sx={{
          border: "none",
        }}
      >
        <Badge
          badgeContent={notifications.filter((c) => c.is_read === false).length}
          invisible={notifications.length === 0 ? true : false}
          slotProps={{
            badge: {
              sx: {
                bgcolor: "#6c5ae3",
                color: "white",
              },
            },
          }}
        >
          <IconButton
            aria-label="notifications"
            sx={{
              color: "#A2A0B0",
              display: { md: "flex", lg: "flex" },
            }}
          >
            <IconComponent
              src="/images/notification.png"
              alt="Notifications"
              width={24}
              height={24}
            />
          </IconButton>
        </Badge>
      </MenuButton>
      <Menu
        sx={{
          zIndex: 10000,
          minWidth: "200px",
          borderRadius: "12px",
          boxShadow: "none",
          display: notifications.length === 0 ? "none" : "block",
        }}
      >
        {notifications
          .filter((c) => c.is_read === false)
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)) // Sorting notifications by created_at in descending order
          .map((notification, index) => (
            <>
              <MenuItem
                key={index}
                onClick={async () => {
                  const { data, error } = await supabase
                    .from("notifications")
                    .update({ is_read: true })
                    .eq("id", notification.id)
                    .select();

                  if (notification.message.tag === "invite") {
                    router.push(`/team`);
                  }

                  if (error) {
                    console.log(error);
                  }
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      color: "#000000",
                      fontSize: "16px",
                      fontWeight: "medium",
                      lineHeight: "20px",
                      fontFamily: "Poppins",
                    }}
                  >
                    {notification.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#000000",
                      fontSize: "14px",
                      lineHeight: "20px",
                      marginTop: "4px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      width: "200px",
                      marginLeft: "4px",
                    }}
                  >
                    {notification.message.message}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#6c5ae367",
                      fontSize: "12px",
                      lineHeight: "16px",
                      marginTop: "8px",
                    }}
                  >
                    {getTimeDifference(notification.created_at)}
                  </Typography>
                </Box>
              </MenuItem>
              {index === notifications.length - 1 ? null : <ListDivider />}
            </>
          ))}
      </Menu>
    </Dropdown>
  );
}
