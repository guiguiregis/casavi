/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import "../src/app/globals.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  Stack,
  OutlinedInput,
  Button,
  Grid,
} from "@mui/material";
import {
  Box,
  Divider,
  Link,
  Modal,
  ModalDialog,
  Container,
  Select,
  Option,
  Alert,
  IconButton,
} from "@mui/joy";
import Menu from "@mui/joy/Menu";
import MenuButton from "@mui/joy/MenuButton";
import MenuItem from "@mui/joy/MenuItem";
import Dropdown from "@mui/joy/Dropdown";
import CloseIcon from "@mui/icons-material/Close";
import {
  DeleteOutlined,
  KeyboardArrowDownRounded,
  Add,
  Try,
} from "@mui/icons-material";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import useCompany from "@/app/contexts/useCompany";
import { useAuth } from "@/app/contexts/AuthContext";
import supabase from "../lib/supabaseClient";
import useInvites from "@/app/contexts/useInvites";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import axios from "axios";
import SuccessDialog from "@/app/components/SuccessDialog";
import router from "next/router";
import { LayoutPageProps, UserProfile } from "@/app/utils/interfaces";
import CustomTabs from "@/app/components/CustomTabs";
import DateRangeRoundedIcon from "@mui/icons-material/DateRangeRounded";
import useProperties from "@/app/contexts/useProperties";
import { tables } from "@/app/utils/data";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";

interface HomePageProps {
  layout: LayoutPageProps;
}

const TeamPage = ({layout}:HomePageProps) => {
  const { companies, loadingCompanies } = useCompany();
  const {
    userProfile,
    profile,
    updateUser,
    setLoadingProfile,
    loadingProfile,
  }: any = useAuth();
  const { invites, loadingInvites, errorInvites, setLoadingInvites } =
    useInvites();
  const { properties, loading, setLoading, error } = useProperties({
    property: true,
  });
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [userCompany, setUserCompany] = useState<any>();
  const [team, setTeam] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [email, setEmail] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [selectedTab, setSelectedTab] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [selectedMember, setSelectedMember] = useState("All");
  const matches = useMediaQuery("(max-width:768px)");

  const showErrorAlert = (message: string) => {
    setAlertMessage(message);
    setAlertOpen(true);
  };

  useEffect(() => {
    //console.log("userProfile", userProfile, "loadingProfile", loadingProfile);

    if (!userProfile && !loadingProfile) {
      router.push("/");
    } else if (!loadingProfile && (!profile || profile?.role !== "realtor")) {
      router.push("/");
    }
  }, [userProfile, loadingProfile, profile]);

  useEffect(() => {
    if (profile?.company) {
      const company = companies?.find(
        (company: any) =>
          company.name.toLowerCase() === profile.company.toLowerCase()
      );
      setUserCompany(company);
      if (company) {
        setTeamMembers(company.team);
      }
    }
  }, [companies, profile]);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const teamDetailsPromises = teamMembers.map(async (member) => {
          const { data: user } = await supabase
            .from("Users")
            .select("*")
            .eq("user_id", member)
            .single();
          return user;
        });

        const teamDetails = await Promise.all(teamDetailsPromises);
        setTeam(teamDetails);
      } catch (error) {
        console.error("Error fetching team members:", error);
        showErrorAlert("Error fetching team members");
      }
    };

    fetchTeamMembers();
  }, [teamMembers]);

  const handleRemoveMember = async (userId: string, email: string) => {
    try {
      await supabase
        .from(`${tables.properties}`)
        .update({ owner_id: userCompany?.owner_id })
        .eq("owner_id", userId);

      await supabase.from("invites").delete().eq("email", email);

      await supabase.from("notifications").delete().eq("user_id", userId);

      const updatedTeamMembers = teamMembers.filter(
        (member) => member !== userId
      );
      setTeamMembers(updatedTeamMembers);

      await supabase
        .from("Companies")
        .update({ team: updatedTeamMembers })
        .eq("id", userCompany.id);

      await supabase.from("Users").delete().eq("user_id", userId);
    } catch (error) {
      console.error("Error removing member:", error);
      showErrorAlert("Error removing member");
    }
  };

  const denyRequest = async (email: string) => {
    try {
      await supabase.from("invites").delete().eq("email", email);
      // await supabase.from("notifications").delete()
      // .eq("user_id", userCompany?.owner_id)
      // .eq("title", `Invitation Request`)
      // .like("message.message", `%${email}%`);
      setLoadingInvites(true);
    } catch (error) {
      console.error("Error denying request:", error);
      showErrorAlert("Error denying request");
    }
  };

  const handleInviteUser = async (
    email: string,
    firstName: string,
    lastName: string,
    isAdmin: boolean
  ) => {
    try {
      const response = await axios
        .post("/api/sendInvite", {
          email,
          company: userCompany?.name,
          firstName: firstName,
          lastName: lastName,
          isAdmin: isAdmin ? "Admin" : "Employee",
        })
        .then(async (res) => {
          console.log("res", res);
          await supabase
            .from("invites")
            .update({ status: "accepted" })
            .eq("email", email);
          setLoadingInvites(true);
          setOpen(false);
          setOpenSuccess(true);
        });
    } catch (error) {
      console.error("Error inviting user:", error);
      showErrorAlert("Error inviting user");
    }
  };

  const handleUpgradeToAdmin = async (user: any) => {
    try {
      await supabase
        .from("Users")
        .update({ is_admin: !user.is_admin, updated_at: new Date() })
        .eq("email", user.email);

      const id = user.user_id;
      if (id) {
        await supabase.from("notifications").insert([
          {
            user_id: id,
            title: "Role Update",
            message: {
              tag: "update",
              message: `Your role has been updated to ${
                user.is_admin ? "Employee" : "Admin"
              }`,
            },
            is_read: false,
          },
        ]);
      } else {
        throw new Error("User id not found");
      }
    } catch (error) {
      console.error("Error upgrading user to admin:", error);
      showErrorAlert("Error upgrading user to admin");
    }
  };

  const InvitationRow = ({ invite }: { invite: any }) => {
    const [isAdmin, setIsAdmin] = useState(false);
    return (
      <TableRow key={invite.id}>
        <TableCell
          sx={{
            display: matches ? "flex" : "",
            flexDirection: "column",
          }}
        >
          {invite.email}
          {matches && (
            <>
              <Button
                onClick={() => handleRemoveMember(invite.id, invite.email)}
                sx={{
                  width: "fit-content",
                  backgroundColor: "transparent",
                  color: "#8771D1",
                  textTransform: "none",
                  fontSize: "14px",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              >
                Send Invite
              </Button>
              <Button
                onClick={() => denyRequest(invite.email)}
                sx={{
                  width: "fit-content",
                  backgroundColor: "#F04242",
                  textTransform: "none",
                  fontSize: "14px",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "#a72121",
                  },
                }}
              >
                Deny Request
              </Button>
            </>
          )}
        </TableCell>
        <TableCell>
          <Dropdown>
            <MenuButton
              sx={{
                backgroundColor: "transparent",
                textTransform: "none",
                fontSize: "14px",
                padding: "0px",
                border: "none",
                "&:hover": {
                  backgroundColor: "transparent",
                },
                color: "#6C7077",
              }}
              endDecorator={<KeyboardArrowDownRounded />}
            >
              {isAdmin ? "Admin" : "Employee"}
            </MenuButton>
            <Menu>
              <MenuItem onClick={() => setIsAdmin(true)}>Admin</MenuItem>
              <MenuItem onClick={() => setIsAdmin(false)}>Employee</MenuItem>
            </Menu>
          </Dropdown>
          {/* <Select defaultValue={isAdmin ? "Admin" : "Employee"}>
            <Option value="Admin">Admin</Option>
            <Option value="Employee">Employee</Option>
          </Select> */}
        </TableCell>
        {!matches && (
          <TableCell
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "10px",
            }}
          >
            <Button
              onClick={() =>
                handleInviteUser(
                  invite.email,
                  invite.first_name,
                  invite.last_name,
                  isAdmin
                )
              }
              sx={{
                backgroundColor: "transparent",
                color: "#8771D1",
                textTransform: "none",
                fontSize: "14px",
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            >
              Send Invite
            </Button>
            <Button
              onClick={() => denyRequest(invite.email)}
              sx={{
                backgroundColor: "#F04242",
                textTransform: "none",
                fontSize: "14px",
                color: "white",
                "&:hover": {
                  backgroundColor: "#a72121",
                },
              }}
            >
              Deny Request
            </Button>
          </TableCell>
        )}
      </TableRow>
    );
  };

  const MemberRow = ({ member }: { member: any }) => {
    const [role, setRole] = useState(member.is_admin ? "Admin" : "Employee");
    return (
      <TableRow key={member.user_id}>
        <TableCell>
          {/* <Link href={`/profile/${member?.user_id}`}> */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Box
              sx={{
                backgroundColor: "#a99fff",
                borderRadius: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "40px",
                width: "40px",
                overflow: "hidden",
              }}
            >
              <img
                src={member?.avatar}
                alt=""
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                }}
              />
            </Box>
            {matches ? (
              <SimpleTreeView
                sx={{
                  display: "flex",
                  gap: "20px",
                }}
              >
                <TreeItem
                  itemId="grid-community"
                  label={member.first_name + " " + member.last_name}
                >
                  <Typography>{member.email}</Typography>
                  {member.contact_information.phone_number && (
                    <TreeItem
                      itemId="grid-contact"
                      label={member.contact_information.phone_number}
                    />
                  )}
                  {/* <TreeItem itemId="grid-action" label="Action"> */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                      gap: "10px",
                    }}
                  >
                    <Button
                      onClick={() => router.push(`/profile/${member?.user_id}`)}
                      //startDecorator={<DeleteOutlinedIcon />}
                      sx={{
                        backgroundColor: "transparent",
                        color: "#8771D1",
                        textTransform: "none",
                        fontSize: "14px",
                        padding: "0px",
                        "&:hover": {
                          backgroundColor: "transparent",
                        },
                      }}
                    >
                      See Profile
                    </Button>
                    <Button
                      onClick={() =>
                        handleRemoveMember(member.id, member.email)
                      }
                      //startDecorator={<DeleteOutlinedIcon />}
                      sx={{
                        backgroundColor: "transparent",
                        color: "#F04242",
                        textTransform: "none",
                        fontSize: "14px",
                        padding: "0px",
                        "&:hover": {
                          backgroundColor: "transparent",
                        },
                      }}
                    >
                      Remove
                    </Button>
                  </Box>
                  {/* </TreeItem> */}
                </TreeItem>
              </SimpleTreeView>
            ) : (
              <Typography
                component="span" // Ensures it renders as a span, not a block element
                style={{ textDecoration: "none" }} // Remove underline using inline style
                onClick={() => router.push(`/profile/${member?.user_id}`)}
              >
                {member.first_name} {member.last_name}
              </Typography>
            )}
          </Box>
          {/* </Link> */}
        </TableCell>
        <TableCell>
          {profile?.is_admin ? (
            <Dropdown>
              <MenuButton
                sx={{
                  backgroundColor: "transparent",
                  textTransform: "none",
                  fontSize: "14px",
                  padding: "0px",
                  border: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                  color: "#6C7077",
                }}
                endDecorator={<KeyboardArrowDownRounded />}
              >
                {role}
              </MenuButton>
              <Menu>
                <MenuItem onClick={() => handleUpgradeToAdmin(member)}>
                  {member.is_admin ? "Remove as Admin" : "Make Admin"}
                </MenuItem>
              </Menu>
            </Dropdown>
          ) : (
            role
          )}
        </TableCell>

        {!matches && (
          <>
            <TableCell>{member.email}</TableCell>
            <TableCell>{member.contact_information.phone_number}</TableCell>
            {profile?.is_admin && (
              <TableCell>
                <Button
                  onClick={() =>
                    handleRemoveMember(member.user_id, member.email)
                  }
                  startIcon={<DeleteOutlined />}
                  sx={{
                    backgroundColor: "transparent",
                    color: "#F04242",
                    textTransform: "none",
                    fontSize: "14px",
                    "&:hover": {
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  Remove
                </Button>
              </TableCell>
            )}
          </>
        )}
      </TableRow>
    );
  };

  const TitleSection = () => {
    return (
      <Box>
        <Box
          pt={4}
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "10px",
            marginBottom: "20px",
            marginRight: "20px",
            borderBottom: "1px solid #E0E0E0",
            paddingBottom: "10px",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
            }}
          >
            {userCompany?.name}
          </Typography>
        </Box>
      </Box>
    );
  };

  const Team = () => {
    return (
      <>
        <Box
          my={2}
          pt={2}
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignContent: "center",
            alignItems: "center",
            height: "auto",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "#6C7077",
              fontFamily: "Poppins",
            }}
          >
            Team members
          </Typography>
          {profile?.is_admin && (
            <Button
              onClick={() => setOpen(true)}
              endIcon={<Add />}
              sx={{
                backgroundColor: "transparent",
                border: "1px solid #8771D1",
                textTransform: "none",
                fontSize: "14px",
                fontFamily: "Poppins",
                fontWeight: "medium",
                color: "#8771D1",
                "&:hover": {
                  backgroundColor: "#8771D1",
                  color: "white",
                },
              }}
            >
              Add new User
            </Button>
          )}
        </Box>
        <>
          {matches ? (
            <TableContainer
              sx={{
                borderRadius: "10px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Table>
                <TableHead
                  sx={{
                    backgroundColor: "#F5F5F5",
                  }}
                >
                  <TableRow>
                    <TableCell
                      sx={{
                        backgroundColor: "#8771D1",
                        color: "white",
                      }}
                    >
                      User
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#8771D1",
                        color: "white",
                      }}
                    >
                      Role
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {team?.map((member) => (
                    <MemberRow key={member.user_id} member={member} />
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <TableContainer
              sx={{
                borderRadius: "10px",
                border: "1px solid #E0E0E0",
              }}
            >
              <Table>
                <TableHead
                  sx={{
                    backgroundColor: "#F5F5F5",
                  }}
                >
                  <TableRow>
                    <TableCell
                      sx={{
                        backgroundColor: "#8771D1",
                        color: "white",
                      }}
                    >
                      User
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#ffffff",
                        backgroundColor: "#8771D1",
                      }}
                    >
                      Role
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#ffffff",
                        backgroundColor: "#8771D1",
                      }}
                    >
                      Email
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#ffffff",
                        backgroundColor: "#8771D1",
                      }}
                    >
                      Phone
                    </TableCell>
                    {profile?.is_admin && (
                      <TableCell
                        sx={{
                          color: "#ffffff",
                          backgroundColor: "#8771D1",
                        }}
                      >
                        Action
                      </TableCell>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {team?.map((member) => (
                    <MemberRow key={member.user_id} member={member} />
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      </>
    );
  };

  const Invitations = () => {
    return (
      <Box>
        {profile?.is_admin &&
          invites.length > 0 &&
          invites.some((invite) => invite.status === "pending") &&
          (matches ? (
            <Box sx={{ marginTop: "40px" }}>
              <Typography
                variant="h5"
                mb={2}
                sx={{
                  color: "#6C7077",
                  fontFamily: "Poppins",
                }}
              >
                Pending invitations
              </Typography>
              <TableContainer
                sx={{
                  borderRadius: "10px",
                  border: "1px solid #E0E0E0",
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: "#8771D1",
                          color: "white",
                        }}
                      >
                        Email
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: "#8771D1",
                          color: "white",
                        }}
                      >
                        Role
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {invites
                      ?.filter(
                        (invite) =>
                          invite.admin === profile?.email &&
                          invite.status === "pending"
                      )
                      .map((invite) => (
                        <InvitationRow key={invite.id} invite={invite} />
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          ) : (
            <Box sx={{ marginTop: "40px" }}>
              <Typography
                variant="h5"
                mb={2}
                sx={{
                  color: "#6C7077",
                  fontFamily: "Poppins",
                }}
              >
                Pending invitations
              </Typography>
              <TableContainer
                sx={{
                  borderRadius: "10px",
                  border: "1px solid #E0E0E0",
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          backgroundColor: "#8771D1",
                          color: "white",
                        }}
                      >
                        Email
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: "#8771D1",
                          color: "white",
                        }}
                      >
                        Role
                      </TableCell>
                      <TableCell
                        sx={{
                          backgroundColor: "#8771D1",
                          color: "white",
                        }}
                      >
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {invites
                      ?.filter(
                        (invite) =>
                          invite.admin === profile?.email &&
                          invite.status === "pending"
                      )
                      .map((invite) => (
                        <InvitationRow key={invite.id} invite={invite} />
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          ))}
      </Box>
    );
  };

  const DashboardBox = ({ title, data }: { title: string; data: number }) => {
    return (
      <Box
        sx={{
          //marginTop: "40px",
          borderRadius: "10px",
          backgroundColor: "white",
          padding: "14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "10px",
        }}
      >
        <Typography
          sx={{
            color: "#6C7077",
            fontFamily: "Poppins",
            fontSize: "14px",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            color: "#000000",
            fontFamily: "Poppins",
            fontSize: "24px",
          }}
        >
          {data}
        </Typography>
      </Box>
    );
  };

  const handleMemberSelection = (
    event: React.SyntheticEvent | null,
    newValue: string | null,
  ) => {
    ///alert(`You chose "${newValue}"`);
    setSelectedMember(newValue || "All");
  };

  return (
    <Box sx={{ marginTop: "90px", marginX: "20px", paddingBottom: "90px" }}>
      <TitleSection />

      <Container maxWidth="md">
        <CustomTabs
          data={["Teams", "Analytics"]}
          value={selectedTab}
          setValue={setSelectedTab}
        />
      </Container>

      {selectedTab === 0 ? (
        <>
          <Team />
          <Invitations />
        </>
      ) : (
        <>
          <Typography
            variant="h4"
            sx={{
              color: "#6C7077",
              fontFamily: "Poppins",
            }}
          >
            Overview
          </Typography>
          
          <Box
            my={2}
            pt={2}
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignContent: "center",
              alignItems: "center",
              height: "auto",
            }}
          >
            <Box
              sx={{
                //marginTop: "40px",
                borderRadius: "10px",
                backgroundColor: "white",
                padding: "14px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <Typography>Filter by members</Typography>

              <Select
                defaultValue="All"
                sx={{
                  borderRadius: "12px",
                  backgroundColor: "white",
                  //border: "1px solid #8771D1",
                  width: "250px",
                }}
                onChange={handleMemberSelection}
              >
                <Option value="All">All</Option>
                {team.map((member) => (
                  // eslint-disable-next-line react/jsx-key
                  <Option value={member.user_id}>
                    <Box
                      sx={{
                        backgroundColor: "#a99fff",
                        borderRadius: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "20px",
                        width: "20px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={member?.avatar}
                        alt=""
                        style={{
                          width: "30px",
                          height: "30px",
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                    {member.first_name} {member.last_name}
                  </Option>
                ))}
              </Select>
            </Box>

            <Button
              endIcon={<DateRangeRoundedIcon />}
              sx={{
                backgroundColor: "transparent",
                border: "1px solid #8771D1",
                textTransform: "none",
                fontSize: "14px",
                fontFamily: "Poppins",
                fontWeight: "medium",
                color: "#8771D1",
                "&:hover": {
                  backgroundColor: "#8771D1",
                  color: "white",
                },
              }}
            >
              Select Date
            </Button>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <DashboardBox
                title={"Total Active Listing"}
                data={properties.filter((c) => c.sold === false).length}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <DashboardBox
                title={"Total Sold"}
                data={
                  properties.filter(
                    (c) =>
                      c.sold === true &&
                      c.draft === false &&
                      teamMembers.includes(c.owner_id)
                  ).length
                }
              />
            </Grid>
          </Grid>

         
        </>
      )}

      <Modal
        open={open}
        sx={{ zIndex: 11000, overflow: "scroll" }}
        onClose={() => setOpen(false)}
      >
        <ModalDialog sx={{ width: "450px" }}>
          <Stack spacing={2}>
            <Typography variant="h5" sx={{ color: "#6C7077" }}>
              Add new user
            </Typography>
            <Divider />
            <Stack spacing={2}>
              <OutlinedInput
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <OutlinedInput
                placeholder="Name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <OutlinedInput
                placeholder="Last Name"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                fullWidth
                sx={{
                  borderRadius: "12px",
                }}
              />
              <Button
                sx={{
                  backgroundColor: "#8771D1",
                  color: "white",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#6C5AE3",
                  },
                }}
                onClick={() =>
                  handleInviteUser(email, firstName, lastName, false)
                }
              >
                Send Invite
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>

      <SuccessDialog
        open={openSuccess}
        onClose={() => setOpenSuccess(false)}
        locale="en"
      />

      {alertOpen && (
        <Alert
          sx={{
            position: "fixed",
            top: 120,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 21200,
          }}
          variant="soft"
          color="danger"
          endDecorator={
            <IconButton
              variant="solid"
              size="sm"
              onClick={() => setAlertOpen(false)}
            >
              <CloseIcon />
            </IconButton>
          }
        >
          {alertMessage}
        </Alert>
      )}
    </Box>
  );
};

export async function getStaticProps() {

  const data = await client.fetch(pageLayoutQuery);

  //console.log("look",data);


  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      layout: data[0] || null,
    },
    revalidate: 10, // Optionally, enable ISR with a revalidation time (in seconds)
  };
};

export default TeamPage;
