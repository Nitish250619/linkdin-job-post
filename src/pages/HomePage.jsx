// src/pages/HomePage.jsx
import React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Stack,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import ArticleIcon from '@mui/icons-material/Article';
import SendIcon from '@mui/icons-material/Send';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';

const tools = [
  {
    title: 'LinkedIn Posts',
    description: 'Craft high-engagement posts to attract recruiters and hiring managers.',
    to: '/linkedin-posts',
    icon: <ArticleIcon sx={{ color: '#d4af37' }} />,
    tag: 'Branding',
  },
  {
    title: 'Cold Emails',
    description: 'Send concise, high-conversion outreach emails to decision makers.',
    to: '/cold-emails',
    icon: <SendIcon sx={{ color: '#d4af37' }} />,
    tag: 'Outreach',
  },
  {
    title: 'Recruiter Outreach',
    description: 'Message templates and sequences for recruiter responses.',
    to: '/recruiter-outreach',
    icon: <ContactMailIcon sx={{ color: '#d4af37' }} />,
    tag: 'Outreach',
  },
  {
    title: 'Referral Requests',
    description: 'Ask for referrals the right way with context and value.',
    to: '/referral-requests',
    icon: <GroupAddIcon sx={{ color: '#d4af37' }} />,
    tag: 'Network',
  },
  {
    title: 'Job Boards',
    description: 'Curate relevant roles and track applications efficiently.',
    to: '/job-boards',
    icon: <TravelExploreIcon sx={{ color: '#d4af37' }} />,
    tag: 'Search',
  },
];

const HomePage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      
      {/* HEADER CARD */}
      <Box
        sx={{
          p: { xs: 3, sm: 4 },
          mb: 4,
          bgcolor: '#1a1a1a',
          borderRadius: 4,
          border: '1px solid rgba(212,175,55,0.2)',
          boxShadow: '0 8px 35px rgba(0,0,0,0.4)',
          backgroundImage:
            'radial-gradient(circle at top left, rgba(212,175,55,0.07), transparent 60%)',
          transition: '0.3s ease',
          '&:hover': {
            boxShadow: '0 12px 50px rgba(212,175,55,0.15)',
          },
        }}
      >
        <Typography variant="h4" gutterBottom sx={{ color: '#d4af37' }}>
          Job Search Hub
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            maxWidth: 800,
          }}
        >
          Action-first tools to help you land interviews — posts, emails, outreach, referrals, and more.
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap">
          <Chip
            label="Frontend"
            sx={{ borderColor: '#d4af37', color: '#d4af37' }}
            variant="outlined"
          />
          <Chip label="Networking" color="secondary" variant="outlined" />
          <Chip
            label="Branding"
            sx={{ borderColor: '#cfcfcf', color: '#cfcfcf' }}
            variant="outlined"
          />
          <Chip
            label="Negotiation"
            sx={{ borderColor: '#cfcfcf', color: '#cfcfcf' }}
            variant="outlined"
          />
        </Stack>
      </Box>

      {/* TOOL CARDS */}
      <Grid container spacing={3}>
        {tools.map((tool) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={tool.title}
            sx={{
              display: 'flex',
            }}
          >
            <Card
              sx={{
                flex: 1,
                bgcolor: '#121212',
                borderRadius: 3,
                border: '1px solid rgba(255,255,255,0.08)',
                transition: '0.25s ease',
                display: 'flex',
                flexDirection: 'column',

                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: 'rgba(212,175,55,0.4)',
                  boxShadow: '0 12px 40px rgba(212,175,55,0.15)',
                },
              }}
              elevation={0}
            >
              <CardContent sx={{ pb: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Box sx={{ mr: 1 }}>{tool.icon}</Box>
                  <Typography variant="h6" sx={{ color: '#f5f5f5' }}>
                    {tool.title}
                  </Typography>
                </Box>

                <Typography sx={{ color: 'text.secondary' }}>
                  {tool.description}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Chip
                    label={tool.tag}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(212,175,55,0.15)',
                      color: '#d4af37',
                      border: '1px solid rgba(212,175,55,0.4)',
                    }}
                  />
                </Box>
              </CardContent>

              <CardActions sx={{ mt: 'auto', p: 2, gap: 1 }}>
                <Button
                  component={RouterLink}
                  to={tool.to}
                  variant="contained"
                  size="small"
                  sx={{
                    backgroundColor: '#d4af37',
                    color: '#000',
                    fontWeight: 'bold',
                    '&:hover': {
                      backgroundColor: '#b98c28',
                    },
                  }}
                >
                  Open
                </Button>

                <Button
                  component={RouterLink}
                  to={tool.to}
                  variant="text"
                  size="small"
                  sx={{ color: '#d4af37' }}
                >
                  Learn more
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default HomePage;
