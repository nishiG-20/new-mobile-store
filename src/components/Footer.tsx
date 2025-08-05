import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
  Divider,
  useTheme,
} from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();

  const footerLinks = [
    {
      title: 'Products',
      links: [
        { label: 'All Mobiles', href: '/mobiles' },
        { label: 'Trending Phones', href: '/trending' },
        { label: 'Search Phones', href: '/search' },
        { label: 'Latest Arrivals', href: '/latest' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Warranty', href: '/warranty' },
        { label: 'Returns', href: '/returns' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'GDPR', href: '/gdpr' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <Twitter />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <Instagram />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <LinkedIn />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <YouTube />, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: theme.palette.mode === 'light' ? '#f8f9fa' : '#1a1a1a',
        color: theme.palette.text.primary,
        mt: 'auto',
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              📱 Mobile Store
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Your trusted destination for the latest smartphones and mobile technology. 
              Find the perfect phone with our advanced search and voice assistant features.
            </Typography>
            
            {/* Contact Info */}
            <Box sx={{ mt: 2 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Phone fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2">+1 (555) 123-4567</Typography>
              </Box>
              <Box display="flex" alignItems="center" mb={1}>
                <Email fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2">support@mobilestore.com</Typography>
              </Box>
              <Box display="flex" alignItems="center">
                <LocationOn fontSize="small" sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2">123 Tech Street, Silicon Valley, CA</Typography>
              </Box>
            </Box>
          </Grid>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <Grid item xs={6} sm={3} md={2} key={section.title}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                {section.title}
              </Typography>
              <Box>
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    color="text.secondary"
                    display="block"
                    sx={{
                      textDecoration: 'none',
                      mb: 1,
                      '&:hover': {
                        color: 'primary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    <Typography variant="body2">{link.label}</Typography>
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Bottom Section */}
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Mobile Store. All rights reserved.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box display="flex" justifyContent={{ xs: 'center', md: 'flex-end' }} mt={{ xs: 2, md: 0 }}>
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="inherit"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': {
                      color: 'primary.main',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                  aria-label={social.label}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Call to Action */}
        <Box
          sx={{
            mt: 4,
            p: 3,
            backgroundColor: theme.palette.primary.main,
            borderRadius: 2,
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography variant="h6" gutterBottom>
            Ready to find your perfect phone?
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Use our advanced search or voice assistant to discover the latest smartphones!
          </Typography>
          <Box display="flex" justifyContent="center" gap={2} flexWrap="wrap">
            <Link
              href="/search"
              sx={{
                color: 'white',
                textDecoration: 'none',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                px: 2,
                py: 1,
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
            >
              Start Searching
            </Link>
            <Link
              href="/trending"
              sx={{
                color: 'white',
                textDecoration: 'none',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                px: 2,
                py: 1,
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
            >
              View Trending
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
