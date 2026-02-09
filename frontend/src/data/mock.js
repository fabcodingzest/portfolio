export const portfolioData = {
  personal: {
    name: "Fabeha Rizvi",
    title: "Frontend Developer",
    tagline: "Building responsive web & cross-platform mobile experiences",
    location: "Delhi, India",
    email: "fabrizvi786@gmail.com",
    phone: "+91 7678153321",
    linkedin: "https://linkedin.com/in/fabcodingzest",
    github: "https://github.com/fabcodingzest",
    summary: "Frontend Developer with 2+ years of experience building responsive web and cross-platform mobile applications. Led development of Boraami, a community-driven social platform with Apple App Store approval. Skilled in React.js, React Native, Redux Toolkit, and TypeScript with demonstrated ability to architect scalable component libraries and deliver production-ready applications."
  },

  skills: {
    languages: [
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 }
    ],
    frontend: [
      { name: "React.js", level: 95 },
      { name: "React Native", level: 90 },
      { name: "Expo", level: 85 },
      { name: "Redux Toolkit", level: 90 },
      { name: "Next.js", level: 80 }
    ],
    backend: [
      { name: "Node.js", level: 80 },
      { name: "Express", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "RESTful APIs", level: 85 }
    ],
    tools: [
      { name: "Git & GitHub", level: 90 },
      { name: "TailwindCSS", level: 95 },
      { name: "Material UI", level: 85 },
      { name: "Socket.io", level: 80 },
      { name: "Amplitude Analytics", level: 75 },
      { name: "Sentry", level: 75 }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Boraami",
      description: "Led cross-platform development for a community-driven social platform. Achieved Apple App Store approval with 50+ beta testers. Built end-to-end notification system, authentication, and core social features.",
      technologies: ["React Native", "TypeScript", "Expo", "Redux Toolkit", "Socket.io", "MongoDB"],
      highlights: [
        "Achieved Apple App Store approval",
        "50+ beta testers",
        "Real-time notifications with Socket.io",
        "Custom component library with 23+ components"
      ],
      github: null,
      live: null,
      featured: true
    },
    {
      id: 2,
      title: "React Movie Library",
      description: "Movie discovery platform with search, categorization, and recommendation features using TMDB API. Features browse by genre, trending movies, and detailed movie information pages.",
      technologies: ["React.js", "TailwindCSS", "Context API", "TMDB API"],
      highlights: [
        "Dynamic search and filtering",
        "Genre-based categorization",
        "Responsive design",
        "Real-time API integration"
      ],
      github: "https://github.com/fabcodingzest/React-Movie-Library",
      live: null,
      featured: true
    },
    {
      id: 3,
      title: "TradeByte",
      description: "Second-highest contributor in GirlScript Uplift Program. Developed authentication with Google OAuth, user profile management, dashboard interfaces, and Razorpay payment integration.",
      technologies: ["Node.js", "Express", "MongoDB", "TailwindCSS", "Google OAuth", "Razorpay"],
      highlights: [
        "Open-source contribution",
        "Google OAuth integration",
        "Payment gateway implementation",
        "Team collaboration (6 developers)"
      ],
      github: "https://github.com/fabcodingzest/TradeByte",
      live: null,
      featured: false
    },
    {
      id: 4,
      title: "Dev Jobs Board",
      description: "Full-stack job board application for developers with job listings, filtering, and application tracking features.",
      technologies: ["React", "Node.js", "Express", "TailwindCSS", "MongoDB"],
      highlights: [
        "Job search and filtering",
        "Application tracking",
        "Responsive UI",
        "RESTful API architecture"
      ],
      github: null,
      live: null,
      featured: false
    }
  ],

  experience: [
    {
      id: 1,
      company: "Boraami",
      position: "Frontend Developer",
      location: "Remote, International Team",
      startDate: "Nov 2022",
      endDate: "Present",
      current: true,
      description: "Led cross-platform development for community social app.",
      achievements: [
        "Managed deployment pipeline using EAS Build for TestFlight and Google Play testing",
        "Achieved Apple App Store approval with 50+ beta testers",
        "Architected end-to-end notification system with real-time Socket.io delivery",
        "Built grouped notification feed using MongoDB aggregation pipelines",
        "Configured RTK Query caching strategies with custom cache key serialization",
        "Developed complete authentication system with JWT token storage",
        "Built custom component library with 23+ reusable Tamagui components across 25+ screens",
        "Integrated Amplitude Analytics and Sentry error monitoring",
        "Collaborated with 12-member cross-functional team across multiple time zones"
      ],
      technologies: ["React Native", "TypeScript", "Expo", "Redux Toolkit", "Socket.io", "MongoDB"]
    },
    {
      id: 2,
      company: "Wayfareoworld Advent Pvt Ltd",
      position: "Frontend Developer",
      location: "Delhi, India",
      startDate: "Dec 2021",
      endDate: "May 2022",
      current: false,
      description: "Developed responsive web applications for a healthcare platform.",
      achievements: [
        "Built patient portal interfaces and appointment booking system",
        "Integrated RESTful APIs for real-time data synchronization",
        "Built secure payment workflows with third-party API integration",
        "Delivered production-ready features within 2-week agile sprints"
      ],
      technologies: ["React.js", "Redux", "Material UI", "RESTful APIs"]
    }
  ],

  education: {
    degree: "Bachelor of Computer Applications",
    institution: "Indira Gandhi National Open University",
    startDate: "Jan 2018",
    endDate: "Jun 2021"
  }
};
