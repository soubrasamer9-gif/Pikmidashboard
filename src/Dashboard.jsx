import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Stack,
  Chip
} from "@mui/material";

import { getAdmins, getUsers } from "./dashboardService";
import {
  promoteUser,
  demoteAdmin,
  addBalance,
  verifyUserDocument
} from "./adminService";
import EditUserModal from "./EditUserModal";

export default function Dashboard() {
  const userRole = localStorage.getItem("userRole"); // user | admin | superAdmin

  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [credit, setCredit] = useState({});
  const [selectedUser, setSelectedUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const isUser = userRole === "user";
  const isAdmin = userRole === "admin";
  const isSuperAdmin = userRole === "superAdmin";

  /* ===================== LOAD DATA ===================== */

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (isUser || isAdmin) {
        // USER + ADMIN → get users only
        const data = await getUsers();
        setUsers(data);
        setAdmins([]);
      }

      if (isSuperAdmin) {
        // SUPER ADMIN → get admins (mixed roles)
        const data = await getAdmins();

        setAdmins(data.filter(u => u.roles?.includes("Admin")));
        setUsers(data.filter(u => !u.roles?.includes("Admin")));
      }
    } catch (err) {
      console.error("Dashboard load error:", err);
    }
  };

  /* ===================== ACTIONS ===================== */

  const handleCreditChange = (id, value) => {
    setCredit(prev => ({ ...prev, [id]: value }));
  };

  const handleAddBalance = async (userId) => {
    const amount = credit[userId];
    if (!amount) return;

    await addBalance(userId, amount);
    setCredit(prev => ({ ...prev, [userId]: "" }));
    loadData();
  };

  const handleVerify = async (userId) => {
    await verifyUserDocument(userId);
    loadData();
  };

  const handlePromote = async (userId) => {
    await promoteUser(userId);
    loadData();
  };

  const handleDemote = async (userId) => {
    await demoteAdmin(userId);
    loadData();
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setEditOpen(true);
  };

  /* ===================== TABLE ===================== */

  const renderUsersTable = () => (
    <>
      <Typography variant="h6" mb={1}>Users</Typography>

      <TableContainer component={Paper} sx={{ mb: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Balance</TableCell>
              <TableCell>Status</TableCell>
              {(isAdmin || isSuperAdmin) && (
                <TableCell align="right">Actions</TableCell>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map(u => (
              <TableRow key={u.id}>
                <TableCell>{u.firstName} {u.lastName}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>${u.balance}</TableCell>
                <TableCell>
                  {u.isDocumentVerified ? (
                    <Chip label="Verified" color="success" size="small" />
                  ) : (
                    <Chip label="Pending" color="warning" size="small" />
                  )}
                </TableCell>

                {(isAdmin || isSuperAdmin) && (
                  <TableCell align="right">
                    <Stack direction="row" spacing={1}>
                      {/* ADMIN + SUPER ADMIN → VERIFY ONLY */}
                      {!u.isDocumentVerified && (
                        <Button
                          variant="contained"
                          color="success"
                          onClick={() => handleVerify(u.id)}
                        >
                          Verify
                        </Button>
                      )}

                      {/* SUPER ADMIN ONLY */}
                      {isSuperAdmin && (
                        <>
                          <TextField
                            size="small"
                            type="number"
                            placeholder="Amount"
                            value={credit[u.id] || ""}
                            onChange={e =>
                              handleCreditChange(u.id, e.target.value)
                            }
                            sx={{ width: 90 }}
                          />

                          <Button
                            variant="outlined"
                            onClick={() => handleAddBalance(u.id)}
                          >
                            Add
                          </Button>

                          <Button
                            variant="contained"
                            onClick={() => handlePromote(u.id)}
                          >
                            Promote
                          </Button>

                          <Button
                            variant="outlined"
                            color="info"
                            onClick={() => openEdit(u)}
                          >
                            Edit
                          </Button>
                        </>
                      )}
                    </Stack>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );

  const renderAdminsTable = () => (
    <>
      <Typography variant="h6" mb={1}>Admins</Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Balance</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {admins.map(a => (
              <TableRow key={a.id}>
                <TableCell>{a.firstName} {a.lastName}</TableCell>
                <TableCell>{a.email}</TableCell>
                <TableCell>${a.balance}</TableCell>

                <TableCell align="right">
                  <Stack direction="row" spacing={1}>
                    <TextField
                      size="small"
                      type="number"
                      placeholder="Amount"
                      value={credit[a.id] || ""}
                      onChange={e =>
                        handleCreditChange(a.id, e.target.value)
                      }
                      sx={{ width: 90 }}
                    />

                    <Button
                      variant="outlined"
                      onClick={() => handleAddBalance(a.id)}
                    >
                      Add
                    </Button>

                    <Button
                      color="error"
                      variant="contained"
                      onClick={() => handleDemote(a.id)}
                    >
                      Demote
                    </Button>

                    <Button
                      variant="outlined"
                      color="info"
                      onClick={() => openEdit(a)}
                    >
                      Edit
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );

  /* ===================== JSX ===================== */

  return (
    <>
      {isSuperAdmin && (
        <EditUserModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          user={selectedUser}
          onUpdated={loadData}
        />
      )}

      <Box p={4}>
        <Typography variant="h4" mb={3}>Dashboard</Typography>

        {renderUsersTable()}

        {isSuperAdmin && renderAdminsTable()}
      </Box>
    </>
  );
}
