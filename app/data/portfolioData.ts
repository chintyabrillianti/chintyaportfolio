export const personalData = {
  name: "Chintya Ayu Brillianti",
  shortName: "Chintya.",
  title: "FULL STACK DEVELOPER | AI ENGINEER",
  bio: "Saya merupakan lulusan S1 Teknik Informatika dengan pengalaman 1 tahun sebagai Full Stack Developer dalam pengembangan aplikasi web end-to-end, mulai dari perancangan, pengembangan, integrasi, hingga implementasi solusi digital. Saya juga mengembangkan kompetensi di bidang AI Engineering melalui pengembangan aplikasi berbasis AI, integrasi Large Language Model (LLM), pengolahan data, serta AI Agent.",
  education: {
    degree: "S1 Teknik Informatika",
    institution: "Universitas Pamulang",
    gpa: "3.76 / 4.00",
    year: "2026"
  },
  interests: [
    "Full Stack Developer",
    "AI Engineer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Software Engineer"
  ],
  socials: {
    email: "chintyabrillianti@gmail.com",
    linkedin: "https://www.linkedin.com/in/chintya-ayu-brillianti",
    github: "https://github.com/chintyabrillianti",
    instagram: "https://www.instagram.com/chintyabrilliant/"
  }
};

export const experiencesData = [
  {
    company: "Yayasan Al-Farisi Indonesia",
    position: "Full Stack Developer",
    period: "Januari 2026 – Agustus 2026",
    description: "Merancang, mengembangkan, maintenance, serta memonitorisasi sistem berbasis web dengan implementasi algoritma klasifikasi sesuai kebutuhan user."
  },
  {
    company: "PT. Brianov Egatara Nirbana Estu",
    position: "Full Stack Developer",
    period: "Maret 2025 – Juni 2025",
    description: "Mengembangkan aplikasi web berbasis Full Stack, mengintegrasikan REST API, dan optimalisasi sistem."
  }
];

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  liveDemo?: string;
  github?: string;
  status: string;
  image: string;
};

export const projectsData: ProjectItem[] = [
  {
    id: "cydics",
    title: "CYDICS — Social Assistance Management System",
    subtitle: "Sistem Manajemen Yayasan dan Bantuan Sosial",
    description: "CYDICS untuk mempermudah proses pendaftaran, pengajuan bantuan, verifikasi penerima, proses donasi, transparansi donasi kepada warga dan donatur, serta dokumentasi berkas-berkas warga sesuai peraturan Yayasan Al-Farisi Indonesia.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveDemo: "https://cydics.ethiodeploy.app",
    github: "https://github.com/chintyabrillianti/cydics-web-application",
    status: "Completed",
    image: "/projects/cydics.jpg"
  },
  {
    id: "bene",
    title: "BENE — Corporate Website & Industrial Solutions",
    subtitle: "Corporate Website & Industrial Solutions",
    description: "BENE sebagai media pemasaran digital untuk memperluas jangkauan perusahaan, meningkatkan visibilitas, mempermudah perusahaan dalam reach out calon mitra bisnis, serta memberi akses informasi layanan yang mudah untuk klien.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "REST API"],
    liveDemo: "https://brianovegatara.netlify.app/",
    github: "https://github.com/chintyabrillianti/tube-profile",
    status: "Completed",
    image: "/projects/Bene.jpg"
  },
  {
    id: "picai",
    title: "PICai — Property Intelligence Copilot AI",
    subtitle: "Aplikasi Property Intelligence Berbasis AI untuk Data Sewa HDB Singapura",
    description: "PICai adalah aplikasi property intelligence berbasis AI yang dirancang untuk membantu pengguna menjelajahi, melakukan filtering, membandingkan, dan menganalisis data historis sewa HDB Singapura melalui query bahasa alami. Aplikasi ini menggabungkan query parsing berbasis AI, filtering database terstruktur, recommendation scoring, pencarian percakapan (conversational search), perbandingan properti, serta ringkasan listing berbasis AI untuk menghadirkan pengalaman eksplorasi data sewa yang lebih cerdas dan interaktif.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Pandas", "Groq API", "Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    status: "Completed",
    image: "/projects/picai.jpg"
  },
  {
    id: "leekuanyewai",
    title: "LeeKuanYewAI — Historical AI Assistant",
    subtitle: "AI Engineering / Retrieval-Augmented Generation (RAG)",
    description:
      "Chatbot historis berbasis AI yang terinspirasi dari Lee Kuan Yew, dirancang untuk menjawab pertanyaan menggunakan materi sejarah berbasis sumber melalui Retrieval-Augmented Generation (RAG). Ini merupakan simulasi historis berbasis AI, bukan Lee Kuan Yew maupun representasi resmi pandangannya.",
    technologies: [
      "Python 3.13",
      "Google Gemini API (google-genai)",
      "Gemini Embedding (gemini-embedding-001)",
      "ChromaDB",
      "FastAPI",
      "Streamlit",
      "PyMuPDF",
      "BeautifulSoup4",
      "Requests",
      "RAGAS and custom evaluation",
    ],
    github: "https://github.com/chintyabrillianti/LeeKuanYewAI",
    status: "Completed",
    image: "/projects/leekuanyewai-main.png",
  }
];
