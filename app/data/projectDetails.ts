import { projectsData } from "./portfolioData";

export type ProjectPreviewSlide = {
  src: string;
  alt: string;
  caption: string;
};

type ProjectDetailContent = {
  category: string;
  overview: string;
  goal: string;
  challenge: string;
  solution: string;
  features: { title: string; description: string }[];
  contributions: string[];
  faqs: { question: string; answer: string }[];
  showFeaturesSection?: boolean;
  showContributionSection?: boolean;
  previewGallery?: ProjectPreviewSlide[];
};

const projectDetailContent = {
  cydics: {
    category: "Social Assistance Management System",
    overview:
      "CYDICS (Cinta Yatim Duafa Indonesian Communities) adalah aplikasi Yayasan Al-Farisi Indonesia untuk kelola proses bantuan sosial, donasi, dan pemilihan penerima berbasis data.",
    goal:
      "Memudahkan pengelolaan operasional bantuan sosial, meningkatkan transparansi, dan digitalisasi sistem pada Yayasan Al-Farisi Indonesia.",
    challenge:
      "Informasi warga, dokumen pengajuan, status verifikasi, donasi, dan program perlu dikelola dalam alur yang saling terhubung serta dapat diakses sesuai peran pengguna.",
    solution:
      "Membangun aplikasi multi-peran dengan alur pendaftaran dan pengajuan bantuan, pengumpulan dokumen, verifikasi, pelacakan status, pengelolaan donasi, serta dashboard dan laporan untuk administrasi.",
    showFeaturesSection: false,
    showContributionSection: false,
    features: [
      {
        title: "Dashboard sesuai peran",
        description:
          "Menyediakan area kerja untuk administrator, warga penerima, dan donatur dengan akses yang dibatasi berdasarkan peran.",
      },
      {
        title: "Pendaftaran dan pengajuan bantuan",
        description:
          "Warga dapat mengajukan bantuan, mengirim dokumen pendukung, dan memantau status pengajuan.",
      },
      {
        title: "Verifikasi pengajuan",
        description:
          "Administrator dapat meninjau pengajuan dan dokumen, lalu memperbarui status atau meminta perbaikan.",
      },
      {
        title: "Program dan kegiatan",
        description:
          "Administrator dapat mengelola informasi program bantuan dan kegiatan yayasan.",
      },
      {
        title: "Donasi dan pelaporan",
        description:
          "Mencatat donasi dan riwayatnya, serta menyediakan laporan untuk mendukung transparansi.",
      },
      {
        title: "Pengelolaan informasi website",
        description:
          "Administrator dapat memperbarui konten informasi yayasan yang ditampilkan pada website publik.",
      },
    ],
    contributions: [
      "Mengembangkan aplikasi multi-peran dengan arsitektur Laravel MVC.",
      "Membangun alur pengajuan bantuan dan kontrol akses berbasis peran.",
      "Mengintegrasikan fitur berbasis database untuk donasi, pelaporan, dan pengelolaan penerima bantuan.",
      "Mengimplementasikan klasifikasi kelayakan berbasis Decision Tree sebagai dukungan pengambilan keputusan administratif.",
    ],
    faqs: [
      {
        question: "Apa itu CYDICS?",
        answer:
          "CYDICS merupakan aplikasi milik Yayasan Al-Farisi Indonesia guna digitalisasi proses bantuan sosial, donasi, serta informasi penerima bantuan.",
      },
      {
        question: "Mengapa masyarakat perlu menggunakan CYDICS?",
        answer:
          "CYDICS memudahkan masyarakat dalam memperoleh informasi program bantuan, mengetahui persyaratan, melakukan pendaftaran atau pengajuan bantuan, serta memantau perkembangan pengajuan tanpa harus mengandalkan proses informasi secara manual dan berulang.",
      },
      {
        question: "Siapa saja yang dapat menggunakan CYDICS?",
        answer:
          "CYDICS dirancang untuk mendukung masyarakat atau warga yang berada di domisili Kabupaten Bogor untuk mengajukan bantuan. CYDICS juga menerima seluruh warga di seluruh kota di indonesia untuk menjadi donatur.",
      },
      {
        question: "Bagaimana cara mengajukan bantuan melalui CYDICS?",
        answer:
          "Masyarakat dapat melihat informasi program bantuan yang tersedia, melakukan pendaftaran lalu login sesuai ketentuan sistem, kemudian mengisi pengajuan dan melengkapi dokumen pendukung yang diperlukan.",
      },
      {
        question: "Bagaimana cara mengetahui apakah pengajuan bantuan diterima?",
        answer:
          "Pengguna dapat memantau status pengajuan melalui dashboard. Sistem klasifikasi otomatis akan memeriksa data anda, lalu Administrator akan melakukan pemeriksaan terhadap data dan dokumen yang dikirimkan sebelum memperbarui status pengajuan.",
      },
      {
        question: "Apakah semua orang yang mendaftar pasti mendapatkan bantuan?",
        answer:
          "Tidak. Pendaftaran tidak secara otomatis menjamin seseorang memperoleh bantuan. Pengajuan perlu melalui proses pemeriksaan dan verifikasi berdasarkan persyaratan serta kriteria program bantuan yang berlaku.",
      },
      {
        question: "Apakah CYDICS hanya digunakan untuk pengajuan bantuan?",
        answer:
          "Tidak hanya itu. CYDICS juga mendukung pengelolaan informasi program dan kegiatan yayasan, pencatatan donasi dan pemantauan untuk donatur dan admin, pelaporan, serta pengelolaan informasi penerima bantuan.",
      },
    ],
  },
  bene: {
    category: "Company Profile & Lead Generation Website",
    overview:
      "BENE adalah profil perusahaan PT Brianov Egatara Nirbana Estu, yaitu perusahaan jasa cleaning dan inspeksi tube / pipe. BENE mempermudah calon mitra bisnis, pengunjung, dan calon klien dalam mengenal perusahaan, layanan, dan kepercayaan.",
    goal:
      "Memperluas jangkauan pemasaran digital, meningkatkan visibilitas perusahaan, mempermudah calon mitra menemukan informasi layanan, dan menyediakan jalur untuk meminta estimasi pekerjaan.",
    challenge:
      "Calon klien membutuhkan informasi perusahaan dan layanan industri yang jelas, contoh proyek, serta cara untuk menghubungi penyedia layanan atau meminta estimasi.",
    solution:
      "Menyediakan website publik berisi profil, layanan, produk, portofolio proyek, kontak, integrasi WhatsApp, dan formulir estimasi; informasi profil serta proyek juga dapat dikelola melalui area admin.",
    showFeaturesSection: false,
    showContributionSection: false,
    features: [
      {
        title: "Home / landing page",
        description:
          "Memperkenalkan PT Brianov Egatara Nirbana Estu dan layanan pembersihan serta inspeksi tube atau pipe.",
      },
      {
        title: "About Us",
        description:
          "Menyajikan latar belakang, profil, visi, dan misi perusahaan.",
      },
      {
        title: "Services dan products",
        description:
          "Menampilkan informasi layanan dan produk yang ditawarkan perusahaan.",
      },
      {
        title: "Project portfolio",
        description:
          "Menampilkan portofolio proyek beserta halaman detail proyek.",
      },
      {
        title: "Permintaan estimasi",
        description:
          "Formulir estimasi meminta diameter dalam, panjang, kuantitas, dan jenis kontaminan tube atau pipe.",
      },
      {
        title: "Kontak dan WhatsApp",
        description:
          "Menyediakan informasi kontak dan integrasi WhatsApp untuk memudahkan calon klien menghubungi perusahaan.",
      },
      {
        title: "Pengelolaan konten admin",
        description:
          "Area admin mendukung pengelolaan profil perusahaan dan portofolio proyek, termasuk unggah dan validasi gambar proyek.",
      },
    ],
    contributions: [
      "Mengembangkan website profil perusahaan dan pengalaman pengguna full-stack.",
      "Membangun tampilan publik untuk informasi perusahaan, layanan, produk, dan portofolio proyek.",
      "Menghubungkan antarmuka dengan REST API untuk menyajikan data website.",
      "Mendukung alur permintaan estimasi dan akses kontak bagi calon klien.",
    ],
    faqs: [
      {
        question: "Apa itu BENE?",
        answer:
          "BENE adalah website profil perusahaan PT. Brianov Egatara Nirbana Estu, perusahaan kontraktor yang menyediakan layanan pembersihan dan inspeksi tube / pipe.",
      },
      {
        question: "Layanan apa saja yang ditawarkan BENE?",
        answer:
          "BENE menawarkan jasa pembersihan dan inspeksi tube / pipe. Pengunjung juga dapat mengajukan permintaan estimasi pekerjaan melalui formulir yang tersedia.",
      },
      {
        question: "Mengapa pembersihan tube dan pipe penting dilakukan?",
        answer:
          "Sesuai ketentuan yang berlaku di indonesia, semua industri harus tetap bekerja secara optimal, sehingga perusahaan mendukung kelancaran proses operasional dengan pemeriksaan dan pembersihan dari para profesional.",
      },
      {
        question: "Bagaimana cara mengetahui informasi layanan BENE?",
        answer:
          "Pengunjung dapat menelusuri website BENE secara langsung melalui halaman utama, bagian layanan.",
      },
      {
        question: "Apakah pengunjung dapat menghubungi BENE melalui website?",
        answer:
          "Ya. Website BENE menyediakan halaman dan informasi kontak resmi perusahaan serta integrasi WhatsApp untuk memudahkan komunikasi secara langsung.",
      },
      {
        question: "Siapa saja yang dapat menggunakan layanan BENE?",
        answer:
          "Layanan BENE ditujukan bagi perusahaan, calon klien, dan mitra bisnis yang membutuhkan jasa pembersihan maupun inspeksi tube dan pipe, atau yang sedang mencari informasi layanan serta estimasi pekerjaan terkait kebutuhan operasionalnya.",
      },
      {
        question: "Bagaimana cara mendapatkan informasi lebih lanjut mengenai layanan BENE?",
        answer:
          "Silahkan mengakses informasi kontak yang tersedia pada website BENE, menghubungi perusahaan secara langsung melalui tombol atau tautan WhatsApp yang terintegrasi.",
      },
    ],
  },
  picai: {
    category: "Aplikasi Property Intelligence Berbasis AI",
    overview:
      "PICai (Property Intelligence Copilot AI) adalah aplikasi property intelligence berbasis AI yang dirancang untuk membantu pengguna menjelajahi, melakukan filtering, membandingkan, dan menganalisis 215.469 data historis sewa HDB Singapura melalui query bahasa alami.",
    goal:
      "Menghadirkan pengalaman eksplorasi data sewa yang lebih cerdas dan interaktif dengan menggabungkan query parsing berbasis bahasa alami, filtering database terstruktur, recommendation scoring, pencarian percakapan, perbandingan properti, serta ringkasan listing berbasis AI.",
    challenge:
      "Menjelajahi 215.469 data historis sewa HDB Singapura menggunakan filter statis menyulitkan pengguna untuk menyampaikan kriteria sewa yang spesifik, mengajukan pertanyaan lanjutan secara kontekstual, membandingkan listing secara berdampingan, dan memahami pilihan hunian dengan cepat.",
    solution:
      "Membangun aplikasi full-stack dengan backend FastAPI, database PostgreSQL, pemrosesan data menggunakan SQLAlchemy dan Pandas, frontend Next.js berbasis TypeScript, serta integrasi Groq API menggunakan model openai/gpt-oss-20b untuk query parsing, pencarian percakapan, recommendation scoring, dan ringkasan listing—yang divalidasi melalui unit test backend dan frontend, evaluasi AI terstruktur, evaluasi ranking pencarian, serta pengujian keandalan API.",
    showFeaturesSection: false,
    showContributionSection: false,
    previewGallery: [
      {
        src: "/projects/picai.jpg",
        alt: "Tangkapan layar halaman utama PICai — Property Intelligence Copilot AI",
        caption: "Pratinjau halaman utama PICai",
      },
      {
        src: "/projects/picai-2.jpg",
        alt: "Tangkapan layar tampilan kedua PICai",
        caption: "Pratinjau PICai — Tampilan 2",
      },
      {
        src: "/projects/picai-3.jpg",
        alt: "Tangkapan layar tampilan ketiga PICai",
        caption: "Pratinjau PICai — Tampilan 3",
      },
      {
        src: "/projects/picai-4.jpg",
        alt: "Tangkapan layar tampilan keempat PICai",
        caption: "Pratinjau PICai — Tampilan 4",
      },
      {
        src: "/projects/picai-5.jpg",
        alt: "Tangkapan layar tampilan kelima PICai",
        caption: "Pratinjau PICai — Tampilan 5",
      },
    ],
    features: [
      {
        title: "Pencarian Properti dengan Bahasa Alami",
        description:
          "Memungkinkan pengguna menjelajahi data historis sewa HDB Singapura menggunakan query bahasa alami tanpa hanya bergantung pada formulir filter manual.",
      },
      {
        title: "AI Query Parsing",
        description:
          "Mengubah permintaan pencarian dalam bahasa alami melalui Groq API (openai/gpt-oss-20b) menjadi kriteria terstruktur agar query lebih akurat.",
      },
      {
        title: "Filtering Properti Terstruktur",
        description:
          "Menerapkan filtering database terstruktur pada PostgreSQL melalui SQLAlchemy di seluruh 215.469 data historis sewa HDB.",
      },
      {
        title: "Mesin Rekomendasi & Ranking",
        description:
          "Memberikan skor rekomendasi dan menyusun peringkat data sewa yang cocok agar pilihan properti paling relevan tampil lebih dulu.",
      },
      {
        title: "Pencarian Percakapan & Pertanyaan Lanjutan",
        description:
          "Mendukung query lanjutan secara kontekstual sehingga pengguna dapat mempersempit kriteria pencarian sewa secara bertahap.",
      },
      {
        title: "Perbandingan Properti",
        description:
          "Memungkinkan pengguna membandingkan beberapa data sewa HDB terpilih untuk mengevaluasi perbedaan antar pilihan.",
      },
      {
        title: "Ringkasan Listing Berbasis AI",
        description:
          "Menghasilkan ringkasan listing properti berbasis AI agar pengguna dapat memahami informasi utama unit sewa secara lebih cepat.",
      },
      {
        title: "Evaluasi Ranking Pencarian",
        description:
          "Mengevaluasi perilaku rekomendasi dan ranking pencarian untuk memverifikasi relevansi hasil di berbagai query.",
      },
      {
        title: "Pengujian & Evaluasi AI",
        description:
          "Mencakup unit test backend dan frontend, evaluasi AI terstruktur, evaluasi ranking pencarian, serta pengujian keandalan API.",
      },
    ],
    contributions: [
      "Membangun backend FastAPI dan REST API dengan PostgreSQL, SQLAlchemy, serta Pandas untuk mengelola 215.469 data historis sewa HDB Singapura.",
      "Mengintegrasikan Groq API dengan model openai/gpt-oss-20b untuk query parsing bahasa alami, pencarian percakapan kontekstual, recommendation scoring, dan ringkasan properti berbasis AI.",
      "Mengembangkan frontend interaktif menggunakan Next.js, React, TypeScript, dan Tailwind CSS untuk pencarian, filtering, perbandingan properti, serta ringkasan listing.",
      "Mengimplementasikan unit test backend dan frontend, evaluasi AI terstruktur, evaluasi ranking pencarian, serta pengujian keandalan API.",
    ],
    faqs: [
      {
        question: "Apa itu PICai?",
        answer:
          "PICai (Property Intelligence Copilot AI) adalah aplikasi property intelligence berbasis AI yang membantu pengguna menjelajahi, melakukan filtering, membandingkan, dan menganalisis data historis sewa HDB Singapura menggunakan query bahasa alami.",
      },
      {
        question: "Dataset apa yang dianalisis oleh PICai?",
        answer:
          "PICai mengolah dataset berisi 215.469 data historis sewa HDB Singapura yang disimpan di PostgreSQL dan diproses menggunakan SQLAlchemy serta Pandas.",
      },
      {
        question: "Bagaimana cara kerja pencarian properti dengan bahasa alami di PICai?",
        answer:
          "PICai memanfaatkan AI query parsing melalui Groq API (openai/gpt-oss-20b) untuk menerjemahkan query bahasa alami menjadi filter database terstruktur, lalu menggabungkan filtering PostgreSQL dengan recommendation scoring untuk menyusun peringkat listing sewa yang paling relevan.",
      },
      {
        question: "Fitur apa saja yang membantu pengguna membandingkan dan mengevaluasi listing?",
        answer:
          "Pengguna dapat menelusuri hasil rekomendasi berperingkat, membandingkan data properti secara langsung, serta membaca ringkasan listing properti berbasis AI agar proses evaluasi lebih cepat dan jelas.",
      },
      {
        question: "Apakah pengguna dapat mempersempit pencarian dengan pertanyaan lanjutan?",
        answer:
          "Ya. PICai mendukung pencarian percakapan kontekstual dan pertanyaan lanjutan (follow-up), sehingga pengguna dapat menyesuaikan atau mempersempit hasil eksplorasi sewa secara bertahap.",
      },
      {
        question: "Teknologi dan model AI apa yang digunakan pada PICai?",
        answer:
          "Backend dibangun menggunakan Python, FastAPI, PostgreSQL, SQLAlchemy, Pandas, dan REST API; frontend menggunakan Next.js, React, TypeScript, dan Tailwind CSS; sedangkan kapabilitas AI berjalan melalui Groq API dengan model openai/gpt-oss-20b.",
      },
      {
        question: "Bagaimana kualitas ranking pencarian dan keandalan AI diuji?",
        answer:
          "PICai dilengkapi dengan unit test pada sisi backend dan frontend, evaluasi AI terstruktur, evaluasi ranking pencarian, serta pengujian keandalan API.",
      },
    ],
  },
} satisfies Record<string, ProjectDetailContent>;

type ProjectId = keyof typeof projectDetailContent;

function isProjectId(id: string): id is ProjectId {
  return Object.hasOwn(projectDetailContent, id);
}

export function getProjectDetail(slug: string) {
  const project = projectsData.find((item) => item.id === slug);
  if (!project || !isProjectId(project.id)) return null;

  const detail: ProjectDetailContent = projectDetailContent[project.id];

  return {
    ...project,
    shortTitle: project.id.toUpperCase(),
    ...detail,
    showFeaturesSection: detail.showFeaturesSection ?? true,
    showContributionSection: detail.showContributionSection ?? true,
  };
}

export const projectSlugs = projectsData.map((project) => project.id);
