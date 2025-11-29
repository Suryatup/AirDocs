import { Box, Button, Typography, Paper, Tooltip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Person,
  Settings,
  Explore,
  TrendingUp,
  Favorite,
  Star,
  Rocket
} from '@mui/icons-material';

const Menu = () => {
  const menuItems = [
    { id: 1, label: 'Home', icon: <Home sx={{ fontSize: 18 }} />, active: true, color: '#667eea', description: 'Your main dashboard' },
    { id: 2, label: 'Profile', icon: <Person sx={{ fontSize: 18 }} />, active: false, color: '#764ba2', description: 'Manage your account' },
    { id: 3, label: 'Settings', icon: <Settings sx={{ fontSize: 18 }} />, active: false, color: '#f093fb', description: 'Customize preferences' },
    { id: 4, label: 'Discover', icon: <Explore sx={{ fontSize: 18 }} />, active: false, color: '#4facfe', description: 'Explore new features' },
    { id: 5, label: 'Analytics', icon: <TrendingUp sx={{ fontSize: 18 }} />, active: false, color: '#43e97b', description: 'View insights & data' },
    { id: 6, label: 'Favorites', icon: <Favorite sx={{ fontSize: 18 }} />, active: false, color: '#fa709a', description: 'Your saved items' },
  ];

  const handleItemClick = (itemId) => {
    console.log(`Navigating to: ${menuItems.find(item => item.id === itemId)?.label}`);
  };

  return (
    <Paper
      elevation={0}
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      sx={{
        p: 3,
        mb: 2,
        borderRadius: 3,
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%)',
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.3)',
        backdropFilter: 'blur(16px)',
        minHeight: 140,
        maxHeight: 200,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 100%)',
          pointerEvents: 'none'
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: -40,
          right: -40,
          width: 100,
          height: 100,
          background: 'radial-gradient(circle, rgba(102,126,234,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }
      }}
    >
      {/* Floating background particles */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 1
        }}
      >
        {[...Array(6)].map((_, i) => (
  <Box
    key={i}
    component={motion.div}
    sx={{
      position: 'absolute',
      width: Math.random() * 40 + 20,
      height: Math.random() * 40 + 20,
      background: `linear-gradient(45deg, rgba(${92 + i * 8}, ${116 + i * 4}, ${224 - i * 10}, 0.2), rgba(${108 - i * 5}, ${65 + i * 8}, ${152 + i * 5}, 0.2))`,
      borderRadius: '20%',
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }}
    animate={{
      x: [0, 80, 0],
      y: [0, 20, 0],
      rotate: [0, 360],
      scale: [1, 1.05, 1],
    }}
    transition={{
      duration: 18 + Math.random() * 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay: Math.random() * 2,
    }}
  />
))}

      </Box>

      {/* Header */}
      <Box sx={{ position: 'relative', zIndex: 2, mb: 2 }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Rocket sx={{
              fontSize: 24,
              color: '#667eea',
              mr: 1.5,
              filter: 'drop-shadow(0 2px 4px rgba(102,126,234,0.3))'
            }} />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              Choose Your Path
            </Typography>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              maxWidth: '55%',
              fontSize: '0.95rem',
              lineHeight: 1.5
            }}
          >
            Navigate through our intuitive interface and discover powerful features designed to enhance your experience.
          </Typography>
        </motion.div>
      </Box>

      {/* Menu Buttons */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          mb: 2.5,
          position: 'relative',
          zIndex: 2
        }}
      >
        <AnimatePresence>
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Tooltip
                title={item.description}
                arrow
                placement="top"
                componentsProps={{
                  tooltip: {
                    sx: {
                      bgcolor: item.color,
                      fontSize: '0.75rem',
                      fontWeight: 500
                    }
                  }
                }}
              >
                <Button
                  variant={item.active ? "contained" : "outlined"}
                  startIcon={item.icon}
                  onClick={() => handleItemClick(item.id)}
                  sx={{
                    textTransform: 'none',
                    borderRadius: 3,
                    px: 2,
                    py: 1.2,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    backdropFilter: 'blur(8px)',
                    borderWidth: item.active ? 0 : 2,
                    borderColor: item.active ? 'transparent' : item.color,
                    background: item.active
                      ? `linear-gradient(135deg, ${item.color}, ${item.color}dd)`
                      : 'rgba(255,255,255,0.8)',
                    color: item.active ? 'white' : item.color,
                    boxShadow: item.active
                      ? `0 6px 20px ${item.color}40`
                      : '0 3px 10px rgba(0,0,0,0.08)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: item.active
                        ? `0 10px 25px ${item.color}60`
                        : `0 6px 15px ${item.color}30`,
                      background: item.active
                        ? `linear-gradient(135deg, ${item.color}, ${item.color}ee)`
                        : `rgba(255,255,255,0.95)`,
                      borderColor: item.color,
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                      transition: 'left 0.6s ease',
                    },
                    '&:hover::before': {
                      left: '100%',
                    }
                  }}
                >
                  {item.label}
                  {item.active && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      <Star sx={{
                        fontSize: 15,
                        ml: 0.5,
                        color: 'gold',
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                      }} />
                    </motion.div>
                  )}
                </Button>
              </Tooltip>
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>

      {/* Illustration (smaller now) */}
      <motion.div
        initial={{ opacity: 0, x: 40, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{ position: 'absolute', right: 25, top: 40, zIndex: 1 }}
      >
        <Box
          component={motion.div}
          whileHover={{
            scale: 1.05,
            rotate: [0, -2, 2, 0],
            transition: { duration: 0.5 }
          }}
          sx={{
            height: 180,
            width: 'auto',
            borderRadius: 3,
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            border: '2px solid rgba(255,255,255,0.5)',
            backdropFilter: 'blur(8px)',
            overflow: 'hidden',marginTop:"-25px"
          }}
        >
          <Box
            component="img"
            src="https://img.freepik.com/premium-vector/search-data-choose-appropriate-image_18660-93.jpg"
            alt="Choose illustration"
            sx={{
              height: '100%',
              width: 'auto',
              objectFit: 'cover'
            }}
          />
        </Box>
      </motion.div>
    </Paper>
  );
};

export default Menu;
