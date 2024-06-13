/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import "../src/app/globals.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  useMediaQuery,
} from "@mui/material";
import {
  Box,
  Button,
  Divider,
  Dropdown,
  Link,
  Menu,
  MenuButton,
  MenuItem,
} from "@mui/joy";
import useCompany from "@/app/contexts/useCompany";
import { useAuth } from "@/app/contexts/AuthContext";
import supabase from "../lib/supabaseClient";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Add } from "@mui/icons-material";
import useInvites from "@/app/contexts/useInvites";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";

const TeamPage: React.FC = () => {
  const { companies, loadingCompanies, error } = useCompany();
  const { userProfile, profile, loadingProfile }: any = useAuth();
  const { invites, loadingInvites, errorInvites } = useInvites();
  const [teamMembers, setTeamMembers] = React.useState<any[]>([]);
  const [userCompany, setCompany] = React.useState<any>();
  const [team, setTeam] = React.useState<any[]>([]);
  const [userProfileData, setUserProfileData] = React.useState<any[]>([]);
  const [userInvites, setUserInvites] = React.useState<any[]>([]);

  const matches = useMediaQuery("(max-width:768px)");

  const handleRemoveMember = async (userId: string) => {
    // Implement the logic to remove a member from the team
  };

  const handleUpgradeToAdmin = async (userId: string) => {
    // Implement the logic to upgrade a member to admin
  };

  const handleInviteUser = async () => {
    // Implement the logic to send an invite to a new user
  };

  useEffect(() => {
    if (profile?.company !== "") {
      const company = companies?.find(
        (company: any) =>
          company.name.toLowerCase() === profile?.company.toLowerCase()
      );
      setCompany(company);
      if (company) {
        setTeamMembers(company.team);
      }
    }
  }, [companies, profile]);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        // Fetch company team members from Supabase

        // Fetch user details for each team member
        const teamDetailsPromises = teamMembers.map(async (member) => {
          const { data: user, error: userError } = await supabase
            .from("Users")
            .select("*")
            .eq("user_id", member)
            .single();
          if (userError) throw userError;
          return { ...user, ...member };
        });

        const teamDetails = await Promise.all(teamDetailsPromises);
        setTeam(teamDetails);
      } catch (error) {
      } finally {
      }
    };

    fetchTeamMembers();
  }, [teamMembers]);

  const InvitationRow = (
    { invite }: { invite: any },
    handleRemoveMember: any
  ) => {
    const [isAdmin, setIsAdmin] = React.useState(false);
    return (
      <TableRow key={invite.id} sx={{
        backgroundColor: "#ffffff",
      }}>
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
                onClick={() => handleRemoveMember(invite.id)}
                sx={{
                    width: "fit-content",
                  backgroundColor: "transparent",
                  color: "#8771D1",
                  textTransform: "none",
                  fontSize: "14px",
                  //padding: "0px",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              >
                Send Invite
              </Button>
              <Button
                onClick={() => handleRemoveMember(invite.id)}
                sx={{
                    width: "fit-content",
                  backgroundColor: "#F04242",
                  //color: "#F04242",
                  textTransform: "none",
                  fontSize: "14px",
                  //padding: "0px",
                  "&:hover": {
                    backgroundColor: "#a72121",
                  },
                }}
              >
                Deny request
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
              endDecorator={<KeyboardArrowDownRoundedIcon />}
            >
              {isAdmin ? "Admin" : "Employee"}
            </MenuButton>
            <Menu>
              <MenuItem
                onClick={() => {
                  setIsAdmin(true);
                }}
              >
                Admin
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setIsAdmin(false);
                }}
              >
                Employee
              </MenuItem>
            </Menu>
          </Dropdown>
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
              onClick={() => handleRemoveMember(invite.id)}
              sx={{
                backgroundColor: "transparent",
                color: "#8771D1",
                textTransform: "none",
                fontSize: "14px",
                //padding: "0px",
                "&:hover": {
                  backgroundColor: "transparent",
                },
              }}
            >
              Send Invite
            </Button>
            <Button
              onClick={() => handleRemoveMember(invite.id)}
              sx={{
                backgroundColor: "#F04242",
                //color: "#F04242",
                textTransform: "none",
                fontSize: "14px",
                //padding: "0px",
                "&:hover": {
                    backgroundColor: "#a72121",
                },
              }}
            >
              Deny request
            </Button>
          </TableCell>
        )}
      </TableRow>
    );
  };

  return (
    <Box sx={{ marginTop: "90px", marginX: "20px",paddingBottom:'90px' }}>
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
        <Button
          onClick={handleInviteUser}
          endDecorator={<Add />}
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
      </Box>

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
                  Access
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {team?.map((member) => (
                <TableRow
                  key={member}
                  sx={{
                    color: "#6C7077",
                    backgroundColor: "#ffffff",
                  }}
                >
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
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
                        <Link href={`/profile/${member?.user_id}`}>
                          <img
                            src={member?.avatar}
                            alt=""
                            style={{
                              width: "50px",
                              height: "50px",
                              objectFit: "cover",
                            }}
                          />
                        </Link>
                      </Box>
                      {/* {member.first_name} {member.last_name} */}
                      <SimpleTreeView>
                        <TreeItem
                          itemId="grid-community"
                          label={`${member.first_name} ${member.last_name}`}
                        >
                          <TreeItem
                            itemId="grid-mail"
                            label={member.email}
                            sx={{
                              backgroundColor: "transparent",
                            }}
                          />
                          <TreeItem
                            itemId="grid-contact"
                            label={member.contact_information.phone_number}
                          />
                          <TreeItem itemId="grid-action" label="Action">
                            <Button
                              onClick={() => handleRemoveMember(member.id)}
                              startDecorator={<DeleteOutlinedIcon />}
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
                          </TreeItem>
                        </TreeItem>
                      </SimpleTreeView>
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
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
                        endDecorator={<KeyboardArrowDownRoundedIcon />}
                      >
                        {member.is_admin ? "Admin" : "member"}
                      </MenuButton>
                      <Menu>
                        <MenuItem
                          onClick={() => handleUpgradeToAdmin(member.id)}
                        >
                          {member.is_admin ? "Remove as Admin" : "Make Admin"}
                        </MenuItem>
                      </Menu>
                    </Dropdown>
                  </TableCell>
                </TableRow>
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
                  Access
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
                <TableCell
                  sx={{
                    color: "#ffffff",
                    backgroundColor: "#8771D1",
                  }}
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {team?.map((member) => (
                <TableRow
                  key={member}
                  sx={{
                    color: "#6C7077",
                    backgroundColor: "#ffffff",
                  }}
                >
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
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
                        <Link href={`/profile/${member?.user_id}`}>
                          <img
                            src={member?.avatar}
                            alt=""
                            style={{
                              width: "50px",
                              height: "50px",
                              objectFit: "cover",
                            }}
                          />
                        </Link>
                      </Box>
                      {member.first_name} {member.last_name}
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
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
                        endDecorator={<KeyboardArrowDownRoundedIcon />}
                      >
                        {member.is_admin ? "Admin" : "member"}
                      </MenuButton>
                      <Menu>
                        <MenuItem
                          onClick={() => handleUpgradeToAdmin(member.id)}
                        >
                          {member.is_admin ? "Remove as Admin" : "Make Admin"}
                        </MenuItem>
                      </Menu>
                    </Dropdown>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
                    {member.email}
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "#6C7077",
                    }}
                  >
                    {member.contact_information.phone_number}
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleRemoveMember(member.id)}
                      startDecorator={<DeleteOutlinedIcon />}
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
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {profile?.is_admin &&
        invites.length > 0 &&
        (matches ? (
          <Box
            sx={{
              marginTop: "40px",
            }}
          >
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
            {/* Add code here to display the pending invitations */}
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
                    ?.filter((invite) => invite.admin === profile?.email)
                    .map((invite) => (
                      <InvitationRow key={invite.id} invite={invite} />
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        ) : (
          <Box
            sx={{
              marginTop: "40px",
            }}
          >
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
            {/* Add code here to display the pending invitations */}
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
                    ?.filter((invite) => invite.admin === profile?.email)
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

export default TeamPage;
