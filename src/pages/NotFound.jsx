
// src/pages/NotFound.jsx
import React from 'react';
import { Container, Typography } from '@mui/material';
export default function NotFound() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5">Page not found</Typography>
      <Typography color="text.secondary">
        The route you tried to access doesn’t exist. Use the Home to navigate.
      </Typography>
    </Container>
  );
}
