
// GeneralJobBoards.jsx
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
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";
import SortIcon from "@mui/icons-material/Sort";
import ClearIcon from "@mui/icons-material/Clear";
import {generalJobBoards} from "../../data/JobData/generalJob.js";

// Helpers
const uniq = (arr) => Array.from(new Set(arr.filter(Boolean)));
const sortByName = (arr, dir = "asc") =>
  [...arr].sort((a, b) => {
    const A = (a.name || "").toLowerCase();
    const B = (b.name || "").toLowerCase();
    return dir === "asc" ? A.localeCompare(B) : B.localeCompare(A);
  });

const pageSize = 12;

const GeneralJobBoards = () => {
  // ---------- Filters ----------
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All"); // All | India | Global
  const [categories, setCategories] = useState([]); // multi
  const [remoteFilterOnly, setRemoteFilterOnly] = useState(false);
  const [indiaFriendlyOnly, setIndiaFriendlyOnly] = useState(false);
  const [techs, setTechs] = useState([]); // multi
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);

  // ---------- Derived facets ----------
  const [boards, setBoards] = useState(generalJobBoards);
  const allRegions = useMemo(() => uniq(boards.map((d) => d.region)), [boards]);
  const allCategories = useMemo(() => uniq(boards.map((d) => d.category)), [boards]);
  const allTechs = useMemo(() => uniq(boards.flatMap((d) => d.tech_stack || [])), [boards]);

  const toggleFavorite = (id) => {
    setBoards((prev) => prev.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b)));
  };

  // ---------- Filtering ----------
  const filtered = useMemo(() => {
    let list = [...boards];

    // Search
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((d) => (d.name || "").toLowerCase().includes(q));
    }

    // Region
    if (region !== "All") {
      list = list.filter((d) => d.region === region);
    }

    // Categories
    if (categories.length > 0) {
      list = list.filter((d) => categories.includes(d.category));
    }

    // Remote filter availability
    if (remoteFilterOnly) {
      list = list.filter((d) => d.is_remote_filter_available);
    }

    // India-friendly
    if (indiaFriendlyOnly) {
      list = list.filter((d) => d.is_india_friendly);
    }

    // Techs
    if (techs.length > 0) {
      list = list.filter((d) => {
        const stack = d.tech_stack || [];
        return techs.every((t) => stack.includes(t));
      });
    }

    // Favorites only
    if (favoritesOnly) {
      list = list.filter((d) => d.favorite);
    }

    // Sort
    list = sortByName(list, sortDir);

    return list;
  }, [boards, search, region, categories, remoteFilterOnly, indiaFriendlyOnly, techs, favoritesOnly, sortDir]);

  // ---------- Pagination ----------
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  // Reset page when filters change
  React.useEffect(() => {
    setPage(1);
  }, [search, region, categories, remoteFilterOnly, indiaFriendlyOnly, techs, favoritesOnly, sortDir]);

  const clearAll = () => {
    setSearch("");
    setRegion("All");
    setCategories([]);
    setRemoteFilterOnly(false);
    setIndiaFriendlyOnly(false);
    setTechs([]);
    setFavoritesOnly(false);
    setSortDir("asc");
    setPage(1);
  };

  // ---------- UI ----------
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        General Job Boards (India & Global)
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Find roles via popular boards like Naukri, Hirist, LinkedIn, Foundit, and more. Filter by region, category, tech, remote filters, and favorites.
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            {/* Row 1 */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField
                label="Search job boards"
                placeholder="e.g., Naukri, Hirist, LinkedIn"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                fullWidth
              />

              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Region</InputLabel>
                <Select label="Region" value={region} onChange={(e) => setRegion(e.target.value)}>
                  <MenuItem value="All">All</MenuItem>
                  {allRegions.map((r) => (
                    <MenuItem key={r} value={r}>
                      {r}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControlLabel
                control={<Switch checked={remoteFilterOnly} onChange={(e) => setRemoteFilterOnly(e.target.checked)} />}
                label="Has remote filter"
              />

              <FormControlLabel
                control={<Switch checked={indiaFriendlyOnly} onChange={(e) => setIndiaFriendlyOnly(e.target.checked)} />}
                label="India-friendly"
              />

              <FormControlLabel
                control={<Switch checked={favoritesOnly} onChange={(e) => setFavoritesOnly(e.target.checked)} />}
                label="Favorites only"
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
                <IconButton onClick={clearAll}>
                  <ClearIcon />
                </IconButton>
              </Tooltip>
            </Stack>

            {/* Row 2 */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  multiple
                  value={categories}
                  onChange={(e) => setCategories(e.target.value)}
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {allCategories.map((c) => (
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
            </Stack>

            {/* Active filters summary */}
            <Divider />
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {region !== "All" && <Chip color="primary" label={`Region: ${region}`} onDelete={() => setRegion("All")} />}
              {remoteFilterOnly && <Chip color="success" label="Has remote filter" onDelete={() => setRemoteFilterOnly(false)} />}
              {indiaFriendlyOnly && (
                <Chip color="success" label="India-friendly" onDelete={() => setIndiaFriendlyOnly(false)} />
              )}
              {favoritesOnly && (
                <Chip color="warning" label="Favorites only" onDelete={() => setFavoritesOnly(false)} />
              )}
              {categories.map((c) => (
                <Chip key={`cat-${c}`} label={`Category: ${c}`} onDelete={() => setCategories((prev) => prev.filter((x) => x !== c))} />
              ))}
              {techs.map((t) => (
                <Chip key={`tech-${t}`} label={`Tech: ${t}`} onDelete={() => setTechs((prev) => prev.filter((x) => x !== t))} />
              ))}
              {(region !== "All" || remoteFilterOnly || indiaFriendlyOnly || favoritesOnly || categories.length || techs.length) && (
                <Chip color="error" variant="outlined" label="Clear all" onClick={clearAll} />
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Header + pagination */}
      <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="subtitle1">
          Showing <b>{filtered.length}</b> job boards {filtered.length > pageSize && `(page ${page} of ${totalPages})`}
        </Typography>
        <Pagination count={totalPages} page={page} onChange={(_, value) => setPage(value)} color="primary" />
      </Stack>

      {/* Grid of boards */}
      <Grid container spacing={2}>
        {paged.map((d) => (
          <Grid key={d.id} item xs={12} sm={6} md={4}>
            <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardContent sx={{ pb: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="h6" fontWeight={700}>
                    {d.name}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Chip
                      size="small"
                      label={d.region}
                      color={d.region === "India" ? "primary" : "secondary"}
                      variant="outlined"
                    />
                    <IconButton onClick={() => toggleFavorite(d.id)} aria-label="favorite">
                      {d.favorite ? <StarIcon color="warning" /> : <StarBorderIcon />}
                    </IconButton>
                  </Stack>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
                  <Chip size="small" label={d.category} />
                  {d.is_remote_filter_available ? (
                    <Chip size="small" color="success" label="Has remote filter" />
                  ) : (
                    <Chip size="small" color="default" label="No remote filter" />
                  )}
                  {d.is_india_friendly && <Chip size="small" color="primary" label="India-friendly" />}
                </Stack>

                {d.tech_stack && d.tech_stack.length > 0 && (
                  <Stack direction="row" spacing={0.5} sx={{ mt: 1, flexWrap: "wrap" }}>
                    {d.tech_stack.map((t) => (
                      <Chip key={`${d.id}-${t}`} label={t} size="small" variant="outlined" />
                    ))}
                  </Stack>
                )}

                {d.country_focus && d.country_focus.length > 0 && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                    Focus: {d.country_focus.join(" • ")}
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
                    Visit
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
            <Typography>No job boards match your filters. Try clearing some filters.</Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default GeneralJobBoards;
