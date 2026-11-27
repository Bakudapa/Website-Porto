import type { Content } from "./types";

/**
 * Konten awal, bersumber dari profil LinkedIn Dafa Wahyu Ananta.
 * Dipakai sebagai fallback saat Supabase belum dikonfigurasi atau query gagal,
 * dan sebagai sumber untuk supabase/seed.sql.
 */
export const SEED: Content = {
  profile: {
    name: "Dafa Wahyu Ananta",
    badge: {
      en: "OPEN TO ROLES — BACKEND · FULLSTACK",
      id: "TERBUKA UNTUK — BACKEND · FULLSTACK",
    },
    heroTitle: {
      en: "Backend engineer at heart, full-stack by necessity.",
      id: "Backend engineer sepenuh hati, full-stack karena kebutuhan.",
    },
    heroSub: {
      en: "I build systems I can prove are correct, not just ones that appear to work. Production experience across startups and enterprise banking.",
      id: "Saya membangun sistem yang bisa saya buktikan benar, bukan sekadar yang tampak berjalan. Berpengalaman di produksi, dari startup sampai perbankan enterprise.",
    },
    about: {
      en: "Backend-focused full-stack developer with production experience across startups and enterprise banking, and a first-author AI paper published at IEEE ICDSG 2025. I care about secure coding, automated testing and measurable performance, and I am comfortable owning a project end to end, from database design to deployment and CI/CD.",
      id: "Full-stack developer berfokus backend dengan pengalaman produksi di startup dan perbankan enterprise, serta paper AI sebagai penulis pertama di IEEE ICDSG 2025. Saya peduli pada secure coding, automated testing, dan optimasi performa yang terukur, dan terbiasa memegang proyek dari ujung ke ujung, mulai dari desain database sampai deployment dan CI/CD.",
    },
    aboutFacts: [
      {
        label: "EDUCATION",
        value: {
          en: "B.Sc. Informatics Engineering, Telkom University · GPA 3.40 (expected Nov 2026)",
          id: "S1 Teknik Informatika, Telkom University · IPK 3.40 (lulus Nov 2026)",
        },
      },
      {
        label: "LOCATION",
        value: { en: "DKI Jakarta, Indonesia", id: "DKI Jakarta, Indonesia" },
      },
      {
        label: "FOCUS",
        value: {
          en: "Secure coding, automated testing, performance optimization",
          id: "Secure coding, automated testing, optimasi performa",
        },
      },
      {
        label: "LOOKING FOR",
        value: {
          en: "Backend and full-stack engineering roles",
          id: "Posisi backend dan full-stack engineering",
        },
      },
    ],
    contactHeading: {
      en: "Open to backend and full-stack roles.",
      id: "Terbuka untuk posisi backend dan full-stack.",
    },
    contactNote: {
      en: "DKI Jakarta, Indonesia",
      id: "DKI Jakarta, Indonesia",
    },
    photoUrl: null,
    cvUrl: null,
    email: "daan.wahyu@gmail.com",
    phone: "",
    linkedin: "linkedin.com/in/dafa-wahyu-ananta-128733286",
    github: "github.com/Bakudapa",
  },

  stats: [
    {
      id: "internships",
      value: "2",
      isNumeric: true,
      decimals: 0,
      label: {
        en: "Industry roles: banking and startup",
        id: "Peran industri: perbankan dan startup",
      },
    },
    {
      id: "gpa",
      value: "3.40",
      isNumeric: true,
      decimals: 2,
      label: {
        en: "GPA / 4.00 — Telkom University",
        id: "IPK / 4.00 — Telkom University",
      },
    },
    {
      id: "paper",
      value: "IEEE ICDSG 2025",
      isNumeric: false,
      decimals: 0,
      label: {
        en: "First-author paper, indexed by IEEE Xplore & Scopus",
        id: "Paper penulis pertama, terindeks IEEE Xplore & Scopus",
      },
    },
    {
      id: "languages",
      value: "5",
      isNumeric: true,
      decimals: 0,
      label: {
        en: "Core languages: PHP, Python, Java, Dart, JavaScript",
        id: "Bahasa inti: PHP, Python, Java, Dart, JavaScript",
      },
    },
  ],

  projects: [
    {
      "id": "library-loan-api",
      "slug": "library-loan-api",
      "title": "Library Loan API",
      "summary": {
        "en": "REST API for library lending, built around stock consistency under concurrent access, layered authorization and automated tests. Laravel on PostgreSQL.",
        "id": "REST API peminjaman buku perpustakaan, berfokus pada konsistensi stok di bawah akses bersamaan, otorisasi berlapis, dan testing otomatis. Laravel di PostgreSQL."
      },
      "badges": [
        "BACKEND",
        "TESTED + CI"
      ],
      "accentBadge": true,
      "tech": [
        "PHP",
        "Laravel",
        "PostgreSQL",
        "Sanctum",
        "Pest",
        "GitHub Actions"
      ],
      "imageUrl": null,
      "githubUrl": "https://github.com/Bakudapa/Peminjaman-Buku-BE-",
      "liveUrl": "https://peminjaman-buku-fe.vercel.app",
      "role": {
        "en": "",
        "id": ""
      },
      "status": {
        "en": "",
        "id": ""
      },
      "overview": {
        "en": "A backend for borrowing and returning books where the hard part is correctness, not CRUD. Borrowing runs inside a database transaction with lockForUpdate(), so limited stock cannot be oversold when several requests arrive at once. A concurrency test spawns real processes against a book with limited copies, and it was checked by removing the lock: the test fails without it and passes with it. Queries were indexed and proven with EXPLAIN ANALYZE on synthetic data of about 98,000 books, 5,000 members and 200,000 loans. Auth uses Sanctum tokens, with per-role authorization in FormRequests and per-endpoint rate limiting. A React + Vite frontend (Pustaka) consumes the API.",
        "id": "Backend untuk meminjam dan mengembalikan buku, di mana bagian tersulitnya adalah ketepatan, bukan CRUD. Peminjaman berjalan dalam transaksi database dengan lockForUpdate(), sehingga stok terbatas tidak bisa terjual berlebih saat banyak request datang bersamaan. Test konkurensi menjalankan proses sungguhan terhadap buku dengan stok terbatas, dan sudah dibuktikan dengan menghapus lock: test gagal tanpa lock dan lolos dengan lock. Query diindeks dan dibuktikan lewat EXPLAIN ANALYZE pada data sintetis sekitar 98.000 buku, 5.000 anggota, dan 200.000 peminjaman. Auth memakai token Sanctum, dengan otorisasi per role di FormRequest dan rate limiting per endpoint. Frontend React + Vite (Pustaka) memakai API ini."
      },
      "facts": [
        {
          "label": "STACK",
          "value": {
            "en": "PHP 8.5 · Laravel · PostgreSQL · Sanctum",
            "id": "PHP 8.5 · Laravel · PostgreSQL · Sanctum"
          }
        },
        {
          "label": "CONCURRENCY",
          "value": {
            "en": "DB transaction + lockForUpdate(), proven by test",
            "id": "Transaksi DB + lockForUpdate(), dibuktikan lewat test"
          }
        },
        {
          "label": "PERFORMANCE",
          "value": {
            "en": "Active-loan query 16.27 ms → 0.031 ms (~525x) with an index",
            "id": "Query loan aktif 16,27 ms → 0,031 ms (~525x) dengan index"
          }
        },
        {
          "label": "TESTING",
          "value": {
            "en": "Pest on PostgreSQL, GitHub Actions CI",
            "id": "Pest di PostgreSQL, CI GitHub Actions"
          }
        }
      ],
      "imageUrls": [],
      "videoUrl": null,
      "highlights": {
        "en": [
          "Stock stays correct under concurrent borrowing: a transaction with lockForUpdate(), and a multi-process test verified by removing the lock to confirm it catches the race.",
          "Indexes proven with EXPLAIN ANALYZE on about 200,000 loans. The active-loan lookup per member dropped from 16.27 ms to 0.031 ms, roughly 525x.",
          "Book listings cached per category for 60 seconds, invalidated automatically on book changes and on every borrow or return, with tests for both.",
          "Layered authorization through FormRequests (admin or data owner), per-endpoint rate limiting and structured exception logging.",
          "Tests run on PostgreSQL rather than SQLite, because lockForUpdate() has no effect in SQLite, and run in GitHub Actions."
        ],
        "id": [
          "Stok tetap benar saat peminjaman bersamaan: transaksi dengan lockForUpdate(), dan test multi-proses yang diverifikasi dengan menghapus lock untuk memastikan race condition terdeteksi.",
          "Index dibuktikan lewat EXPLAIN ANALYZE pada sekitar 200.000 peminjaman. Pencarian loan aktif per anggota turun dari 16,27 ms ke 0,031 ms, sekitar 525x.",
          "Daftar buku di-cache per kategori selama 60 detik, otomatis diinvalidasi saat buku berubah dan setiap pinjam atau kembali, lengkap dengan test untuk keduanya.",
          "Otorisasi berlapis lewat FormRequest (admin atau pemilik data), rate limiting per endpoint, dan logging exception terstruktur.",
          "Test berjalan di PostgreSQL, bukan SQLite, karena lockForUpdate() tidak berefek di SQLite, dan dijalankan di GitHub Actions."
        ]
      },
      "featured": true,
      "hasThumb": true
    },
    {
      "id": "replog",
      "slug": "replog",
      "title": "RepLog",
      "summary": {
        "en": "Gym log for sets, reps and weight, with personal records and estimated 1RM charts. Next.js on Supabase with Row Level Security as the last line of defence.",
        "id": "Gym log untuk set, repetisi, dan beban, dengan personal record dan grafik estimasi 1RM. Next.js di Supabase dengan Row Level Security sebagai pertahanan terakhir."
      },
      "badges": [
        "FULLSTACK",
        "SECURITY-FOCUSED"
      ],
      "accentBadge": false,
      "tech": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind",
        "Supabase",
        "PostgreSQL",
        "Zod",
        "Vitest",
        "Vercel"
      ],
      "imageUrl": null,
      "githubUrl": "https://github.com/Bakudapa/RepLOg---Gym-Buddy",
      "liveUrl": "https://rep-log-three.vercel.app",
      "role": {
        "en": "",
        "id": ""
      },
      "status": {
        "en": "",
        "id": ""
      },
      "overview": {
        "en": "Sign up, start a workout, log each set in a couple of taps, and RepLog keeps the history, spots personal records and charts estimated 1RM over time. A read-only demo account lets anyone look around. It was built to show careful frontend work (responsive, accessible, one-handed on a phone) together with correct security on a serverless stack: two-sided validation, rate limiting, authentication, authorization and Row Level Security. Workout data is always read and written with the user's own session, never the service role, so RLS applies to every query. Abuse limits, such as 100 sets per workout and 20 workouts per day, live in database triggers and hold even for someone calling the REST API directly.",
        "id": "Daftar, mulai latihan, catat tiap set hanya dengan beberapa ketukan, dan RepLog menyimpan riwayat, mendeteksi personal record, dan menggambar grafik estimasi 1RM dari waktu ke waktu. Akun demo read-only memungkinkan siapa pun melihat-lihat. Proyek ini dibuat untuk menunjukkan frontend yang teliti (responsif, aksesibel, bisa satu tangan di ponsel) bersama keamanan yang benar di stack serverless: validasi dua sisi, rate limiting, autentikasi, otorisasi, dan Row Level Security. Data latihan selalu dibaca dan ditulis dengan sesi pengguna sendiri, bukan service role, sehingga RLS berlaku di setiap query. Batas penyalahgunaan, seperti 100 set per latihan dan 20 latihan per hari, ada di trigger database dan tetap berlaku walau REST API dipanggil langsung."
      },
      "facts": [
        {
          "label": "STACK",
          "value": {
            "en": "Next.js 16 · React 19 · TypeScript strict · Tailwind v4",
            "id": "Next.js 16 · React 19 · TypeScript strict · Tailwind v4"
          }
        },
        {
          "label": "DATA",
          "value": {
            "en": "Supabase PostgreSQL, Auth and RLS",
            "id": "Supabase PostgreSQL, Auth, dan RLS"
          }
        },
        {
          "label": "SECURITY",
          "value": {
            "en": "Zod on client and server, rate limit in Postgres, RLS everywhere",
            "id": "Zod di klien dan server, rate limit di Postgres, RLS di mana-mana"
          }
        },
        {
          "label": "TESTING",
          "value": {
            "en": "Vitest, SQL assertions on a throwaway Postgres, CI",
            "id": "Vitest, assertion SQL di Postgres sementara, CI"
          }
        }
      ],
      "imageUrls": [],
      "videoUrl": null,
      "highlights": {
        "en": [
          "Row Level Security as the last line of defence: user data is accessed with the user's own session, the service role is limited to three server-only cases, and column-level grants stop clients from setting user_id or timestamps.",
          "Abuse limits enforced in the database through triggers and a unique index, so they hold against direct REST calls with a valid JWT.",
          "Personal records and estimated 1RM (Epley) computed in the database, with a hand-written SVG progress chart and a data-table alternative.",
          "Built for one-handed use on phones: a rest timer with vibration, an add-set form pinned to the bottom, and a Repeat last set button.",
          "No UI or chart libraries: the combobox, dialogs, accordion, tabs, timer and chart are hand-written. CI runs lint, format, typecheck, tests and database tests."
        ],
        "id": [
          "Row Level Security sebagai pertahanan terakhir: data pengguna diakses dengan sesinya sendiri, service role dibatasi pada tiga kasus server-only, dan column-level grant mencegah klien mengubah user_id atau timestamp.",
          "Batas penyalahgunaan ditegakkan di database lewat trigger dan unique index, sehingga tetap berlaku terhadap panggilan REST langsung dengan JWT yang valid.",
          "Personal record dan estimasi 1RM (Epley) dihitung di database, dengan grafik progres SVG buatan sendiri dan alternatif tabel data.",
          "Dirancang untuk satu tangan di ponsel: rest timer dengan getar, form tambah set di bawah layar, dan tombol Repeat last set.",
          "Tanpa library UI atau grafik: combobox, dialog, accordion, tab, timer, dan grafik ditulis sendiri. CI menjalankan lint, format, typecheck, test, dan test database."
        ]
      },
      "featured": false,
      "hasThumb": true
    },
    {
      "id": "safea",
      "slug": "safea-website",
      "title": "Safea Cold-Pressed Juice",
      "summary": {
        "en": "Company website and digital ordering system for a cold-pressed juice startup, built at Bandung Techno Park. React frontend on a Laravel backend.",
        "id": "Situs perusahaan dan sistem pemesanan digital untuk startup cold-pressed juice, dibangun di Bandung Techno Park. Frontend React di atas backend Laravel."
      },
      "badges": [
        "STARTUP",
        "BANDUNG TECHNO PARK"
      ],
      "accentBadge": false,
      "tech": [
        "React",
        "Vite",
        "TypeScript",
        "Tailwind",
        "Laravel",
        "Framer Motion"
      ],
      "imageUrl": null,
      "githubUrl": "https://github.com/Bakudapa/safeampruy",
      "liveUrl": null,
      "role": {
        "en": "",
        "id": ""
      },
      "status": {
        "en": "",
        "id": ""
      },
      "overview": {
        "en": "A landing site and ordering flow for a Bandung startup producing preservative-free cold-pressed juice, incubated in Telkom University's FJIP program. The site has a hero-led homepage, a best-seller showcase that pulls data from the backend, a menu with search and category filters, the brand story, contact details and an order form. It replaced the company's manual, ad-hoc order handling and helped move sales from irregular batches to consistent weekly orders. The frontend falls back to mock data when the backend is unavailable, so it can be previewed in isolation.",
        "id": "Landing site dan alur pemesanan untuk startup Bandung yang memproduksi cold-pressed juice tanpa pengawet, diinkubasi di program FJIP Telkom University. Situsnya punya beranda dengan hero, showcase best seller yang mengambil data dari backend, menu dengan pencarian dan filter kategori, cerita brand, kontak, dan form pemesanan. Situs ini menggantikan penanganan order manual perusahaan dan membantu mengubah penjualan dari batch tidak menentu menjadi order mingguan yang konsisten. Frontend memakai data mock saat backend tidak tersedia, sehingga bisa dipratinjau sendiri."
      },
      "facts": [
        {
          "label": "CLIENT",
          "value": {
            "en": "Cold-pressed juice startup, FJIP incubation",
            "id": "Startup cold-pressed juice, inkubasi FJIP"
          }
        },
        {
          "label": "STACK",
          "value": {
            "en": "React 18 · Vite · TypeScript · Tailwind · Laravel backend",
            "id": "React 18 · Vite · TypeScript · Tailwind · backend Laravel"
          }
        },
        {
          "label": "OUTCOME",
          "value": {
            "en": "Irregular batch orders became consistent weekly orders",
            "id": "Order batch tidak menentu menjadi order mingguan yang konsisten"
          }
        }
      ],
      "imageUrls": [],
      "videoUrl": null,
      "highlights": {
        "en": [
          "A structured digital ordering flow replacing manual, ad-hoc order handling.",
          "Best-seller showcase, searchable and filterable menu, and an order form wired to API endpoints (products, best-seller, contact, order).",
          "The UI degrades gracefully to mock data when the backend is unreachable.",
          "Built end to end in a small startup setting, from development to deployment."
        ],
        "id": [
          "Alur pemesanan digital terstruktur yang menggantikan penanganan order manual.",
          "Showcase best seller, menu yang bisa dicari dan difilter, dan form order yang terhubung ke endpoint API (produk, best seller, kontak, order).",
          "UI turun dengan mulus ke data mock saat backend tidak terjangkau.",
          "Dibangun dari ujung ke ujung di lingkungan startup kecil, dari pengembangan sampai deployment."
        ]
      },
      "featured": false,
      "hasThumb": true
    },
    {
      "id": "pla-agent",
      "slug": "pla-agent",
      "title": "PLA-Agent",
      "summary": {
        "en": "Recommendation pipeline that uses an LLM to augment training data, compared against collaborative filtering and classic baselines.",
        "id": "Pipeline rekomendasi yang memakai LLM untuk augmentasi data latih, dibandingkan dengan collaborative filtering dan baseline klasik."
      },
      "badges": [
        "AI / RESEARCH"
      ],
      "accentBadge": false,
      "tech": [
        "Python",
        "LLM",
        "Collaborative filtering",
        "SVD"
      ],
      "imageUrl": null,
      "githubUrl": "https://github.com/Bakudapa/PLA-Agent",
      "liveUrl": null,
      "role": {
        "en": "",
        "id": ""
      },
      "status": {
        "en": "",
        "id": ""
      },
      "overview": {
        "en": "The source code of a final-project study on recommendation. It implements a builder for several recommendation methods: an LLM-based approach with prompt-driven data augmentation, collaborative filtering, and baselines such as MostPopular, Random and SVD. Supporting modules cover caching, product information and semantic search, and the prompts live in their own folder. Datasets, embeddings and outputs are kept out of the repository to keep it light.",
        "id": "Source code studi tugas akhir tentang rekomendasi. Berisi builder untuk beberapa metode rekomendasi: pendekatan berbasis LLM dengan augmentasi data lewat prompt, collaborative filtering, dan baseline seperti MostPopular, Random, dan SVD. Modul pendukung mencakup cache, informasi produk, dan pencarian semantik, sedangkan prompt disimpan di folder tersendiri. Dataset, embedding, dan output sengaja tidak disertakan agar repo tetap ringan."
      },
      "facts": [
        {
          "label": "METHODS",
          "value": {
            "en": "LLM augmentation, collaborative filtering, MostPopular, Random, SVD",
            "id": "Augmentasi LLM, collaborative filtering, MostPopular, Random, SVD"
          }
        },
        {
          "label": "RUN",
          "value": {
            "en": "python pla_app.py",
            "id": "python pla_app.py"
          }
        }
      ],
      "imageUrls": [],
      "videoUrl": null,
      "highlights": {
        "en": [
          "One pipeline that builds and compares several recommendation methods side by side.",
          "Prompt-based LLM data augmentation as one of the methods under test.",
          "Separate modules for caching, product information and semantic search."
        ],
        "id": [
          "Satu pipeline yang membangun dan membandingkan beberapa metode rekomendasi secara berdampingan.",
          "Augmentasi data berbasis prompt LLM sebagai salah satu metode yang diuji.",
          "Modul terpisah untuk cache, informasi produk, dan pencarian semantik."
        ]
      },
      "featured": false,
      "hasThumb": true
    }
  ],

  research: {
    badge: "PUBLISHED — IEEE ICDSG 2025",
    title: "First-author AI research, IEEE ICDSG 2025",
    body: {
      en: "Published as first author at IEEE ICDSG 2025 and indexed by IEEE Xplore and Scopus.",
      id: "Dipublikasikan sebagai penulis pertama di IEEE ICDSG 2025 dan terindeks IEEE Xplore dan Scopus.",
    },
    metrics: [],
  },

  experiences: [
    {
      id: "bsi",
      period: { en: "Jul — Sep 2025", id: "Jul — Sep 2025" },
      role: {
        en: "Web Developer, Intern — PT Bank Syariah Indonesia Tbk.",
        id: "Web Developer, Magang — PT Bank Syariah Indonesia Tbk.",
      },
      body: {
        en: "Designed and built a centralized ticketing system with Laravel and Angular, replacing email, WhatsApp and spreadsheet coordination between branch offices, area supervisors and staff. Also maintained internal web applications, handled database management, fixed production bugs and shipped new features within an enterprise IT & Development Group.",
        id: "Merancang dan membangun sistem ticketing terpusat dengan Laravel dan Angular, menggantikan koordinasi lewat email, WhatsApp, dan spreadsheet antara kantor cabang, area supervisor, dan staf. Juga merawat aplikasi web internal, mengelola database, memperbaiki bug produksi, dan merilis fitur baru di Enterprise IT & Development Group.",
      },
    },
    {
      id: "btp",
      period: { en: "Jan — Aug 2025", id: "Jan — Agu 2025" },
      role: {
        en: "Web Developer — Bandung Techno Park",
        id: "Web Developer — Bandung Techno Park",
      },
      body: {
        en: "Built a company website and digital ordering system from scratch with Laravel and React for a cold-pressed juice startup in Telkom University's FJIP incubation program. It replaced ad-hoc order handling and moved sales from irregular batches to consistent weekly orders, which helped inventory and production planning.",
        id: "Membangun situs perusahaan dan sistem pemesanan digital dari nol dengan Laravel dan React untuk startup cold-pressed juice di program inkubasi FJIP Telkom University. Sistem ini menggantikan penanganan order manual dan mengubah penjualan dari batch tidak menentu menjadi order mingguan yang konsisten, sehingga perencanaan stok dan produksi lebih mudah.",
      },
    },
  ],

  skillGroups: [
    {
      id: "engineering",
      name: { en: "Languages & frameworks", id: "Bahasa & framework" },
      items: [
        "PHP",
        "Python",
        "Java",
        "Dart",
        "JavaScript",
        "TypeScript",
        "Laravel",
        "React",
        "Angular",
        "Flutter",
        "Tailwind CSS",
        "Web Application Security",
      ],
      accent: false,
    },
    {
      id: "data",
      name: { en: "Data, ML & AI agents", id: "Data, ML & AI agent" },
      items: [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "PySpark",
        "Matplotlib",
        "Seaborn",
        "LangGraph",
        "FAISS",
        "LLM Prompt Engineering (Gemini)",
      ],
      accent: true,
    },
    {
      id: "platform",
      name: { en: "Databases & cloud", id: "Database & cloud" },
      items: [
        "PostgreSQL",
        "MySQL",
        "Firebase Firestore",
        "Supabase",
        "Docker",
        "GitHub Actions (CI/CD)",
        "Vercel",
        "Azure AI",
      ],
      accent: false,
    },
  ],

  settings: {
    defaultLang: "EN",
  },
};
