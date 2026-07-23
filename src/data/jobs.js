const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Pune, India",
    salary: "₹6 LPA",
    experience: "0-2 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "IT Services",
    datePosted: "2026-07-22",
    description:
      "We are looking for a passionate Frontend Developer with knowledge of React JS, JavaScript, HTML, and CSS.",
    requirements: [
      "Knowledge of React JS",
      "Strong understanding of JavaScript",
      "Experience with HTML and CSS",
      "Basic understanding of Git and GitHub"
    ],
    benefits: [
      "Work from home",
      "Paid time off",
      "Health insurance",
      "Flexible working hours"
    ],
    responsibilities: [
      "Develop and maintain frontend components using React JS",
      "Build responsive and user-friendly interfaces",
      "Collaborate with the design and development team",
      "Debug and fix UI-related issues"
    ]
  },

  {
    id: 2,
    title: "React Developer",
    company: "CodeCraft",
    location: "Bangalore, India",
    salary: "₹8 LPA",
    experience: "1-3 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Software Development",
    datePosted: "2026-07-20",
    description:
      "Join our team as a React Developer and work on modern web applications using React JS, Tailwind CSS, and REST APIs.",
    requirements: [
      "Proficiency in React JS",
      "Knowledge of Tailwind CSS",
      "Experience with REST APIs",
      "Understanding of state management"
    ],
    benefits: [
      "Work from home",
      "Paid time off",
      "Performance bonus",
      "Professional development support"
    ],
    responsibilities: [
      "Build reusable React components",
      "Integrate APIs with frontend applications",
      "Optimize application performance",
      "Collaborate with backend developers"
    ]
  },

  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Mumbai, India",
    salary: "₹5 LPA",
    experience: "0-2 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Design & Creative",
    datePosted: "2026-07-18",
    description:
      "We are seeking a creative UI/UX Designer to design intuitive and visually appealing user interfaces.",
    requirements: [
      "Knowledge of Figma or Adobe XD",
      "Understanding of design principles",
      "Ability to create wireframes",
      "Strong creativity skills"
    ],
    benefits: [
      "Flexible working hours",
      "Work from home",
      "Paid leave",
      "Creative workshops"
    ],
    responsibilities: [
      "Design user-friendly interfaces",
      "Create wireframes and prototypes",
      "Conduct user research",
      "Collaborate with developers"
    ]
  },

  {
    id: 4,
    title: "Backend Developer",
    company: "DevCore",
    location: "Hyderabad, India",
    salary: "₹7 LPA",
    experience: "2-4 Years",
    jobType: "Full-time",
    remote: "On-site",
    education: "Bachelor's Degree",
    industry: "Software Development",
    datePosted: "2026-07-16",
    description:
      "The Backend Developer will build and maintain server-side applications, APIs, and databases.",
    requirements: [
      "Knowledge of Node.js or Python",
      "Experience with databases",
      "API development skills",
      "Problem-solving ability"
    ],
    benefits: [
      "Health insurance",
      "Paid time off",
      "Remote work options",
      "Annual bonus"
    ],
    responsibilities: [
      "Develop server-side applications",
      "Create and maintain APIs",
      "Manage databases",
      "Ensure application security"
    ]
  },

  {
    id: 5,
    title: "Full Stack Developer",
    company: "WebWorks",
    location: "Chennai, India",
    salary: "₹10 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "IT Services",
    datePosted: "2026-07-14",
    description:
      "As a Full Stack Developer, you will work on frontend and backend technologies.",
    requirements: [
      "React JS knowledge",
      "Backend development experience",
      "Database management",
      "Git and deployment skills"
    ],
    benefits: [
      "Work from home",
      "Health insurance",
      "Paid leave",
      "Learning allowance"
    ],
    responsibilities: [
      "Develop frontend and backend features",
      "Manage databases",
      "Deploy applications",
      "Collaborate with teams"
    ]
  },

  {
    id: 6,
    title: "Java Developer",
    company: "InfoTech",
    location: "Delhi, India",
    salary: "₹7.5 LPA",
    experience: "1-3 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Enterprise Software",
    datePosted: "2026-07-12",
    description:
      "Develop enterprise-level applications using Java, Spring Boot, and SQL.",
    requirements: [
      "Strong Java programming skills",
      "Knowledge of Spring Boot",
      "SQL database experience",
      "Debugging skills"
    ],
    benefits: [
      "Health insurance",
      "Paid time off",
      "Retirement benefits",
      "Training programs"
    ],
    responsibilities: [
      "Develop Java applications",
      "Work with Spring Boot",
      "Manage SQL databases",
      "Debug code"
    ]
  },

  {
    id: 7,
    title: "Python Developer",
    company: "DataSoft",
    location: "Noida, India",
    salary: "₹9 LPA",
    experience: "1-4 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Data & AI",
    datePosted: "2026-07-10",
    description:
      "Create backend services, automation scripts, and data-driven applications using Python.",
    requirements: [
      "Python programming",
      "Flask or Django knowledge",
      "API development",
      "Database handling"
    ],
    benefits: [
      "Remote work",
      "Health insurance",
      "Paid leave",
      "Skill development programs"
    ],
    responsibilities: [
      "Develop backend services",
      "Create automation scripts",
      "Integrate APIs",
      "Optimize performance"
    ]
  },

    {
    id: 8,
    title: "Mobile App Developer",
    company: "AppNest",
    location: "Kolkata, India",
    salary: "₹8.5 LPA",
    experience: "1-3 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Mobile Technology",
    datePosted: "2026-07-09",
    description:
      "Develop high-quality mobile applications for Android and iOS platforms using modern frameworks.",
    requirements: [
      "Android or iOS development",
      "React Native or Flutter knowledge",
      "UI design understanding",
      "Testing skills"
    ],
    benefits: [
      "Flexible working hours",
      "Health insurance",
      "Paid leave",
      "Mobile device allowance"
    ],
    responsibilities: [
      "Develop mobile applications",
      "Test app functionality",
      "Fix bugs and improve performance",
      "Collaborate with UI/UX designers"
    ]
  },

  {
    id: 9,
    title: "Software Engineer",
    company: "NextGen Tech",
    location: "Ahmedabad, India",
    salary: "₹9.5 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "On-site",
    education: "Bachelor's Degree",
    industry: "Software Development",
    datePosted: "2026-07-08",
    description:
      "Design, develop, and maintain innovative software solutions for clients.",
    requirements: [
      "Strong programming skills",
      "Software development lifecycle knowledge",
      "Problem-solving ability",
      "Team collaboration skills"
    ],
    benefits: [
      "Health insurance",
      "Paid time off",
      "Performance bonus",
      "Professional development support"
    ],
    responsibilities: [
      "Design software solutions",
      "Develop and maintain applications",
      "Collaborate with team members",
      "Ensure code quality"
    ]
  },

  {
    id: 10,
    title: "Data Analyst",
    company: "Insight Analytics",
    location: "Pune, India",
    salary: "₹7 LPA",
    experience: "1-3 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Analytics",
    datePosted: "2026-07-07",
    description:
      "Analyze business data, create reports, and provide actionable insights.",
    requirements: [
      "Knowledge of SQL",
      "Experience with Excel",
      "Basic Power BI knowledge",
      "Analytical skills"
    ],
    benefits: [
      "Work from home",
      "Health insurance",
      "Paid time off",
      "Performance bonus"
    ],
    responsibilities: [
      "Analyze business data",
      "Create dashboards",
      "Identify trends",
      "Collaborate with business teams"
    ]
  },

  {
    id: 11,
    title: "DevOps Engineer",
    company: "CloudOps Solutions",
    location: "Bangalore, India",
    salary: "₹12 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Cloud Computing",
    datePosted: "2026-07-06",
    description:
      "Automate deployment pipelines, manage cloud infrastructure, and ensure reliability.",
    requirements: [
      "Docker and Kubernetes knowledge",
      "CI/CD pipelines",
      "Cloud platform knowledge",
      "Linux skills"
    ],
    benefits: [
      "Remote work",
      "Health insurance",
      "Paid leave",
      "Learning allowance"
    ],
    responsibilities: [
      "Manage cloud infrastructure",
      "Automate deployment pipelines",
      "Monitor system performance",
      "Ensure reliability"
    ]
  },

  {
    id: 12,
    title: "QA Tester",
    company: "QualitySoft",
    location: "Hyderabad, India",
    salary: "₹5.5 LPA",
    experience: "0-2 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Software Testing",
    datePosted: "2026-07-05",
    description:
      "Test web applications, identify bugs, and ensure quality software delivery.",
    requirements: [
      "Knowledge of software testing",
      "Attention to detail",
      "Understanding of test cases",
      "Problem-solving skills"
    ],
    benefits: [
      "Paid time off",
      "Health insurance",
      "Flexible working hours",
      "Training programs"
    ],
    responsibilities: [
      "Test web applications",
      "Identify and report bugs",
      "Create test cases",
      "Work with developers"
    ]
  },

  {
    id: 13,
    title: "Cyber Security Analyst",
    company: "SecureNet",
    location: "Mumbai, India",
    salary: "₹11 LPA",
    experience: "2-4 Years",
    jobType: "Full-time",
    remote: "On-site",
    education: "Bachelor's Degree",
    industry: "Cyber Security",
    datePosted: "2026-07-04",
    description:
      "Protect systems and networks by monitoring security threats and implementing security measures.",
    requirements: [
      "Network security knowledge",
      "Cybersecurity tools",
      "Risk assessment skills",
      "Incident response knowledge"
    ],
    benefits: [
      "Health insurance",
      "Paid leave",
      "Performance bonus",
      "Certification support"
    ],
    responsibilities: [
      "Monitor security threats",
      "Conduct security audits",
      "Implement security measures",
      "Respond to incidents"
    ]
  },

  {
    id: 14,
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    location: "Chennai, India",
    salary: "₹14 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Master's Degree",
    industry: "Artificial Intelligence",
    datePosted: "2026-07-03",
    description:
      "Develop and deploy machine learning models to solve real-world problems.",
    requirements: [
      "Python programming",
      "Machine learning knowledge",
      "Data preprocessing skills",
      "ML frameworks experience"
    ],
    benefits: [
      "Remote work",
      "Health insurance",
      "Paid time off",
      "Research opportunities"
    ],
    responsibilities: [
      "Build ML models",
      "Preprocess data",
      "Evaluate performance",
      "Deploy AI solutions"
    ]
  },

  {
    id: 15,
    title: "Cloud Engineer",
    company: "SkyCloud Technologies",
    location: "Noida, India",
    salary: "₹13 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Cloud Computing",
    datePosted: "2026-07-02",
    description:
      "Design, manage, and optimize cloud infrastructure for scalable applications.",
    requirements: [
      "AWS or Azure knowledge",
      "Cloud architecture understanding",
      "Networking basics",
      "Automation skills"
    ],
    benefits: [
      "Work from home",
      "Health insurance",
      "Paid leave",
      "Certification reimbursement"
    ],
    responsibilities: [
      "Design cloud infrastructure",
      "Manage cloud resources",
      "Optimize performance",
      "Ensure security"
    ]
  },

    {
    id: 16,
    title: "Business Analyst",
    company: "GrowthEdge",
    location: "Pune, India",
    salary: "₹8 LPA",
    experience: "1-3 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Business Consulting",
    datePosted: "2026-07-01",
    description:
      "Analyze business processes, gather requirements, and improve organizational efficiency.",
    requirements: [
      "Strong analytical skills",
      "Knowledge of business processes",
      "Excellent communication skills",
      "Experience with reporting tools"
    ],
    benefits: [
      "Work from home",
      "Health insurance",
      "Paid time off",
      "Performance bonus"
    ],
    responsibilities: [
      "Gather business requirements",
      "Analyze processes",
      "Prepare reports",
      "Collaborate with stakeholders"
    ]
  },

  {
    id: 17,
    title: "System Administrator",
    company: "NetSecure",
    location: "Bangalore, India",
    salary: "₹7 LPA",
    experience: "1-4 Years",
    jobType: "Full-time",
    remote: "On-site",
    education: "Bachelor's Degree",
    industry: "IT Infrastructure",
    datePosted: "2026-06-30",
    description:
      "Manage and maintain IT infrastructure, servers, and networks.",
    requirements: [
      "Linux and Windows server knowledge",
      "Networking fundamentals",
      "Troubleshooting skills",
      "System monitoring experience"
    ],
    benefits: [
      "Health insurance",
      "Paid leave",
      "Flexible working hours",
      "Training programs"
    ],
    responsibilities: [
      "Manage servers and networks",
      "Monitor system performance",
      "Troubleshoot technical issues",
      "Ensure system security"
    ]
  },

  {
    id: 18,
    title: "Technical Support Engineer",
    company: "HelpDesk Pro",
    location: "Hyderabad, India",
    salary: "₹5.5 LPA",
    experience: "0-2 Years",
    jobType: "Full-time",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Technical Support",
    datePosted: "2026-06-29",
    description:
      "Provide technical assistance and resolve software and hardware issues.",
    requirements: [
      "Basic technical knowledge",
      "Problem-solving skills",
      "Good communication skills",
      "Customer support experience"
    ],
    benefits: [
      "Paid time off",
      "Health insurance",
      "Work from home options",
      "Career growth opportunities"
    ],
    responsibilities: [
      "Provide customer support",
      "Resolve technical issues",
      "Document support cases",
      "Escalate complex problems"
    ]
  },

  {
    id: 19,
    title: "Database Administrator",
    company: "DataCore",
    location: "Mumbai, India",
    salary: "₹9 LPA",
    experience: "2-5 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "Bachelor's Degree",
    industry: "Database Management",
    datePosted: "2026-06-28",
    description:
      "Manage and optimize databases to ensure availability, security, and performance.",
    requirements: [
      "SQL database expertise",
      "Backup and recovery knowledge",
      "Performance tuning skills",
      "Problem-solving ability"
    ],
    benefits: [
      "Health insurance",
      "Paid leave",
      "Performance bonus",
      "Professional development support"
    ],
    responsibilities: [
      "Manage databases",
      "Optimize database performance",
      "Ensure data security",
      "Perform backups and recovery"
    ]
  },

  {
    id: 20,
    title: "Product Manager",
    company: "InnovateX",
    location: "Chennai, India",
    salary: "₹15 LPA",
    experience: "3-6 Years",
    jobType: "Full-time",
    remote: "Hybrid",
    education: "MBA / Bachelor's Degree",
    industry: "Product Management",
    datePosted: "2026-06-27",
    description:
      "Lead product development initiatives and collaborate with cross-functional teams.",
    requirements: [
      "Product management experience",
      "Strong communication skills",
      "Market research knowledge",
      "Leadership ability"
    ],
    benefits: [
      "Work from home",
      "Health insurance",
      "Paid time off",
      "Performance incentives"
    ],
    responsibilities: [
      "Define product strategy",
      "Manage product roadmap",
      "Coordinate with teams",
      "Analyze market trends"
    ]
  },

  {
    id: 21,
    title: "AI Research Intern",
    company: "FutureAI Labs",
    location: "Noida, India",
    salary: "₹20,000 per month",
    experience: "Fresher",
    jobType: "Internship",
    remote: "Remote",
    education: "Bachelor's Degree",
    industry: "Artificial Intelligence",
    datePosted: "2026-06-26",
    description:
      "Assist in researching and developing AI and machine learning solutions.",
    requirements: [
      "Basic knowledge of Python",
      "Interest in AI and Machine Learning",
      "Analytical thinking",
      "Eagerness to learn"
    ],
    benefits: [
      "Work from home",
      "Certificate of Internship",
      "Mentorship",
      "Flexible working hours"
    ],
    responsibilities: [
      "Assist in AI research",
      "Analyze datasets",
      "Support model development",
      "Prepare research documentation"
    ]
  }

];

export default jobs;