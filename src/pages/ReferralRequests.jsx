
// src/pages/ReferralRequests.jsx
import React from 'react';
import { Container, Typography } from '@mui/material';
export default function ReferralRequests() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5">Referral Requests</Typography>
      <Typography color="text.secondary">
        Ask for referrals with context, credibility, and minimal friction.
      </Typography>
    </Container>
  );
}
