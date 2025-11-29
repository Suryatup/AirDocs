import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "@toolpad/core/useNotifications";
import {
  Box,
  Button,
  IconButton,
  Typography,
  TextField,
  Fade,
} from "@mui/material";
import {
  Lock,
  Person,
  Visibility,
  VisibilityOff,
  CloudUpload,
} from "@mui/icons-material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";

const HeroSection = () => {
  const navigate = useNavigate();
  const notifications = useNotifications();

  // Login states
  const [value, setValue] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Video states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.muted = false;   // 🔥 unmute when play clicked
      videoRef.current.play();
      setIsMuted(false);
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFocus = () => {
    if (value === "") setValue("@");
  };

  const handleLogin = async () => {
    if (!value || !password) {
      notifications.show("Missing username or password", {
        severity: "error",
        autoHideDuration: 3000,
      });
      return;
    }

    setIsLoggingIn(true);

    try {
      const response = await fetch("http://localhost:8097/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username: value, password }),
      });

      const result = await response.text();
      const refMatch = result.match(/Ref#:\s*(\d+)/);

      if (refMatch) {
        localStorage.setItem("custRefNum", refMatch[1]);
        setLoginSuccess(true);
        notifications.show("Login successful 🎉", {
          severity: "success",
          autoHideDuration: 3000,
        });

        setTimeout(() => {
          setLoginSuccess(false);
          navigate("/datatype");
        }, 3000);
      } else {
        notifications.show(result, { severity: "error" });
      }
    } catch (err) {
      console.error(err);
      notifications.show("Login failed. Try again.", { severity: "error" });
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
<Box
  sx={{
    width: "98.2%",
    height: "96%",
    marginLeft: "0.9%",
    marginTop: "0.8%",
    borderRadius: "20px",
    position: "absolute",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    border: "1px solid rgba(255,255,255,0.1)",
  }}
>
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: -1,
    }}
  >
    <source src="./bg_home.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Optional Gradient Overlay */}
  {/* <Box
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, rgba(102, 126, 234, 0.6) 0%, rgba(118, 75, 162, 0.6) 100%)",
      zIndex: 0,
    }}
  /> */}
      {/* Logo */}
      <img
        src="./logo.png"
        alt="AirDocs Logo"
        style={{
          position: "absolute",
          top: 15,
          left: 15,
          height: "15%",
          width: "auto",
          zIndex: 10,
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        }}
      />

      {/* Login Box */}
      <Fade in={true} timeout={1000}>
        <Box
          sx={{
            position: "absolute",
            top: 20,
            right: 20,
            bgcolor: "rgba(255, 255, 255, 0.55)",
            p: 2,
            width: 360,
            boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          {/* Files button */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(45deg, #1faadd, #0d8bc8)",
                fontWeight: "bold",
                borderRadius: "12px",
                textTransform: "none",
                marginLeft: "285px",
                px: 2,
                py: 1,
                "&:hover": {
                  background: "linear-gradient(45deg, #0d8bc8, #1faadd)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              FILES
            </Button>
          </Box>

          {/* Login form */}
          <Box
            sx={{
              height: "1px",
              background:
                "linear-gradient(to right, transparent, #ffffffff, transparent)",
              my: 1,
            }}
          />

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1faadd",
              mb: 1,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Lock sx={{ fontSize: 28 }} />
            Login
          </Typography>

          {/* Username + password */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 3 }}>
            <Box sx={{ position: "relative" }}>
              <Person
                sx={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#666",
                  fontSize: 20,
                }}
              />
              <TextField
                placeholder="Username"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={handleFocus}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    pl: 4,
                    width: "200px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.8)",
                    "&:hover fieldset": {
                      borderColor: "#1faadd"
                    },
                  },
                }}
              />
            </Box>

            <Box sx={{ position: "relative" }}>
              <Lock
                sx={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#666",
                  fontSize: 20,
                }}
              />
              <TextField
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    pl: 4,
                    width: "200px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.8)",
                    "&:hover fieldset": {
                      borderColor: "#1faadd",
                    },
                  },
                }}
              />
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                sx={{
                  position: "absolute",
                  right: 160,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#666",
                }}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </Box>

            {/* Login button */}
            <Button
              variant="contained"
              style={{
                background: "rgb(255,165,0)",
                fontWeight: "bold",
                width: 120,
                height: 93,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                overflow: "hidden",
                marginLeft: "235px",
                marginTop: "-110px",
              }}
              onClick={handleLogin}
              disabled={isLoggingIn || loginSuccess}
            >
              {loginSuccess ? (
                <video
                  src="/user_clip.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{
                    width: "100%",
                    height: "116%",
                    objectFit: "cover",
                    transform: "translateX(-25%)",
                    marginLeft: "50%",
                  }}
                />
              ) : isLoggingIn ? (
                "Logging..."
              ) : (
                "SUBMIT"
              )}
            </Button>
          </Box>
        </Box>
      </Fade>

      {/* Left text */}
      {/* <Box
        sx={{
          position: "absolute",
          top: "44%",
          left: "2%",
          transform: "translateY(-50%)",
          maxWidth: 700,
          color: "white",
          textShadow: "0 2px 4px rgba(0,0,0,0.5)",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            mb: 15,
            fontSize: { xs: "2.5rem", md: "3.5rem" },
          }}
        >
          Share Smarter,
          <Box
            component="span"
            sx={{
              display: "block",
              color: "#ffa726",
            }}
          >
            Instantly
          </Box>
        </Typography>
        <Typography
          variant="h6"
          sx={{
            mb: 7,
            opacity: 0.9,
            marginTop: -12,
            fontSize: "1.2rem",
          }}
        >
          LiteNote is your fastest way to drop files 
        </Typography>
      </Box> */}

      {/* Video Preview */}
      <Box
        sx={{
          position: "absolute",
          bottom: 60,
          left: "2%",
          width: 240,
          height: 150,
          borderRadius: 3,
          overflow: "hidden",
          border: "2px solid rgba(255,255,255,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "black",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "scale(1.05)",
            borderColor: "rgba(255,255,255,0.6)",
          },
        }}
      >
        <video
          ref={videoRef}
          src="./Home_vdo.mp4"
          poster="./a1.png"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted={isMuted}
          onEnded={() => setIsPlaying(false)}
        />

        {/* Controls */}
        <Box
          sx={{
            position: "absolute",
            bottom: 5,
            left: 5,
            display: "flex",
            gap: 1,
            bgcolor: "rgba(0,0,0,0.4)",
            borderRadius: "30px",
            padding: "2px 6px",
          }}
        >
          <IconButton onClick={handlePlayPause} sx={{ color: "white" }}>
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>

          <IconButton onClick={toggleMute} sx={{ color: "white" }}>
            {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
          </IconButton>
        </Box>
      </Box>

      {/* Start Sharing button */}
      <Button
        variant="contained"
        startIcon={<CloudUpload />}
        sx={{
          position: "absolute",
          bottom: 60,
          right: 40,
          fontWeight: "bold",
          borderRadius: "15px",
          px: 4,
          py: 1.5,
          fontSize: "1.1rem",
          background: "linear-gradient(45deg, #3297f2, #e1e5e7ff)",
          color: "white",
          boxShadow: "0 8px 25px rgba(29, 170, 221, 0.4)",
          textTransform: "uppercase",
          letterSpacing: "1px",
          
          "&:hover": {
            background: "linear-gradient(45deg, #e1e5e7ff, #3297f2)",
            transform: "translateY(-2px)",
            boxShadow: "0 12px 30px rgba(29, 170, 221, 0.6)",
          },
        }}
        onClick={() => navigate("/datatype")}
      >
        Start Sharing
      </Button>
    </Box>
  );
};

export default HeroSection;
