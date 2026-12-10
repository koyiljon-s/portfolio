/** Content for the portfolio, taken from Koyiljon's resume. */
export const CONTACT = {
  email: "build@koyiljon.com",
  github: "https://github.com/koyiljon-s",
  linkedin: "https://www.linkedin.com/in/koyiljon/",
  city: "Daejeon",
  location: "Daejeon, South Korea",
};

export type Project = {
  name: string;
  org?: string;
  dates: string;
  points: string[];
  tech: string[];
  url?: string;
};

// Oldest first. The stamps in components/portfolio/pixels.tsx follow this order.
export const PROJECTS: Project[] = [
  {
    name: "LLM Fine-Tuning",
    dates: "Jul 2025 to Aug 2025",
    points: [
      "Generated a 23K instruction dataset with the OpenAI API, following Stanford Alpaca's self-instruct method, and published it on Hugging Face.",
      "Fine-tuned Mistral-7B with QLoRA on a single 24 GB NVIDIA A10G (AWS g5.xlarge).",
    ],
    tech: ["PyTorch", "QLoRA", "OpenAI API", "Hugging Face", "AWS EC2"],
  },
  {
    name: "Kumush AI",
    org: "Bee Intelligence Global",
    dates: "Feb 2026 to Apr 2026",
    points: [
      "An AI-powered voice agent. Implemented LiveKit audio reactivity and waveform visualization, and redesigned the live call UI using MUI segmented controls.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "ElevenLabs"],
  },
  {
    name: "Orcyn",
    dates: "Oct 2026 to Dec 2026",
    points: [
      "A distributed prover network that splits one SP1 zero-knowledge proof across untrusted machines. 4 provers ran a 26.6M-cycle job 1.67× faster with 60% less memory per machine.",
      "Designed a fault-tolerant coordinator on Google Cloud with ~1s overhead, and a CLI for submitting jobs and tracking proofs live.",
    ],
    tech: ["Rust", "SP1", "PostgreSQL", "Docker", "GCP"],
  },
];

export const EXPERIENCE = {
  role: "Software Engineer",
  type: "Co-op internship",
  org: "Bee Intelligence Global",
  location: "Incheon, South Korea",
  dates: "Sep 2025 to Jun 2026",
  points: [
    "Migrated the frontend codebase from Next.js to Nuxt.js, improving performance and reducing response latency.",
    "Built an admin analytics dashboard with Next.js and Material UI, connected to the main database service to track activity for 4,500+ users.",
    "Developed a Telegram bot for a legal AI assistant with Payme and Click payment integration and automated phone number authentication.",
    "Redesigned the landing page to meet Google Cloud for Startups program requirements for credit approval.",
  ],
};

export const EDUCATION = {
  degree: "Bachelor of AI & Big Data",
  school: "Woosong University",
  location: "Daejeon, South Korea",
  dates: "Sep 2023 to Jun 2027",
};

export const CERTIFICATIONS = [
  { name: "Introduction to Kubernetes", from: "Linux Foundation", date: "Mar 2026" },
  { name: "Getting Started with AI on Jetson Nano", from: "NVIDIA", date: "Feb 2025" },
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "Go", "TypeScript", "JavaScript"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Database design (ERD, schema modeling)"] },
  { group: "Frameworks", items: ["FastAPI", "Next.js", "React", "Node.js", "Gin", "Tailwind CSS", "Material UI", "API integration"] },
  { group: "Infrastructure", items: ["AWS", "GCP", "Docker", "Cloudflare", "Linux", "CI/CD (GitHub Actions)"] },
];

// The dot pictures in components/portfolio/portfolio.tsx follow this order.
export const NUMBERS = [
  { value: "23K", label: "instructions generated to fine-tune Mistral-7B" },
  { value: "4,500+", label: "users tracked by the admin analytics dashboard" },
  { value: "60%", label: "less memory per machine on Orcyn" },
  { value: "1.67×", label: "faster proofs on Orcyn with 4 provers" },
];
