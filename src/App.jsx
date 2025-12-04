// src/App.jsx
import React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Routing from './routing/Routing/Routing';

const theme = createTheme({
  palette: {
    mode: 'dark',

    primary: {
      main: '#d4af37', // Gold
    },
    secondary: {
      main: '#b8860b', // Dark gold
    },

    background: {
      default: '#0d0d0d',  // Almost black
      paper: '#1a1a1a',    // Dark grey
    },

    text: {
      primary: '#ffffff',
      secondary: '#cfcfcf',
    },
  },

  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial',
    h4: { fontWeight: 700, color: '#d4af37' }, // Gold headings
    h6: { fontWeight: 600 },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
        },
        containedPrimary: {
          backgroundColor: '#d4af37',
          color: '#000',
          '&:hover': { backgroundColor: '#b8902e' },
        },
      },
    },
  },
});

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Routing />
  </ThemeProvider>
);

export default App;
