import { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  Button,
  Typography,
  Paper,
  Alert
} from "@mui/material";
import { forgotPassword } from "./authService";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await forgotPassword(email);
      setSuccess("Reset link sent to your email");
      setCooldown(120); // 2 minutes
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Failed to send reset link"
      );
    }
  };

  // ⏱ Countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  return (
    <Grid
      container
      minHeight="100vh"
      alignItems="center"
      justifyContent="center"
      sx={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <Grid item xs={11} sm={8} md={4}>
        <Paper elevation={10} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" textAlign="center" mb={3}>
            Forgot Password
          </Typography>

          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={cooldown > 0}
              sx={{ mt: 2 }}
            >
              {cooldown > 0
                ? `Try again in ${cooldown}s`
                : "Send Reset Link"}
            </Button>
          </form>

          <Button
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => navigate("/login")}
          >
            Back to Login
          </Button>
        </Paper>
      </Grid>
    </Grid>
  );
}
