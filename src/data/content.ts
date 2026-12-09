// Semua konten website ada di file ini. Ubah teks di sini, komponen otomatis mengikuti.
// Media: letakkan file di /public/img (gambar) atau /public/docs (PDF) lalu isi `media`.

export type Media = { src: string; type: "image" | "pdf"; label: string };

export const profile = {
  name: "Jovan Kirsten Anggata",
  role: "Full-Stack Web Developer",
  location: "Semarang, Indonesia",
  email: "jovananggata0@gmail.com",
  phone: "+62 856 4081 2345",
  whatsapp: "https://wa.me/6285640812345",
  linkedin: "https://www.linkedin.com/in/jovan-kirsten-anggata/",
  github: "https://github.com/Esotis",
  instagram: "https://www.instagram.com/jovananggata/",
  cv: "/docs/Jovan_Kirsten_Anggata_CV.pdf",
  photo: "/img/profile.webp",
  summary:
    "Top Graduate in Information Systems (GPA 3.93/4.00) who builds full-stack web apps, AI chatbots and cloud contact-center systems, and leads cross-functional teams to ship them.",
  typing: ["Jovan 🖐", "Full-Stack Web Developer", "AI Automation Builder"],
  about: [
    "I graduated top of my cohort in Information Systems at Universitas Stikubank, and I have been teaching myself web development since April 2022. Since then I have built 15+ projects, from static sites to full-stack applications.",
    "In 2026 I was one of 2,800+ scholarship grantees (from 60,000+ applicants) in the DBS Foundation Coding Camp, where I led a six-person team to ship SkinSense, an AI skin condition detection platform. I also lead teams and run operations: Best Group at MSIB Batch 7 as a Genesys Cloud administrator, and day-of operations for a national mathematics olympiad.",
  ],
  facts: [
    { value: "3.93", label: "GPA, Top Graduate in Information Systems" },
    { value: "2,800+", label: "scholars selected from 60,000+ applicants (DBS Coding Camp)" },
    { value: "85%+", label: "accuracy on SkinSense's 15-class skin model" },
  ],
};

export type Job = {
  period: string;
  org: string;
  place: string;
  role: string;
  points: string[];
  tags?: string[];
  media?: Media[];
  links?: { label: string; url: string }[]; // tombol tautan di bawah deskripsi (mis. artikel jurnal)
  logo?: string; // contoh: "/img/logos/stikubank.webp" (file di public/img/logos)
};

export const work: Job[] = [
  {
    period: "Sep 2025 – Oct 2026",
    org: "Mathlete’s Olympiad Team",
    place: "Semarang",
    role: "Event Operations Committee Member",
    points: [
      "Coordinated day-of operations for a national mathematics olympiad (elementary to junior high), minimizing delays.",
      "Primary point of contact for hundreds of participants, from registration to result announcement.",
      "Designed examination room layouts and virtual competition structures for a conducive testing environment.",
      "Processed and validated final scoring data so winners were determined transparently and accurately.",
    ],
    tags: ["Operations", "Event planning", "Data validation"],
    media: [
      { src: "/img/cert/mathlete.webp", type: "image", label: "Mathlete's Olympiad - Certificate of Recognition" }
    ]
  },
  {
    period: "Feb 2026 – Jul 2026",
    org: "Coding Camp powered by DBS Foundation",
    place: "Remote",
    role: "Full-Stack Web Developer Scholar & Capstone Team Leader",
    points: [
      "Selected as 1 of 2,800+ scholarship grantees from over 60,000 applicants.",
      "Completed the curriculum: React.js, Next.js, Redux, Node.js, Express.js, REST API design, AWS Cloud fundamentals, automated testing and CI/CD with GitHub Actions.",
      "Led a cross-functional team of full-stack developers, data scientists and AI engineers to ship SkinSense (see Projects).",
      "Built REST APIs in TypeScript and integrated Firebase, Cloudinary and a Streamlit analytics dashboard.",
    ],
    tags: ["React", "Next.js", "Node.js", "TypeScript", "CI/CD"],
    media: [{ src: "/docs/dbs-coding-camp.pdf", type: "pdf", label: "Coding Camp 2026 - Certificate of Completion" }],
  },
  {
    period: "Sep 2024 – Jan 2025",
    org: "PT Solusi Tiga Selaras (MSIB Batch 7)",
    place: "Remote",
    role: "Junior Genesys Cloud Administrator & Project Team Leader",
    points: [
      "Led a 5-member team to design and deploy an enterprise-scale TransJakarta call center on Genesys Cloud: bilingual IVR flows, routing, data tables and in-queue callback.",
      "Independently built a healthcare call center using bot flow.",
      "Configured inbound and outbound systems (contact list filters, automated campaigns, web chat) and managed cloud resources, users and permissions.",
      "Awarded “Best Group” among all program cohorts.",
    ],
    tags: ["Genesys Cloud", "IVR", "Bot flow", "Team lead"],
    media: [
      { src: "/img/cert/genesys-msib.webp", type: "image", label: "MSIB Genesys Cloud Certificate" },
      { src: "/img/cert/genesys-best-group.webp", type: "image", label: "Best Group Award" },
    ],
  },
  {
    period: "Aug 2024 – Sep 2024",
    org: "SMP Putra Nusantara Bangetayu Wetan (PKL)",
    place: "Semarang",
    role: "Teaching & Operations Intern",
    points: [
      "Supported daily school operations: classroom assistance, CBT exam supervision and Independence Day events.",
      "Delivered AI literacy training to teachers and staff.",
      "Digitized school records into Google Drive and Spreadsheets.",
      "Designed promotional materials in Canva and built a school profile website for information access and online enrollment.",
    ],
    tags: ["Training", "Google Workspace", "Canva", "Web"],
  },
];

export const community: Job[] = [
  {
    period: "Nov 2025 – Present",
    org: "Church Youth Ministry",
    place: "Semarang",
    role: "Division 1 Committee Member",
    points: [
      "Plan and run weekly youth fellowship programs and special events, from themes and speakers to post-event evaluation.",
      "Direct weekly service preparation and build onboarding and mentorship for new volunteers.",
      "Oversee inventory, maintenance and technical resources, and act as liaison to church administration.",
      "Write monthly performance reports on multimedia operations for leadership review.",
    ],
  },
  {
    period: "Jul 2025 – Aug 2025",
    org: "KKN Tematik (Community Service Program), Jatirejo Village",
    place: "Semarang",
    role: "Program Committee Member (Digital Marketing & Event Coordination)",
    points: [
      "Trained residents to sell home-based products online, extending their market beyond the village.",
      "Coordinated the village Independence Day carnival: costumes, documentation and competition logistics.",
      "Supported the Green Farm Field agricultural initiative, including production and marketing of livestock-based products.",
    ],
    media: [
      { src: "/img/kkn/carnival.webp", type: "image", label: "Independence Day Carnival" },
      { src: "/img/kkn/gff.webp", type: "image", label: "Green Fresh Farm" },
      { src: "/img/kkn/session.webp", type: "image", label: "Marketing Session" },
      { src: "/img/kkn/toga.webp", type: "image", label: "TOGA Plant" },
    ],
  },
];

export const education: Job[] = [
  {
    period: "Aug 2022 – Aug 2026",
    org: "Universitas Stikubank (UNISBANK)",
    place: "Semarang",
    role: "Bachelor of Science, Information Systems",
    points: [
      "GPA 3.93 / 4.00, Top Graduate of the Information Systems Program (Class of 2026).",
      "Undergraduate research: multi-agent Telegram chatbot with RAG, published as a journal article in Progresif: Jurnal Ilmiah Komputer (Vol. 22 No. 3, 2026).",
    ],
    links: [
      { label: "Read the journal article", url: "https://ojs.stmik-banjarbaru.ac.id/index.php/progresif/article/view/3952/2039" },
      { label: "DOI 10.35889/progresif.v22i3.3952", url: "https://doi.org/10.35889/progresif.v22i3.3952" },
    ],
    logo: "/img/logos/unisbank.webp"
  },
];

// Data ringkas untuk beranda. Data lengkap (overview, fitur, tantangan, galeri) ada di projectDetails.ts agar tidak ikut bundle beranda.
export type ProjectDetail = Pick<Project, "overview" | "chips" | "articles" | "apiDocs" | "highlights" | "features" | "challenges" | "images" | "repos">;
export type Project = {
  title: string;
  date: string;
  kind: "ai" | "web" | "app" | "cloud";
  desc: string;
  tech: string[];
  image?: string;
  live?: string;
  code?: string;
  highlights?: string[];
  features?: string[];
  challenges?: { title: string; text: string }[];
  imageFit?: "cover" | "contain"; // diagram: "contain" agar tampil utuh di kartu
  overview?: string[];
  chips?: string[];
  apiDocs?: { title: string; text: string; label: string; url: string; stats?: string[] }; // kotak sorotan dokumentasi API di halaman detail
  articles?: { label: string; url: string }[]; // artikel/publikasi terkait (ditampilkan sebagai chip di halaman detail)
  repos?: { label: string; url: string }[];
  images?: { src: string; alt: string; caption: string }[];
};

export const featured: Project[] = [
  {
    title: "SkinSense: AI-Based Skin Condition Detection",
    date: "2026",
    kind: "ai",
    desc: "Web platform for early skin condition detection. Users upload a skin photo and get an AI classification with an explanation, keep a detection history and discuss in a community forum. Results carry a disclaimer that they are not a medical diagnosis.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "Firebase", "Cloudinary", "Google Gemini", "FastAPI", "EfficientNet", "Streamlit", "Railway"],
    image: "/img/skinsense/detection.webp",
    code: "https://github.com/Project-SkinSense-Detection",
  },
  {
    title: "Multi-Agent Chatbot for Student Services",
    date: "2025 – 2026",
    kind: "ai",
    desc: "Telegram chatbot on n8n that answers repetitive student-service questions with source citations, from text or voice notes. A Main Agent Router hands off to four specialist workflows (Regulation & KIP, Scholarship, News & Blog, General), with a global error handler logging to Google Sheets.",
    tech: ["n8n", "Google Gemini", "RAG", "Supabase pgvector", "Hugging Face", "Google Custom Search", "Google Sheets", "Telegram"],
    image: "/img/chatbot/architecture.webp",
    imageFit: "contain",
    code: "https://github.com/Esotis/n8n-layanan-kemahasiswaan-universitas-stikubank",
  },
];

const gh = (r: string) => `https://github.com/Esotis/${r}`;

export const projects: Project[] = [
  { title: "Petshop Website", date: "Jun 2023", kind: "web", desc: "Responsive petshop storefront built from a Figma design.", tech: ["React", "Figma"], image: "/img/petshop.webp", live: "https://react-petshop-website.vercel.app/" },
  { title: "Discussion Forum", date: "Sep 2026", kind: "web", desc: "Submission Advanced React Dicoding Class.", tech: ["React", "Figma"], image: "/img/submission-forum-dicoding.webp", live: "https://submission-forum-diskusi-react-expe.vercel.app/" },
  { title: "Admin Dashboard (MERN)", date: "Feb 2023", kind: "app", desc: "Admin dashboard built on the MERN stack.", tech: ["MongoDB", "Express", "React", "Node.js"], image: "/img/admin-dashboard.webp", code: gh("Admin-Dashboard-2") },
  { title: "E-Commerce Website (MERN)", date: "Jan 2023", kind: "app", desc: "Full-stack online store on the MERN stack.", tech: ["MongoDB", "Express", "React", "Node.js"], image: "/img/ecommerce.webp", code: gh("ECommerce_Project-MERN") },
  { title: "Restaurant Website", date: "Dec 2022", kind: "web", desc: "Modern restaurant site built with TypeScript from a Figma design.", tech: ["React", "TypeScript", "Figma"], image: "/img/restaurant.webp", live: "https://modern-restaurant-typescript.vercel.app/" },
  { title: "Motion Portfolio (GSAP, Framer Motion)", date: "Dec 2022", kind: "web", desc: "A personalized web experience brought to life with thoughtful, fluid animations.", tech: ["React"], image: "/img/portfolio-3.webp", live: "https://react-main-portfolio.vercel.app/" },
  { title: "Note App", date: "Dec 2022", kind: "app", desc: "Note-taking app written in TypeScript.", tech: ["React", "TypeScript"], image: "/img/note-app.webp", live: "https://note-project-typescript.vercel.app/" },
  { title: "Hangman Game", date: "Dec 2022", kind: "web", desc: "Browser hangman game written in TypeScript.", tech: ["React", "TypeScript"], image: "/img/hangman.webp", live: "https://hangman-typescript-one.vercel.app/" },
  { title: "NextJs Portfolio", date: "Nov 2022", kind: "web", desc: "Portfolio site built with Next.js 13 and Tailwind CSS.", tech: ["Next.js", "Tailwind CSS"], image: "/img/next-portfolio.webp", live: "https://react-tailwind-nextjs13-portfolio.vercel.app/" },
  { title: "React Portfolio", date: "Nov 2022", kind: "web", desc: "Portfolio site built with React and Tailwind CSS from a Figma design.", tech: ["React", "Tailwind CSS", "Figma"], image: "/img/tailwind-portfolio.webp", live: "https://react-tailwind-portfolio-tau.vercel.app/" },
  { title: "Company Profile", date: "Nov 2025", kind: "web", desc: "Simple company profile website for farming sectors", tech: ["Next.js", "Tailwind CSS"], image: "/img/company-profile-xyz.webp", live: "https://company-profile-xyz.vercel.app/" },
  { title: "Gym Website", date: "Nov 2022", kind: "web", desc: "Responsive gym landing page built from a Figma design.", tech: ["React", "Figma"], image: "/img/gym.webp", live: "https://react-gym-website-mu.vercel.app/" },
  { title: "Travel Website (React)", date: "Oct 2022", kind: "web", desc: "Travel website rebuilt in React.", tech: ["React"], image: "/img/react-travel.webp", live: "https://react-travel-website-bice.vercel.app/" },
  { title: "Contact App (MongoDB Atlas)", date: "Oct 2022", kind: "app", desc: "Contact manager backed by MongoDB Atlas.", tech: ["Node.js", "Express", "MongoDB"], image: "/img/mongo-contact.webp", code: gh("MongoDB-ContactAPP") },
  { title: "Contact App (MySQL)", date: "Oct 2022", kind: "app", desc: "Contact manager backed by a MySQL database.", tech: ["Node.js", "Express", "MySQL"], image: "/img/sql-contact.webp", code: gh("MySQL-Contact-App-Copy") },
  { title: "Contact App (Express)", date: "Sep 2022", kind: "app", desc: "Contact manager served by an Express server.", tech: ["Node.js", "Express"], image: "/img/express-contact.webp", code: gh("Express-Contact-App") },
  { title: "Movie API Website", date: "Aug 2022", kind: "web", desc: "Movie browser that fetches data from a public movie API.", tech: ["JavaScript", "REST API"], image: "/img/movie-api.webp", code: gh("Latihan-Public-API-Movie") },
  { title: "Travel and Tour Website", date: "Aug 2022", kind: "web", desc: "First responsive travel landing page, built from a Figma design.", tech: ["HTML", "CSS", "JavaScript"], image: "/img/travel-tour.webp", live: "https://travel-and-tour-website-kappa.vercel.app/" },
  { title: "Healthcare Call Center", date: "Nov 2024", kind: "cloud", desc: "Healthcare call center built independently on Genesys Cloud using bot flow.", tech: ["Genesys Cloud", "Bot flow"], code: gh("Genesys-HealthCare_Call_Center") },
  { title: "TransJakarta Call Center", date: "Sep 2024 – Jan 2025", kind: "cloud", desc: "Enterprise-scale call center with bilingual IVR, routing, data tables and in-queue callback, built by a 5-member team (Best Group, MSIB Batch 7).", tech: ["Genesys Cloud", "IVR", "Routing"], code: gh("Genesys-Trans_Jakarta_Call_Center") },
  { title: "Web Messenger with Bot", date: "Nov 2024", kind: "cloud", desc: "Web messaging channel connected to a bot flow on Genesys Cloud.", tech: ["Genesys Cloud", "Web messaging", "Bot flow"], code: gh("Genesys-Web-Messaging-with-Bot") },
];

export const skills = [
  { group: "Frontend", items: ["React.js", "Next.js", "Redux", "TypeScript", "Tailwind CSS", "Vite", "React Router", "Framer Motion", "GSAP", "Three.js", "Material UI", "Bootstrap", "Styled Components", "Axios"] },
  { group: "Backend & Data", items: ["Node.js", "Express.js", "RESTful API design", "WebSocket", "RabbitMQ", "JWT", "MySQL", "MongoDB", "Mongoose", "Firebase", "Supabase (pgvector)", "Stripe"] },
  { group: "AI & Automation", items: ["n8n", "AI agents & RAG", "Google Gemini", "Streamlit", "Python"] },
  { group: "Cloud, DevOps & Testing", items: ["AWS cloud basics", "Git & GitHub Actions (CI/CD)", "Vercel", "Railway", "Genesys Cloud", "Cypress", "Vitest", "Testing Library"] },
  { group: "Other languages & tools", items: ["Java", "Tableau", "Microsoft Office", "Google Workspace", "Canva"] },
  { group: "Core competencies", items: ["Project management", "Cross-functional team leadership", "Operations management", "Digital marketing", "Public speaking & training", "Event planning", "Data analysis"] },
];

export const services = [
  { title: "Full-stack web development", text: "End-to-end web apps: React or Next.js front ends, Node and Express REST APIs, MySQL, MongoDB or Firebase, deployed with CI/CD.", tags: ["React", "Next.js", "Node.js", "TypeScript"] },
  { title: "AI chatbots & automation", text: "Multi-agent chatbots with retrieval-augmented generation, built on n8n, Gemini and a Supabase vector store, with source citations.", tags: ["n8n", "RAG", "Gemini", "Supabase"] },
  { title: "Contact-center setup", text: "Genesys Cloud inbound and outbound systems: IVR flows, routing, callback, campaigns, web chat, bot flows, users and permissions.", tags: ["Genesys Cloud", "IVR", "Bot flow"] },
  { title: "Project coordination & training", text: "Leading mixed teams to deliver on plan, running events and operations, and training people in AI literacy and online selling.", tags: ["Team lead", "Operations", "Training"] },
];

export type Recognition = { kind: "Achievement" | "Certification"; title: string; issuer: string; date?: string; desc: string; media?: Media };

// contoh jika ingin lihat pdf dan ada tombol download -> media: { src: "/docs/Jovan_Kirsten_Anggata_CV.pdf", type: "pdf", label: "Sample PDF preview" } }

export const recognition: Recognition[] = [
  { kind: "Achievement", title: "Top Graduate, Information Systems", issuer: "Universitas Stikubank", date: "Oct 2026", desc: "Graduated with a cumulative GPA of 3.93/4.00, ranked top of the cohort.", media: { src: "/img/cert/top-graduate.webp", type: "image", label: "Top Graduate - Universitas Stikubank" } },
  { kind: "Achievement", title: "DBS Foundation Coding Camp Scholarship", issuer: "DBS Foundation, Indonesia", date: "Feb 2026", desc: "Selected as 1 of 2,800+ grantees from over 60,000 applicants nationwide.", media: { src: "/docs/dbs-coding-camp.pdf", type: "pdf", label: "Coding Camp 2026 powered by DBS Foundation - FullStack Web Path - Certificate of Completion" } },
  { kind: "Achievement", title: "“Best Group” Award, MSIB Batch 7", issuer: "PT Solusi Tiga Selaras", date: "Jan 2025", desc: "Recognized for outstanding project execution among all program cohorts; led a 5-member team.", media: { src: "/img/cert/genesys-best-group.webp", type: "image", label: "Best Group award" } },
  { kind: "Certification", title: "Genesys Cloud, MSIB Batch 7", issuer: "PT Solusi Tiga Selaras", date: "Sep 2024 – Jan 2025", desc: "Completion certificate for the Junior Genesys Cloud Administrator internship.", media: { src: "/img/cert/genesys-msib.webp", type: "image", label: "MSIB Genesys Cloud certificate" } },
  { kind: "Certification", title: "EnglishScore Core Skills", issuer: "EnglishScore", date: "Aug 2026", desc: "CEFR B2 (Upper Intermediate), score 499/600, roughly IELTS 6.5 – 7.0.", media: { src: "/img/cert/englishscore.webp", type: "image", label: "EnglishScore Core Skills - CEFR B2" } },
  { kind: "Certification", title: "Project & Product Management, Batch 6", issuer: "MySkill", date: "Mar 2025 - May 2025", desc: "Certificate of Completion with Distinction predicate.", media: { src: "/docs/myskill-product.pdf", type: "pdf", label: "MySkil - Project & Product Management Batch 6 - Certificate of Completion" } },
  { kind: "Certification", title: "English & TOEFL Preparation Bootcamp, Batch 21", issuer: "MySkill", date: "Jun 2025 - Aug 2025", desc: "Certificate of Completion.", media: { src: "/docs/myskill-english.pdf", type: "pdf", label: "MySkil - English & TOEFL Preparation Batch 21 - Certificate of Completion" } },
];
