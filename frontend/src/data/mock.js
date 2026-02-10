export const portfolioData = {
  personal: {
    name: "Fabeha Rizvi",
    title: "Frontend Developer",
    tagline: "Building responsive web & cross-platform mobile experiences",
    taglineExtended: "Open to exciting opportunities and collaborations",
    location: "Delhi, India",
    email: "fabcodingzest@gmail.com",
    phone: "+91 7678153321",
    linkedin: "https://linkedin.com/in/fabcodingzest",
    github: "https://github.com/fabcodingzest",
    summary: "Frontend Developer with 2+ years of experience building responsive web and cross-platform mobile applications. Led development of Boraami, a community-driven social platform with Apple App Store approval. Skilled in React.js, React Native, Redux Toolkit, and TypeScript with demonstrated ability to architect scalable component libraries and deliver production-ready applications."
  },

  skills: {
    languages: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "HTML5" },
      { name: "CSS3" }
    ],
    frontend: [
      { name: "React.js" },
      { name: "React Native" },
      { name: "Expo" },
      { name: "Redux Toolkit" },
      { name: "Next.js" }
    ],
    backend: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "MongoDB" },
      { name: "RESTful APIs" }
    ],
    tools: [
      { name: "Git & GitHub" },
      { name: "TailwindCSS" },
      { name: "Material UI" },
      { name: "Socket.io" },
      { name: "Amplitude Analytics" },
      { name: "Sentry" }
    ]
  },

  projects: [
    {
      id: 2,
      title: "React Movie Library",
      description: "Movie discovery platform with search, categorization, and recommendation features using TMDB API. Features genre-based browsing, trending movies, and detailed information pages with responsive design.",
      technologies: ["React.js", "TailwindCSS", "Context API", "TMDB API"],
      highlights: [
        "Dynamic search with real-time filtering",
        "Genre-based movie categorization",
        "Responsive UI with TailwindCSS",
        "Context API for state management"
      ],
      github: "https://github.com/fabcodingzest/React-Movie-Library",
      live: "",
      image: "https://via.placeholder.com/600x400/1a1a1a/00D9FF?text=React+Movie+Library",
      featured: true
    },
    {
      id: 3,
      title: "TradeByte",
      description: "Open-source stock trading simulation platform. Second-highest contributor in GirlScript Uplift Program with a team of 6 developers. Implemented authentication, user management, and payment integration.",
      technologies: ["Node.js", "Express", "MongoDB", "TailwindCSS", "Google OAuth", "Razorpay"],
      highlights: [
        "Second-highest open-source contributor",
        "Google OAuth authentication system",
        "Razorpay payment gateway integration",
        "User profile & dashboard interfaces"
      ],
      github: "https://github.com/fabcodingzest/TradeByte",
      live: "",
      image: "https://via.placeholder.com/600x400/1a1a1a/00D9FF?text=TradeByte",
      featured: true
    }
  ],

  experience: [
    {
      id: 1,
      company: "Boraami",
      companyUrl: "https://boraami.com",
      position: "Frontend Developer",
      location: "Remote, International Team",
      startDate: "Nov 2022",
      endDate: "Present",
      current: true,
      description: "Led cross-platform development for community social app.",
      achievements: [
        "Achieved Apple App Store approval with 50+ active beta testers",
        "Architected real-time notification system using Socket.io and Expo push notifications",
        "Built grouped notification feed with MongoDB aggregation and 7-day TTL-based retention",
        "Implemented RTK Query caching with custom serialization, reducing redundant API calls by 40%",
        "Developed complete JWT authentication with 7-30 day token management",
        "Created reusable component library with 23+ Tamagui components across 25+ screens",
        "Integrated Amplitude Analytics and Sentry for monitoring, improving error detection by 60%"
      ],
      technologies: ["React Native", "TypeScript", "Expo", "Redux Toolkit", "Socket.io", "MongoDB"]
    },
    {
      id: 2,
      company: "Wayfareoworld Advent Pvt Ltd",
      companyUrl: "https://wayfareoworld.com",
      position: "Frontend Developer",
      location: "Delhi, India",
      startDate: "Dec 2021",
      endDate: "May 2022",
      current: false,
      description: "Developed responsive web applications for a healthcare platform.",
      achievements: [
        "Built patient portal with appointment booking system and Redux state management",
        "Integrated RESTful APIs enabling real-time data synchronization",
        "Implemented secure payment workflows with third-party API and comprehensive error handling",
        "Delivered production-ready features consistently within 2-week agile sprint cycles"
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
