
// src/data/coldEmails.js

const coldEmails = [
  // Template 1: Initial Outreach to Recruiter (LinkedIn)
  {
    id: 1,
    title: "Initial Outreach to Recruiter (LinkedIn)",
    persona: "Recruiter",
    intent: "Outreach",
    tone: "Formal",
    length: "Medium",
    industry: "Tech",
    subject: "🚀 {target_role} Application – {company}",
    // Optional concise subject (used only in Concise style)
    concise_subject: "🚀 {target_role} — {company}",

    // DETAILED body (your preferred long format + experience line)
    email_body: `Hi {recruiter_name},

I’m excited about the {target_role} role at {company} that I found on LinkedIn. I have {experience_years} years of experience as a {my_role} at {experience_company}, specializing in building scalable, high-performance, and user-friendly frontends using React and TypeScript.

🌟 Key Achievements & Highlights
\t• Delivered a unified Service Desk & Fault Monitor for telecom incidents: automated workflows, domain-specific filtering, exportable alarm data, and secure role-based processes
\t• Automated alarm→ticket generation for ~80% of incidents, reducing MTTR by ~27%
\t• Cut manual triage by ~40% and achieved real-time refresh under 2s with SLA-aware escalations

💼 Portfolio & Work Samples
\t• Portfolio: {portfolio_url}
\t• GitHub: {github_url}
\t• LinkedIn: {linkedin_url}

🛠 Core Skills
Frontend Development | React | TypeScript | JavaScript | Performance Optimization | Reliability | Testing

I would love the opportunity to discuss how my experience can enhance {company}’s frontend solutions and contribute to your team’s success.
Thank you for your time and consideration!

Best regards,
{your_name}
{your_city} • {phone} • {email}`,

    // CONCISE body (shorter, recruiter-friendly)
    concise_body: `Hi {recruiter_name},

I’m excited about the {target_role} role at {company}. With {experience_years} years as a {my_role} at {experience_company}, I build scalable, high-performance frontends in React & TypeScript.

Key Highlights:
• Automated alarm→ticket for 80% of incidents (MTTR ↓ 27%)
• Real-time dashboards with <2s refresh for telecom ops
• Cut manual triage by 40% via workflow automation

Portfolio: {portfolio_url} | GitHub: {github_url} | LinkedIn: {linkedin_url}

Would you be open to a quick chat to explore fit?

Best,
{your_name}
{your_city} • {phone} • {email}`,

    // Follow-up (kept short)
    follow_up_body: `Hi {recruiter_name},

Just following up on my application for the {target_role} role at {company}. I remain very interested and I’m happy to share more details.

Thanks,
{your_name}`,

    ats_keywords: ["Frontend", "React", "TypeScript", "JavaScript", "Performance", "Reliability", "Testing"],
    do_donts: [
      "Do personalize with recruiter name and company",
      "Don’t use excessive emojis in ATS emails",
      "Do include measurable achievements",
      "Don’t include unrelated work experience"
    ],
    notes: "LinkedIn context + experience line. Concise variant optimized for busy recruiters.",
    tags: ["outreach", "frontend", "ATS"]
  },

  // Template 2: Follow-up Email After Initial Outreach
  {
    id: 2,
    title: "Follow-up Email After Initial Outreach",
    persona: "Recruiter",
    intent: "Follow-up",
    tone: "Warm",
    length: "Short",
    industry: "Tech",
    subject: "🔔 Following Up – {target_role} Role",
    email_body: `Hi {recruiter_name},

I hope this message finds you well. I’m following up regarding my application for the {target_role} position at {company}.

💡 Why I’m a good fit:
\t• Strong experience in React & TypeScript
\t• Delivered real-time, high-performance frontends
\t• Experience improving efficiency and automation

Looking forward to your response!

Best regards,
{your_name}`,
    follow_up_body: `Hi {recruiter_name},

Just checking in to see if there’s any update regarding the {target_role} role at {company}. Happy to provide additional details if needed.

Thank you,
{your_name}`,
    ats_keywords: ["Frontend", "React", "TypeScript", "Follow-up", "Application"],
    do_donts: ["Do remain polite and professional", "Don’t be pushy or demanding"],
    notes: "Keep follow-ups short and focused.",
    tags: ["follow-up", "frontend"]
  },

  // Template 3: Networking with Hiring Manager
  {
    id: 3,
    title: "Networking with Hiring Manager",
    persona: "Hiring Manager",
    intent: "Networking",
    tone: "Friendly",
    length: "Medium",
    industry: "Tech",
    subject: "🤝 Connecting About {target_role} Opportunities",
    email_body: `Hi {hiring_manager_name},

I came across your profile and noticed you lead frontend projects at {company}. I’d love to connect and learn more about your team’s approach to building scalable frontends.

✨ Highlights of my work:
\t• Delivered Service Desk & Fault Monitor platform with automated workflows and role-based processes
\t• Improved incident handling efficiency by 40%+ with real-time updates and automation

Let’s connect!

Best,
{your_name}`,
    follow_up_body: `Hi {hiring_manager_name},

Just following up to see if you’re open to a brief conversation regarding {target_role} projects at {company}. I’d value the opportunity to share ideas.

Thanks,
{your_name}`,
    ats_keywords: ["Frontend", "React", "TypeScript", "Networking", "Projects"],
    do_donts: ["Do personalize for manager", "Don’t send generic connection requests"],
    notes: "Keep tone professional but approachable.",
    tags: ["networking", "frontend", "manager"]
  },

  // Template 4: Referral Request from Alumni
  {
    id: 4,
    title: "Referral Request from Alumni",
    persona: "Alumni",
    intent: "Referral",
    tone: "Warm",
    length: "Medium",
    industry: "Tech",
    subject: "🎯 Seeking Referral – {target_role}",
    email_body: `Hi {referrer_name},

I hope you’re doing well! I noticed an opening for {target_role} at {company}. Given our shared alumni connection, I was hoping you could refer me for the role.

✨ Key Achievements:
\t• Delivered unified Service Desk & Fault Monitor with automated workflows and exportable data
\t• Reduced manual triage by ~40% and MTTR by ~27%

🔗 Portfolio: {portfolio_url}

Thank you so much for your support!

Best regards,
{your_name}`,
    follow_up_body: `Hi {referrer_name},

Just following up regarding my referral request for the {target_role} position at {company}. I’d greatly appreciate your help.

Thank you!
{your_name}`,
    ats_keywords: ["Frontend", "React", "TypeScript", "Referral", "Alumni"],
    do_donts: ["Do reference the connection", "Don’t over-explain—keep it concise"],
    notes: "Make it easy for them to refer (clear links).",
    tags: ["referral", "frontend", "alumni"]
  }
];

export default coldEmails;
