
// CompanyCarrerPortals.jsx
import React, { useMemo, useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Card,
  CardContent,
  CardActions,
  Chip,
  Divider,
  Button,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Switch,
  FormControlLabel,
  Tooltip,
  Grid,
  Pagination,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import LinkIcon from "@mui/icons-material/Link";
import SortIcon from "@mui/icons-material/Sort";
import ClearIcon from "@mui/icons-material/Clear";
import {careerPageDetails} from "../../data/JobData/careerPageDetails.js";

// Helpers
const uniq = (arr) => Array.from(new Set(arr.filter(Boolean)));
const sortByCompany = (arr, dir = "asc") =>
  [...arr].sort((a, b) => {
    const A = (a.company || "").toLowerCase();
    const B = (b.company || "").toLowerCase();
    return dir === "asc" ? A.localeCompare(B) : B.localeCompare(A);
  });

const pageSize = 12;

const CompanyCarrerPortals = () => {
  // ---------- Filters state ----------
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All"); // All | India | Global
  const [types, setTypes] = useState([]); // multi
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [cities, setCities] = useState([]); // multi
  const [techs, setTechs] = useState([]); // multi
  const [hiring, setHiring] = useState([]); // multi
  const [sortDir, setSortDir] = useState("asc"); // asc | desc
  const [page, setPage] = useState(1);

  // ---------- Derived facets ----------
  const allTypes = useMemo(() => uniq(careerPageDetails.map((d) => d.type)), []);
  const allCities = useMemo(() => uniq(careerPageDetails.flatMap((d) => d.locations || [])), []);
  const allTechs = useMemo(() => uniq(careerPageDetails.flatMap((d) => d.tech_stack || [])), []);
  const allHiring = useMemo(() => uniq(careerPageDetails.flatMap((d) => d.hiring_type || [])), []);

  // ---------- Filtered results ----------
  const filtered = useMemo(() => {
    let list = [...careerPageDetails];

    // Search by name
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((d) => (d.company || "").toLowerCase().includes(q));
    }

    // Country: India vs Global
    if (country !== "All") {
      list = list.filter((d) => (d.country || "").toLowerCase() === country.toLowerCase());
    }

    // Types (Service/Product/Consulting/etc.)
    if (types.length > 0) {
      list = list.filter((d) => types.includes(d.type));
    }

    // Remote only
    if (remoteOnly) {
      list = list.filter((d) => d.remote_ok === true);
    }

    // Cities
    if (cities.length > 0) {
      list = list.filter((d) => {
        const locs = d.locations || [];
        return cities.every((c) => locs.includes(c));
      });
    }

    // Techs
    if (techs.length > 0) {
      list = list.filter((d) => {
        const stack = d.tech_stack || [];
        return techs.every((t) => stack.includes(t));
      });
    }

    // Hiring types
    if (hiring.length > 0) {
      list = list.filter((d) => {
        const ht = d.hiring_type || [];
        return hiring.every((h) => ht.includes(h));
      });
    }

    // Sort
    list = sortByCompany(list, sortDir);

    return list;
  }, [search, country, types, remoteOnly, cities, techs, hiring, sortDir]);

  // ---------- Pagination ----------
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  // Reset page when filters change
  React.useEffect(() => {
    setPage(1);
  }, [search, country, types, remoteOnly, cities, techs, hiring, sortDir]);

  const clearAllFilters = () => {
    setSearch("");
    setCountry("All");
    setTypes([]);
    setRemoteOnly(false);
    setCities([]);
    setTechs([]);
    setHiring([]);
    setSortDir("asc");
    setPage(1);
  };

  // ---------- UI ----------
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Company Career Portals
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Browse and filter **Indian MNCs**, **foreign companies**, **service vs product**, plus **remote**, **city**, **tech stack**, and **hiring type**.
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            {/* Top row: Search + Country + Remote + Sort */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField
                label="Search by company"
                placeholder="e.g., Tech Mahindra, Flipkart"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                fullWidth
              />

              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Region</InputLabel>
                <Select label="Region" value={country} onChange={(e) => setCountry(e.target.value)}>
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="India">India (Indian MNC)</MenuItem>
                  <MenuItem value="Global">Global (Foreign)</MenuItem>
                </Select>
              </FormControl>

              <FormControlLabel
                control={<Switch checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} />}
                label="Remote only"
              />

              <Tooltip title={`Sort by name (${sortDir})`}>
                <Button
                  variant="outlined"
                  startIcon={<SortIcon />}
                  onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
                >
                  Sort: {sortDir.toUpperCase()}
                </Button>
              </Tooltip>

              <Tooltip title="Clear all filters">
                <IconButton onClick={clearAllFilters}>
                  <ClearIcon />
                </IconButton>
              </Tooltip>
            </Stack>

            {/* Second row: Type + City + Tech + Hiring */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <FormControl fullWidth>
                <InputLabel>Type (Service/Product/etc.)</InputLabel>
                <Select
                  label="Type (Service/Product/etc.)"
                  multiple
                  value={types}
                  onChange={(e) => setTypes(e.target.value)}
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {allTypes.map((t) => (
                    <MenuItem key={t} value={t}>
                      {t}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>City</InputLabel>
                <Select
                  label="City"
                  multiple
                  value={cities}
                  onChange={(e) => setCities(e.target.value)}
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {allCities.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Tech Stack</InputLabel>
                <Select
                  label="Tech Stack"
                  multiple
                  value={techs}
                  onChange={(e) => setTechs(e.target.value)}
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {allTechs.map((t) => (
                    <MenuItem key={t} value={t}>
                      {t}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Hiring Type</InputLabel>
                <Select
                  label="Hiring Type"
                  multiple
                  value={hiring}
                  onChange={(e) => setHiring(e.target.value)}
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {allHiring.map((h) => (
                    <MenuItem key={h} value={h}>
                      {h}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            {/* Active filters summary */}
            <Divider />
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {country !== "All" && <Chip color="primary" label={`Region: ${country}`} onDelete={() => setCountry("All")} />}
              {remoteOnly && <Chip color="success" label="Remote only" onDelete={() => setRemoteOnly(false)} />}
              {types.map((t) => (
                <Chip key={`type-${t}`} label={`Type: ${t}`} onDelete={() => setTypes((prev) => prev.filter((x) => x !== t))} />
              ))}
              {cities.map((c) => (
                <Chip key={`city-${c}`} label={`City: ${c}`} onDelete={() => setCities((prev) => prev.filter((x) => x !== c))} />
              ))}
              {techs.map((t) => (
                <Chip key={`tech-${t}`} label={`Tech: ${t}`} onDelete={() => setTechs((prev) => prev.filter((x) => x !== t))} />
              ))}
              {hiring.map((h) => (
                <Chip key={`hire-${h}`} label={`Hiring: ${h}`} onDelete={() => setHiring((prev) => prev.filter((x) => x !== h))} />
              ))}
              {(country !== "All" || remoteOnly || types.length || cities.length || techs.length || hiring.length) && (
                <Chip color="error" variant="outlined" label="Clear all" onClick={clearAllFilters} />
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Results header */}
      <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="subtitle1">
          Showing <b>{filtered.length}</b> companies {filtered.length > pageSize && `(page ${page} of ${totalPages})`}
        </Typography>
        <Pagination count={totalPages} page={page} onChange={(_, value) => setPage(value)} color="primary" />
      </Stack>

      {/* Company grid */}
      <Grid container spacing={2}>
        {paged.map((d) => (
          <Grid key={d.id} item xs={12} sm={6} md={4}>
            <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardContent sx={{ pb: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="h6" fontWeight={700}>
                    {d.company}
                  </Typography>
                  <Chip
                    size="small"
                    label={d.country}
                    color={d.country === "India" ? "primary" : "secondary"}
                    variant="outlined"
                  />
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                  <Chip size="small" label={d.type} />
                  {d.remote_ok ? (
                    <Chip size="small" color="success" label="Remote OK" />
                  ) : (
                    <Chip size="small" color="default" label="On-site/Hybrid" />
                  )}
                </Stack>

                {d.locations && d.locations.length > 0 && (
                  <>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                      Locations: {d.locations.join(" • ")}
                    </Typography>
                  </>
                )}

                {d.tech_stack && d.tech_stack.length > 0 && (
                  <Stack direction="row" spacing={0.5} sx={{ mt: 1, flexWrap: "wrap" }}>
                    {d.tech_stack.map((t) => (
                      <Chip key={`${d.id}-${t}`} label={t} size="small" variant="outlined" />
                    ))}
                  </Stack>
                )}

                {d.hiring_type && d.hiring_type.length > 0 && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                    Hiring: {d.hiring_type.join(", ")}
                  </Typography>
                )}

                {d.notes && (
                  <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
                    {d.notes}
                  </Typography>
                )}
              </CardContent>

              <CardActions sx={{ mt: "auto", p: 2, pt: 0 }}>
                {d.url && (
                  <Button
                    size="small"
                    variant="contained"
                    endIcon={<OpenInNewIcon />}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Careers
                  </Button>
                )}
                {d.linkedin && (
                  <Button
                    size="small"
                    variant="outlined"
                    endIcon={<LinkIcon />}
                    href={d.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    sx={{ ml: 1 }}
                  >
                    LinkedIn
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filtered.length === 0 && (
        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Typography>No companies match your filters. Try clearing some filters.</Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default CompanyCarrerPortals;
