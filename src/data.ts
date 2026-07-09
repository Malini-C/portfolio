import {
  Project,
  Experience,
  Education,
  Certification,
  Achievement,
} from "./types";

export const personalInfo = {
  name: "Malini C",
  title: "Aspiring for Software Developer & Java Full Stack Developer",
  subtitle:
    "CSE Graduate | Passionate about Backend, Databases & AI-Driven Solutions",
  summary:
    "Computer Science and Engineering graduate with a strong foundation in Java, SQL, and web technologies. Experienced as a Java Trainer and Junior Software Engineer Trainee, with practical exposure to email infrastructure technologies and AI-based application development. Driven to build high-performance backend systems, streamline database workflows, and deliver robust full-stack software solutions.",
  email: "malinichandrasekar7@gmail.com",
  phone: "+91 6384178185",
  github: "https://github.com/Malini-C",
  linkedin: "https://www.linkedin.com/in/malini-c-88ba3725b",
  location: "Namakkal, Tamil Nadu, India",
  targetRoles: [
    "Software Developer",
    "Java Developer",
    "Full Stack Developer",
    "Entry-Level Software Engineer",
    "IT Support Specialist",
    "Email Infrastructure / Deliverability Engineer",
  ],
};

export const skillsData = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Java Technologies",
    skills: [
      "Core Java",
      "JDBC",
      "Servlets",
      "JSP",
      "Spring Boot (Basics)",
      "OOP Concepts",
      "Collections Framework",
      "Exception Handling",
    ],
  },
  {
    category: "Web Technologies & Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "ReactJS (Basics)",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    category: "Databases",
    skills: ["MySQL", "PostgreSQL", "MySQL Workbench"],
  },
  {
    category: "AI & Computer Vision",
    skills: ["YOLO", "BLIP", "EasyOCR", "Image Captioning", "Object Detection"],
  },
  {
    category: "Email Technologies & IT Support",
    skills: [
      "SMTP Protocol",
      "DNS Management",
      "SPF Records",
      "DKIM Signatures",
      "DMARC Authentication",
      "Email Deliverability",
      "Domain Warmup",
      "Troubleshooting",
    ],
  },
  {
    category: "Tools & Version Control",
    skills: [
      "Git",
      "GitHub",
      "Maven",
      "Eclipse",
      "VS Code",
      "Canva",
      "MS Office",
    ],
  },
];

export const experienceData: Experience[] = [
  {
    role: "Junior Software Engineer Trainee",
    company: "Webberax Solutions Private Ltd",
    location: "Chennai, India",
    duration: "May 2026 - Jun 2026",
    responsibilities: [
      "Completed intensive training in email infrastructure, DNS mapping, and mail transfer protocols.",
      "Worked hands-on with SMTP, DNS setup, and SPF/DKIM/DMARC authentication configurations.",
      "Assisted in diagnosing and resolving email delivery failures, authentication alignment, and domain warming issues.",
      "Earned a permanent full-time employment offer in recognition of exceptional technical performance during the trainee program.",
    ],
    technologies: [
      "SMTP",
      "DNS",
      "SPF",
      "DKIM",
      "DMARC",
      "Email Deliverability",
      "Domain Warmup",
    ],
  },
  {
    role: "Java Trainer",
    company: "United Soft Tech",
    location: "Salem, India",
    duration: "Feb 2026 - Apr 2026",
    responsibilities: [
      "Delivered structured Java Full Stack technical training covering Core Java, JDBC, Servlets, JSP, SQL, HTML, and CSS.",
      "Conducted practical coding labs, guided trainees through project lifecycles, and mentored them on debugging strategies.",
      "Authored comprehensive technical guides, training exercises, and resolved complex programming queries.",
    ],
    technologies: [
      "Core Java",
      "JDBC",
      "Servlets",
      "JSP",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    role: "Web Designing Intern",
    company: "Odugaatech",
    location: "Salem, India",
    duration: "Feb 2024 - Mar 2024",
    responsibilities: [
      "Built fully responsive, interactive web application interfaces from design wireframes using HTML, CSS, and JavaScript.",
      "Collaborated closely with cross-functional team members to implement user-centric layout optimizations.",
      "Improved cross-device usability and rendered speed, ensuring seamless UI transitions across mobile and desktop environments.",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "UI Usability",
    ],
  },
];

export const projectsData: Project[] = [
  {
    title: "A Multimodal Assistive Framework for Visually Impaired Users",
    subtitle: "AI & Computer Vision Application",
    description:
      "An AI-powered system designed to assist visually impaired individuals by mapping, detecting, and captioning surrounding objects, and rendering them audibly.",
    problemSolved:
      "Enables visually impaired individuals to perceive, navigate, and comprehend their environments independently through audio translations of physical surroundings.",
    technologies: ["Python", "YOLO", "BLIP", "EasyOCR", "Text-To-Speech (TTS)"],
    features: [
      "Real-time object detection using optimized YOLO models.",
      "Detailed semantic image captioning powered by BLIP.",
      "Instant printed text extraction from signs and screens using EasyOCR.",
      "Multilingual Text-To-Speech output rendering.",
    ],
    contribution:
      "Engineered the multi-modal AI processing pipeline, linked the output text stream of YOLO and BLIP with an audio TTS renderer, and optimized detection latency. Presented the research findings at the 5th International Conference on Building a Sustainable Future (ICOST 2026).",
    githubUrl: "https://github.com/Malini-C",
  },
  {
    title: "Web-Based Bus Reservation System",
    subtitle: "Full-Stack Java Database Project",
    description:
      "A responsive web-based platform designed to automate and manage public transport seat reservations and schedule administration.",
    problemSolved:
      "Replaces error-prone manual books with transactional seat booking, preventing seat overlaps, coordinating real-time seat status, and streamlining passenger lists.",
    technologies: [
      "Java",
      "JDBC",
      "MySQL",
      "OOP",
      "Collections Framework",
      "Exception Handling",
    ],
    features: [
      "Interactive visual seat selection and real-time layout grid.",
      "Instant cancellation mechanism with automated inventory restock.",
      "Comprehensive customer database logging and secure transaction management.",
      "Robust runtime stability achieved through granular exception-handling protocols.",
    ],
    contribution:
      "Designed the relational database tables, established safe transactional connections via JDBC, written core booking algorithm applying Java OOP design patterns, and built console/web testing interfaces.",
    githubUrl: "https://github.com/Malini-C",
  },
  {
    title: "Language Translator Tool",
    subtitle: "Front-End JavaScript Application",
    description:
      "A fast, real-time voice and text translation application supporting multiple global languages with speech-to-text functionality.",
    problemSolved:
      "Overcomes cross-cultural and linguistic barriers in real-time conversations by translating inputs with auditory feedback.",
    technologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Web Speech API",
      "Translation APIs",
    ],
    features: [
      "On-the-fly speech recognition matching voice inputs to typed characters.",
      "Multi-language instant translation utilizing lightweight APIs.",
      "Interactive, high-contrast, fully responsive user interface.",
    ],
    contribution:
      "Coded the entire voice-capture loop using Web Speech API, handled translation query returns asynchronously, and styled the UI to be highly legible and lightweight.",
    githubUrl: "https://github.com/Malini-C",
  },
];

export const educationData: Education[] = [
  {
    degree: "Bachelor of Computer Science and Engineering",
    institution: "Mahendra Engineering College for Women",
    location: "Namakkal, Tamil Nadu, India",
    duration: "2022 - 2026",
    grade: "CGPA: 8.1 / 10.0",
    details:
      "Graduated with First Class. Specialized in Java Programming, Databases, and Software Engineering. Active participant in hackathons, codathons, and paper presentations.",
  },
  {
    degree: "Higher Secondary Course (HSC)",
    institution: "Government Higher Secondary School",
    location: "Namakkal, Tamil Nadu, India",
    duration: "2020 - 2022",
    grade: "Percentage: 83%",
    details:
      "Focused on Physics, Chemistry, Computer Science, and Mathematics.",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Government Higher Secondary School",
    location: "Namakkal, Tamil Nadu, India",
    duration: "2018 - 2020",
    grade: "Percentage: 78%",
    details: "Completed with a strong foundation in Science and Mathematics.",
  },
];

export const certificationsData: Certification[] = [
  {
    name: "Java Full Stack Certification",
    issuer: "TalentNext Wipro",
    details:
      "Comprehensive corporate-aligned training on core and advanced Java stacks, frameworks, and web architectures.",
  },
  {
    name: "Introduction to Internet of Things (Elite + Silver Certified, Class Topper)",
    issuer: "NPTEL, IIT Kharagpur",
    details:
      "Learned IoT architecture, embedded systems, network routing, and data analytics on IoT nodes.",
  },
  {
    name: "Database Management System (Elite Certified)",
    issuer: "NPTEL, IIT Kharagpur",
    details:
      "Advanced topics in SQL, normalization, relational algebra, transactions, and indexing schemes.",
  },
  {
    name: "Programming in Java",
    issuer: "NPTEL, IIT Kharagpur",
    details:
      "Rigorous coursework covering OOP, multi-threading, applets, Swing, database connectivity, and collections.",
  },
  {
    name: "Cloud Computing (Elite Certified)",
    issuer: "NPTEL, IIT Kharagpur",
    details:
      "Studies on virtualization, hypervisors, cloud storage, SaaS/PaaS/IaaS setups, and map-reduce paradigms.",
  },
  {
    name: "Frontend Fundamentals (HTML5, CSS3, JavaScript)",
    issuer: "Pirple / GUVI HCL",
    details:
      "Interactive frontend coding courses focusing on semantic elements, layouts, and JavaScript scripting.",
  },
];

export const achievementsData: Achievement[] = [
  {
    title: "A Multimodal Assistive Framework for Visually Impaired Users",
    issuer:
      "5th International Conference on Building a Sustainable Future (ICOST 2026)",
    date: "March 2026",
    description:
      "Presented a research paper highlighting the integration of deep learning (YOLO) and vision-language models (BLIP) to assist visually impaired people.",
    type: "publication",
  },
  {
    title:
      "Building Trust in Data Lakes: Security, Privacy & Quality Management",
    issuer:
      "International Conference on Computing Business Intelligence and Engineering Technologies (ICCBIET 2025)",
    date: "December 2025",
    description:
      "Published and presented research focusing on database security protocols, schema integrity, and privacy safeguards in multi-tenant data lake structures.",
    type: "publication",
  },
  {
    title: "Second Prize (Codathon)",
    issuer: "TechFest 2K25 - Paavai College of Engineering",
    date: "April 2025",
    description:
      "Competing against 100+ programmers, solved complex algorithmic problems under time constraints using Java and optimized data structures.",
    type: "award",
  },
  {
    title: "Consolation Prize (Edu-Hack Hackathon)",
    issuer: "Edu-Hack Inspire2K24 - Mahendra Engineering College",
    date: "November 2024",
    description:
      "Collaborated in a team of 4 to design and pitch an interactive digital learning system for underprivileged students, building the functional prototype within 24 hours.",
    type: "hackathon",
  },
];
