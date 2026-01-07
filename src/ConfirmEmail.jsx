import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Alert
} from "@mui/material";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ConfirmEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 🔑 Read from URL
  const userId = searchParams.get("userId");
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleConfirm = async () => {
    setError("");
    setSuccess("");

    if (!userId || !token) {
      setError("Invalid or expired confirmation link.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://pikmiapi.runasp.net/api/Auth/confirm-email",
        {
          userId,
          token
        }
      );

      setSuccess("Email confirmed successfully. You can now log in.");

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Email confirmation failed. The link may be expired."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Paper sx={{ p: 4, width: 420, textAlign: "center" }}>
        <Typography variant="h5" mb={2}>
          Confirm Your Email
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        {!success && (
          <Button
            variant="contained"
            fullWidth
            onClick={handleConfirm}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {loading ? "Confirming..." : "Confirm Email"}
          </Button>
        )}
      </Paper>
    </Box>
  );
}
