import { ProfileData, SkillCategory, Project, Experience, Education, Certification } from '../types';

export const profileData: ProfileData = {
  name: "Abdullahi Shu'aib",
  titles: [
    "Data Scientist",
    "Full-Stack Web Developer",
    "IT Instructor"
  ],
  bio: "I am a passionate technology professional bridging the gap between data insights and robust web applications. With a strong foundation in machine learning and full-stack development, I build scalable solutions that solve real-world problems. As an IT Instructor, I am dedicated to mentoring the next generation of tech talent.",
  careerObjectives: "To leverage my diverse skill set in data science and full-stack development to build intelligent, user-centric applications, while continuing to share knowledge and foster technological growth in others.",
  yearsOfExperience: 5,
  email: "abdullahibichishuaib.ABS@gmail.com",
  phone: "08039197650",
  location: "Global",
  socials: [
    { platform: "WhatsApp", url: "https://wa.me/2348039197650", icon: "Whatsapp" },
    { platform: "TikTok", url: "https://tiktok.com/", icon: "Tiktok" },
    { platform: "X", url: "https://twitter.com/", icon: "Twitter" },
    { platform: "Email", url: "mailto:abdullahibichishuaib.ABS@gmail.com", icon: "Mail" }
  ],
  resumeUrl: "/cv.pdf"
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 95 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "PHP", level: 80 },
      { name: "SQL", level: 90 }
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "Framer Motion", level: 85 }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js & Express", level: 88 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 88 },
      { name: "Firebase", level: 80 }
    ]
  },
  {
    title: "Data Science & AI",
    skills: [
      { name: "Pandas & NumPy", level: 95 },
      { name: "Scikit-learn", level: 90 },
      { name: "TensorFlow", level: 85 },
      { name: "Power BI", level: 80 }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "p1",
    title: "Predictive Analytics Dashboard",
    description: "An enterprise dashboard for real-time sales forecasting using machine learning models integrated with a React frontend.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Python", "Flask", "Scikit-learn", "Tailwind CSS"],
    category: "Data Science",
    date: "2023 - Present",
    features: [
      "Real-time data visualization",
      "Automated ML model retraining pipeline",
      "Interactive filtering and report generation"
    ]
  },
  {
    id: "p2",
    title: "E-Commerce Management System",
    description: "A full-stack e-commerce platform with an admin panel, secure authentication, and a scalable database architecture.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Stripe API"],
    category: "Web Development",
    date: "2022 - 2023",
    features: [
      "Secure user authentication (JWT)",
      "Payment gateway integration",
      "Real-time inventory tracking"
    ]
  },
  {
    id: "p3",
    title: "Student Progress Tracker",
    description: "A web application developed for educational institutions to track student attendance, grades, and overall performance.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    category: "Web Development",
    date: "2021",
    features: [
      "Role-based access control",
      "Automated grade calculation",
      "PDF report generation"
    ]
  },
  {
    id: "p4",
    title: "NLP Sentiment Analyzer",
    description: "A natural language processing application that analyzes customer feedback and categorizes sentiment to drive business decisions.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
    technologies: ["Python", "TensorFlow", "NLTK", "FastAPI"],
    category: "Machine Learning",
    date: "2023",
    features: [
      "Deep learning based sentiment classification",
      "RESTful API endpoints",
      "Batch processing of feedback data"
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: "e1",
    role: "Senior Full-Stack Developer & Data Scientist",
    company: "Tech Innovators Inc.",
    duration: "2021 - Present",
    responsibilities: [
      "Architect and develop scalable web applications using React and Node.js.",
      "Design and implement machine learning pipelines for predictive analytics.",
      "Lead a team of 5 developers in agile environments."
    ],
    achievements: [
      "Reduced data processing time by 40% through pipeline optimization.",
      "Successfully launched 3 enterprise applications used by over 10,000 users."
    ]
  },
  {
    id: "e2",
    role: "IT Instructor",
    company: "Global Tech Academy",
    duration: "2019 - 2021",
    responsibilities: [
      "Taught courses on Web Development, Python Programming, and Data Structures.",
      "Developed curriculum and practical assignments for over 200 students.",
      "Mentored students in building their portfolio projects."
    ],
    achievements: [
      "Achieved a 95% student satisfaction rate.",
      "Guided 50+ students to successfully transition into tech careers."
    ]
  }
];

export const education: Education[] = [
  {
    id: "ed1",
    institution: "University of Technology",
    degree: "Master of Science in Data Science",
    duration: "2017 - 2019",
    coursework: [
      "Advanced Machine Learning",
      "Big Data Analytics",
      "Statistical Modeling",
      "Cloud Computing"
    ],
    achievements: [
      "Graduated with Honors",
      "Published research paper on Predictive Analytics in Education"
    ]
  },
  {
    id: "ed2",
    institution: "State University",
    degree: "Bachelor of Science in Computer Science",
    duration: "2013 - 2017",
    coursework: [
      "Data Structures and Algorithms",
      "Web Development",
      "Database Management Systems",
      "Software Engineering"
    ],
    achievements: [
      "Dean's List for 6 consecutive semesters",
      "Lead Developer for the University Capstone Project"
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "c1",
    name: "IBM Data Science Professional Certificate",
    organization: "IBM / Coursera",
    issueDate: "2020",
    credentialUrl: "#"
  },
  {
    id: "c2",
    name: "AWS Certified Developer - Associate",
    organization: "Amazon Web Services",
    issueDate: "2021",
    credentialUrl: "#"
  },
  {
    id: "c3",
    name: "Deep Learning Specialization",
    organization: "DeepLearning.AI",
    issueDate: "2022",
    credentialUrl: "#"
  }
];
