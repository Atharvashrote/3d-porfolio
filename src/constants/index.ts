// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  zappkodelogo,
  threejs,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  user1,
  user2,
  user3,
  youtube,
  linkedin,
  twitter,
  github,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
    id: "work",
    title: "Work",
    link: null,
  },
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
  {
    id: "source-code",
    title: "Source Code",
    link: "https://github.com/atharvashrote",
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "Front-End Developer",
    icon: web,
  },
  {
    title: "MERN Stack Developer",
    icon: mobile,
  },
  {
    title: "WordPress Developer",
    icon: backend,
  },
  {
    title: "UI/UX Developer",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  // {
  //   name: "Three JS",
  //   icon: threejs,
  // },
  {
    name: "git",
    icon: git,
  },
  // {
  //   name: "figma",
  //   icon: figma,
  // },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
] as const;

// Experiences
// Experiences
// Experiences
export const EXPERIENCES = [
  {
    title: "Junior Web Developer",
    company_name: "Zappkode Solutions",
    icon: zappkodelogo,
    iconBg: "#383E56",
    date: "Dec 2025 - Present",
    points: [
      "Developing and maintaining production-level web applications using React.js, Tailwind CSS, JavaScript, and WordPress.",
      "Building reusable UI components and integrating REST APIs with secure JWT authentication.",
      "Optimizing application performance, fixing production bugs, and handling live deployments.",
      "Collaborating with designers and senior developers in an agile, sprint-based environment.",
    ],
  },
  {
    title: "Web Developer Intern",
    company_name: "Zappkode Solutions",
    icon: zappkodelogo,
    iconBg: "#E6DEDD",
    date: "Aug 2025 - Dec 2025",
    points: [
      "Worked on 10+ live client websites using React, WordPress, and Tailwind CSS.",
      "Ensured responsive layouts, cross-browser compatibility, and optimized UI/UX.",
      "Assisted with API integrations and deployment workflows.",
      "Collaborated with cross-functional teams to deliver high-quality client solutions.",
    ],
  },
] as const; 

// Testimonials
export const TESTIMONIALS = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: user1,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: user2,
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: user3,
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "TaskVault",
    description:
      "A secure MERN application with role-based employee management system featuring authentication, role-based access control, and complete CRUD operations using React, Node.js, MongoDB, and JWT.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "jwt",
        color: "pink-text-gradient",
      },
    ],
    image: project1,
    source_code_link: "https://github.com/atharvashrote",
    live_site_link: "#",
  },
  {
    name: "QuickFind",
    description:
      "Dynamic REST API search engine built as a browser-based tool with real-time search results, comprehensive error handling, and smooth loading states for optimal user experience.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "rest-api",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/atharvashrote",
    live_site_link: "#",
  },
  {
    name: "Personal Portfolio",
    description:
      "A mobile-first portfolio website designed with 99% accessibility compliance (WCAG 2.1 AA) showcasing projects, skills, and professional experience with responsive design and smooth animations.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "green-text-gradient",
      },
      {
        name: "wcag",
        color: "pink-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/atharvashrote",
    live_site_link: "#",
  },
  // {
  //   name: "TikTok Clone",
  //   description:
  //     "A Next JS Web Application that enables users to upload videos of any length and size, create accounts and connect with other people just like any other social media.",
  //   tags: [
  //     {
  //       name: "nextjs",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "nodejs",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "tailwindcss",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: project4,
  //   source_code_link: "https://github.com/sanidhyy/tiktok-clone",
  //   live_site_link: "https://tiktok-clone-react.vercel.app",
  // },
  // {
  //   name: "Cryptoverse",
  //   description:
  //     "Best Cryptocurrency web application that allows users to view price, market cap and daily change in realtime for almost every cryptocurrency in the world.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "rapidapi",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "css",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: project5,
  //   source_code_link: "https://github.com/sanidhyy/crypto-app",
  //   live_site_link: "https://reactjscryptoapp.netlify.app",
  // },
  // {
  //   name: "Travel Advisor",
  //   description:
  //     "Web application that enables you to view your nearby restaurants, hotels and attractions which can be sorted by ratings, price and much more.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "rapidapi",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "material-ui",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: project6,
  //   source_code_link: "https://github.com/sanidhyy/travel-advisor",
  //   live_site_link: "https://travel-advisor-reactjs.netlify.app",
  // },
] as const;

export const SOCIALS = [
  {
    name: "YouTube",
    icon: youtube,
    link: "https://www.youtube.com",
  },
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://www.linkedin.com/in/atharva-shrote-54878b220",
  },
  {
    name: "Twitter",
    icon: twitter,
    link: "https://x.com/ShroteAtharva",
  },
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/atharvashrote",
  },
] as const;