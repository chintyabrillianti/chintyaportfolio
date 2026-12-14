export type Language = "id" | "en";

type ProjectLocalizedPreview = {
  src: string;
  alt: string;
  caption: string;
};

type ProjectLocalizedEntry = {
  disclaimer?: string;
  subtitle: string;
  description: string;
  category: string;
  overview: string;
  goal: string;
  challenge: string;
  solution: string;
  features: { title: string; description: string }[];
  contributions: string[];
  faqs: { question: string; answer: string }[];
  previewGallery?: ProjectLocalizedPreview[];
};

export type TranslationSchema = {
  navbar: {
    scrollProgressLabel: string;
    mainNavLabel: string;
    languageSwitcherLabel: string;
    pageLinks: {
      home: string;
      "tech-stack": string;
      projects: string;
      experience: string;
      education: string;
      certifications: string;
      contact: string;
    };
    legacyLinks: {
      home: string;
      about: string;
      project: string;
      contact: string;
    };
    theme: {
      toggle: string;
      enableLight: string;
      enableDark: string;
    };
    menu: {
      open: string;
      close: string;
    };
    backToTop: string;
  };
  hero: {
    eyebrow: string;
    bio: string;
    ctaProjects: string;
    ctaContact: string;
    award: {
      title: string;
      faculty: string;
      gpaLabel: string;
      ariaLabel: (gpa: string, year: string) => string;
    };
    findMe: string;
    openToWork: string;
  };
  techStack: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    description: string;
    marqueeAriaLabel: (count: number) => string;
    moreButton: string;
    modal: {
      eyebrow: string;
      title: string;
      description: (count: number) => string;
      closeAria: string;
      regionAria: string;
    };
  };
  projects: {
    eyebrow: string;
    heading: string;
    spiralLabel: string;
    listLabel: string;
    previewAlt: (name: string) => string;
    prevAria: string;
    nextAria: string;
    openDetailSr: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: {
      period: string;
      description: string;
    }[];
  };
  about: {
    eyebrow: string;
    beyondCode: string;
    majorTag: (year: string) => string;
    education: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      cardLabel: string;
      degree: string;
      classOf: (year: string) => string;
      completedStatus: string;
      awardLabel: string;
      awardTitle: string;
      faculty: string;
      gpaLabel: string;
      viewCertificate: string;
      viewCertificateAria: string;
      areasOfInterest: string;
    };
    technicalStackCarousel: {
      eyebrow: string;
      heading: string;
      carouselAria: (count: number) => string;
      activeCardSuffix: string;
      inactiveCardSuffix: string;
      skillsCount: (count: number) => string;
      prevCategoryAria: string;
      nextCategoryAria: string;
    };
  };
  certificates: {
    eyebrow: string;
    heading: string;
    carouselAria: string;
    badgeCertification: string;
    badgeTraining: string;
    previewButton: string;
    openNewTabAria: (name: string) => string;
    downloadAria: (name: string) => string;
    unavailableLabel: string;
    prevAria: string;
    nextAria: string;
    dialog: {
      openPdf: string;
      closeAria: string;
      errorText: string;
      openCertificate: string;
      iframeTitle: (name: string) => string;
    };
  };
  contact: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    actions: {
      sendEmail: string;
      connect: string;
      follow: string;
    };
  };
  footer: {
    rightsReserved: string;
  };
  projectDetail: {
    backToProjects: string;
    navLabel: string;
    navItems: {
      overview: string;
      preview: string;
      features: string;
      technology: string;
      contribution: string;
      faq: string;
    };
    overviewEyebrow: string;
    overviewTitle: (shortTitle: string) => string;
    goalTitle: string;
    challengeTitle: string;
    solutionTitle: string;
    previewEyebrow: string;
    previewTitle: string;
    previewCaption: (shortTitle: string) => string;
    previewAlt: (shortTitle: string) => string;
    featuresEyebrow: string;
    featuresTitle: string;
    techEyebrow: string;
    techTitle: string;
    contributionEyebrow: string;
    contributionTitle: string;
    faqEyebrow: string;
    faqTitle: string;
    liveDemo: string;
    otherProjectsNavLabel: string;
    previousProject: string;
    nextProject: string;
    gallery: {
      roleDescription: string;
      galleryAria: (title: string) => string;
      prevAria: string;
      nextAria: string;
      counterAria: (current: number, total: number) => string;
      selectAria: (title: string) => string;
      thumbnailAria: (index: number, caption: string) => string;
    };
    projects: Record<
      "cydics" | "bene" | "picai" | "leekuanyewai",
      ProjectLocalizedEntry
    >;
  };
};

export const translations: Record<Language, TranslationSchema> = {
  id: {
    navbar: {
      scrollProgressLabel: "Progress scroll",
      mainNavLabel: "Navigasi utama",
      languageSwitcherLabel: "Pilih bahasa",
      pageLinks: {
        home: "Beranda",
        "tech-stack": "Keahlian",
        projects: "Proyek",
        experience: "Pengalaman",
        education: "Pendidikan",
        certifications: "Sertifikat",
        contact: "Kontak",
      },
      legacyLinks: {
        home: "Beranda",
        about: "Tentang",
        project: "Proyek",
        contact: "Kontak",
      },
      theme: {
        toggle: "Ganti tema",
        enableLight: "Aktifkan Light Mode",
        enableDark: "Aktifkan Dark Mode",
      },
      menu: {
        open: "Buka menu",
        close: "Tutup menu",
      },
      backToTop: "Kembali ke atas",
    },
    hero: {
      eyebrow: "Portofolio · 2026",
      bio: "Saya merupakan lulusan S1 Teknik Informatika dengan pengalaman 1 tahun sebagai Full Stack Developer dalam pengembangan aplikasi web end-to-end, mulai dari perancangan, pengembangan, integrasi, hingga implementasi solusi digital. Saya juga mengembangkan kompetensi di bidang AI Engineering melalui pengembangan aplikasi berbasis AI, integrasi Large Language Model (LLM), pengolahan data, serta AI Agent.",
      ctaProjects: "Projek Saya",
      ctaContact: "Kontak",
      award: {
        title: "Lulusan Terbaik",
        faculty: "Fakultas Ilmu Komputer",
        gpaLabel: "IPK",
        ariaLabel: (gpa, year) =>
          `Pencapaian akademik: Lulusan Terbaik, Fakultas Ilmu Komputer, Universitas Pamulang, IPK ${gpa}, ${year}`,
      },
      findMe: "Temukan saya",
      openToWork: "Siap Bekerja",
    },
    techStack: {
      eyebrow: "TEKNOLOGI YANG DIGUNAKAN",
      headingPrefix: "Tech",
      headingAccent: "Stack",
      description: "Teknologi Full Stack Development & AI Engineering.",
      marqueeAriaLabel: (count) => `Daftar teknologi, ${count} teknologi`,
      moreButton: "Selengkapnya",
      modal: {
        eyebrow: "TEKNOLOGI & PERANGKAT",
        title: "Keahlian Teknis & Tools",
        description: (count) =>
          `${count} teknologi dan tools dari proyek serta data portofolio.`,
        closeAria: "Tutup daftar keahlian",
        regionAria: "Daftar teknologi dan tools",
      },
    },
    projects: {
      eyebrow: "Karya pilihan",
      heading: "Proyek Unggulan",
      spiralLabel: "SPIRAL",
      listLabel: "DAFTAR",
      previewAlt: (name) => `Pratinjau proyek ${name}`,
      prevAria: "Proyek sebelumnya",
      nextAria: "Proyek berikutnya",
      openDetailSr: "Buka detail proyek",
    },
    experience: {
      eyebrow: "Jejak karier",
      heading: "Pengalaman Kerja",
      items: [
        {
          period: "Januari 2026 – Agustus 2026",
          description:
            "Merancang, mengembangkan, maintenance, serta memonitorisasi sistem berbasis web dengan implementasi algoritma klasifikasi sesuai kebutuhan user.",
        },
        {
          period: "Maret 2025 – Juni 2025",
          description:
            "Mengembangkan aplikasi web berbasis Full Stack, mengintegrasikan REST API, dan optimalisasi sistem.",
        },
      ],
    },
    about: {
      eyebrow: "Tentang Saya",
      beyondCode: "MELAMPAUI KODE.",
      majorTag: (year) => `${year} · Teknik Informatika`,
      education: {
        eyebrow: "Pendidikan & pencapaian",
        heading: "Pendidikan",
        subtitle: "Pendidikan dan penghargaan kecil-kecilan dulu",
        cardLabel: "Pendidikan",
        degree: "S1 Teknik Informatika",
        classOf: (year) => `Angkatan ${year}`,
        completedStatus: "Lulus / Selesai",
        awardLabel: "Penghargaan Akademik",
        awardTitle: "Lulusan Terbaik",
        faculty: "Fakultas Ilmu Komputer",
        gpaLabel: "IPK",
        viewCertificate: "Lihat Sertifikat",
        viewCertificateAria:
          "Lihat sertifikat penghargaan Lulusan Terbaik dalam tab baru",
        areasOfInterest: "Bidang Minat",
      },
      technicalStackCarousel: {
        eyebrow: "Teknologi",
        heading: "Keahlian Teknis & Tools",
        carouselAria: (count) =>
          `Carousel ${count} kategori keahlian teknis`,
        activeCardSuffix: ", kartu aktif",
        inactiveCardSuffix: ", jadikan kartu aktif",
        skillsCount: (count) => `${count} keahlian`,
        prevCategoryAria: "Kategori sebelumnya",
        nextCategoryAria: "Kategori berikutnya",
      },
    },
    certificates: {
      eyebrow: "Sertifikat & pelatihan",
      heading: "Sertifikat & Pelatihan",
      carouselAria: "Carousel sertifikat dan pelatihan",
      badgeCertification: "SERTIFIKASI",
      badgeTraining: "PELATIHAN",
      previewButton: "Pratinjau",
      openNewTabAria: (name) => `Buka sertifikat ${name} di tab baru`,
      downloadAria: (name) => `Unduh sertifikat ${name}`,
      unavailableLabel: "Sertifikat belum tersedia",
      prevAria: "Sertifikat sebelumnya",
      nextAria: "Sertifikat berikutnya",
      dialog: {
        openPdf: "Buka PDF",
        closeAria: "Tutup preview sertifikat",
        errorText:
          "Preview PDF tidak dapat dimuat. Buka dokumen asli untuk melihat sertifikat.",
        openCertificate: "Buka sertifikat",
        iframeTitle: (name) => `Pratinjau ${name}`,
      },
    },
    contact: {
      eyebrow: "Sapa saya",
      headingLine1: "Mari ciptakan",
      headingLine2: "sesuatu yang bermakna.",
      description:
        "Cara menghubungi saya melalui platform sosial media dan email.",
      actions: {
        sendEmail: "Kirim Email",
        connect: "Terhubung",
        follow: "Ikuti",
      },
    },
    footer: {
      rightsReserved: "Seluruh hak cipta dilindungi.",
    },
    projectDetail: {
      backToProjects: "Kembali ke Daftar Proyek",
      navLabel: "Navigasi bagian proyek",
      navItems: {
        overview: "Gambaran",
        preview: "Pratinjau",
        features: "Fitur Utama",
        technology: "Teknologi",
        contribution: "Kontribusi",
        faq: "Pertanyaan Umum",
      },
      overviewEyebrow: "Gambaran Proyek",
      overviewTitle: (shortTitle) => `Tentang ${shortTitle}`,
      goalTitle: "Tujuan",
      challengeTitle: "Kebutuhan",
      solutionTitle: "Solusi",
      previewEyebrow: "Pratinjau Proyek",
      previewTitle: "Tampilan Utama",
      previewCaption: (shortTitle) => `Screenshot halaman utama ${shortTitle}`,
      previewAlt: (shortTitle) => `Screenshot halaman utama ${shortTitle}`,
      featuresEyebrow: "Fitur & Halaman",
      featuresTitle: "Modul dan halaman",
      techEyebrow: "Teknologi",
      techTitle: "Teknologi yang Digunakan",
      contributionEyebrow: "Kontribusi Saya",
      contributionTitle: "Peran dan kontribusi",
      faqEyebrow: "Pertanyaan Umum",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      liveDemo: "Live Demo",
      otherProjectsNavLabel: "Navigasi proyek lainnya",
      previousProject: "Proyek sebelumnya",
      nextProject: "Proyek berikutnya",
      gallery: {
        roleDescription: "karosel",
        galleryAria: (title) => `Galeri pratinjau ${title}`,
        prevAria: "Gambar sebelumnya",
        nextAria: "Gambar berikutnya",
        counterAria: (current, total) => `Gambar ${current} dari ${total}`,
        selectAria: (title) => `Pilih gambar pratinjau ${title}`,
        thumbnailAria: (index, caption) => `Lihat gambar ${index}: ${caption}`,
      },
      projects: {
        cydics: {
          subtitle: "Sistem Manajemen Yayasan dan Bantuan Sosial",
          description:
            "CYDICS untuk mempermudah proses pendaftaran, pengajuan bantuan, verifikasi penerima, proses donasi, transparansi donasi kepada warga dan donatur, serta dokumentasi berkas-berkas warga sesuai peraturan Yayasan Al-Farisi Indonesia.",
          category: "Social Assistance Management System",
          overview:
            "CYDICS (Cinta Yatim Duafa Indonesian Communities) adalah aplikasi Yayasan Al-Farisi Indonesia untuk kelola proses bantuan sosial, donasi, dan pemilihan penerima berbasis data.",
          goal:
            "Memudahkan pengelolaan operasional bantuan sosial, meningkatkan transparansi, dan digitalisasi sistem pada Yayasan Al-Farisi Indonesia.",
          challenge:
            "Informasi warga, dokumen pengajuan, status verifikasi, donasi, dan program perlu dikelola dalam alur yang saling terhubung serta dapat diakses sesuai peran pengguna.",
          solution:
            "Membangun aplikasi multi-peran dengan alur pendaftaran dan pengajuan bantuan, pengumpulan dokumen, verifikasi, pelacakan status, pengelolaan donasi, serta dashboard dan laporan untuk administrasi.",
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
          subtitle: "Corporate Website & Industrial Solutions",
          description:
            "BENE sebagai media pemasaran digital untuk memperluas jangkauan perusahaan, meningkatkan visibilitas, mempermudah perusahaan dalam reach out calon mitra bisnis, serta memberi akses informasi layanan yang mudah untuk klien.",
          category: "Company Profile & Lead Generation Website",
          overview:
            "BENE adalah profil perusahaan PT Brianov Egatara Nirbana Estu, yaitu perusahaan jasa cleaning dan inspeksi tube / pipe. BENE mempermudah calon mitra bisnis, pengunjung, dan calon klien dalam mengenal perusahaan, layanan, dan kepercayaan.",
          goal:
            "Memperluas jangkauan pemasaran digital, meningkatkan visibilitas perusahaan, mempermudah calon mitra menemukan informasi layanan, dan menyediakan jalur untuk meminta estimasi pekerjaan.",
          challenge:
            "Calon klien membutuhkan informasi perusahaan dan layanan industri yang jelas, contoh proyek, serta cara untuk menghubungi penyedia layanan atau meminta estimasi.",
          solution:
            "Menyediakan website publik berisi profil, layanan, produk, portofolio proyek, kontak, integrasi WhatsApp, dan formulir estimasi; informasi profil serta proyek juga dapat dikelola melalui area admin.",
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
              question:
                "Bagaimana cara mendapatkan informasi lebih lanjut mengenai layanan BENE?",
              answer:
                "Silahkan mengakses informasi kontak yang tersedia pada website BENE, menghubungi perusahaan secara langsung melalui tombol atau tautan WhatsApp yang terintegrasi.",
            },
          ],
        },
        picai: {
          subtitle:
            "Aplikasi Property Intelligence Berbasis AI untuk Data Sewa HDB Singapura",
          description:
            "PICai adalah aplikasi property intelligence berbasis AI yang dirancang untuk membantu pengguna menjelajahi, melakukan filtering, membandingkan, dan menganalisis data historis sewa HDB Singapura melalui query bahasa alami. Aplikasi ini menggabungkan query parsing berbasis AI, filtering database terstruktur, recommendation scoring, pencarian percakapan (conversational search), perbandingan properti, serta ringkasan listing berbasis AI untuk menghadirkan pengalaman eksplorasi data sewa yang lebih cerdas dan interaktif.",
          category: "Aplikasi Property Intelligence Berbasis AI",
          overview:
            "PICai (Property Intelligence Copilot AI) adalah aplikasi property intelligence berbasis AI yang dirancang untuk membantu pengguna menjelajahi, melakukan filtering, membandingkan, dan menganalisis 215.469 data historis sewa HDB Singapura melalui query bahasa alami.",
          goal:
            "Menghadirkan pengalaman eksplorasi data sewa yang lebih cerdas dan interaktif dengan menggabungkan query parsing berbasis bahasa alami, filtering database terstruktur, recommendation scoring, pencarian percakapan, perbandingan properti, serta ringkasan listing berbasis AI.",
          challenge:
            "Menjelajahi 215.469 data historis sewa HDB Singapura menggunakan filter statis menyulitkan pengguna untuk menyampaikan kriteria sewa yang spesifik, mengajukan pertanyaan lanjutan secara kontekstual, membandingkan listing secara berdampingan, dan memahami pilihan hunian dengan cepat.",
          solution:
            "Membangun aplikasi full-stack dengan backend FastAPI, database PostgreSQL, pemrosesan data menggunakan SQLAlchemy dan Pandas, frontend Next.js berbasis TypeScript, serta integrasi Groq API menggunakan model openai/gpt-oss-20b untuk query parsing, pencarian percakapan, recommendation scoring, dan ringkasan listing—yang divalidasi melalui unit test backend dan frontend, evaluasi AI terstruktur, evaluasi ranking pencarian, serta pengujian keandalan API.",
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
              question:
                "Bagaimana cara kerja pencarian properti dengan bahasa alami di PICai?",
              answer:
                "PICai memanfaatkan AI query parsing melalui Groq API (openai/gpt-oss-20b) untuk menerjemahkan query bahasa alami menjadi filter database terstruktur, lalu menggabungkan filtering PostgreSQL dengan recommendation scoring untuk menyusun peringkat listing sewa yang paling relevan.",
            },
            {
              question:
                "Fitur apa saja yang membantu pengguna membandingkan dan mengevaluasi listing?",
              answer:
                "Pengguna dapat menelusuri hasil rekomendasi berperingkat, membandingkan data properti secara langsung, serta membaca ringkasan listing properti berbasis AI agar proses evaluasi lebih cepat dan jelas.",
            },
            {
              question:
                "Apakah pengguna dapat mempersempit pencarian dengan pertanyaan lanjutan?",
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
        leekuanyewai: {
          subtitle: "AI Engineering / Retrieval-Augmented Generation (RAG)",
          description:
            "Chatbot historis berbasis AI yang terinspirasi dari Lee Kuan Yew, dirancang untuk menjawab pertanyaan menggunakan materi sejarah berbasis sumber melalui Retrieval-Augmented Generation (RAG). Ini merupakan simulasi historis berbasis AI, bukan Lee Kuan Yew maupun representasi resmi pandangannya.",
          category: "AI Engineering / Retrieval-Augmented Generation (RAG)",
          overview:
            "Chatbot historis berbasis AI yang terinspirasi dari Lee Kuan Yew, dirancang untuk menjawab pertanyaan menggunakan materi sejarah berbasis sumber melalui Retrieval-Augmented Generation (RAG).",
          disclaimer:
            "Catatan: Ini merupakan simulasi historis berbasis AI, bukan Lee Kuan Yew maupun representasi resmi dari pandangannya.",
          goal:
            "Menghadirkan tanya jawab berbasis materi sejarah yang terhubung langsung ke sumber menggunakan pencarian semantik, sitasi tingkat sumber dan paragraf, serta validasi bukti.",
          challenge:
            "Menjawab pertanyaan sejarah tanpa klaim yang tidak berdasar atau mengarang informasi membutuhkan mekanisme retrieval yang relevan, sitasi yang dapat diverifikasi, serta pengaman agar respons hanya dihasilkan ketika bukti pendukung valid.",
          solution:
            "Membangun sistem RAG dengan Python 3.13, backend FastAPI, dan antarmuka chatbot Streamlit yang menggabungkan ChromaDB, Gemini Embedding (gemini-embedding-001), dan Google Gemini API (google-genai), didukung ekstraksi dokumen dengan PyMuPDF, BeautifulSoup4, dan Requests, sitasi tingkat sumber dan paragraf, validasi bukti dengan pengaman fail-closed, serta evaluasi retrieval dan kualitas jawaban menggunakan RAGAS dan evaluasi kustom.",
          previewGallery: [
            {
              src: "/projects/leekuanyewai-main.png",
              alt: "Tangkapan layar antarmuka utama chatbot LeeKuanYewAI di Streamlit",
              caption:
                "Antarmuka utama Streamlit LeeKuanYewAI dengan pengaturan Top K dan maksimum konteks",
            },
            {
              src: "/projects/leekuanyewai-chat.png",
              alt: "Tangkapan layar proses pengambilan bukti historis pada chatbot LeeKuanYewAI",
              caption:
                "Alur tanya jawab saat mengambil bukti sejarah pendukung untuk pertanyaan pengguna",
            },
            {
              src: "/projects/leekuanyewai-chat-citations.png",
              alt: "Tangkapan layar jawaban LeeKuanYewAI dengan sitasi sumber dan paragraf yang tervalidasi",
              caption:
                "Respons berbasis sumber lengkap dengan sitasi tingkat sumber/paragraf dan status validasi sitasi",
            },
          ],
          features: [
            {
              title: "Retrieval-Augmented Generation (RAG)",
              description:
                "Menghasilkan jawaban atas pertanyaan sejarah dengan mengambil konteks relevan terlebih dahulu dari materi sumber sebelum menyusun respons.",
            },
            {
              title: "Pencarian Semantik dengan Gemini Embedding",
              description:
                "Menggunakan Gemini Embedding (gemini-embedding-001) untuk merepresentasikan teks ke dalam vektor semantik agar pencarian konteks lebih tepat makna.",
            },
            {
              title: "Penyimpanan Vektor ChromaDB",
              description:
                "Menyimpan dan mengindeks embedding materi sejarah di ChromaDB untuk pencarian vektor yang cepat dan terstruktur.",
            },
            {
              title: "Pembuatan Jawaban Berbasis Gemini",
              description:
                "Memanfaatkan Google Gemini API (google-genai) untuk menyusun respons historis berdasarkan konteks sumber yang berhasil diambil.",
            },
            {
              title: "Sitasi Tingkat Sumber dan Paragraf",
              description:
                "Menyertakan referensi hingga tingkat dokumen sumber dan segmen paragraf agar setiap pernyataan pada jawaban dapat ditelusuri kembali.",
            },
            {
              title: "Validasi Bukti & Pengaman Fail-Closed",
              description:
                "Memverifikasi kecukupan bukti pendukung sebelum menampilkan jawaban serta menerapkan pengaman fail-closed ketika bukti atau sitasi tidak terpenuhi.",
            },
            {
              title: "Antarmuka Chatbot Streamlit",
              description:
                "Menyediakan UI percakapan interaktif berbasis Streamlit lengkap dengan kontrol parameter retrieval seperti Collection name, Top K, dan maksimum konteks.",
            },
            {
              title: "Backend FastAPI",
              description:
                "Menangani orkestrasi layanan retrieval, validasi bukti, dan generasi respons melalui backend API berbasis FastAPI.",
            },
            {
              title: "Evaluasi Retrieval dan Kualitas Jawaban",
              description:
                "Mengukur kinerja retrieval dan mutu jawaban yang dihasilkan menggunakan framework RAGAS serta evaluasi kustom.",
            },
          ],
          contributions: [],
          faqs: [
            {
              question: "Apa itu LeeKuanYewAI?",
              answer:
                "LeeKuanYewAI adalah chatbot historis berbasis AI yang terinspirasi dari Lee Kuan Yew, dirancang untuk menjawab pertanyaan menggunakan materi sejarah berbasis sumber melalui pendekatan Retrieval-Augmented Generation (RAG).",
            },
            {
              question: "Apakah LeeKuanYewAI mewakili Lee Kuan Yew secara resmi?",
              answer:
                "Tidak. LeeKuanYewAI merupakan simulasi historis berbasis AI, bukan Lee Kuan Yew maupun representasi resmi dari pandangannya.",
            },
            {
              question:
                "Bagaimana cara kerja RAG, Gemini Embedding, dan ChromaDB pada sistem ini?",
              answer:
                "Materi sejarah diindeks ke dalam vektor menggunakan Gemini Embedding (gemini-embedding-001) dan disimpan di ChromaDB. Saat pengguna mengajukan pertanyaan, sistem mencari potongan konteks yang paling relevan secara semantik lalu meneruskannya ke Google Gemini API (google-genai) untuk menyusun jawaban.",
            },
            {
              question:
                "Bagaimana sistem menjaga agar jawaban tetap berbasis sumber?",
              answer:
                "LeeKuanYewAI menerapkan sitasi tingkat sumber dan paragraf serta validasi bukti dengan pengaman fail-closed agar respons tetap merujuk pada bukti historis yang valid.",
            },
            {
              question: "Teknologi apa saja yang digunakan dalam LeeKuanYewAI?",
              answer:
                "Proyek ini dibangun dengan Python 3.13, FastAPI, Streamlit, Google Gemini API (google-genai), Gemini Embedding (gemini-embedding-001), ChromaDB, PyMuPDF, BeautifulSoup4, Requests, serta RAGAS dan evaluasi kustom.",
            },
            {
              question: "Bagaimana kualitas retrieval dan jawaban dievaluasi?",
              answer:
                "Kualitas retrieval dan jawaban dievaluasi menggunakan RAGAS serta skema evaluasi kustom.",
            },
          ],
        },
      },
    },
  },
  en: {
    navbar: {
      scrollProgressLabel: "Scroll progress",
      mainNavLabel: "Main navigation",
      languageSwitcherLabel: "Select language",
      pageLinks: {
        home: "Home",
        "tech-stack": "Skills",
        projects: "Projects",
        experience: "Experience",
        education: "Education",
        certifications: "Certificates",
        contact: "Contact",
      },
      legacyLinks: {
        home: "Home",
        about: "About",
        project: "Projects",
        contact: "Contact",
      },
      theme: {
        toggle: "Toggle theme",
        enableLight: "Enable Light Mode",
        enableDark: "Enable Dark Mode",
      },
      menu: {
        open: "Open menu",
        close: "Close menu",
      },
      backToTop: "Back to top",
    },
    hero: {
      eyebrow: "Portfolio · 2026",
      bio: "Bachelor of Informatics Engineering graduate with 1 year of experience as a Full Stack Developer building end-to-end web applications—from system design and development to integration and delivery. I am also expanding into AI Engineering by building AI-powered applications, integrating Large Language Models (LLMs), processing data, and working with AI Agents.",
      ctaProjects: "View Projects",
      ctaContact: "Contact",
      award: {
        title: "Best Graduate",
        faculty: "Faculty of Computer Science",
        gpaLabel: "GPA",
        ariaLabel: (gpa, year) =>
          `Academic achievement: Best Graduate, Faculty of Computer Science, Universitas Pamulang, GPA ${gpa}, ${year}`,
      },
      findMe: "Find me",
      openToWork: "Open to Work",
    },
    techStack: {
      eyebrow: "WHAT I WORK WITH",
      headingPrefix: "Tech",
      headingAccent: "Stack",
      description: "Technologies for Full Stack Development & AI Engineering.",
      marqueeAriaLabel: (count) => `Technology stack, ${count} technologies`,
      moreButton: "View All",
      modal: {
        eyebrow: "TECHNOLOGY & TOOLS",
        title: "Technical Skills & Tools",
        description: (count) =>
          `${count} technologies and tools used across my projects.`,
        closeAria: "Close skills list",
        regionAria: "Technologies and tools list",
      },
    },
    projects: {
      eyebrow: "Selected work",
      heading: "Featured Projects",
      spiralLabel: "SPIRAL",
      listLabel: "LIST",
      previewAlt: (name) => `${name} project preview`,
      prevAria: "Previous project",
      nextAria: "Next project",
      openDetailSr: "Open project details",
    },
    experience: {
      eyebrow: "Career path",
      heading: "Work Experience",
      items: [
        {
          period: "January 2026 – August 2026",
          description:
            "Designed, developed, maintained, and monitored web-based systems incorporating classification algorithms tailored to user requirements.",
        },
        {
          period: "March 2025 – June 2025",
          description:
            "Built full-stack web applications, integrated REST APIs, and optimized overall system performance.",
        },
      ],
    },
    about: {
      eyebrow: "About Me",
      beyondCode: "BEYOND THE CODE.",
      majorTag: (year) => `${year} · Informatics`,
      education: {
        eyebrow: "Education & achievements",
        heading: "Education",
        subtitle: "Academic background and honors.",
        cardLabel: "Education",
        degree: "B.Sc. in Informatics Engineering",
        classOf: (year) => `Class of ${year}`,
        completedStatus: "Graduated",
        awardLabel: "Academic Award",
        awardTitle: "Best Graduate",
        faculty: "Faculty of Computer Science",
        gpaLabel: "GPA",
        viewCertificate: "View Certificate",
        viewCertificateAria:
          "View Best Graduate award certificate in a new tab",
        areasOfInterest: "Areas of Interest",
      },
      technicalStackCarousel: {
        eyebrow: "Technology stack",
        heading: "Technical Skills & Tools",
        carouselAria: (count) => `${count} technical skill categories`,
        activeCardSuffix: ", active card",
        inactiveCardSuffix: ", set as active card",
        skillsCount: (count) => `${count} skills`,
        prevCategoryAria: "Previous category",
        nextCategoryAria: "Next category",
      },
    },
    certificates: {
      eyebrow: "Certificates & training",
      heading: "Certificates & Training",
      carouselAria: "Certificates and training carousel",
      badgeCertification: "CERTIFICATION",
      badgeTraining: "TRAINING",
      previewButton: "Preview",
      openNewTabAria: (name) => `Open ${name} certificate in a new tab`,
      downloadAria: (name) => `Download ${name} certificate`,
      unavailableLabel: "Certificate not yet available",
      prevAria: "Previous certificate",
      nextAria: "Next certificate",
      dialog: {
        openPdf: "Open PDF",
        closeAria: "Close certificate preview",
        errorText:
          "Unable to load the PDF preview. Open the original file to view the certificate.",
        openCertificate: "Open certificate",
        iframeTitle: (name) => `Preview of ${name}`,
      },
    },
    contact: {
      eyebrow: "Say hello",
      headingLine1: "Let's create",
      headingLine2: "something meaningful.",
      description: "Feel free to reach out through email or social media.",
      actions: {
        sendEmail: "Send Email",
        connect: "Connect",
        follow: "Follow",
      },
    },
    footer: {
      rightsReserved: "All rights reserved.",
    },
    projectDetail: {
      backToProjects: "Back to Projects",
      navLabel: "Project section navigation",
      navItems: {
        overview: "Overview",
        preview: "Preview",
        features: "Features",
        technology: "Tech Stack",
        contribution: "Contribution",
        faq: "FAQ",
      },
      overviewEyebrow: "Project Overview",
      overviewTitle: (shortTitle) => `About ${shortTitle}`,
      goalTitle: "Goal",
      challengeTitle: "Requirements",
      solutionTitle: "Solution",
      previewEyebrow: "Project Preview",
      previewTitle: "Interface Preview",
      previewCaption: (shortTitle) => `${shortTitle} main interface preview`,
      previewAlt: (shortTitle) => `${shortTitle} application screenshot`,
      featuresEyebrow: "Features & Pages",
      featuresTitle: "Modules and Pages",
      techEyebrow: "Technology Stack",
      techTitle: "Technologies Used",
      contributionEyebrow: "My Contribution",
      contributionTitle: "Role and Contributions",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      liveDemo: "Live Demo",
      otherProjectsNavLabel: "Other projects navigation",
      previousProject: "Previous project",
      nextProject: "Next project",
      gallery: {
        roleDescription: "carousel",
        galleryAria: (title) => `${title} screenshot gallery`,
        prevAria: "Previous image",
        nextAria: "Next image",
        counterAria: (current, total) => `Image ${current} of ${total}`,
        selectAria: (title) => `Select ${title} preview image`,
        thumbnailAria: (index, caption) => `View image ${index}: ${caption}`,
      },
      projects: {
        cydics: {
          subtitle: "Foundation & Social Assistance Management System",
          description:
            "CYDICS streamlines registration, assistance applications, recipient verification, donation management, donation transparency for residents and donors, and resident document archiving in accordance with Yayasan Al-Farisi Indonesia guidelines.",
          category: "Social Assistance Management System",
          overview:
            "CYDICS (Cinta Yatim Duafa Indonesian Communities) is a web application built for Yayasan Al-Farisi Indonesia to manage social assistance workflows, donations, and data-driven recipient selection.",
          goal:
            "Streamline social assistance operations, enhance donation transparency, and digitalize workflows at Yayasan Al-Farisi Indonesia.",
          challenge:
            "Resident records, application documents, verification statuses, donations, and foundation programs needed to be managed in an interconnected workflow with role-appropriate access.",
          solution:
            "Built a multi-role web application supporting assistance registration and applications, document submission, verification, status tracking, donation management, and administrative dashboards and reports.",
          features: [
            {
              title: "Role-based dashboard",
              description:
                "Provides dedicated workspaces for administrators, applicants/residents, and donors with role-restricted access.",
            },
            {
              title: "Assistance registration & application",
              description:
                "Residents can submit applications, upload supporting documents, and track their application status.",
            },
            {
              title: "Application verification",
              description:
                "Administrators can review submissions and documents, then update statuses or request revisions.",
            },
            {
              title: "Programs and activities",
              description:
                "Administrators can manage social assistance programs and foundation activity updates.",
            },
            {
              title: "Donations and reporting",
              description:
                "Records donations and transaction history while providing reports to support transparency.",
            },
            {
              title: "Website content management",
              description:
                "Administrators can update foundation information displayed on the public website.",
            },
          ],
          contributions: [
            "Developed a multi-role web application using the Laravel MVC architecture.",
            "Built the assistance application workflow and role-based access control.",
            "Integrated database-backed features for donations, reporting, and recipient management.",
            "Implemented Decision Tree-based eligibility classification to support administrative decision-making.",
          ],
          faqs: [
            {
              question: "What is CYDICS?",
              answer:
                "CYDICS is a web application built for Yayasan Al-Farisi Indonesia to digitalize social assistance workflows, donation management, and recipient records.",
            },
            {
              question: "Why should community members use CYDICS?",
              answer:
                "CYDICS makes it easier for residents to find assistance program details, check requirements, register or submit applications, and track application progress without relying on manual, repetitive procedures.",
            },
            {
              question: "Who can use CYDICS?",
              answer:
                "CYDICS is designed for residents of Bogor Regency applying for social assistance, while welcoming donors from anywhere in Indonesia.",
            },
            {
              question: "How do users apply for assistance through CYDICS?",
              answer:
                "Users can browse available assistance programs, register and sign in according to system guidelines, then complete the application form and upload the required supporting documents.",
            },
            {
              question: "How can applicants check if their submission is approved?",
              answer:
                "Users can monitor their application status via the dashboard. An automated classification system evaluates the submitted data before an administrator reviews the records and documents and updates the final status.",
            },
            {
              question: "Does everyone who registers automatically receive assistance?",
              answer:
                "No. Registration does not automatically guarantee assistance. Every submission goes through review and verification against applicable program requirements and eligibility criteria.",
            },
            {
              question: "Is CYDICS only used for assistance applications?",
              answer:
                "No. Beyond assistance applications, CYDICS also supports managing foundation programs and activities, tracking and monitoring donations for donors and admins, generating reports, and managing recipient records.",
            },
          ],
        },
        bene: {
          subtitle: "Corporate Website & Industrial Solutions",
          description:
            "BENE serves as a corporate website and digital marketing platform to expand reach, strengthen visibility, connect with prospective business partners, and make service information easily accessible to clients.",
          category: "Company Profile & Lead Generation Website",
          overview:
            "BENE is the company profile website for PT. Brianov Egatara Nirbana Estu, a contractor specializing in industrial tube and pipe cleaning and inspection services, helping prospective partners, visitors, and clients explore the company and its offerings.",
          goal:
            "Expand digital marketing reach, strengthen company visibility, help prospective partners find service details easily, and provide a channel to request project estimates.",
          challenge:
            "Prospective clients need clear information about the company and its industrial services, project examples, and convenient ways to contact the service provider or request an estimate.",
          solution:
            "Delivered a public website featuring the company profile, services, products, project portfolio, contact details, WhatsApp integration, and an estimation request form, alongside admin management for company profile and project entries.",
          features: [
            {
              title: "Home / landing page",
              description:
                "Introduces PT. Brianov Egatara Nirbana Estu and its tube and pipe cleaning and inspection services.",
            },
            {
              title: "About Us",
              description:
                "Presents company background, profile, vision, and mission.",
            },
            {
              title: "Services and products",
              description:
                "Displays detailed information about services and products offered by the company.",
            },
            {
              title: "Project portfolio",
              description:
                "Showcases completed projects along with dedicated project detail pages.",
            },
            {
              title: "Estimation request",
              description:
                "An estimation form capturing inner diameter, length, quantity, and contaminant type for tubes or pipes.",
            },
            {
              title: "Contact and WhatsApp",
              description:
                "Provides official contact details and WhatsApp integration for direct client inquiries.",
            },
            {
              title: "Admin content management",
              description:
                "Admin area supporting company profile and project portfolio management, including project image upload and validation.",
            },
          ],
          contributions: [
            "Developed the full-stack company profile website and user experience.",
            "Built public pages for company details, services, products, and project portfolios.",
            "Connected the frontend interface with REST APIs to serve dynamic website content.",
            "Supported estimation request workflows and direct contact access for prospective clients.",
          ],
          faqs: [
            {
              question: "What is BENE?",
              answer:
                "BENE is the corporate profile website for PT. Brianov Egatara Nirbana Estu, a contracting company providing tube and pipe cleaning and inspection services.",
            },
            {
              question: "What services does BENE offer?",
              answer:
                "BENE provides tube and pipe cleaning and inspection services. Visitors can also submit project estimation requests directly through the website form.",
            },
            {
              question: "Why are tube and pipe cleaning services important?",
              answer:
                "To meet industrial standards and regulations in Indonesia, facilities need to operate reliably and safely. Professional tube and pipe inspection and cleaning help keep industrial operations running smoothly.",
            },
            {
              question: "How can visitors learn about BENE's services?",
              answer:
                "Visitors can explore the BENE website directly via the homepage and the dedicated services section.",
            },
            {
              question: "Can visitors contact BENE through the website?",
              answer:
                "Yes. The BENE website includes an official contact page, company contact details, and WhatsApp integration for direct inquiries.",
            },
            {
              question: "Who can use BENE's services?",
              answer:
                "BENE's services are tailored for companies, prospective clients, and business partners seeking tube and pipe cleaning or inspection services, service details, or project estimates.",
            },
            {
              question: "How can prospective clients get more information?",
              answer:
                "You can reach the team using the contact details on the BENE website or connect directly via the integrated WhatsApp button.",
            },
          ],
        },
        picai: {
          subtitle:
            "AI-Powered Property Intelligence for Singapore HDB Rental Data",
          description:
            "PICai is an AI-powered property intelligence application designed to help users explore, filter, compare, and analyze Singapore HDB historical rental records through natural language queries. It combines AI-driven query parsing, structured database filtering, recommendation scoring, conversational search, property comparison, and AI-powered listing summaries for a smarter, more interactive search experience.",
          category: "AI-Powered Property Intelligence Application",
          overview:
            "PICai (Property Intelligence Copilot AI) is an AI-powered property intelligence application designed to help users explore, filter, compare, and analyze 215,469 Singapore HDB historical rental records through natural language queries.",
          goal:
            "Deliver a smarter and more interactive rental data exploration experience by combining natural language query parsing, structured database filtering, recommendation scoring, conversational search, property comparison, and AI-powered listing summaries.",
          challenge:
            "Exploring 215,469 Singapore HDB historical rental records using static filters makes it difficult for users to express nuanced rental criteria, ask contextual follow-up questions, compare listings side by side, and interpret options quickly.",
          solution:
            "Built a full-stack application featuring a FastAPI backend, PostgreSQL database, data processing with SQLAlchemy and Pandas, a TypeScript Next.js frontend, and Groq API integration using openai/gpt-oss-20b for query parsing, conversational search, recommendation scoring, and listing summaries—validated through backend and frontend unit tests, structured AI evaluation, search ranking evaluation, and API reliability testing.",
          previewGallery: [
            {
              src: "/projects/picai.jpg",
              alt: "Main page screenshot of PICai — Property Intelligence Copilot AI",
              caption: "PICai main interface preview",
            },
            {
              src: "/projects/picai-2.jpg",
              alt: "Second view screenshot of PICai",
              caption: "PICai Preview — View 2",
            },
            {
              src: "/projects/picai-3.jpg",
              alt: "Third view screenshot of PICai",
              caption: "PICai Preview — View 3",
            },
            {
              src: "/projects/picai-4.jpg",
              alt: "Fourth view screenshot of PICai",
              caption: "PICai Preview — View 4",
            },
            {
              src: "/projects/picai-5.jpg",
              alt: "Fifth view screenshot of PICai",
              caption: "PICai Preview — View 5",
            },
          ],
          features: [
            {
              title: "Natural Language Property Search",
              description:
                "Enables users to explore Singapore HDB historical rental records using natural language queries without relying solely on manual filter forms.",
            },
            {
              title: "AI Query Parsing",
              description:
                "Converts natural language search requests via Groq API (openai/gpt-oss-20b) into structured criteria for more accurate querying.",
            },
            {
              title: "Structured Property Filtering",
              description:
                "Applies structured database filtering on PostgreSQL via SQLAlchemy across 215,469 historical HDB rental records.",
            },
            {
              title: "Recommendation & Ranking Engine",
              description:
                "Computes recommendation scores and ranks matching rental records so the most relevant options appear first.",
            },
            {
              title: "Conversational Search & Follow-up",
              description:
                "Supports contextual follow-up queries so users can iteratively refine rental search criteria.",
            },
            {
              title: "Property Comparison",
              description:
                "Allows users to compare selected HDB rental records side by side to evaluate differences across options.",
            },
            {
              title: "AI Listing Summarization",
              description:
                "Generates AI-powered property listing summaries to help users grasp key rental details quickly.",
            },
            {
              title: "Search Ranking Evaluation",
              description:
                "Evaluates recommendation and search ranking behavior to verify result relevance across queries.",
            },
            {
              title: "AI Testing & Evaluation",
              description:
                "Includes backend and frontend unit tests, structured AI evaluation, search ranking evaluation, and API reliability testing.",
            },
          ],
          contributions: [
            "Built the FastAPI and REST API backend with PostgreSQL, SQLAlchemy, and Pandas to manage 215,469 Singapore HDB historical rental records.",
            "Integrated Groq API using openai/gpt-oss-20b for natural language query parsing, contextual conversational search, recommendation scoring, and AI-powered property summaries.",
            "Developed the interactive frontend using Next.js, React, TypeScript, and Tailwind CSS for search, filtering, property comparison, and listing summaries.",
            "Implemented backend and frontend unit tests, structured AI evaluation, search ranking evaluation, and API reliability testing.",
          ],
          faqs: [
            {
              question: "What is PICai?",
              answer:
                "PICai (Property Intelligence Copilot AI) is an AI-powered property intelligence application that helps users explore, filter, compare, and analyze Singapore HDB historical rental records using natural language queries.",
            },
            {
              question: "What dataset does PICai analyze?",
              answer:
                "PICai analyzes a dataset of 215,469 Singapore HDB historical rental records stored in PostgreSQL and processed using SQLAlchemy and Pandas.",
            },
            {
              question: "How does natural language property search work in PICai?",
              answer:
                "PICai uses AI query parsing via the Groq API (openai/gpt-oss-20b) to translate natural language queries into structured database filters, then combines PostgreSQL filtering with recommendation scoring to rank the most relevant rental listings.",
            },
            {
              question: "What features help users compare and evaluate listings?",
              answer:
                "Users can browse ranked recommendations, compare property listings side by side, and read AI-generated listing summaries for faster, clearer decision-making.",
            },
            {
              question: "Can users refine searches with follow-up questions?",
              answer:
                "Yes. PICai supports contextual conversational search and follow-up queries, allowing users to iteratively refine their rental search.",
            },
            {
              question: "What technologies and AI model power PICai?",
              answer:
                "The backend uses Python, FastAPI, PostgreSQL, SQLAlchemy, Pandas, and REST APIs; the frontend is built with Next.js, React, TypeScript, and Tailwind CSS; and AI features are powered by the Groq API with openai/gpt-oss-20b.",
            },
            {
              question: "How are search ranking quality and AI reliability tested?",
              answer:
                "PICai includes backend and frontend unit tests, structured AI evaluation, search ranking evaluation, and API reliability testing.",
            },
          ],
        },
        leekuanyewai: {
          subtitle: "AI Engineering / Retrieval-Augmented Generation (RAG)",
          description:
            "An AI-powered historical chatbot inspired by Lee Kuan Yew, designed to answer questions using source-grounded historical materials through Retrieval-Augmented Generation (RAG). This is an AI historical simulation, not Lee Kuan Yew or an official representation of his views.",
          category: "AI Engineering / Retrieval-Augmented Generation (RAG)",
          overview:
            "An AI-powered historical chatbot inspired by Lee Kuan Yew, designed to answer questions using source-grounded historical materials through Retrieval-Augmented Generation (RAG).",
          disclaimer:
            "Disclaimer: This is an AI historical simulation, not Lee Kuan Yew or an official representation of his views.",
          goal:
            "Provide source-grounded historical Q&A backed by semantic search, source and paragraph-level citations, and evidence validation.",
          challenge:
            "Answering historical questions without ungrounded claims requires accurate semantic retrieval, verifiable source citations, and safeguards so responses are only surfaced when supporting evidence is validated.",
          solution:
            "Built a RAG system with Python 3.13, a FastAPI backend, and a Streamlit chatbot interface powered by ChromaDB vector storage, Gemini Embedding (gemini-embedding-001), and Google Gemini API (google-genai)—paired with PyMuPDF, BeautifulSoup4, and Requests ingestion, source and paragraph-level citations, evidence validation with fail-closed safeguards, and retrieval/answer-quality evaluation using RAGAS and custom evaluation.",
          previewGallery: [
            {
              src: "/projects/leekuanyewai-main.png",
              alt: "LeeKuanYewAI Streamlit chatbot main interface screenshot",
              caption:
                "LeeKuanYewAI Streamlit main interface with Top K and maximum context controls",
            },
            {
              src: "/projects/leekuanyewai-chat.png",
              alt: "LeeKuanYewAI active chat screenshot retrieving historical evidence",
              caption:
                "Active Q&A flow retrieving supporting historical evidence for a user prompt",
            },
            {
              src: "/projects/leekuanyewai-chat-citations.png",
              alt: "LeeKuanYewAI response screenshot displaying validated source and paragraph-level citations",
              caption:
                "Source-grounded response featuring source/paragraph-level citations and valid citation status",
            },
          ],
          features: [
            {
              title: "Retrieval-Augmented Generation (RAG)",
              description:
                "Generates answers to historical questions by first retrieving relevant passages from source materials before composing each response.",
            },
            {
              title: "Semantic Search with Gemini Embeddings",
              description:
                "Uses Gemini Embedding (gemini-embedding-001) to map historical texts into semantic vectors for meaning-based context retrieval.",
            },
            {
              title: "ChromaDB Vector Storage",
              description:
                "Stores and indexes embedded historical materials in ChromaDB for fast, structured vector search.",
            },
            {
              title: "Gemini-Powered Response Generation",
              description:
                "Uses Google Gemini API (google-genai) to generate historical responses grounded in the retrieved source context.",
            },
            {
              title: "Source and Paragraph-Level Citations",
              description:
                "Attaches references down to the source document and paragraph segment so generated statements can be traced directly back to source material.",
            },
            {
              title: "Evidence Validation & Fail-Closed Safeguards",
              description:
                "Verifies supporting evidence before presenting an answer and enforces fail-closed safeguards when evidence or citation requirements are not met.",
            },
            {
              title: "Streamlit Chatbot Interface",
              description:
                "Provides an interactive Streamlit chat interface with sidebar retrieval controls including Collection name, Top K, and maximum contexts.",
            },
            {
              title: "FastAPI Backend",
              description:
                "Orchestrates retrieval, evidence validation, and response generation workflows through a FastAPI backend.",
            },
            {
              title: "Retrieval & Answer-Quality Evaluation",
              description:
                "Evaluates retrieval relevance and generated answer quality using RAGAS and custom evaluation.",
            },
          ],
          contributions: [],
          faqs: [
            {
              question: "What is LeeKuanYewAI?",
              answer:
                "LeeKuanYewAI is an AI-powered historical chatbot inspired by Lee Kuan Yew, designed to answer questions using source-grounded historical materials through Retrieval-Augmented Generation (RAG).",
            },
            {
              question:
                "Does LeeKuanYewAI officially represent Lee Kuan Yew or his views?",
              answer:
                "No. This is an AI historical simulation, not Lee Kuan Yew or an official representation of his views.",
            },
            {
              question:
                "How do RAG, Gemini embeddings, and ChromaDB work together in this project?",
              answer:
                "Historical materials are embedded using Gemini Embedding (gemini-embedding-001) and indexed in ChromaDB. When a question is submitted, relevant passages are retrieved semantically and passed to Google Gemini API (google-genai) to compose a grounded response.",
            },
            {
              question:
                "How does the chatbot ensure answers remain source-grounded?",
              answer:
                "LeeKuanYewAI includes source and paragraph-level citations along with evidence validation and fail-closed safeguards so responses stay anchored to verified source evidence.",
            },
            {
              question: "What technologies power LeeKuanYewAI?",
              answer:
                "The stack includes Python 3.13, Google Gemini API (google-genai), Gemini Embedding (gemini-embedding-001), ChromaDB, FastAPI, Streamlit, PyMuPDF, BeautifulSoup4, Requests, and RAGAS with custom evaluation.",
            },
            {
              question: "How are retrieval and answer quality evaluated?",
              answer:
                "Retrieval and answer quality are evaluated using RAGAS and custom evaluation.",
            },
          ],
        },
      },
    },
  },
};
