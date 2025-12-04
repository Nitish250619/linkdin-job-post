// src/pages/LinkedInPosts.jsx
import React, { useState, useMemo } from "react";
import {
  Container,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Box,
  Stack,
  MenuItem,
  Divider,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
} from "@mui/material";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SearchIcon from "@mui/icons-material/Search";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import SortIcon from "@mui/icons-material/Sort";
import CloseIcon from "@mui/icons-material/Close";

import javascriptPosts from "../data/javascriptPosts";
import reactPosts from "../data/reactPosts";

const GOLD = "#d4af37";

/* ----------------------------- FORMATTERS ----------------------------- */

// Final LinkedIn formatter: strips ` and * everywhere (body, takeaways, interview Qs, code)
function formatForLinkedIn(post) {
  if (!post) return "";

  const boldTitle = `🎯 ${toBold(sanitizeText(post.title || ""))}`;

  const body = sanitizeText(post.post_body || "")
    .trim()
    .replace(/\. +/g, ".\n\n"); // readable short paragraphs

  const takeaways =
    Array.isArray(post.key_takeaways) && post.key_takeaways.length
      ? [
          "\n\n✅ " + toBold("Key Takeaways") + ":\n",
          ...sanitizeArray(post.key_takeaways).map((k) => `   • ${k}`),
        ].join("\n")
      : "";

  const checks =
    Array.isArray(post.interview_questions) && post.interview_questions.length
      ? [
          "\n\n❓ " + toBold("Interview Questions") + ":\n",
          ...sanitizeArray(post.interview_questions).map((q) => `   • ${q}`),
        ].join("\n")
      : "";

  const code = post.code_block
    ? `\n\n🧩 ${toBold("Example")}:\n${sanitizeCode(post.code_block)}`
    : "";

  const cta = post.cta ? `\n\n💬 ${sanitizeText(post.cta)}` : "";

  const hashtags =
    Array.isArray(post.hashtags) && post.hashtags.length
      ? `\n\n${post.hashtags.join(" ")}`
      : "";

  const meta = `\n\n— ${post.topic_area || ""} • ${
    post.level || ""
  } • Updated: ${post.updated_at || ""}`.replace(/\s+•\s+Updated:\s+$/, "");

  return [
    boldTitle,
    "\n\n", // gap after title
    body,
    takeaways,
    checks,
    code,
    cta,
    hashtags,
    meta,
  ]
    .filter(Boolean)
    .join("");
}

/* ---------------- Helpers: sanitize text/arrays/code & Unicode bold ---------------- */

function sanitizeText(str) {
  // Remove Markdown artifacts: backticks and stars
  return String(str).replace(/[`*]/g, "");
}

function sanitizeArray(arr) {
  return (arr || []).map((item) => sanitizeText(item).trim());
}

function sanitizeCode(code) {
  // Remove fenced blocks and language hints; also remove stars/backticks inside
  return String(code)
    .replace(/```[a-z]*\n?/gi, "")
    .replace(/```/g, "")
    .replace(/[`*]/g, "")
    .trim();
}

function toBold(str) {
  const map = {
    a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲", f: "𝗳", g: "𝗴", h: "𝗵",
    i: "𝗶", j: "𝗷", k: "𝗸", l: "𝗹", m: "𝗺", n: "𝗻", o: "𝗼", p: "𝗽",
    q: "𝗾", r: "𝗿", s: "𝘀", t: "𝘁", u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅",
    y: "𝘆", z: "𝘇", A: "𝗔", B: "𝗕", C: "𝗖", D: "𝗗", E: "𝗘", F: "𝗙",
    G: "𝗚", H: "𝗛", I: "𝗜", J: "𝗝", K: "𝗞", L: "𝗟", M: "𝗠", N: "𝗡",
    O: "𝗢", P: "𝗣", Q: "𝗤", R: "𝗥", S: "𝗦", T: "𝗧", U: "𝗨", V: "𝗩",
    W: "𝗪", X: "𝗫", Y: "𝗬", Z: "𝗭",
  };
  return String(str)
    .split("")
    .map((ch) => map[ch] || ch)
    .join("");
}





function formatAsMarkdown(post) {
  if (!post) return "";
  const h1 = `# ${post.title}\n`;
  const meta = `> ${post.topic_area || ""} • ${post.level || ""} • ${
    post.updated_at || ""
  }\n\n`;
  const body = `${post.post_body || ""}\n\n`;
  const takeaways =
    post.key_takeaways?.length > 0
      ? `## Key Takeaways\n${post.key_takeaways
          .map((k) => `- ${k}`)
          .join("\n")}\n\n`
      : "";
  const checks =
    post.interview_questions?.length > 0
      ? `## Interview Checks\n${post.interview_questions
          .map((q) => `- ${q}`)
          .join("\n")}\n\n`
      : "";
  const code = post.code_block
    ? `## Example\n${post.code_block.trim()}\n\n`
    : "";
  const cta = post.cta ? `> ${post.cta}\n\n` : "";
  const hashtags = post.hashtags?.length ? `${post.hashtags.join(" ")}\n` : "";
  return [h1, meta, body, takeaways, checks, code, cta, hashtags]
    .filter(Boolean)
    .join("");
}

/* ----------------------------- UTILS ----------------------------- */
function sortPosts(posts, sortBy) {
  const sorted = [...posts];
  switch (sortBy) {
    case "newest":
      sorted.sort(
        (a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0)
      );
      break;
    case "oldest":
      sorted.sort(
        (a, b) => new Date(a.updated_at || 0) - new Date(b.updated_at || 0)
      );
      break;
    case "title":
      sorted.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
      break;
    default:
      break;
  }
  return sorted;
}

function getTopics(all) {
  const set = new Set(all.map((p) => p.topic_area).filter(Boolean));
  return ["All Topics", ...Array.from(set)];
}

function getType(post) {
  const area = (post.topic_area || "").toLowerCase();
  if (area.includes("react")) return "react";
  if (area.includes("javascript")) return "javascript";
  const tags = (post.tags || []).map((t) => t.toLowerCase()).join(" ");
  if (tags.includes("react")) return "react";
  return "javascript";
}

/* ----------------------------- MAIN COMPONENT ----------------------------- */
export default function LinkedInPosts() {
  const allPosts = useMemo(() => [...javascriptPosts, ...reactPosts], []);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterLevel, setFilterLevel] = useState("all");
  const [filterTopic, setFilterTopic] = useState("All Topics");
  const [filterId, setFilterId] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [snack, setSnack] = useState({ open: false, message: "" });
  const [selectedPost, setSelectedPost] = useState(null);
  const [tabIndex, setTabIndex] = useState(0);

  const topics = useMemo(() => getTopics(allPosts), [allPosts]);

  const filteredPosts = useMemo(() => {
    const base = allPosts.filter((p) => {
      const matchesSearch =
        (p.title || "").toLowerCase().includes(search.toLowerCase()) ||
        (p.post_body || "").toLowerCase().includes(search.toLowerCase()) ||
        (p.tags || []).some((t) =>
          (t || "").toLowerCase().includes(search.toLowerCase())
        );

      const matchesType =
        filterType === "all" ? true : getType(p) === filterType;
      const matchesLevel =
        filterLevel === "all" ? true : (p.level || "") === filterLevel;
      const matchesTopic =
        filterTopic === "All Topics"
          ? true
          : (p.topic_area || "") === filterTopic;
      const matchesId =
        filterId === "" ? true : Number(filterId) === Number(p.id);

      return (
        matchesSearch &&
        matchesType &&
        matchesLevel &&
        matchesTopic &&
        matchesId
      );
    });

    return sortPosts(base, sortBy);
  }, [
    allPosts,
    search,
    filterType,
    filterLevel,
    filterTopic,
    filterId,
    sortBy,
  ]);

  const handleCopy = (text, message) => {
    if (!text) return;
    navigator.clipboard
      .writeText(text)
      .then(() => setSnack({ open: true, message }));
  };

  const handleSnackClose = () => setSnack({ open: false, message: "" });

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Header */}
      <Box
        sx={{
          p: 4,
          mb: 4,
          bgcolor: "#121212",
          borderRadius: 4,
          border: `1px solid rgba(212,175,55,0.25)`,
          boxShadow: "0 10px 40px rgba(212,175,55,0.12)",
          backgroundImage:
            "radial-gradient(ellipse at top left, rgba(212,175,55,0.06), transparent 40%), radial-gradient(ellipse at bottom right, rgba(212,175,55,0.06), transparent 40%)",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="h4" sx={{ color: GOLD }}>
            LinkedIn Post Library
          </Typography>
          <Tooltip title="Curated posts for senior Frontend prep">
            <InfoOutlinedIcon sx={{ color: GOLD }} />
          </Tooltip>
        </Stack>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Search, filter, preview, and copy LinkedIn-ready posts for JavaScript
          core and React.
        </Typography>

        {/* Filters */}
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              placeholder="Search by title, tags, or content…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: GOLD }} />,
              }}
              sx={{ "& input": { color: "#fff" } }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              select
              label="Type"
              fullWidth
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="javascript">JavaScript</MenuItem>
              <MenuItem value="react">React</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              select
              label="Level"
              fullWidth
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="Junior">Junior</MenuItem>
              <MenuItem value="Mid">Mid</MenuItem>
              <MenuItem value="Senior">Senior</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              select
              label="Topic"
              fullWidth
              value={filterTopic}
              onChange={(e) => setFilterTopic(e.target.value)}
            >
              {topics.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              label="ID"
              fullWidth
              type="number"
              value={filterId}
              onChange={(e) => setFilterId(e.target.value)}
            />
          </Grid>
        </Grid>

        {/* Sort */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ mt: 2, color: GOLD }}
        >
          <SortIcon />
          <TextField
            select
            label="Sort by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            size="small"
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="newest">Newest</MenuItem>
            <MenuItem value="oldest">Oldest</MenuItem>
            <MenuItem value="title">Title (A–Z)</MenuItem>
          </TextField>
          <Chip
            label={`${filteredPosts.length} post${
              filteredPosts.length !== 1 ? "s" : ""
            }`}
            sx={{
              ml: "auto",
              color: GOLD,
              borderColor: "rgba(212,175,55,0.4)",
            }}
            variant="outlined"
          />
        </Stack>
      </Box>

      {/* Posts Grid */}
      <Grid container spacing={3}>
        {filteredPosts.map((post) => (
          <Grid item xs={12} md={6} key={`${getType(post)}-${post.id}`}>
            <Card
              sx={{
                bgcolor: "#1a1a1a",
                borderRadius: 3,
                border: "1px solid rgba(212,175,55,0.25)",
                transition: "0.25s ease",
                "&:hover": {
                  boxShadow: "0 12px 40px rgba(212,175,55,0.15)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Chip
                    label={getType(post).toUpperCase()}
                    size="small"
                    sx={{ color: "#000", bgcolor: GOLD, fontWeight: 700 }}
                  />
                  <Typography variant="h6" sx={{ color: GOLD }}>
                    {post.title}
                  </Typography>
                </Stack>

                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ mt: 1, flexWrap: "wrap" }}
                >
                  {post.tags?.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        color: GOLD,
                        borderColor: "rgba(212,175,55,0.4)",
                        bgcolor: "rgba(212,175,55,0.1)",
                      }}
                      variant="outlined"
                    />
                  ))}
                </Stack>

                <Typography sx={{ mt: 2, color: "text.secondary" }}>
                  {post.post_body?.substring(0, 200)}…
                </Typography>

                <Box sx={{ mt: 2 }}>
                  {post.topic_area && (
                    <Chip
                      label={post.topic_area}
                      size="small"
                      sx={{ mr: 1 }}
                      color="secondary"
                    />
                  )}
                  {post.level && (
                    <Chip label={post.level} size="small" color="primary" />
                  )}
                </Box>

                <Divider
                  sx={{ my: 2, borderColor: "rgba(255,255,255,0.08)" }}
                />

                <Stack direction="row" spacing={1} justifyContent="flex-end">
                  <Tooltip title="Copy LinkedIn-ready text">
                    <Button
                      onClick={() =>
                        handleCopy(
                          formatForLinkedIn(post),
                          "LinkedIn text copied!"
                        )
                      }
                      variant="contained"
                      sx={{
                        backgroundColor: GOLD,
                        color: "#000",
                        "&:hover": { backgroundColor: "#b98c28" },
                      }}
                      startIcon={<ContentCopyIcon />}
                    >
                      Copy LinkedIn
                    </Button>
                  </Tooltip>
                  <Tooltip title="Copy Markdown">
                    <Button
                      onClick={() =>
                        handleCopy(formatAsMarkdown(post), "Markdown copied!")
                      }
                      variant="outlined"
                      sx={{ borderColor: GOLD, color: GOLD }}
                      startIcon={<ContentCopyIcon />}
                    >
                      Copy MD
                    </Button>
                  </Tooltip>
                  <Tooltip title="View Details">
                    <Button
                      onClick={() => setSelectedPost(post)}
                      variant="text"
                      sx={{ color: GOLD }}
                    >
                      Details
                    </Button>
                  </Tooltip>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredPosts.length === 0 && (
        <Typography sx={{ color: "#b0b0b0", mt: 4, textAlign: "center" }}>
          No posts found. Try adjusting filters or search.
        </Typography>
      )}

      {/* Details Dialog */}
      {selectedPost && (
        <Dialog
          open={Boolean(selectedPost)}
          onClose={() => setSelectedPost(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              bgcolor: "#121212",
              border: "1px solid rgba(212,175,55,0.25)",
              borderRadius: 3,
            },
          }}
        >
          <DialogTitle sx={{ color: GOLD }}>
            {selectedPost.title}
            <IconButton
              onClick={() => setSelectedPost(null)}
              sx={{ position: "absolute", right: 12, top: 10, color: GOLD }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers sx={{ color: "#ddd" }}>
            <Tabs
              value={tabIndex}
              onChange={(_, v) => setTabIndex(v)}
              textColor="inherit"
              indicatorColor="secondary"
              sx={{ mb: 2 }}
            >
              <Tab label="LinkedIn (ready)" />
              <Tab label="Full Body" />
              <Tab label="Key Takeaways" />
              <Tab label="Interview Qs" />
              {selectedPost.code_block ? <Tab label="Code" /> : null}
            </Tabs>

            {tabIndex === 0 && (
              <Box
                component="pre"
                sx={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}
              >
                {formatForLinkedIn(selectedPost)}
              </Box>
            )}
            {tabIndex === 1 && (
              <Box
                component="pre"
                sx={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}
              >
                {selectedPost.post_body}
              </Box>
            )}
            {tabIndex === 2 && (
              <Box component="ul" sx={{ pl: 3 }}>
                {selectedPost.key_takeaways?.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </Box>
            )}
            {tabIndex === 3 && (
              <Box component="ul" sx={{ pl: 3 }}>
                {selectedPost.interview_questions?.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </Box>
            )}
            {tabIndex === 4 && selectedPost.code_block && (
              <Box component="pre" sx={{ whiteSpace: "pre-wrap" }}>
                {selectedPost.code_block}
              </Box>
            )}
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() =>
                handleCopy(
                  formatForLinkedIn(selectedPost),
                  "LinkedIn text copied!"
                )
              }
              variant="contained"
              sx={{
                backgroundColor: GOLD,
                color: "#000",
                "&:hover": { backgroundColor: "#b98c28" },
              }}
              startIcon={<ContentCopyIcon />}
            >
              Copy LinkedIn
            </Button>
            <Button
              onClick={() =>
                handleCopy(formatAsMarkdown(selectedPost), "Markdown copied!")
              }
              variant="outlined"
              sx={{ borderColor: GOLD, color: GOLD }}
              startIcon={<ContentCopyIcon />}
            >
              Copy MD
            </Button>
            <Button
              onClick={() =>
                handleCopy(selectedPost.hashtags?.join(" "), "Hashtags copied!")
              }
              variant="text"
              sx={{ color: GOLD }}
              startIcon={<ContentCopyIcon />}
            >
              Copy Hashtags
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
