
// ColdEmails.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Box, Stack, Typography, Card, CardContent, TextField, Select, MenuItem,
  FormControl, InputLabel, Chip, Divider, Button, Tooltip, IconButton,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DownloadIcon from "@mui/icons-material/Download";
import coldEmails from "../data/coldemailData.js";

// Options
const MY_ROLE_OPTIONS = [
  "Software Engineer",
  "Frontend Developer",
  "React Developer",
  "Node.js Developer",
  "Full Stack Developer",
  "MERN Developer",
];
const CITY_OPTIONS = ["Delhi", "Noida", "Gurugram", "Indore", "Pune"];

// Helpers
const replacePlaceholders = (text, map) =>
  text.replace(/\{(\w+)\}/g, (_, key) => (map[key] !== undefined ? map[key] : `{${key}}`));

const toPlainText = (md) =>
  md.replace(/\*\*(.*?)\*\*/g, "$1").replace(/&amp;/g, "&").replace(/`/g, "").replace(/\n{3,}/g, "\n\n");

const toHTML = (text) =>
  text
    .split("\n")
    .map((line) => {
      if (/^\s*•/.test(line)) return `<li>${line.replace(/^\s*•\s?/, "").trim()}</li>`;
      if (line.trim() === "") return "<br/>";
      return `<p>${line}</p>`;
    })
    .join("");

// Fallback concise builder (if template lacks concise_body)
const buildConciseFromDetailed = (long) => {
  const lines = long.split("\n").filter(Boolean);
  const header = lines.find((l) => l.toLowerCase().includes("excited") || l.toLowerCase().includes("reaching out")) || lines[0];
  const bullets = lines.filter((l) => l.trim().startsWith("•")).slice(0, 3);
  const linksBlock = lines.find((l) => l.toLowerCase().includes("portfolio"));
  const closing = "Would you be open to a quick chat to explore fit?";
  const concise = [
    header,
    "",
    "Key Highlights:",
    ...bullets.map((b) => b.replace(/\t/g, "")),
    "",
    linksBlock || "",
    "",
    closing,
  ].join("\n");
  return concise;
};

const ColdEmails = () => {
  // Persistent state
  const [yourName, setYourName] = useState(localStorage.getItem("yourName") || "Nitish Suryan");
  const [myRole, setMyRole] = useState(localStorage.getItem("myRole") || "Software Engineer");
  const [targetRole, setTargetRole] = useState(localStorage.getItem("targetRole") || "Frontend Developer");
  const [city, setCity] = useState(localStorage.getItem("city") || "Indore");
  const [experienceYears, setExperienceYears] = useState(localStorage.getItem("experienceYears") || "4");
  const [experienceCompany, setExperienceCompany] = useState(localStorage.getItem("experienceCompany") || "Tech Mahindra");
  const [portfolioUrl, setPortfolioUrl] = useState(localStorage.getItem("portfolioUrl") || "https://fullstack-portfolio-dna2.vercel.app");
  const [githubUrl, setGithubUrl] = useState(localStorage.getItem("githubUrl") || "https://github.com/Nitish250619");
  const [linkedinUrl, setLinkedinUrl] = useState(localStorage.getItem("linkedinUrl") || "https://www.linkedin.com/in/nitishsuryan-in");
  const [phone, setPhone] = useState(localStorage.getItem("phone") || "9953938165");
  const [email, setEmail] = useState(localStorage.getItem("email") || "nitishsuryan250619@gmail.com");

  // Email controls
  const [templateId, setTemplateId] = useState(1);
  const [emailMode, setEmailMode] = useState("Initial"); // 'Initial' | 'Follow-up'
  const [emailStyle, setEmailStyle] = useState("Detailed"); // 'Concise' | 'Detailed'

  // Recipient/company
  const [recipientName, setRecipientName] = useState("Asha");
  const [company, setCompany] = useState("IBM");

  // Personas
  const [hiringManagerName, setHiringManagerName] = useState("");
  const [referrerName, setReferrerName] = useState("");

  // Save basics to localStorage
  useEffect(() => {
    localStorage.setItem("yourName", yourName);
    localStorage.setItem("myRole", myRole);
    localStorage.setItem("targetRole", targetRole);
    localStorage.setItem("city", city);
    localStorage.setItem("experienceYears", experienceYears);
    localStorage.setItem("experienceCompany", experienceCompany);
    localStorage.setItem("portfolioUrl", portfolioUrl);
    localStorage.setItem("githubUrl", githubUrl);
    localStorage.setItem("linkedinUrl", linkedinUrl);
    localStorage.setItem("phone", phone);
    localStorage.setItem("email", email);
  }, [yourName, myRole, targetRole, city, experienceYears, experienceCompany, portfolioUrl, githubUrl, linkedinUrl, phone, email]);

  const selectedTemplate = useMemo(
    () => coldEmails.find((t) => t.id === templateId) || coldEmails[0],
    [templateId]
  );

  const dataMap = useMemo(
    () => ({
      my_role: myRole,
      target_role: targetRole,
      experience_years: experienceYears,
      experience_company: experienceCompany,
      company,
      recruiter_name: recipientName,
      hiring_manager_name: hiringManagerName || recipientName,
      referrer_name: referrerName || recipientName,
      your_name: yourName,
      your_city: city,
      portfolio_url: portfolioUrl,
      github_url: githubUrl,
      linkedin_url: linkedinUrl,
      phone,
      email,
    }),
    [
      myRole, targetRole, experienceYears, experienceCompany, company,
      recipientName, hiringManagerName, referrerName, yourName, city,
      portfolioUrl, githubUrl, linkedinUrl, phone, email,
    ]
  );

  // Subject: use template.subject; if style is Concise and concise_subject exists, use that
  const subject = useMemo(() => {
    const base =
      emailMode === "Initial"
        ? (emailStyle === "Concise" && selectedTemplate.concise_subject) || selectedTemplate.subject
        : selectedTemplate.subject;
    return replacePlaceholders(base, dataMap);
  }, [selectedTemplate, emailMode, emailStyle, dataMap]);

  // Body selection:
  // - Follow-up: always use follow_up_body
  // - Initial + Detailed: use email_body
  // - Initial + Concise: use concise_body if present, else build from detailed
  const bodyMarkdown = useMemo(() => {
    let base;
    if (emailMode === "Follow-up") {
      base = selectedTemplate.follow_up_body || selectedTemplate.email_body;
    } else {
      if (emailStyle === "Concise") {
        base = selectedTemplate.concise_body || buildConciseFromDetailed(selectedTemplate.email_body || "");
      } else {
        base = selectedTemplate.email_body;
      }
    }
    return replacePlaceholders(base, dataMap);
  }, [selectedTemplate, emailMode, emailStyle, dataMap]);

  const bodyPlain = useMemo(() => toPlainText(bodyMarkdown), [bodyMarkdown]);
  const bodyHTML = useMemo(() => toHTML(bodyMarkdown), [bodyMarkdown]);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    } catch {
      alert("Copy failed.");
    }
  };

  const downloadTxt = () => {
    const blob = new Blob([`Subject: ${subject}\n\n${bodyPlain}`], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cold-email.txt";
    link.click();
  };

  const isNetworkingTemplate = selectedTemplate.persona === "Hiring Manager";
  const isReferralTemplate = selectedTemplate.persona === "Alumni";

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Optimized Cold Email Generator (uses coldEmails.js)
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Choose a template from your data file, switch style (Concise/Detailed), personalize, and copy.
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
        {/* Left: Controls */}
        <Card sx={{ flex: 1, minWidth: 360 }}>
          <CardContent>
            <Stack spacing={2}>
              {/* Template */}
              <FormControl fullWidth>
                <InputLabel id="template-label">Template</InputLabel>
                <Select
                  labelId="template-label"
                  value={templateId}
                  label="Template"
                  onChange={(e) => setTemplateId(Number(e.target.value))}
                >
                  {coldEmails.map((t) => (
                    <MenuItem key={t.id} value={t.id}>
                      {t.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Email Mode */}
              <FormControl fullWidth>
                <InputLabel id="mode-label">Email Type</InputLabel>
                <Select
                  labelId="mode-label"
                  value={emailMode}
                  label="Email Type"
                  onChange={(e) => setEmailMode(e.target.value)}
                >
                  <MenuItem value="Initial">Initial</MenuItem>
                  <MenuItem value="Follow-up">Follow-up</MenuItem>
                </Select>
              </FormControl>

              {/* Email Style (only affects Initial mode) */}
              <FormControl fullWidth>
                <InputLabel id="style-label">Email Style</InputLabel>
                <Select
                  labelId="style-label"
                  value={emailStyle}
                  label="Email Style"
                  onChange={(e) => setEmailStyle(e.target.value)}
                >
                  <MenuItem value="Concise">Concise (Recruiter-friendly)</MenuItem>
                  <MenuItem value="Detailed">Detailed (Storytelling)</MenuItem>
                </Select>
              </FormControl>

              {/* My Role & Target Role */}
              <FormControl fullWidth>
                <InputLabel id="my-role-label">My Role</InputLabel>
                <Select
                  labelId="my-role-label"
                  value={myRole}
                  label="My Role"
                  onChange={(e) => setMyRole(e.target.value)}
                >
                  {MY_ROLE_OPTIONS.map((r) => (
                    <MenuItem key={r} value={r}>
                      {r}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Target Role"
                placeholder="e.g., Frontend Developer"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                fullWidth
              />

              {/* Experience */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="Experience (years)"
                  type="number"
                  inputProps={{ min: 0 }}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Experience Company"
                  value={experienceCompany}
                  onChange={(e) => setExperienceCompany(e.target.value)}
                  fullWidth
                />
              </Stack>

              {/* City */}
              <FormControl fullWidth>
                <InputLabel id="city-label">City</InputLabel>
                <Select
                  labelId="city-label"
                  value={city}
                  label="City"
                  onChange={(e) => setCity(e.target.value)}
                >
                  {CITY_OPTIONS.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Recipient & Company */}
              <TextField
                label="Recruiter / Hiring Manager / Referrer Name"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                fullWidth
              />
              <TextField
                label="Company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                fullWidth
              />

              {/* Optional specific names when persona needs */}
              {isNetworkingTemplate && (
                <TextField
                  label="Hiring Manager Name (optional)"
                  value={hiringManagerName}
                  onChange={(e) => setHiringManagerName(e.target.value)}
                  fullWidth
                />
              )}
              {isReferralTemplate && (
                <TextField
                  label="Referrer Name (optional)"
                  value={referrerName}
                  onChange={(e) => setReferrerName(e.target.value)}
                  fullWidth
                />
              )}

              <Divider sx={{ my: 1 }} />
              <Typography variant="h6">Your Details</Typography>
              <TextField label="Your Name" value={yourName} onChange={(e) => setYourName(e.target.value)} fullWidth />
              <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
              <TextField label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} fullWidth />
              <TextField label="Portfolio URL" value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} fullWidth />
              <TextField label="GitHub URL" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} fullWidth />
              <TextField label="LinkedIn URL" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} fullWidth />
            </Stack>
          </CardContent>
        </Card>

        {/* Right: Preview */}
        <Card sx={{ flex: 1.2 }}>
          <CardContent>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="h6">Preview</Typography>
              <Stack direction="row" spacing={1}>
                <Tooltip title="Copy Subject">
                  <IconButton onClick={() => copyToClipboard(subject)}>
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Copy Body (Text)">
                  <IconButton onClick={() => copyToClipboard(bodyPlain)}>
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Copy Body (HTML)">
                  <IconButton onClick={() => copyToClipboard(bodyHTML)}>
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download .txt">
                  <IconButton onClick={downloadTxt}>
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="text.secondary">Subject:</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>{subject}</Typography>
            </Box>

            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>Body:</Typography>

            <Box
              sx={{
                fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
                whiteSpace: "pre-wrap",
                lineHeight: 1.5,
              }}
            >
              {bodyMarkdown}
            </Box>

            {/* ATS/KWs & Notes from template */}
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" color="text.secondary">ATS Keywords:</Typography>
            <Box sx={{ my: 1 }}>
              {selectedTemplate.ats_keywords?.map((kw) => (
                <Chip key={kw} label={kw} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
              ))}
            </Box>

            <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }}>Do / Don’ts:</Typography>
            <Box sx={{ my: 1 }}>
              {selectedTemplate.do_donts?.map((rule, idx) => (
                <Chip key={idx} label={rule} size="small" variant="outlined" sx={{ mr: 0.5, mb: 0.5 }} />
              ))}
            </Box>

            {selectedTemplate.notes && (
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                Note: {selectedTemplate.notes}
              </Typography>
            )}
          </CardContent>
        </Card>
      </Stack>

      {/* Quick example prefill */}
      <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
        <Button
          variant="outlined"
          onClick={() => {
            setTemplateId(1);
            setEmailMode("Initial");
            setEmailStyle("Detailed");
            setMyRole("Software Engineer");
            setTargetRole("Frontend Developer");
            setRecipientName("Asha");
            setCompany("IBM");
            setCity("Indore");
            setExperienceYears("4");
            setExperienceCompany("Tech Mahindra");
          }}
        >
          Prefill Example (IBM / Asha / 4 yrs @ Tech Mahindra)
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            // copy both subject and body as text
            copyToClipboard(`Subject: ${subject}\n\n${bodyPlain}`);
          }}
        >
          Copy Subject + Body
        </Button>
      </Stack>
    </Box>
  );
};

export default ColdEmails;
