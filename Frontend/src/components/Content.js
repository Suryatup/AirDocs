import { Box, Typography, Card, Button, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CloudUpload,
  ArrowForward,
  Security,
  Speed,
  Share,
  Devices
} from '@mui/icons-material';
import { useEffect, useState } from 'react';

// Use motion.create() instead of motion()
const MotionCard = motion.create(Card);

// Rotation positions as [col, row]
const rotatingPositions = [
  [1, 1], // Top-left
  [2, 1], // Top-right
  [2, 2], // Bottom-right
  [1, 2], // Bottom-left
];

// Indexes of cards that will rotate
const rotatingCards = [0, 1, 2, 3];

const featureCards = [
  {
    title: 'Lightning Fast',
    description: 'Upload and share files in seconds with our optimized system',
    icon: <Speed sx={{ fontSize: 40, color: '#2196f3' }} />,
    color: '#e3f2fd',
    gradient: 'linear-gradient(135deg, #2196f3, #21cbf3)'
  },
  {
    title: 'A-Grade Security',
    description: 'Your files are protected with end-to-end encryption and secure sharing',
    icon: <Security sx={{ fontSize: 40, color: '#4caf50' }} />,
    color: '#e8f5e8',
    gradient: 'linear-gradient(135deg, #4caf50, #8bc34a)'
  },
  {
    title: 'All File Types',
    description: 'Support for images, videos, documents, code, and 100+ formats',
    icon: <CloudUpload sx={{ fontSize: 40, color: '#ff9800' }} />,
    color: '#fff3e0',
    gradient: 'linear-gradient(135deg, #ff9800, #ff5722)'
  },
  {
    title: 'Cross-Platform',
    description: 'Access your files from any device, anywhere with cloud sync',
    icon: <Devices sx={{ fontSize: 40, color: '#9c27b0' }} />,
    color: '#f3e5f5',
    gradient: 'linear-gradient(135deg, #9c27b0, #e91e63)'
  }
];

// Add this helper function
const getFileTypeFromImage = (imageName) => {
  const types = {
    'txt.png': 'Text File',
    'zip.png': 'Archive',
    'jpg.png': 'Image',
    'pdf.png': 'PDF Document'
  };
  return types[imageName] || 'File';
};

// Animation component for counting numbers
const AnimatedCounter = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isPercentage, setIsPercentage] = useState(false);

  useEffect(() => {
    // Check if value is a percentage
    const isPercent = typeof value === 'string' && value.includes('%');
    setIsPercentage(isPercent);

    let start = 0;
    let end = isPercent ? parseFloat(value) : parseInt(value.replace(/,/g, '') || '0');

    // For non-numeric values like "24/7", just set directly
    if (isNaN(end) && !isPercent) {
      setCount(value);
      return;
    }

    const increment = end / (duration / 16); // 60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(isPercent ? `${end.toFixed(1)}%` : end.toLocaleString());
        clearInterval(timer);
      } else {
        setCount(isPercent ? `${start.toFixed(1)}%` : Math.floor(start).toLocaleString());
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  // For non-numeric values, return as-is
  if (typeof value === 'string' && !value.match(/\d/) && value !== '0') {
    return <>{value}</>;
  }

  return <>{count}</>;
};

const Content = ({ step, openPopup }) => {
  const navigate = useNavigate();
  useTheme(); // This hook is used but we don't need the return value for mobile detection

  // ✅ MOVED INSIDE THE COMPONENT: Real-time stats state
  const [stats, setStats] = useState([
    { number: '0', label: 'Files Shared', target: 0 },
    { number: '0', label: 'Active Users', target: 0 },
    { number: '99.9%', label: 'Uptime', target: 99.9 },
    { number: '24/7', label: 'Support', target: 100 }
  ]);

  // ✅ MOVED INSIDE THE COMPONENT: Real-time stats from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:8097/api/upload/stats/dashboard');
        const data = await response.json();

        if (data.status === 'success') {
          setStats([
            { number: data.totalFiles?.toLocaleString() || '0', label: 'Files Shared', target: data.totalFiles || 0 },
            { number: data.activeUsers?.toLocaleString() || '0', label: 'Active Users', target: data.activeUsers || 0 },
            { number: `${data.uptime}%` || '99.9%', label: 'Uptime', target: data.uptime || 99.9 },
            { number: '24/7', label: 'Support', target: 100 }
          ]);
        }
      } catch (error) {
        console.log('Using simulated stats data');
        // Keep default stats if backend is not available
      }
    };

    // Initial fetch
    fetchStats();

    // Update stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleCardClick = () => {
    navigate('/upload');
  };

  const handleGetStarted = () => {
    navigate('/upload');
  };

  const handleLearnMore = () => {
    openPopup?.();
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      pb: 6,
      overflow: 'hidden'
    }}>
      {/* Header Section */}
      <Box sx={{
        textAlign: 'center',
        pt: { xs: 6, md: 8 },
        pb: { xs: 4, md: 6 },
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '0 0 40px 40px',
        mx: { xs: 1, md: 2 },
        mb: 6,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
        }
      }}>
        <Typography
          variant="h1"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2.5rem', sm: '3rem', md: '4rem' },
            background: 'linear-gradient(45deg, #fff, #e0e7ff)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        >
          Share Files Instantly
        </Typography>
        <Typography variant="h6" sx={{
          mb: 4,
          opacity: 0.95,
          maxWidth: 600,
          mx: 'auto',
          px: 2,
          fontSize: { xs: '1rem', md: '1.25rem' },
          fontWeight: 300
        }}>
          The fastest way to upload, share, and manage your files across all devices with enterprise-grade security
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={handleGetStarted}
            sx={{
              bgcolor: 'white',
              color: '#667eea',
              fontWeight: 'bold',
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontSize: '1.1rem',
              minWidth: 160,
              '&:hover': {
                bgcolor: '#f8f9fa',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Get Started
          </Button>

          {/* <Button
            variant="outlined"
            size="large"
            startIcon={<Share />}
            onClick={handleLearnMore}
            sx={{
              borderColor: 'white',
              color: 'white',
              fontWeight: 'bold',
              px: 4,
              py: 1.5,
              borderRadius: 3,
              fontSize: '1.1rem',
              minWidth: 160,
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-2px)',
                borderColor: 'white'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Learn More
          </Button> */}
        </Box>

        {/* Stats Section */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: { xs: 3, md: 6 },
          mt: 6,
          flexWrap: 'wrap'
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 'bold',
                    mb: 0.5,
                    minHeight: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <AnimatedCounter value={stat.number} duration={2000} />
                </Typography>
                <Typography variant="body3" sx={{ opacity: 0.9 }}>
                  {stat.label}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{
        maxWidth: 1200,
        mx: 'auto',
        px: { xs: 2, md: 3 }
      }}>

        {/* Rotating Cards Section */}
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
          mb: 10,
          alignItems: 'center'
        }}>
          {/* Main Card */}
          <Card
            sx={{
              width: { xs: '90%', md: '50%' },
              minHeight: 400,
              bgcolor: 'white',
              borderRadius: 4,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              p: 3,
              backgroundImage: "url('./logo.png')",
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              display: 'flex',
              alignItems: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1))',
              }
            }}
          >
            <Box sx={{
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
              p: 4,
              borderRadius: 3,
              color: 'white',
              width: '100%',
              backdropFilter: 'blur(10px)'
            }}>
              <Typography variant="body2" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
                Your ultimate solution for secure file sharing and management across all platforms
              </Typography>
            </Box>
          </Card>

          {/* Rotating Cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gridTemplateRows: 'repeat(2, 190px)',
              width: { xs: '100%', md: '42%' },
              gap: 2,
              rowGap: '40px',
              position: 'relative',
            }}
          >
            {rotatingCards.map((idx, i) => {
              const images = ["txt.png", "zip.png", "jpg.png", "pdf.png"];
              const pos = (i + step) % 4;
              const [colStart, rowStart] = rotatingPositions[pos];

              // Different animations based on position for variety
              const animationVariants = {
                hidden: {
                  opacity: 0,
                  scale: 0.8,
                  rotate: -10,
                  y: 20
                },
                visible: {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: 0,
                  transition: {
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                    delay: i * 0.1
                  }
                }
              };

              return (
                <MotionCard
                  key={i}
                  layout
                  variants={animationVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={handleCardClick}
                  whileHover={{
                    scale: 1.08,
                    rotate: [0, -2, 2, 0],
                    boxShadow: "0 15px 30px rgba(102, 126, 234, 0.3)",
                    y: -5,
                    transition: {
                      duration: 0.4,
                      rotate: {
                        duration: 0.6,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }
                    }
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    duration: 0.6,
                    type: "spring",
                    stiffness: 150
                  }}
                  sx={{
                    gridColumn: colStart,
                    gridRow: rowStart,
                    borderRadius: '25%',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    height: '100%',
                    cursor: 'pointer',
                    backgroundImage: `url('./${images[idx]}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '3px solid white',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: '-50%',
                      left: '-50%',
                      width: '200%',
                      height: '200%',
                      background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transform: 'rotate(45deg)',
                      transition: 'all 0.6s ease',
                      opacity: 0,
                    },
                    '&:hover::before': {
                      opacity: 1,
                    },
                    '&:hover::after': {
                      opacity: 1,
                      transform: 'rotate(45deg) translate(50%, 50%)',
                    }
                  }}
                >
                  {/* Glow effect on hover */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'radial-gradient(circle at center, rgba(102,126,234,0.2) 0%, transparent 70%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      pointerEvents: 'none',
                    }}
                    className="card-glow"
                  />

                  {/* File type indicator badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      borderRadius: '12px',
                      padding: '2px 8px',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      color: '#667eea',
                      backdropFilter: 'blur(10px)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      transform: 'scale(0.9)',
                      transition: 'all 0.3s ease',
                      opacity: 0.8,
                    }}
                  >
                    {images[idx].split('.')[0].toUpperCase()}
                  </Box>

                  {/* Click hint animation */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 10,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                      opacity: 0,
                      transition: 'all 0.3s ease',
                      backgroundColor: 'rgba(0,0,0,0.5)',
                      padding: '4px 12px',
                      borderRadius: '15px',
                      backdropFilter: 'blur(10px)',
                    }}
                    className="click-hint"
                  >
                    Click to Upload
                  </Box>
                </MotionCard>
              );
            })}
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ mb: 10 }}>
          <Typography variant="h2" sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            mb: 2,
            color: '#2c3e50',
            fontSize: { xs: '2.5rem', md: '3rem' }
          }}>
            Why Choose FileShare?
          </Typography>
          <Typography variant="h6" sx={{
            textAlign: 'center',
            color: 'text.secondary',
            mb: 6,
            maxWidth: 600,
            mx: 'auto',
            fontSize: { xs: '1rem', md: '1.25rem' }
          }}>
            Experience the next generation of file sharing with powerful features designed for productivity
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(2, 1fr)',
                lg: 'repeat(4, 1fr)'
              },
              gap: 4,
            }}
          >
            {featureCards.map((card, index) => (
              <MotionCard
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                sx={{
                  background: card.gradient,
                  borderRadius: 3,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                  p: 4,
                  height: 240,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  color: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0))',
                  }
                }}
              >
                <Box sx={{
                  position: 'relative',
                  zIndex: 1,
                  '& .MuiSvgIcon-root': {
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                  }
                }}>
                  {card.icon}
                  <Typography variant="h5" sx={{
                    fontWeight: 'bold',
                    mt: 3,
                    mb: 2,
                    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                  }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" sx={{
                    opacity: 0.95,
                    textShadow: '0 1px 2px rgba(0,0,0,0.2)'
                  }}>
                    {card.description}
                  </Typography>
                </Box>
              </MotionCard>
            ))}
          </Box>
        </Box>

        {/* CTA Section */}
        <Box sx={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 4,
          p: 6,
          color: 'white',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join millions of users who trust FileShare for their file sharing needs
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={handleGetStarted}
            sx={{
              bgcolor: 'white',
              color: '#667eea',
              fontWeight: 'bold',
              px: 5,
              py: 1.5,
              borderRadius: 3,
              fontSize: '1.1rem',
              '&:hover': {
                bgcolor: '#f8f9fa',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
              }
            }}
          >
            Start Sharing Files Now
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Content;