export const COURSES = [
  {
    id: "mern",
    title: "Full-Stack Web Development (MERN)",
    category: "Web Development",
    level: "Beginner to Intermediate",
    duration: "16 Weeks",
    price: "₹24,999",
    badge: "Popular",
    accent: "blue",
    shortDescription:
      "Build responsive web applications end-to-end using MongoDB, Express.js, React, and Node.js with a deployed capstone project.",
    format: "Live online classes, recordings, guided labs, and a capstone project.",
    prerequisites:
      "Basic computer literacy. Prior JavaScript knowledge is helpful but not mandatory.",
    curriculum: [
      "HTML, CSS, and JavaScript fundamentals",
      "Git, GitHub, and modern frontend workflows",
      "React components, state management, and routing",
      "Node.js, Express.js, and REST API design",
      "MongoDB, authentication, authorisation, and testing basics",
      "Deployment and final full-stack capstone project",
    ],
    outcomes:
      "Build responsive interfaces, design REST APIs, connect applications to databases, add authentication, and deploy a full-stack project.",
  },
  {
    id: "dsa-java",
    title: "DSA with Java",
    category: "Computer Science",
    level: "Beginner to Intermediate",
    duration: "12 Weeks",
    price: "₹14,999",
    badge: "Beginner Friendly",
    accent: "teal",
    shortDescription:
      "Strengthen problem-solving skills and master core data structures, algorithms, and complexity analysis in Java.",
    format: "Live online classes, recorded revision lessons, coding practice, and assessments.",
    prerequisites: "Basic computer literacy. No prior Java experience is required.",
    curriculum: [
      "Java syntax and object-oriented programming",
      "Arrays, strings, recursion, and time/space complexity",
      "Searching, sorting, linked lists, stacks, and queues",
      "Trees, binary search trees, heaps, and hashing",
      "Graphs, greedy algorithms, and dynamic programming",
      "Timed problem-solving practice and assessments",
    ],
    outcomes:
      "Select suitable data structures, analyse algorithm complexity, implement standard algorithms in Java, and solve structured problems.",
  },
  {
    id: "data-science-ml",
    title: "Data Science and Machine Learning",
    category: "Data & Analytics",
    level: "Intermediate",
    duration: "20 Weeks",
    price: "₹34,999",
    badge: "Comprehensive",
    accent: "indigo",
    shortDescription:
      "Learn to clean datasets, uncover insights, train predictive ML models, and communicate findings through applied projects.",
    format: "Live online classes, recorded lessons, notebooks, assignments, and applied projects.",
    prerequisites:
      "Basic Python programming and school-level mathematics. Introductory statistics is helpful.",
    curriculum: [
      "Python for data work with NumPy and Pandas",
      "Data cleaning, EDA, and data visualisation",
      "Probability, statistics, and feature engineering",
      "Regression, classification, and clustering models",
      "Model validation, performance metrics, and interpretation",
      "End-to-end applied machine learning project",
    ],
    outcomes:
      "Clean and analyse datasets, build baseline machine learning models, select evaluation metrics, and communicate findings clearly.",
  },
  {
    id: "genai-llm",
    title: "Generative AI and LLM Applications",
    category: "AI Engineering",
    level: "Intermediate",
    duration: "16 Weeks",
    price: "₹39,999",
    badge: "Flagship",
    accent: "sky",
    shortDescription:
      "Master LLM APIs, embeddings, vector databases, LangChain, tool calling, and RAG workflows to build real AI applications.",
    format: "Live online classes, recorded lessons, guided labs, and an application capstone.",
    prerequisites:
      "Python programming is recommended. Basic machine learning knowledge is helpful but not compulsory.",
    curriculum: [
      "Neural network foundations and transformer overview",
      "Tokenisation, embeddings, and prompt design",
      "LLM APIs, vector databases, loading, and chunking",
      "Retrieval-augmented generation (RAG) and evaluation",
      "LangChain fundamentals, tool calling, and intro AI agents",
      "Safety, responsible use, and final LLM application capstone",
    ],
    outcomes:
      "Build embedding-based search, implement RAG pipelines, connect LLMs to external tools, and evaluate application behaviour.",
  },
  {
    id: "cloud-devops",
    title: "Cloud and DevOps Foundations",
    category: "Cloud & Infra",
    level: "Beginner to Intermediate",
    duration: "10 Weeks",
    price: "₹19,999",
    badge: "Fast Track",
    accent: "emerald",
    shortDescription:
      "Understand Linux, networking, Docker containers, cloud storage, CI/CD pipelines, and application deployment fundamentals.",
    format: "Live online classes, recorded demonstrations, and practical labs.",
    prerequisites:
      "Basic command-line usage is helpful. Familiarity with programming or web development is recommended.",
    curriculum: [
      "Linux fundamentals, networking basics, and Git workflows",
      "Cloud computing concepts, virtual machines, and storage",
      "Docker, container images, and environment configuration",
      "CI/CD concepts and automated deployment workflows",
      "Application deployment, logging, and monitoring basics",
    ],
    outcomes:
      "Use common Linux commands, manage code with Git, containerise simple applications, and understand basic deployment pipelines.",
  },
];

export const INSTRUCTORS = [
  {
    name: "Aarav Sen",
    role: "Lead Software Instructor",
    experience: "8 years experience (fictional profile)",
    focus: "Java, Data Structures & Algorithms, Backend Development",
    initials: "AS",
    color: "bg-blue-600",
  },
  {
    name: "Meera Kapoor",
    role: "AI Program Instructor",
    experience: "6 years experience (fictional profile)",
    focus: "Python, Machine Learning, LLM Applications & RAG",
    initials: "MK",
    color: "bg-teal-600",
  },
  {
    name: "Rohan Das",
    role: "Career Mentor",
    experience: "7 years experience (fictional profile)",
    focus: "Resume Feedback, Interview Preparation & Career Planning",
    initials: "RD",
    color: "bg-indigo-600",
  },
];

export const TESTIMONIALS = [
  {
    name: "Ananya Chatterjee",
    role: "Sample Learner · Full-Stack MERN",
    quote:
      "The structured weekly modules and hands-on capstone helped me move past scattered tutorials and actually ship a full-stack application I can explain in interviews.",
    rating: 5,
    initials: "AC",
  },
  {
    name: "Vikram Nair",
    role: "Sample Learner · Generative AI & LLM",
    quote:
      "Building an end-to-end RAG project with vector search and evaluation made transformer and LLM concepts click far better than reading docs alone.",
    rating: 5,
    initials: "VN",
  },
  {
    name: "Priya Kulkarni",
    role: "Sample Learner · DSA with Java",
    quote:
      "Starting without prior Java experience felt intimidating at first, but the progressive exercises and mentor feedback kept me consistent every week.",
    rating: 5,
    initials: "PK",
  },
];

export const FAQS = [
  {
    question: "How do I enrol in an EduBridge course?",
    answer:
      "Review the course catalog, contact the admissions team if you need guidance, select an available batch, complete the registration form, and follow the payment instructions on your official invoice.",
  },
  {
    question: "Do I need a computer science degree to apply?",
    answer:
      "No. A computer science degree is not required. Courses are designed for students, recent graduates, and working professionals—just review the prerequisites listed for intermediate programs.",
  },
  {
    question: "Can I pay course fees in installments?",
    answer:
      "Eligible courses may offer a two-part installment plan: 60% before course access is activated and 40% within 30 calendar days of the course start date, subject to written approval.",
  },
  {
    question: "What is your refund and cancellation policy?",
    answer:
      "Full refunds are available at least 7 calendar days before the course start date if paid materials haven't been accessed. Partial refunds (80%, retaining 20%) apply within 7 days after start with no more than 2 live sessions attended.",
  },
  {
    question: "Are live classes recorded and how long do I keep access?",
    answer:
      "Where included in the course plan, recordings are normally uploaded within 24 to 48 hours after the session. Course materials typically remain accessible for six months after the scheduled end date.",
  },
  {
    question: "Does EduBridge guarantee a job or placement?",
    answer:
      "No. EduBridge offers career preparation, resume reviews, mock interviews, and placement assistance depending on your package, but does not guarantee employment, salary, or internships.",
  },
  {
    question: "Will I receive a certificate upon completion?",
    answer:
      "Learners who meet the completion requirements (normally at least 70% of required activities plus the mandatory capstone or final assessment) receive an EduBridge course completion certificate. It is not a university degree.",
  },
];

export const SUGGESTED_QUESTIONS = [
  "What courses do you offer?",
  "What are the course fees?",
  "What is your refund policy?",
  "Do you provide placement assistance?",
  "How can I contact EduBridge?",
];

export const CONTACT_INFO = {
  company: "EduBridge Learning Technologies Pvt. Ltd.",
  address:
    "5th Floor, Orion Business Centre, Sector V, Salt Lake, Kolkata, West Bengal 700091, India",
  generalEmail: "hello@edubridge.example",
  admissionsEmail: "admissions@edubridge.example",
  supportEmail: "support@edubridge.example",
  phone: "+91 33 4000 2180",
  website: "www.edubridge.example",
  hours: "Monday to Saturday, 9:30 AM to 6:30 PM IST (excluding public holidays)",
};
