import { Education, Experience, Project, SkillCategory, Publication, Achievement, Certification } from './types';

export const SOCIAL_LINKS = {
  email: "rastogishiv004@gmail.com",
  phone: "+91 9569510826",
  linkedin: "https://www.linkedin.com/in/shiv-rastogi-8285a5239/",
  github: "https://github.com/Shivrastogi004",
  location: "Bangalore, India"
};

export const EDUCATION: Education = {
  institution: "SRM UNIVERSITY",
  location: "Chennai, India",
  degree: "B.Tech",
  major: "Computer Science; w/s Big Data Analytics",
  gpa: "9.88",
  date: "Graduated May 2026"
};

export const EXPERIENCE: Experience[] = [
  {
    company: "MARKETSANDMARKETS",
    location: "Bangalore, India",
    role: "Full-Stack AI Engineer",
    date: "Jul 2026 – Present",
    points: [
      "Building GrowthIQ, an AI market research platform, across React, Node.js, Python and MongoDB, including its chat widget and live answer streaming.",
      "Built RAG over published research reports and a market-sizing agent with tool calling, cutting its processing time by 70% with gevent and Redis.",
      "Built scheduled AI agents that produce micro-artifacts in minutes and notify users when a market changes."
    ]
  },
  {
    company: "MARKETSANDMARKETS",
    location: "Bangalore, India",
    role: "Technology Intern",
    date: "Sep 2025 – Jun 2026",
    points: [
      "Automated client reporting with a generator that turns Excel transcript data into PowerPoint decks.",
      "Launched GrowthIQ's website, landing page and free-credit sign-up flow."
    ]
  },
  {
    company: "CSIR-CSIO",
    location: "Chennai, India",
    role: "Project Intern",
    date: "Feb 2025 – Jun 2026",
    points: [
      "Researched deep learning-based object detection for drone imagery and video in Python and C."
    ]
  },
  {
    company: "INTEL® UNNATI INDUSTRIAL TRAINING",
    location: "Remote",
    role: "AI Research Intern",
    date: "Feb 2025 – April 2025",
    points: [
      "Designed an AI-powered personal tutor system with personalized learning strategies.",
      "Implemented intelligent feedback and progress tracking to enhance student engagement."
    ]
  },
  {
    company: "SAMSUNG PRISM",
    location: "Remote",
    role: "Computer Vision Intern",
    date: "Aug 2024 – Jan 2025",
    points: [
      "Engineered a real-time depth estimation model for mobile deployment.",
      "Reduced computational load by 30% and boosted model accuracy by 25% using synthetic data."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "FINTRACK – AI-POWERED FINANCIAL PLATFORM",
    date: "Aug 2025 – Sep 2025",
    description: "Architected an AI-driven finance application automating transaction entry from documents with 95% accuracy and providing AI-powered savings and investment advice.",
    technologies: ["Next.js", "Firebase", "Google Genkit", "AI"],
    link: "https://fin-track-financial-tracking-platfo.vercel.app/dashboard?view=dashboard"
  },
  {
    title: "KATHANAM – COMMUNICATION FOR DEAF AND MUTE",
    date: "Jan 2025 – May 2025",
    description: "Developed a web application to bridge communication gaps, achieving 70% sign-to-text and 80%+ text-to-sign translation accuracy.",
    technologies: ["Python", "Django", "MediaPipe", "CV"],
    link: "https://kathanam-bridging-communication-for-the-deaf-and-mute.vercel.app/"
  },
  {
    title: "REAL-TIME BASKETBALL SHOT ANALYSIS",
    date: "Oct 2024 – Jan 2025",
    description: "Optimized a real-time basketball shot analysis system, boosting detection speed by 35% while achieving 92% classification accuracy.",
    technologies: ["YOLO", "MediaPipe", "Computer Vision"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "AI & LLMs",
    skills: ["RAG", "LLM Agents", "Tool Calling", "Agentic Workflows", "LangChain", "Langfuse", "Qdrant", "Prompt Engineering"]
  },
  {
    category: "Backend",
    skills: ["Node.js", "FastAPI", "WebSockets", "Celery", "gevent", "MongoDB", "Redis"]
  },
  {
    category: "Languages",
    skills: ["Python", "C++", "Java", "SQL", "HTML/CSS", "JavaScript"]
  },
  {
    category: "Frameworks",
    skills: ["PyTorch", "TensorFlow", "OpenCV", "YOLO", "MediaPipe", "React", "Django"]
  },
  {
    category: "Data Science",
    skills: ["Machine Learning", "Deep Learning", "Tableau", "PowerBI", "Matplotlib", "Predictive Analytics"]
  },
  {
    category: "Tools",
    skills: ["Git", "AWS (Certified)", "GitHub", "Jupyter Notebooks"]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "NEURONET: CNN WITH FPN & ATTENTION FOR BRAIN TUMOR CLASSIFICATION",
    conference: "IEEE International Conference on Big Data, IoT, and Machine Learning (ICBMESH)",
    date: "Aug 2025",
    // Intelligent fallback: Search Google Scholar for the specific title
    link: "https://scholar.google.com/scholar?q=NEURONET%3A+CNN+WITH+FPN+%26+ATTENTION+FOR+BRAIN+TUMOR+CLASSIFICATION"
  },
  {
    title: "DEFECT DETECTION ON ROBOT-PAINTED PATTERN SURFACES USING ML",
    conference: "International Conference on Computational Intelligence and Data Science (ICCIDS), Springer",
    date: "Feb 2025",
    link: "https://scholar.google.com/scholar?q=DEFECT+DETECTION+ON+ROBOT-PAINTED+PATTERN+SURFACES+USING+ML"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    id: "Validation Number: Available on Request",
    icon: "aws"
  },
  {
    name: "Data Science Specialization",
    issuer: "Coursera / IBM",
    date: "2023",
    id: "Credential ID: XXXXX-XXXXX",
    icon: "generic"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "First Prize - Mozohack'25",
    description: "Organized by SRMKZilla Club"
  },
  {
    title: "3rd Prize - Techxelerate",
    description: "BITS Hyderabad Hackathon (SaaS domain, 4000+ teams)"
  },
  {
    title: "3rd Prize - Ossome Hacks '25",
    description: "GitHub Community, SRM"
  },
  {
    title: "Top 1% Student",
    description: "Awarded Performance-Based Scholarship"
  },
  {
    title: "Samsung PRISM Certificate of Excellence",
    description: "Honored for outstanding performance as a Computer Vision Intern"
  }
];