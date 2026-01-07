import { useState } from "react";
import {
  Grid,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { login } from "./authService";
import { decodeToken } from "./jwt";
import { useNavigate } from "react-router-dom";
import { resolveUserRole } from "./roles";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");

    try {
      const data = await login(email, password);

      // ✅ Save tokens
      localStorage.setItem("token", data.token);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("expireAt", data.expireAt);

      // ✅ Decode JWT
      const decoded = decodeToken(data.token);

const roles =
  decoded[
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
  ] || [];

const userRole = resolveUserRole(roles);

// save to localStorage
localStorage.setItem("roles", JSON.stringify(roles));
localStorage.setItem("userRole", userRole);

      // ✅ Navigate to dashboard
      navigate("/dashboard");

    } catch (err) {
      // ❌ Show errors under inputs
      setEmailError("Invalid email or password");
      setPasswordError("Invalid email or password");
    }
  };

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
            Pikmi Login
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!emailError}
              helperText={emailError}
            />

            <TextField
              label="Password"
              fullWidth
              margin="normal"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!passwordError}
              helperText={passwordError}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
            >
              Login
            </Button>
            <Typography textAlign="center" mt={2}>
  <Button
    variant="text"
    onClick={() => navigate("/forgot-password")}
  >
    Forgot password?
  </Button>
</Typography>
          </form>
        </Paper>
      </Grid>
    </Grid>
  );
}
