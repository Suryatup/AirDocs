import React from 'react';
import { 
  Box, 
  Typography, 
  Select, 
  MenuItem, 
  IconButton, 
  Link,
  Divider
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  GitHub,
  Language,
  Email,
  Phone
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box sx={{ 
      bgcolor: 'background.paper', 
      mt: 8,
      borderTop: '1px solid',
      borderColor: 'divider'
    }}>
      {/* Main Footer Content */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        px: { xs: 3, md: 8 },
        py: 4,
        gap: 4
      }}>
        {/* Company Info */}
        <Box sx={{ maxWidth: 300 }}>
          <Typography variant="h6" sx={{ 
            fontWeight: 'bold', 
            mb: 2,
            color: 'primary.main'
          }}>
            AirDocs
          </Typography>
          <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
            The fastest way to upload, share, and manage your files across devices. 
            Secure, reliable, and built for the modern world.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <Facebook fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <Twitter fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <Instagram fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <LinkedIn fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <GitHub fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Quick Links */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Quick Links
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Home
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Features
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Pricing
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Documentation
            </Link>
          </Box>
        </Box>

        {/* Support */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Support
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Help Center
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Contact Us
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Privacy Policy
            </Link>
            <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Terms of Service
            </Link>
          </Box>
        </Box>

        {/* Contact Info */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Contact Info
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Email sx={{ fontSize: 18, color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                support@airdocs.com
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Phone sx={{ fontSize: 18, color: 'text.secondary' }} />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                +1 (555) 123-4567
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Language Selector */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Language
          </Typography>
          <Select 
            size="small" 
            defaultValue="en" 
            sx={{ 
              minWidth: 120,
              '& .MuiSelect-select': {
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }
            }}
            startAdornment={<Language sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />}
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="es">Español</MenuItem>
            <MenuItem value="fr">Français</MenuItem>
            <MenuItem value="de">Deutsch</MenuItem>
            <MenuItem value="zh">中文</MenuItem>
            <MenuItem value="ja">日本語</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Bottom Bar */}
      <Divider />
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: 'center',
        px: { xs: 3, md: 8 },
        py: 2,
        gap: 1
      }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          © 2025 AirDocs Company. All rights reserved.
        </Typography>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
            Privacy
          </Link>
          <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
            Terms
          </Link>
          <Link href="#" variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
            Cookies
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;