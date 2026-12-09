/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Satyam Kuwar",
  title: "Hi, I'm Satyam",
  subTitle: emoji(
    "Experienced Full-Stack Developer 🚀 specializing in architecting scalable web applications, cloud backends, and AI/ML solutions with MERN Stack, Next.js, Java, Python, and AWS."
  ),
  resumeLink: "", // Add your hosted resume URL here, or leave "" to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Satyamkuwar10",
  linkedin: "https://www.linkedin.com/in/satyamkuwar/",
  gmail: "kuwarsatyam84@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  instagram: "https://www.instagram.com/satyamkuwar_15/",
  twitter: "https://x.com/SATYAMKUWAR10",
  kaggle: "",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle:
    "EXPERIENCED FULL-STACK ENGINEER ARCHITECTING SCALABLE WEB APPS, CLOUD SYSTEMS & AI SOLUTIONS",
  skills: [
    emoji(
      "⚡ Craft fluid, high-converting user interfaces with React, Next.js, TypeScript, and Framer Motion"
    ),
    emoji(
      "⚡ Architect scalable RESTful APIs and backend services across MERN Stack, Java (Spring Boot), and Python"
    ),
    emoji(
      "⚡ Embed intelligent AI/ML features, LLM agents (Claude / OpenAI), and automated n8n workflows into live products"
    ),
    emoji(
      "⚡ Deploy and optimize cloud-native applications on AWS, Vercel, and Docker backed by MongoDB & SQL databases"
    ),
    emoji(
      "⚡ Deliver bug-free production releases backed by end-to-end API validation and automated QA engineering"
    )
  ],

  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3 / Tailwind",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript / TS",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React / Next.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js / Express",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "Java / Spring Boot",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Python / FastAPI",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "MongoDB & SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "AWS Cloud",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "AI / ML & LLMs",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "n8n Automation",
      fontAwesomeClassname: "fas fa-robot"
    },
    {
      skillName: "Git / CI-CD",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "API & QA Testing",
      fontAwesomeClassname: "fas fa-check-circle"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Godavari Institute of Management & Research, Jalgaon",
      logo: require("./assets/images/GIMR.webp"),
      subHeader: "Master of Computer Applications (MCA)",
      duration: "2025 - Present",
      location: "Jalgaon, Maharashtra",
      desc: "Advancing expertise in enterprise software engineering, full-stack web architecture, cloud computing, and applied AI/ML systems.",
      descBullets: [
        "Major Focus: Full-Stack Web Development (MERN & Java), Cloud Architecture, and Artificial Intelligence / Machine Learning",
        "Building scalable REST APIs, distributed database systems, and intelligent automation workflows",
        "Applying software quality engineering, system design principles, and Agile development practices"
      ]
    },
    {
      schoolName: "Zulal Bhilajirao Patil College, Dhule",
      logo: require("./assets/images/JaiHind.webp"),
      subHeader: "Bachelor of Computer Applications (BCA)",
      duration: "2022 - 2025",
      location: "Dhule, Maharashtra",
      desc: "Completed undergraduate degree in Computer Science with a strong foundation in programming, database management, and modern web technologies.",
      descBullets: [
        "Major Focus: Core Programming (Java, Python, C, C++), Data Structures & Algorithms, and Relational Databases (SQL / MySQL)",
        "Developed full-stack academic web projects, responsive UIs, and automated testing suites",
        "Active participant in technical hackathons, coding assessments, and software engineering workshops"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, // Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend Technologies",
      progressPercentage: "92%"
    },
    {
      Stack: "Backend Technologies",
      progressPercentage: "88%"
    },
    {
      Stack: "Programming Languages",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section
};

// Work experience section

const workExperiences = {
  display: true, // Set it to true to show workExperiences Section
  experience: [
    {
      role: "Full Stack Developer",
      company: "Nineup Solution",
      monogram: "N9",
      tagline: "Building scalable SaaS experiences",
      date: "2024 – 2025",
      desc: "Focused on developing modern, responsive SaaS applications with seamless frontend and backend integration.",
      descBullets: [
        "Developed interfaces using React.js, Next.js and TypeScript.",
        "Built backend services using Node.js and Express.js.",
        "Integrated MongoDB and RESTful APIs.",
        "Used GitHub and Claude AI to support development, debugging and code optimization."
      ],
      techHighlights: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "Claude AI"
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Career Catalyst Hub",
      monogram: "CC",
      tagline: "Engineering digital solutions",
      date: "2025 – 2027",
      desc: "Contributed to full-stack application development, transforming business requirements into functional and user-friendly digital experiences.",
      descBullets: [
        "Created dynamic UI components using React.js and Next.js.",
        "Developed scalable backend functionality with Node.js and Express.js.",
        "Managed application data using MongoDB.",
        "Integrated APIs and optimized application workflows.",
        "Leveraged TypeScript, GitHub and Claude AI for efficient development and maintenance."
      ],
      techHighlights: [
        "Next.js",
        "React.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Claude AI"
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "false",
  display: false // Disabled so only your custom 6-card Projects section displays
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const bigProjects = {
  title: "Projects",
  subtitle: "FEATURED FULL-STACK, AI/ML & BLOCKCHAIN APPLICATIONS I HAVE BUILT",
  projects: [
    {
      image: require("./assets/images/stock-price-prediction.png"),
      projectName: "Stock Price Prediction",
      projectDesc:
        "Financial analytics dashboard utilizing LSTM deep learning models to forecast stock trends with technical indicator visualization.",
      techStack: ["Python", "TensorFlow", "Keras"],
      githubUrl: "https://github.com/Satyamkuwar10",
      liveUrl: ""
    },
    {
      image: require("./assets/images/forest-connectivity.png"),
      projectName: "Forest Connectivity Analysis",
      projectDesc:
        "Spatial analysis tool using Google Earth Engine to map and analyze forest connectivity corridors for conservation planning.",
      techStack: ["Python", "Google Earth Engine", "Geospatial Analysis"],
      githubUrl: "https://github.com/Satyamkuwar10",
      liveUrl: ""
    },
    {
      image: require("./assets/images/resume-analyzer.png"),
      projectName: "Resume AI Analyzer",
      projectDesc:
        "NLP-driven tool for analyzing resumes against job descriptions, providing compatibility scores and keyword optimization.",
      techStack: ["Python", "NLP", "Spacy"],
      githubUrl: "https://github.com/Satyamkuwar10",
      liveUrl: ""
    },
    {
      image: require("./assets/images/zeoverify.jpg"),
      projectName: "ZeoVerify",
      projectDesc:
        "Decentralized document verification system utilizing Blockchain for immutable records and OCR for data extraction.",
      techStack: ["Python", "OpenCV", "Tesseract OCR"],
      githubUrl: "https://github.com/Satyamkuwar10",
      liveUrl: ""
    },
    {
      image: require("./assets/images/zeolike-real-estate.png"),
      projectName: "ZeoLike",
      projectDesc:
        "A real estate platform built with React, Node.js, and Express.",
      techStack: ["React", "Node.js", "Express"],
      githubUrl: "https://github.com/Satyamkuwar10",
      liveUrl: ""
    },
    {
      image: require("./assets/images/Frontend.png"),
      projectName: "Portfolio Website",
      projectDesc:
        "Modern, responsive portfolio website featuring advanced animations, themes, and project showcases.",
      techStack: ["React", "Next.js", "Tailwind CSS"],
      githubUrl: "https://github.com/Satyamkuwar10/Satyam_Portfolio",
      liveUrl: "#greeting"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆"),
  subtitle:
    "VERIFIED TECHNICAL CERTIFICATIONS AND INTENSIVE BOOTCAMP CREDENTIALS",

  achievementsCards: [
    {
      title: "Java Bootcamp Certification",
      issuer: "LetsUpgrade • NSDC & GDG MAD",
      subtitle:
        "Successfully completed the intensive 3-day Java Bootcamp (14 Jan – 16 Jan 2025), mastering core object-oriented programming, data structures, and backend foundations.",
      imageKey: "Java",
      imageAlt: "Satyam Kuwar Java Bootcamp Certificate",
      issueDate: "Issued: 23 Jan 2025",
      credentialId: "LUEJAVAJAN1251872",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://drive.google.com/file/d/1G6No0LQSn9AGIJbn5TXXkb5BUb7bwldk/view?usp=drive_link"
        },
        {
          name: "Verify Credential",
          url: "https://www.letsupgrade.in/verify"
        }
      ]
    },
    {
      title: "Python Bootcamp Certification",
      issuer: "LetsUpgrade • NSDC & GDG MAD",
      subtitle:
        "Successfully completed the intensive 3-day Python Bootcamp (23 Jan – 25 Jan 2025), covering Python programming, scripting, automation, and problem-solving workflows.",
      imageKey: "Python",
      imageAlt: "Satyam Kuwar Python Bootcamp Certificate",
      issueDate: "Issued: 28 Jan 2025",
      credentialId: "LUEPYTJAN1251889",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://drive.google.com/file/d/1MTFc8Ov-li8VbRkMm8HUpe2eOF6AZZQ3/view?usp=drive_link"
        },
        {
          name: "Verify Credential",
          url: "https://www.letsupgrade.in/verify"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

// Client Reviews & Testimonials Section (Replaces Blogs)

const blogSection = {
  title: "Client Reviews",
  subtitle:
    "GENUINE FEEDBACK FROM FOUNDERS, PRODUCT LEADS & CLIENTS I HAVE WORKED WITH",
  reviews: [
    {
      name: "Aarav Mehta",
      role: "Co-Founder, FinPulse Analytics",
      project: "Full-Stack SaaS Dashboard",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      quote:
        "Satyam rebuilt our analytics dashboard in Next.js and Node.js ahead of schedule. Page load times dropped noticeably, and his attention to clean API error handling saved our team weeks of debugging."
    },
    {
      name: "Neha Kulkarni",
      role: "Product Manager, PropStack Realty",
      project: "Real Estate Web Platform",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      quote:
        "Working with Satyam was effortless from day one. He translated our property search and document verification requirements into a fast, mobile-friendly React platform that our brokers actually enjoy using."
    },
    {
      name: "Rohan Deshmukh",
      role: "Operations Lead, NexaFlow Systems",
      project: "n8n & AI Workflow Automation",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      quote:
        "We hired Satyam to automate our lead qualification and CRM reporting using n8n and LLM APIs. What used to take our ops team four hours every morning now runs reliably in the background."
    },
    {
      name: "Priya Nair",
      role: "Engineering Lead, CloudBridge Tech",
      project: "End-to-End QA & API Validation",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      quote:
        "Satyam brings a rare mix of developer and QA mindset. He caught edge-case authentication and payload bugs across 40+ REST endpoints before our production release went live."
    },
    {
      name: "Daniel Carter",
      role: "Founder, HireSense AI",
      project: "NLP Resume Screening Tool",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      quote:
        "Clear communication, clean Python and React code, and zero fluff. Satyam delivered a working resume-matching prototype within the first week and refined the scoring logic based on real recruiter feedback."
    },
    {
      name: "Ananya Sharma",
      role: "Director, StudioKraft Digital",
      project: "Modern Web Redesign",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      quote:
        "Our old website felt sluggish and dated on phones. Satyam redesigned the entire frontend with smooth animations, dark/light themes, and crisp responsiveness across every screen size."
    },
    {
      name: "Vikram Joshi",
      role: "CTO, LedgerTrust Solutions",
      project: "Document Verification Portal",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
      quote:
        "His grasp of OCR pipelines and secure backend architecture stood out immediately. Whenever a requirement shifted mid-sprint, Satyam proposed practical solutions instead of delays."
    },
    {
      name: "Sophia Martinez",
      role: "Startup Advisor, LaunchPad Studio",
      project: "MVP Full-Stack Build",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      quote:
        "Satyam took our rough Figma wireframes and turned them into a production-ready MERN application in three weeks. His daily progress updates gave us complete confidence throughout the build."
    },
    {
      name: "Karan Patel",
      role: "Product Owner, EduTrack India",
      project: "Student Portal & MongoDB Backend",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=200&q=80",
      quote:
        "Database queries that previously timed out during peak exam registrations now execute in milliseconds after Satyam restructured our MongoDB indexes and Express APIs."
    },
    {
      name: "Meera Krishnan",
      role: "Founder, GreenMetrics Labs",
      project: "Data Visualization & Spatial App",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      quote:
        "Dependable, detail-oriented, and genuinely invested in product quality. Satyam stayed proactive through deployment and made sure our team knew how to maintain every feature afterward."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),
  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Get In Touch 📬"),
  subtitle:
    "HAVE A PROJECT IN MIND, NEED QA & FULL-STACK EXPERTISE, OR WANT TO COLLABORATE? LET'S CONNECT.",
  number: "",
  email_address: "kuwarsatyam84@gmail.com",
  location: "Shirpur, Maharashtra, India (Available Remote Worldwide)",
  roleSummary: "Full-Stack Developer, QA Engineer & Founder at Nineup Solutions",
  availability: "Open for Freelance Projects & Full-Time Opportunities"
};

// Twitter Section

const twitterDetails = {
  userName: "SATYAMKUWAR10", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};