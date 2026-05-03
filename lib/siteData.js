export const navLinks = [
  { label: "Home", href: "#home", className: "text-cyan-400 border-b-2 border-cyan-400 pb-1" },
  { label: "Projects", href: "#work", className: "text-slate-400 hover:text-white transition-colors" },
  { label: "Skills", href: "#skills", className: "text-slate-400 hover:text-white transition-colors" },
  { label: "About", href: "#about", className: "text-slate-400 hover:text-white transition-colors" },
  { label: "Contact", href: "#contact", className: "text-slate-400 hover:text-white transition-colors" },
];

export const socialLinks = [
  { icon: "link", href: "#", label: "Link" },
  { icon: "terminal", href: "#", label: "Terminal" },
  { icon: "photo_camera", href: "#", label: "Photo" },
];

export const certificates = [
  {
    title: "Fullstack Web Developer",
    issuer: "LearningX MSIB",
    year: "2024",
    description:
      "Built full-stack web applications using Python (Flask), Bootstrap, jQuery, and JavaScript. Focused on developing responsive UI and scalable backend systems.",
    image: "/models/web.png",
  },
    {
    title: "Web Programming",
    issuer: "Standard Chartered",
    year: "2026",
    description:
      "Built modern web applications using React.js, Next.js, Node.js, and Express.js with focus on performance and scalability.",
    image: "/models/prog.png",
  },
  {
    title: "Fullstack Developer Event",
    issuer: "MSIB Batch 6",
    year: "2024",
    description:
      "Developed real-world full-stack applications using Python Flask for backend and modern frontend technologies including Bootstrap, jQuery, and JavaScript.",
    image: "/models/event.png",
  },
  {
    title: "Big Data & Analytics",
    issuer: "Talenthub",
    year: "2025",
    description:
      "Learned data processing, data analysis, and extracting insights from large datasets to support data-driven decision making.",
    image: "/models/bigdata.png",
  },
  {
    title: "UI/UX Design",
    issuer: "Talenthub",
    year: "2024",
    description:
      "Learned user-centered design, wireframing, prototyping, and building intuitive user experiences.",
    image: "/models/uiux.png",
  },
  {
    title: "Cisco CCNAv7 Networking",
    issuer: "Networking Academy",
    year: "2024",
    description:
      "Gained skills in enterprise networking, security, automation, and network troubleshooting.",
    image: "/models/ccna.png",
  },

    {
    title: "Junior Network Administrator",
    issuer: "KOMINFO VSGA",
    year: "2023",
    description:
      "Completed an intensive training program in network administration, covering IP addressing, routing, subnetting, and network security. Gained hands-on experience in configuring and troubleshooting network systems.",
    image: "/models/jna.png",
  },
];

export const workExperiences = [
  {
    title: "IT System Development",
    company: "PT Akebono Brake Astra Indonesia | Nov 2025 - Present",
    location: "Jakarta",
    accent: "primary",
    points: [
      "Developed a web-based 3D Digital Twin Smart Factory using Three.js and Blender for real-time visualization of production areas and machine assets.",
      "Designed and created 3D models of machine assets and production layouts to improve monitoring accuracy.",
      "Built internal systems using Laravel, PostgreSQL, and JavaScript including IT Asset Management and Helpdesk systems.",
      "Performed data annotation for AI/Machine Learning to support automated detection systems in production environments.",
    ],
  },
  {
    title: "Interhsip IT Asset Management System",
    company: "PT YKK AP Indonesia | Oct 2025 - Nov 2025",
    location: "Tangerang",
    accent: "secondary",
    points: [
      "Collected and documented IT assets including laptops, PCs, and CCTV systems with detailed condition analysis.",
      "Performed troubleshooting and identified technical issues in hardware and software systems.",
      "Created analytical reports using Excel including comparison charts and performance insights.",
      "Handled system maintenance documentation and provided recommendations for improvements.",
    ],
  },
  {
    title: "Mitra Statistik (Part-Time)",
    company: "Badan Pusat Statistik (BPS) | Jan 2025 - Sep 2025",
    location: "Tegal",
    accent: "primary",
    points: [
      "Created digital maps and validated administrative boundaries using mapping tools.",
      "Prepared Statistical Work Areas (Wilkerstat) for the 2026 Economic Census.",
      "Conducted data collection for the Inter-Census Population Survey (SUPAS).",
      "Assisted in census data processing and validation to ensure data accuracy.",
    ],
  },
  {
    title: "Fullstack Developer (MSIB)",
    company: "PT Global Investment Institusi | Feb 2024 - Jun 2024",
    location: "Remote",
    accent: "secondary",
    points: [
      "Developed full-stack web applications using Python (Flask) including backend, frontend, and system integration.",
      "Managed databases using MongoDB and utilized Django for structured development and admin systems.",
      "Collaborated in project planning, team coordination, and communication with mentors and clients.",
      "Focused on UI/UX improvements and building scalable application architecture.",
    ],
  },
];

export const skills = [
  // 🌐 Frontend
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "javascript" },
  { name: "React.js", icon: "deployed_code" },
  { name: "Next.js", icon: "language" },

  // ⚙️ Backend
  { name: "Node.js", icon: "network_node" },
  { name: "Express.js", icon: "hub" },
  { name: "Laravel", icon: "terminal" },
  { name: "Flask", icon: "code" },

  // 🗄️ Database
  { name: "MySQL", icon: "database" },
  { name: "PostgreSQL", icon: "storage" },
  { name: "MongoDB", icon: "dns" },

  // 🤖 AI & Data
  { name: "AI Integration", icon: "smart_toy" },
  { name: "Machine Learning", icon: "psychology" },
  { name: "Data Analytics", icon: "analytics" },

  // 🌐 IoT
  { name: "IoT Systems", icon: "sensors" },
  { name: "Blynk", icon: "settings_remote" },
  { name: "Telegram API", icon: "send" },

  // 🎮 3D & Visualization
  { name: "Three.js", icon: "view_in_ar" },
  { name: "Blender", icon: "3d_rotation" },
  { name: "Digital Twin", icon: "hub" },

  // 🛠️ Tools
  { name: "Git", icon: "hub" },
  { name: "GitHub", icon: "code" },
];
export const projectFilters = ["All", "Web Dev", "UI/UX"];

export const projects = [
  {
    title: "Internal IT System Development for PT akebono Brake Astra",
    description:
      "Developed internal web-based systems for PT Akebono Brake Astra Indonesia using Laravel, PostgreSQL, and JavaScript. Built IT Asset Management and Helpdesk systems to support operational digitalization. Also contributed to a 3D Digital Twin platform using Three.js and Blender for real-time visualization of factory assets and production areas.",
    image: "/models/akebono.png",
    imageAlt: "Akebono Internal System",
    tags: [
      { label: "Laravel", className: "bg-primary/20 text-primary" },
      { label: "PostgreSQL", className: "bg-secondary/20 text-secondary" },
      { label: "Three.js", className: "bg-primary/20 text-primary" },
    ],
  },
  {
    title: "Tegal AI Assistant",
    description:
      "Developed an AI-powered web assistant using OpenRouter API integration. Built with modern frontend technologies and backend API handling to provide intelligent responses, local data exploration, and interactive chatbot features.",
    image: "/models/tegal.png",
    imageAlt: "AI Assistant",
    tags: [
      { label: "AI", className: "bg-primary/20 text-primary" },
      { label: "Next.js", className: "bg-secondary/20 text-secondary" },
      { label: "Node.js", className: "bg-primary/20 text-primary" },
    ],
  },
  {
    title: "Daily Activity Tracker with AI",
    description:
      "Built a web application for tracking daily activities with AI-powered insights. Includes financial management features, monthly evaluation, and smart recommendations using chatbot integration.",
    image: "/models/daily.png",
    imageAlt: "Activity Tracker",
    tags: [
      { label: "Next.js", className: "bg-primary/20 text-primary" },
      { label: "MongoDB", className: "bg-secondary/20 text-secondary" },
    ],
  },
  {
    title: "Mini Social Media Platform",
    description:
      "Developed a social media web application using Flask, JavaScript, and Bootstrap. Features include authentication, posting, commenting, likes, and real-time interaction for a simple social networking experience.",
    image: "/models/mini.png",
    imageAlt: "Social Media",
    tags: [
      { label: "Flask", className: "bg-primary/20 text-primary" },
      { label: "JavaScript", className: "bg-secondary/20 text-secondary" },
    ],
  },
  {
    title: "Parenting Consultation Platform",
    description:
      "Built a health community website for parenting consultation using Flask, Jinja2, and Bootstrap. Includes article management, discussion forum, and consultation features with experts.",
    image: "/models/konsul.png",
    imageAlt: "Consultation Website",
    tags: [
      { label: "Flask", className: "bg-primary/20 text-primary" },
      { label: "Bootstrap", className: "bg-secondary/20 text-secondary" },
    ],
  },
  {
    title: "Prayer Learning Mobile App",
    description:
      "Developed a mobile application using Flutter and Dart to help users learn prayer readings. Includes prayer schedules, articles, dzikir collections, and API integration for real-time prayer times.",
    image: "/models/sholat.png",
    imageAlt: "Mobile App",
    tags: [
      { label: "Flutter", className: "bg-primary/20 text-primary" },
      { label: "Dart", className: "bg-secondary/20 text-secondary" },
    ],
  },
  {
    title: "Smart IoT Farming System",
    description:
      "Developed an IoT system for monitoring and controlling temperature and humidity using ESP8266, sensors, and relay modules. Integrated with Telegram and real-time monitoring dashboard.",
    image: "/models/iot.png",
    imageAlt: "IoT System",
    tags: [
      { label: "IoT", className: "bg-primary/20 text-primary" },
      { label: "ESP8266", className: "bg-secondary/20 text-secondary" },
    ],
  },
  {
    title: "3D Digital Twin Visualization",
    description:
      "Built an interactive 3D digital twin system using Three.js and Blender to visualize factory environments and machine assets for monitoring and simulation.",
    image: "/models/3d.png",
    imageAlt: "3D Digital Twin",
    tags: [
      { label: "Three.js", className: "bg-primary/20 text-primary" },
      { label: "Blender", className: "bg-secondary/20 text-secondary" },
    ],
  },
];

export const footerLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ibnustwn17/",
  },
  {
    label: "GitHub",
    href: "https://github.com/ibnusetiawan22",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ibnuusetyawan/",
  },
];
