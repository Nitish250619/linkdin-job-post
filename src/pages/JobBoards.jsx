// src/pages/JobBoards.jsx
import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import WorkIcon from "@mui/icons-material/Work";
import PublicIcon from "@mui/icons-material/Public";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

const GOLD = "#FFD700";

export default function JobBoards() {
  const sections = [
    {
      title: "Company Career Portals",
      icon: <WorkIcon sx={{ color: GOLD }} />,
      description:
        "Directly access official career pages of top tech companies.",
      route: "/career-portals",
      chip: "High Trust",
    },
    {
      title: "Remote Job Boards",
      icon: <PublicIcon sx={{ color: GOLD }} />,
      description:
        "Top curated remote job boards for Frontend, React & JS roles.",
      route: "/remote-job-boards",
      chip: "Remote",
    },
    {
      title: "General Job Boards",
      icon: <RocketLaunchIcon sx={{ color: GOLD }} />,
      description:
        "Aggregated job platforms across domains, filtered by relevance.",
      route: "/general-job-boards",
      chip: "Global",
    },
    {
    title: "Hackathons & Hiring Challenges",
    icon: <RocketLaunchIcon sx={{ color: GOLD }} />,
    description: "Participate in hackathons that offer full-time job opportunities.",
    route: "/hackathons",
    chip: "Challenge",
  },
  ];

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Job Boards & Career Portals
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Explore high-signal job sources categorized for easy navigation.
      </Typography>

      <Grid container spacing={3}>
        {sections.map((item, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Card
              sx={{
                bgcolor: "#1b1b1b",
                border: `1px solid ${GOLD}`,
                borderRadius: 3,
                boxShadow: "0 0 12px rgba(255, 215, 0, 0.15)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  {item.icon}
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {item.title}
                  </Typography>
                </Box>

                <Chip
                  label={item.chip}
                  size="small"
                  sx={{
                    bgcolor: GOLD,
                    color: "#000",
                    fontWeight: 600,
                    mb: 2,
                  }}
                />

                <Typography color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>

              <Divider sx={{ borderColor: GOLD, opacity: 0.3 }} />

              <CardActions sx={{ mt: "auto", p: 2 }}>
                <Button
                  component={Link}
                  to={item.route}
                  variant="contained"
                  fullWidth
                  sx={{
                    bgcolor: GOLD,
                    color: "#000",
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#e6c200" },
                  }}
                >
                  Explore
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
