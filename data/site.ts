// Source of truth: public/MuqaddasWaheed.pdf (the CV). Keep this file in sync with it.

const email = "muqaddaswaheed0@gmail.com";
// Paste a Cal.com / Calendly link here to make "Discuss a Project" open a real
// scheduler. Until then it opens a pre-filled project email.
const booking = "";

/** A mailto: link that opens the visitor's email app with the subject (and body) filled in. */
const mailto = (subject: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const site = {
  name: "Muqaddas Waheed",
  role: "Full-Stack MERN Developer",
  location: "Rawalpindi, Pakistan",
  email,
  phone: "+92 322 2450019",
  phoneHref: "tel:+923222450019",
  url: "https://muqaddas-s-portfolio.vercel.app",
  // The one line the homepage leads with — keep it concrete, not aspirational.
  pitch:
    "Building scalable web applications, REST APIs, Admin Panels and Payment Integrations.",
  tagline:
    "Full-Stack MERN Developer building scalable, secure web applications with React.js, Next.js, Node.js, Express.js and MongoDB.",
  available: true,
  // Written for recruiters and clients alike. `roles` is the short form (hero,
  // footer); add `projects` wherever there's room for the full line.
  availability: {
    roles: "Open to On-site, Hybrid & Remote Opportunities",
    projects: "Freelance & Contract Projects",
  },
  resume: "/MuqaddasWaheed.pdf",
  // Filename the browser saves the CV as.
  resumeFileName: "Muqaddas-Waheed-CV.pdf",
  // Where every "Discuss a Project" button goes.
  projectHref:
    booking ||
    mailto(
      "Project discussion",
      "Hi Muqaddas,\n\nI'd like to discuss a project with you.\n\nWhat we're building:\nTimeline:\nHow you could help:\n"
    ),
  socials: {
    github: "https://github.com/muqaddaswaheed",
    linkedin: "https://www.linkedin.com/in/muqaddas-waheed",
    email: mailto("Hello from your portfolio"),
  },
  roles: [
    "Full-Stack MERN Developer",
    "Next.js Architect",
    "React & TypeScript Engineer",
    "Backend & API Specialist",
    "Real-time Systems Builder",
  ],
};

export type Site = typeof site;
