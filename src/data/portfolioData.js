import { Code2, Database, Globe, Layers, Server, Sparkles } from "lucide-react";

export const skills = [
  { title: "Programming", items: ["Python", "JavaScript (ES6+)"], icon: Code2 },
  { title: "Frontend", items: ["HTML5", "CSS3", "React.js", "React Router"], icon: Globe },
  { title: "Backend", items: ["Django"], icon: Server },
  { title: "Database", items: ["SQL", "SQLite"], icon: Database },
  { title: "APIs & Concepts", items: ["REST APIs", "API Integration", "JWT Authentication", "Protected Routes"], icon: Layers },
  { title: "Tools & Other", items: ["Git", "GitHub", "VS Code", "AI/ML Concepts", "Generative AI"], icon: Sparkles },
];

export const projects = [
  {
    number: "01",
    name: "Employee Leave Management System",
    type: "Full-stack web application",
    description: "A web application for managing employee leave requests, approvals, and leave-status tracking. Includes employee request workflows, manager review and status updates, plus real-time notification functionality.",
    stack: ["React.js", "JavaScript", "Node.js", "Express.js", "SQLite", "PostgreSQL", "JWT", "Socket.IO", "REST APIs"],
    category: "Full-stack",
    github: "https://github.com/chintuanga665-maker/Employee-Leave-System",
    demo: "https://employee-leave-system-theta.vercel.app/",
    image: "https://i.ibb.co/Jwh61scV/image2.png",
  },
  {
    number: "02",
    name: "Book Hub",
    type: "React application",
    description: "A responsive book discovery application where users can browse books and view details. Built with reusable functional components, REST API data, login flow, authentication, protected routes, and React Router navigation.",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "React Router", "REST APIs"],
    category: "React",
    github: "https://github.com/chintuanga665-maker/BookHub",
    demo: "https://book-hub-fawn-seven.vercel.app/login",
        image: "https://i.ibb.co/G41BjSz4/cofee.png",

  },
];

export const education = [
  { degree: "B.Tech — Information Technology", school: "Nalla Narasimha Reddy Engineering College, JNTUH", year: "2022 — 2026" },
  { degree: "Intermediate (MPC) — Class XII", school: "SR Junior College, Kurikyala", year: "2020 — 2022" },
  { degree: "SSC — Class X", school: "Little Flower High School, Korutla", year: "2020" },
];
