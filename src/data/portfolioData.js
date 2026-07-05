export const personalInfo = {
  name: "Sugumaran J",
  role: "Junior Full Stack / Web Developer",
  taglines: [
    "Building Modern Web Apps",
    "React.js Enthusiast",
    "Full Stack Developer",
    "AI-Powered Solutions Builder",
    "Clean Code Advocate",
  ],
  summary:
    "Aspiring Full Stack Developer passionate about building modern, responsive, and user-focused web applications. Skilled in React.js, JavaScript, Python (Flask), and MySQL, with hands-on experience developing full-stack projects. Committed to writing clean, maintainable code, optimizing performance, and continuously learning new technologies to build scalable digital solutions.",
  email: "Sugumaranjayabalan@gmail.com",
  phone: "+91 93617 45535",
  location: "Chennai, India",
  resume: "/data/Certificates/Sugumaran_Resume.pdf",
  photo: "/data/images/default.png",
  github: "https://github.com/SugumaranJ-2022",
  linkedin: "https://www.linkedin.com/in/sugumaran-j-a12879254",
  instagram: "https://www.instagram.com/_sugumaran_04_/",
  whatsapp: "https://wa.me/919361745535",
};

export const techStack = [
  {
    category: "Frontend",
    icon: "⚡",
    skills: [
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
      { name: "JavaScript", icon: "Js" },
      { name: "React.js", icon: "⚛️" },
      { name: "Bootstrap", icon: "🅱️" },
      { name: "Responsive UI", icon: "📱" },
      { name: "Tailwind CSS", icon: "🎭" },
      { name: "UI/UX Design", icon: "🎨" },
    ],
  },
  {
    category: "Backend",
    icon: "🔧",
    skills: [
      { name: "Python", icon: "🐍" },
      { name: "Flask", icon: "🔥" },
      { name: "Java", icon: "☕" },
      { name: "MySQL", icon: "🐬" },
      { name: "MongoDB", icon: "🍃" },
      { name: "RESTful APIs", icon: "🔌" },
      { name: "MVC Arch", icon: "🏗️" },
      { name: "API Keys", icon: "🔑" },
      { name: "Django", icon: "🌿" },
      { name: "SQL", icon: "📂" },
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    skills: [
      { name: "Git/GitHub", icon: "🐙" },
      { name: "VS Code", icon: "💻" },
      { name: "Netlify", icon: "✳️" },
      { name: "Render", icon: "☁️" },
      { name: "WAMP", icon: "🖥️" },
      { name: "OpenAI API", icon: "🤖" },
      { name: "Vercel", icon: "▲" },
      { name: "Streamlit", icon: "📊" },
      { name: "Pylint", icon: "🔬" },
      { name: "Antigravity", icon: "🪐" },
      { name: "Postman", icon: "📬" },
      { name: "Docker", icon: "🐳" },
      { name: "AWS", icon: "☁️" },
      { name: "Linux", icon: "🐧" },
    ],
  },
  {
    category: "Concepts",
    icon: "💡",
    skills: [
      { name: "DSA", icon: "📐" },
      { name: "OOP", icon: "🎯" },
      { name: "DBMS", icon: "🗄️" },
      { name: "Agile / SDLC", icon: "🔄" },
      { name: "Auth / JWT", icon: "🔐" },
      { name: "Performance Opt.", icon: "⚡" },
      { name: "Computer Networks", icon: "🕸️" },
      { name: "CRUD Ops", icon: "🛡️" },
    ],
  },
];

export const projects = [
  {
    title: "AJIO Clone — E-Commerce",
    period: "June 2026 – August 2026",
    description:
      "Responsive e-commerce website inspired by AJIO featuring product listings, category browsing, shopping cart, and a modern user interface.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/SugumaranJ-2022/ajio",
    live: "https://ajioluxe.netlify.app/",
    image: "/data/images/ajio.jpg",
    featured: true,
  },
  {
    title: "Sonnet AI Platform",
    period: "April 2026 – May 2026",
    description:
      "AI assistant web app with chat interface, multi-model routing (GPT-4.1, Claude Sonnet), prompt suggestions, dark mode, and real-time access.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "OpenAI API", "Jinja2"],
    github: "https://github.com/SugumaranJ-2022/Sonnet_ai",
    live: "https://sonnet-ai.onrender.com/",
    image: "/data/images/Sonner_ai.jpg",
    featured: true,
  },
  {
    title: "India Bazzar — E-Commerce",
    period: "March 2026 – April 2026",
    description:
      "Full-featured e-commerce platform with product listings, category filtering, shopping cart, and responsive design deployed on Netlify.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/SugumaranJ-2022/shopmart-e-commerce",
    live: "https://indiabazaar.netlify.app/",
    image: "/data/images/India%20bazzar.webp",
    featured: true,
  },
  {
    title: "AI Code Understanding Platform",
    period: "Feb 2026 – Mar 2026",
    description:
      "AI-powered code analysis platform using AST-based static analysis, dependency graph visualization with NetworkX, and Streamlit UI.",
    tech: ["Python", "Streamlit", "OpenAI API", "NetworkX", "HTML", "CSS"],
    github: "https://github.com/SugumaranJ-2022/AI-Code-Understanding-Platform",
    live: "https://codepilot-ai.onrender.com/",
    image: "/data/images/Codepilot.jpg",
    featured: true,
  },
  {
    title: "Code Analyzer & Evaluator",
    period: "Sep 2025 – Oct 2025",
    description:
      "Flask-based web app for source code quality analysis using Pylint, supporting Python, Java, C++, JavaScript, PHP, and C#.",
    tech: ["Python", "Flask", "Pylint", "Jinja2", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/flask-code-analyzer",
    live: "https://flask-code-analyzer.onrender.com/",
    image: "/data/images/code%20analyzer.jpg",
  },
  {
    title: "PreBooking — Movie Ticket Booking",
    period: "2026",
    description:
      "Responsive movie ticket booking web application featuring movie listings, showtime selection, seat booking interface, and a modern user-friendly design. Built with reusable components and optimized for a seamless booking experience.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/SugumaranJ-2022/prebooking",
    live: "https://prebooking-movie.netlify.app/",
    image: "/data/images/prebooking.jpg",
    featured: true,
  },
  {
    title: "Electricity Bill Calculator",
    period: "2026",
    description:
      "Web application to calculate electricity bills based on power consumption with an intuitive interface and instant bill estimation.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/electricity_bill",
    live: "https://electricity-bill-cal.netlify.app/",
    image: "/data/images/electricity.jpg",
    featured: false,
  },
  {
    title: "Grade Calculator",
    period: "2026",
    description:
      "Interactive grade calculator that computes student grades, percentages, and performance based on entered marks.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/grade_calculator",
    live: "https://grade-booking.netlify.app/",
    image: "/data/images/Grade.jpg",
    featured: false,
  },
  {
    title: "Movie Ticket Booking System",
    period: "2026",
    description:
      "Movie ticket booking application with seat selection, ticket pricing, and booking confirmation in a responsive interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/movie_booking",
    live: "https://pre-movie-ticket.netlify.app/",
    image: "/data/images/movie.jpg",
    featured: false,
  },
  {
    title: "Restaurant Bill Generator",
    period: "2026",
    description:
      "Restaurant billing application that calculates order totals, generates bills, and provides a simple user-friendly interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/restaurant_bill",
    live: "https://pre-restaurant-bill.netlify.app/",
    image: "/data/images/restaurant.jpg",
    featured: false,
  },
  {
    title: "Cricket Scoreboard",
    period: "2026",
    description:
      "Cricket scoreboard application for tracking runs, wickets, overs, and match progress with real-time score updates.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/cricket_scoreboard",
    live: "https://pre-cricket-score.netlify.app/",
    image: "/data/images/cricket_scoreboard.jpg",
    featured: false,
  },
  {
    title: "Bank Management Simulator",
    period: "2026",
    description:
      "Bank management simulator supporting account creation, deposits, withdrawals, balance inquiry, and transaction handling.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/bank_simulator",
    live: "https://pre-bank.netlify.app/",
    image: "/data/images/bank.jpg",
    featured: false,
  },
  {
    title: "ATM Simulator",
    period: "2026",
    description:
      "ATM simulator that enables cash withdrawals, deposits, balance checking, and basic banking operations through an interactive interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/atm_simulator",
    live: "https://pre-atm.netlify.app/",
    image: "/data/images/atm.png",
    featured: false,
  },
  {
    title: "Student Learning Portal",
    period: "Jan 2025 – Mar 2025",
    description:
      "LMS portal with role-based access (Admin, Student, Faculty), authentication, academic records, and MySQL backend.",
    tech: ["React.js", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/Management_portal",
    live: null,
    image: "/data/images/student%20portal.webp",
  },
  {
    title: "Car Rental Management System",
    period: "Nov 2024 – Dec 2024",
    description:
      "Car rental system with booking workflows, customer records, admin management, and end-to-end tested reliability.",
    tech: ["React.js", "PHP", "MySQL", "Bootstrap"],
    github: "https://github.com/SugumaranJ-2022/Car_Rental",
    live: null,
    image: "/data/images/car%20rental.jpg",
  },
  {
    title: "Tour Booking Website",
    period: "Sep 2024 – Oct 2024",
    description:
      "Responsive tour booking app for browsing and reserving travel packages with interactive UI and live deployment.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/SugumaranJ-2022/world-travel",
    live: "https://world-travel-web-app.netlify.app/",
    image: "/data/images/Tour%20Management.jpg",
  },
  {
    title: "Portfolio Website",
    period: "Dec 2025 – Jan 2026",
    description:
      "Responsive personal portfolio showcasing skills, projects, certifications with optimized layout for all screen sizes.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/SugumaranJ-2022/portfolio",
    live: "https://jsugumaran.netlify.app/",
    image: "/data/images/portfolio.png",
  },
];

export const experience = [
  {
    role: "Full Stack Development Intern",
    company: "IndiWebPros",
    duration: "June 2026 – August 2026",
    type: "Virtual",
    responsibilities: [
      "Selected for the 8-week IndiWebPros Full Stack Development Internship Program.",
      "Contributed to live technical modules and participated in community sprints.",
      "Worked under the guidance of the Program Management Office (PMO).",
      "Completed a capstone project while collaborating with the team through internal communication channels.",
    ],
    skills: [
      "Full Stack Development",
      "HTML",
      "CSS",
      "JavaScript",
      "Software Development",
      "Team Collaboration",
      "Project Management",
      "Communication",
    ],
    offerLetter: "/data/Certificates/IndiWebPros_Offer_Letter.pdf",
  },
  {
    role: "AWS AI-Powered Cloud Engineer",
    company: "AICTE – EduSkills Virtual Internship",
    duration: "April 2026 – June 2026",
    type: "Virtual",
    responsibilities: [
      "Selected for the 8-week AICTE – EduSkills Virtual Internship Program.",
      "Learned cloud fundamentals, AWS storage, compute, networking, and databases.",
      "Completed weekly assessments, project documentation, and assignments.",
      "Gained exposure to AWS security, serverless computing, machine learning, and generative AI.",
    ],
    skills: [
      "AWS", "Cloud Computing", "Amazon S3", "EC2", "VPC", "RDS", "IAM", "AWS Lambda", "Machine Learning", "Generative AI",],
    offerLetter: "/data/Certificates/AWS AI-Powered Cloud Engineer_offer_letter.pdf",
    certificate: "/data/Certificates/AI-Powered Cloud Engineer Virtual Internship.pdf",
  },
  {
    role: "Web Development Intern",
    company: "Sysslan IT Solutions",
    duration: "March 2026 – May 2026",
    type: "Virtual",
    responsibilities: [
      "Selected as Web Development Intern for real-world project development.",
      "Worked on research, documentation, and development strategies.",
      "Contributed to implementation of web features and modules.",
      "Collaborated in a professional team environment.",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Web Development", "Team Collaboration"],
    offerLetter: "/data/Certificates/Offer_Letter_Sysslan_IT_Solutions.jpg",
  },
  {
    role: "Python Full Stack Developer",
    company: "AICTE – EduSkills Virtual Internship",
    duration: "January 2026 – March 2026",
    type: "Virtual",
    responsibilities: [
      "Developed full stack web applications using Python Flask and MySQL.",
      "Handled backend logic, API integration, and database management.",
      "Worked on web portals, data handling, and deployment workflows.",
      "Gained experience in Django framework and RESTful APIs.",
    ],
    skills: ["Python", "Flask", "Django", "MySQL", "REST APIs", "Git"],
    certificate: "/data/Certificates/Python%20Fullstack%20Developer%20Virtual%20Internship.pdf",
    offerLetter: "/data/Certificates/AICTE_Offer_Letter.pdf",
  },
  {
    role: "Web Development Intern",
    company: "Oasis Technologies Pvt. Ltd. (CADPOINT)",
    duration: "May 2024 – June 2024",
    type: "On-site",
    responsibilities: [
      "Designed and developed responsive web pages using HTML, CSS, JavaScript.",
      "Learned to create modern UI and improve website performance.",
      "Built user-friendly layouts following professional standards.",
      "Gained experience in debugging and real-time project development.",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive UI", "Git"],
    certificate: "/data/Certificates/Internship%20Certificate.jpg",
  },
];

export const education = [
  {
    degree: "MCA (Master of Computer Applications)",
    institution: "SRM Institute of Science and Technology (Kattankulathur Campus)",
    location: "Chennai",
    year: "2025 – 2027",
    score: "CGPA Till 2nd Sem: 9.92",
    status: "current",
  },
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Guru Nanak College (Autonomous)",
    location: "Chennai",
    year: "2022 – 2025",
    score: "CGPA 7. 985",
    status: "completed",
    certificate: "/data/Certificates/consolidate.pdf",
  },
  {
    degree: "12th Standard (HSC)",
    institution: "SC Govt. Boys Hr. Sec. School",
    location: "Kalambur",
    year: "2022",
    score: "66.75%",
    status: "completed",
    certificate: "/data/Certificates/12th Mark Sheet.png",
  },
  {
    degree: "10th Standard (SSLC)",
    institution: "Sri Bhagavan Neminatha Hr. Sec. School",
    location: "Tirumalai",
    year: "2020",
    score: "83.2%",
    status: "completed",
    certificate: "/data/Certificates/10th Mark Sheet.png",
  },
];

export const certifications = [
  { name: "OpenAI & Generative AI", org: "SRM University", year: "2025", link: "/data/Certificates/Sara's Open AI and Gen Ai.pdf" },
  { name: "Full Stack Developer", org: "Oasis Technologies Pvt. Ltd.", year: "2024", link: "/data/Certificates/Certificate.jpg" },
  { name: "Microsoft Python", org: "Microsoft", year: "2025", link: "/data/Certificates/Microsoft Python.pdf" },
  { name: "Web Development with Python", org: "Microsoft", year: "2025", link: "/data/Certificates/Web development with python.jpg" },
  { name: "Advanced Python Development Techniques", org: "Microsoft", year: "2025", link: "/data/Certificates/Advanced Python Development Techniques.pdf" },
  { name: "Python Programming Fundamentals", org: "Microsoft", year: "2025", link: "/data/Certificates/Python Programming Fundamentals.jpg" },
  { name: "Data Analysis & Visualization with Python", org: "Microsoft", year: "2025", link: "/data/Certificates/Data analysis and visualization with python_page-0001.jpg" },
  { name: "Automation and Scripting with Python", org: "Microsoft", year: "2025", link: "/data/Certificates/Automation and Scripting with Python.pdf" },
  { name: "Connecting to MongoDB Database", org: "MongoDB", year: "2024", link: "/data/Certificates/Connecting to a MongoDB Database.pdf" },
  { name: "Data Mining Part I", org: "SRM University", year: "2025", link: "/data/Certificates/Data Mining Part I.pdf" },
];

export const conferences = [
  {
    title: "Certificate of Presentation – CIMA 2026",
    date: "12 March 2026 – 13 March 2026",
    organization: "SRM Institute of Science and Technology & AIMST University, Malaysia",
    image: "/data/images/International Conference.jpg",
    points: [
      "Presented a paper titled AI Code Understanding Platform Using AST-Based Static Analysis.",
      "Participated in the Fourth International Conference on Computational Intelligence & Mathematical Applications (CIMA-26).",
      "Received a presentation certificate for academic research contribution.",
      "This achievement reflects my interest in AI, code analysis, and software research."
    ],
    links: [
      { label: "View Certificate", href: "/data/Certificates/CIMA_2026.jpg" },
      { label: "View Paper", href: "/data/Certificates/AI Code Understanding Platform conclusion..pdf" },
      { label: "View Presentation", href: "/data/Certificates/conference_Paper.pdf" }
    ]
  },
  {
    title: "AI & ML Seminar Participation",
    date: "30 January 2026",
    organization: "SRM Institute of Science and Technology",
    image: "/data/images/AI_ML.jpg",
    points: [
      "Participated in the seminar on AI & ML Applications in Adaptive Learning and Healthcare.",
      "Organized by the Department of Computer Applications, SRM Institute of Science and Technology.",
      "Gained knowledge in real-world AI and Machine Learning applications.",
      "Improved understanding of adaptive systems and healthcare technology."
    ],
    links: [
      { label: "View Certificate", href: "/data/Certificates/AI & ML Participation.png" }
    ]
  }
];
