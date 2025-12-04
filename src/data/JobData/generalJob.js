
// src/data/generalJobBoards.js

/**
 * General job boards (India-friendly + global).
 * Fields:
 * - id: number
 * - name: string
 * - region: "India" | "Global"
 * - country_focus: string[]
 * - category: "General" | "Tech" | "Startup" | "Aggregator"
 * - tech_stack: string[]
 * - url: string
 * - is_remote_filter_available: boolean
 * - is_india_friendly: boolean
 * - favorite: boolean
 * - notes: string
 */

export const generalJobBoards = [
  {
    id: 1,
    name: "Naukri",
    region: "India",
    country_focus: ["India"],
    category: "General",
    tech_stack: ["JavaScript", "React", "Java", "Python"],
    url: "https://www.naukri.com/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "Largest Indian job portal; robust filters incl. remote and experience.",
  },
  {
    id: 2,
    name: "Hirist",
    region: "India",
    country_focus: ["India"],
    category: "Tech",
    tech_stack: ["React", "Node.js", "Java", "Data"],
    url: "https://hirist.com/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "Tech-focused roles; great for product companies and startups.",
  },
  {
    id: 3,
    name: "LinkedIn Jobs",
    region: "Global",
    country_focus: ["India", "Global"],
    category: "Aggregator",
    tech_stack: ["React", "TypeScript", "Cloud", "Data"],
    url: "https://www.linkedin.com/jobs/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "Strong filtering; direct recruiter outreach; global coverage.",
  },
  {
    id: 4,
    name: "Foundit (Monster India)",
    region: "India",
    country_focus: ["India"],
    category: "General",
    tech_stack: ["JavaScript", "Angular", "QA"],
    url: "https://www.foundit.in/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "Rebranded Monster India; decent remote and fresher filters.",
  },
  {
    id: 5,
    name: "Indeed India",
    region: "India",
    country_focus: ["India"],
    category: "General",
    tech_stack: ["Java", "React", "Python", "DevOps"],
    url: "https://in.indeed.com/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: false,
    notes: "Good for service firms and broad roles; remote filter available.",
  },
  {
    id: 6,
    name: "Wellfound (AngelList Talent)",
    region: "Global",
    country_focus: ["Global", "India"],
    category: "Startup",
    tech_stack: ["React", "TypeScript", "Node.js"],
    url: "https://wellfound.com/jobs",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "Startup roles worldwide; filter remote + location; great UX.",
  },
  {
    id: 7,
    name: "CutShort",
    region: "India",
    country_focus: ["India"],
    category: "Startup",
    tech_stack: ["React", "Node.js", "Java"],
    url: "https://cutshort.io/jobs",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: true,
    notes: "India startup roles; built-in recruiter messaging; hackathons.",
  },
  {
    id: 8,
    name: "Glassdoor Jobs",
    region: "Global",
    country_focus: ["Global", "India"],
    category: "Aggregator",
    tech_stack: ["React", "JavaScript", "Product"],
    url: "https://www.glassdoor.co.in/Job/index.htm",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: false,
    notes: "Company reviews + salary info; remote filters available.",
  },
  {
    id: 9,
    name: "Freshersworld",
    region: "India",
    country_focus: ["India"],
    category: "General",
    tech_stack: ["JavaScript", "Testing", "Support"],
    url: "https://www.freshersworld.com/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: false,
    notes: "Entry-level/fresher roles; useful for internships and junior dev.",
  },
  {
    id: 10,
    name: "TimesJobs",
    region: "India",
    country_focus: ["India"],
    category: "General",
    tech_stack: ["Java", "JavaScript", "Data"],
    url: "https://www.timesjobs.com/",
    is_remote_filter_available: true,
    is_india_friendly: true,
    favorite: false,
    notes: "Legacy portal with broad roles; remote filter may vary by listing.",
  },
];

