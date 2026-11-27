import type { Profile } from './types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR CONTENT LIVES HERE. This one file drives the website AND the resume.
 *
 *  • Anything in [square brackets] is a placeholder — replace it with real info.
 *  • Delete entries you don't need (an empty list hides that section automatically).
 *  • Optional URL fields (github, live, linkedin…) can be left as '' to hide them.
 *  • Only facts you provided are filled in; everything else is a placeholder.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const profile: Profile = {
  name: 'Anamta Sajid',
  initials: 'AS',
  // Not provided yet. Suggestion based on your projects: 'Web Developer' or 'Full-Stack Web Developer'.
  title: '[Your Professional Title — e.g. Web Developer]',
  headline: 'Building Digital Experiences Through Code, Creativity & Innovation.',
  heroStatement:
    'I build responsive, user-friendly websites with HTML, CSS, JavaScript and Bootstrap, and server-side applications with PHP and Laravel.',
  available: true,
  availabilityText: 'Available for Opportunities',
  photo: '', // e.g. '/profile.webp' (place the file in /public)

  email: 'anamtasajid@gmail.com',
  phone: '', // resume only — leave '' to omit
  location: 'Karachi, Pakistan',
  github: '', // e.g. 'https://github.com/username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/username'
  website: '', // set this once the site is deployed, e.g. 'https://anamtasajid.vercel.app'

  summary:
    'Web developer based in Karachi with a three-year diploma in Information Technology. Builds responsive websites with HTML, CSS, JavaScript and Bootstrap, and full-stack applications with PHP and Laravel. [Add the kind of role you are looking for — e.g. seeking a junior web developer role.]',

  about: {
    intro:
      'I am a web developer from Karachi who enjoys turning ideas into clean, responsive websites that people find easy to use.',
    background:
      'I completed a three-year diploma in Information Technology, progressing through CPISM, DISM, HDSE I and HDSE II. Along the way I built e-commerce and auction websites, from front-end layouts in HTML, CSS, JavaScript and Bootstrap to a full-stack store in PHP and Laravel.',
    interests:
      '[Technical interests — e.g. front-end design, React, building back-end APIs, databases.]',
    philosophy:
      '[Your development philosophy — how you approach code quality, design and collaboration.]',
    goals: '[Career goals — the role, team, or problems you want to work on next.]',
  },
  facts: [
    { label: 'Focus', value: 'Web Development' },
    { label: 'Based in', value: 'Karachi, Pakistan' },
    { label: 'Open to', value: '[Full-time · Internship · Freelance · Remote]' },
  ],

  // Suggested list — still awaiting your confirmation (React and MySQL were marked "?").
  // PHP and Laravel were added because your skincare store project uses them.
  // Add `level: 'Intermediate'` etc. to a skill only if you want a proficiency indicator.
  // skillsConfirmed: false,
  skills: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      skills: [
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'JavaScript' },
        { name: 'Bootstrap' },
        { name: 'React' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      skills: [
        { name: 'PHP' },
        { name: 'Laravel' },
        { name: 'ASP.NET Core MVC' },
        { name: 'ASP.NET Core Web API' },
        { name: 'Entity Framework Core' },
        { name: 'REST APIs' },
      ],
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      skills: [{ name: 'C#' }, { name: 'JavaScript' }, { name: 'PHP' }, { name: 'SQL' }],
    },
    {
      id: 'database',
      title: 'Database',
      skills: [{ name: 'SQL Server' }, { name: 'MySQL' }],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      skills: [
        { name: 'Visual Studio' },
        { name: 'VS Code' },
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Postman' },
      ],
    },
  ],

  projects: [
    {
      id: 'auction-table',
      name: 'Auction Table',
      summary: 'An auction website for vintage jewelry, furniture and art.',
      description:
        'A themed auction website showcasing jewelry, furniture and artwork from a bygone era, built as a responsive multi-page front end with HTML, CSS, JavaScript and Bootstrap.',
      categories: ['frontend', 'web'],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      features: ['[Key feature — e.g. item listings by category]', '[Key feature]', '[Key feature]'],
      contribution: '[Your contribution — solo or team project? What exactly did you build?]',
      image: '', // e.g. '/projects/auction-table.webp'
      video: '', // optional short muted loop shown in the card, e.g. '/projects/auction-table.mp4'
      github: '',
      live: '',
      year: '',
    },
    {
      id: 'pc-center',
      name: 'PC Center',
      summary: 'An online store for computers, laptops and IT hardware.',
      description:
        'An e-commerce website for selling IT products such as desktop PCs, laptops, CPUs and components, built with HTML, CSS, JavaScript and Bootstrap.',
      categories: ['frontend', 'web'],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      features: ['[Key feature — e.g. product catalogue]', '[Key feature]', '[Key feature]'],
      contribution: '[Your contribution — solo or team project? What exactly did you build?]',
      image: '',
      github: '',
      live: '',
      year: '',
    },
    {
      // You listed this as "Address book" with a skincare/makeup store description — please confirm the name.
      id: 'beauty-store',
      name: 'Address Book',
      summary: 'A Laravel e-commerce website for skincare and makeup products.',
      description:
        'A full-stack online store for skincare and makeup products, built with PHP and the Laravel framework.',
      categories: ['php', 'backend', 'web'],
      tech: ['PHP', 'Laravel', '[Database — e.g. MySQL]'],
      features: ['[Key feature — e.g. product listings]', '[Key feature]', '[Key feature]'],
      contribution: '[Your contribution — solo or team project? What exactly did you build?]',
      image: '',
      github: '',
      live: '',
      year: '',
    },
  ],

  // No professional experience provided — the timeline leads with education and certifications.
  experience: [],
  internships: [],
  education: [
    {
      title: 'Diploma in Information Technology (3 years)',
      org: '[Institution]',
      start: '[Start year]',
      end: '[End / Expected year]',
      location: '',
      bullets: [],
    },
    {
      title: 'Matriculation',
      org: '[LHS Grammer School  / Sindh board]',
      start: '2025',
      end: '[2027]',
      location: '',
      bullets: [],
    },
  ],
  // These appear to be the stages of your 3-year diploma. Add the issuer and year for each.
  certifications: [
    { name: 'CPISM', issuer: '[Issuer]', date: '[2024]', url: '' },
    { name: 'DISM', issuer: '[Issuer]', date: '[2025]', url: '' },
    { name: 'HDSE I', issuer: '[Issuer]', date: '[2025]', url: '' },
    { name: 'HDSE II', issuer: '[Issuer]', date: '[2025]', url: '' },
  ],
  courses: [],
  achievements: [],
};
