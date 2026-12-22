/* ==========================================================================
   SMK NEGERI 8 JAKARTA — VIRTUAL REALITY (VR) TOUR 360°
   File: app.js
   Semua data profil, jurusan, sarana, scene, hotspot, kuis, dan badge
   tersimpan dalam satu objek terstruktur `TOUR_DATA` agar mudah diedit.
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. DATA KONFIGURASI UTAMA (JSON-LIKE)
   ========================================================================== */
const TOUR_DATA = {
  school: {
    name: 'SMK Negeri 8 Jakarta',
    shortName: 'SMKN 8 JAKARTA',
    motto: 'Kami berkualitas dan dipercaya.',
    established: '30 September 1965 (dahulu SMEA Negeri 4 Jakarta)',
    accreditation: 'A (Unggul)',
    address: 'Jl. Raya Pejaten, Pasar Minggu, Jakarta Selatan 12510',
    hours: '06:30 - 15:00',
    phone: '+6221-7996493',
    email: 'info@smkn8jakarta.sch.id',
    website: 'https://smkn8jakarta.sch.id',
    coordinates: { lat: -6.2781, lng: 106.8366 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-6.2781,106.8366',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=-6.2781,106.8366&z=17&output=embed',
    vision: 'Menghasilkan lulusan Pendidikan Vokasi yang Unggul dalam Iman dan Takwa, Berwawasan Lingkungan serta Berdaya Saing Global Berbasis Sistem Informasi.',
    missions: [
      'Mewujudkan pembiasaan nilai-nilai Keimanan, Ketakwaan, dan akhlak mulia sebagai fondasi utama pembentukan karakter lulusan.',
      'Menyelenggarakan tata kelola sarana prasarana dan ekosistem pembelajaran berbasis adiwiyata.',
      'Melaksanakan pembelajaran mendalam terintegrasi Koding dan Kecerdasan Artifisial untuk menjawab tantangan industri global.',
      'Mengembangkan manajemen sekolah model yang akuntabel, transparan, dan menjamin keterbukaan informasi publik.'
    ],
    programs: [
      {
        code: 'AKL',
        name: 'Akuntansi dan Keuangan Lembaga',
        focus: 'Konsentrasi: Akuntansi'
      },
      {
        code: 'MPLB',
        name: 'Manajemen Perkantoran dan Layanan Bisnis',
        focus: 'Konsentrasi: Manajemen Perkantoran & Manajemen Logistik'
      },
      {
        code: 'PM',
        name: 'Pemasaran',
        focus: 'Konsentrasi: Bisnis Retail & Bisnis Digital'
      },
      {
        code: 'ULP',
        name: 'Usaha Layanan Pariwisata',
        focus: 'Konsentrasi: Usaha Layanan Wisata'
      },
      {
        code: 'PPLG',
        name: 'Pengembangan Perangkat Lunak dan Gim',
        focus: 'Konsentrasi: Rekayasa Perangkat Lunak'
      }
    ],
    sarana: [
      {
        name: 'Ruang Kerja Guru',
        description: 'Ruang kerja dan koordinasi pendidik untuk perencanaan pembelajaran, evaluasi siswa, serta bimbingan akademik.',
        sceneId: 'tu_guru'
      },
      {
        name: 'Ruang Tata Usaha',
        description: 'Pusat layanan administrasi sekolah, persuratan, kesiswaan, dan pelayanan informasi bagi tamu maupun orang tua.',
        sceneId: 'tu_guru'
      },
      {
        name: 'Perpustakaan / E-Library',
        description: 'Pusat sumber belajar koleksi buku teks, referensi kejuruan, katalog digital, dan pojok literasi siswa.',
        sceneId: 'perpustakaan'
      },
      {
        name: 'Laboratorium / Ruang Praktik',
        description: 'Fasilitas praktik kejuruan berbasis teknologi dan standar industri untuk seluruh program keahlian.',
        sceneId: 'lab'
      },
      {
        name: 'Lapangan Olahraga',
        description: 'Area serbaguna untuk upacara bendera, mata pelajaran olahraga, ekstrakurikuler, dan kegiatan sekolah.',
        sceneId: 'lapangan'
      },
      {
        name: 'Masjid',
        description: 'Sarana ibadah utama warga sekolah untuk shalat berjamaah, pembiasaan iman-takwa, dan kegiatan keagamaan.',
        sceneId: 'masjid'
      },
      {
        name: 'Ruang Fitness',
        description: 'Fasilitas kebugaran jasmani pendukung pembelajaran olahraga dan kesehatan bagi siswa serta tenaga pendidik.',
        sceneId: null
      },
      {
        name: 'Kantin Wiyatamandala',
        description: 'Area kuliner sekolah yang bersih, sehat, tertata rapi, dan selaras dengan program sekolah Adiwiyata.',
        sceneId: 'kantin'
      }
    ]
  },

  gamification: {
    storageKey: 'smkn8_vrtour_portal_v1',
    points: {
      visitScene: 20,      // +20 kunjungi scene baru pertama kali
      claimInfo: 10,       // +10 buka/klaim hotspot informasi
      completeQuiz: 50     // +50 jawab kuis/misi ruangan dengan benar
    }
  },

  badges: [
    {
      id: 'penjelajah_awal',
      title: 'Penjelajah Awal',
      description: 'Mengunjungi minimal 2 ruangan di SMKN 8 Jakarta.',
      conditionText: '2 Ruang'
    },
    {
      id: 'pemburu_info_sarana',
      title: 'Pemburu Info Sarana',
      description: 'Membuka & mengklaim 3 hotspot informasi sarana.',
      conditionText: '3 Info'
    },
    {
      id: 'master_smkn8_jakarta',
      title: 'Master Tur SMKN 8 Jakarta',
      description: 'Mengunjungi seluruh 7 ruangan & menuntaskan semua kuis.',
      conditionText: '7/7 Lengkap'
    }
  ],

  initialSceneId: 'gerbang',

  /* Opsional: isi path audio MP3 lokal (contoh: './assets/audio/backsound.mp3').
     Jika null, sistem memutar nada ambient lembut menggunakan Web Audio API. */
  backsoundAudioUrl: null,

  /* ========================================================================
     DAFTAR 7 SCENE PANORAMA 360° (Equirectangular rasio 2:1)
     CATATAN: Ganti nilai `panorama` dan `thumbnail` di bawah ini dengan foto
     360° asli hasil pemotretan Anda.
     ======================================================================== */
  scenes: [
    {
      id: 'gerbang',
      title: 'Gerbang Utama & Halaman Depan',
      category: 'Akses Utama',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/gerbang.jpg',
      thumbnail: './assets/panoramas/thumbs/gerbang.jpg',
      initialView: { pitch: -1, yaw: 0, hfov: 105 },
      hotspots: [
        { id: 'nav_gerbang_lapangan', type: 'nav', pitch: -5, yaw: 0, targetScene: 'lapangan', label: 'Lapangan Olahraga' },
        { id: 'nav_gerbang_tu', type: 'nav', pitch: -3, yaw: 38, targetScene: 'tu_guru', label: 'Ruang TU & Guru' },
        {
          id: 'info_gerbang',
          type: 'info',
          pitch: 1,
          yaw: 22,
          label: 'Info Gerbang',
          info: {
            title: 'Gerbang Utama & Halaman Depan',
            category: 'Scene 01 · Akses Masuk',
            description: 'Gerbang Utama SMKN 8 Jakarta berada di Jl. Raya Pejaten, Pasar Minggu, Jakarta Selatan. Area ini melayani akses masuk tertib siswa, guru, serta tamu yang dilengkapi pos keamanan sekolah.',
            highlights: [
              'Pos keamanan dan layanan pendataan tamu sekolah',
              'Akses langsung menuju lapangan olahraga dan gedung utama',
              'Penataan tanaman hijau sesuai prinsip Adiwiyata',
              'Jam layanan administrasi sekolah: 06:30 - 15:00'
            ]
          }
        },
        {
          id: 'quiz_gerbang',
          type: 'mission',
          pitch: 3,
          yaw: -24,
          label: 'Misi 01',
          mission: {
            title: 'Misi 01 · Identitas Sekolah',
            prompt: 'Apa moto resmi SMK Negeri 8 Jakarta?',
            options: [
              'Kami berkualitas dan dipercaya.',
              'Maju bersama teknologi.',
              'Disiplin adalah kunci utama.',
              'Unggul tanpa batas waktu.'
            ],
            correctIndex: 0,
            explanation: 'Benar! Moto resmi SMKN 8 Jakarta adalah "Kami berkualitas dan dipercaya."'
          }
        }
      ]
    },
    {
      id: 'lapangan',
      title: 'Lapangan Olahraga',
      category: 'Area Terbuka',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/lapangan.jpg',
      thumbnail: './assets/panoramas/thumbs/lapangan.jpg',
      initialView: { pitch: 0, yaw: 0, hfov: 108 },
      hotspots: [
        { id: 'nav_lap_gerbang', type: 'nav', pitch: -7, yaw: 175, targetScene: 'gerbang', label: 'Gerbang Utama' },
        { id: 'nav_lap_masjid', type: 'nav', pitch: -4, yaw: -52, targetScene: 'masjid', label: 'Masjid' },
        { id: 'nav_lap_lab', type: 'nav', pitch: -4, yaw: -16, targetScene: 'lab', label: 'Laboratorium' },
        { id: 'nav_lap_perpus', type: 'nav', pitch: -4, yaw: 24, targetScene: 'perpustakaan', label: 'Perpustakaan' },
        { id: 'nav_lap_kantin', type: 'nav', pitch: -4, yaw: 60, targetScene: 'kantin', label: 'Kantin Wiyatamandala' },
        {
          id: 'info_lapangan',
          type: 'info',
          pitch: 12,
          yaw: -32,
          label: 'Info Lapangan',
          info: {
            title: 'Lapangan Olahraga & Upacara',
            category: 'Scene 02 · Sarana Olahraga',
            description: 'Lapangan tengah menjadi pusat pelaksanaan upacara bendera, pelajaran PJOK, latihan ekstrakurikuler, serta kegiatan bersama warga sekolah. Di area olahraga sekolah juga didukung fasilitas Ruang Fitness.',
            highlights: [
              'Lapangan olahraga serbaguna (basket, futsal, voli)',
              'Tiang bendera utama untuk upacara rutin hari Senin',
              'Dikelilingi taman dan koridor tiga sayap gedung kelas',
              'Terhubung ke masjid, perpustakaan, lab, dan kantin'
            ]
          }
        },
        {
          id: 'quiz_lapangan',
          type: 'mission',
          pitch: 6,
          yaw: 26,
          label: 'Misi 02',
          mission: {
            title: 'Misi 02 · Ekosistem Adiwiyata',
            prompt: 'Program tata kelola sarana dan lingkungan hijau yang diterapkan SMKN 8 Jakarta berbasis...',
            options: [
              'Adiwiyata',
              'Pertambangan modern',
              'Industri berat',
              'Asrama militer'
            ],
            correctIndex: 0,
            explanation: 'Tepat! Salah satu misi SMKN 8 Jakarta adalah menyelenggarakan ekosistem pembelajaran berbasis Adiwiyata.'
          }
        }
      ]
    },
    {
      id: 'masjid',
      title: 'Masjid',
      category: 'Sarana Ibadah',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/masjid.jpg',
      thumbnail: './assets/panoramas/thumbs/masjid.jpg',
      initialView: { pitch: 0, yaw: 0, hfov: 108 },
      hotspots: [
        { id: 'nav_masjid_lap', type: 'nav', pitch: -5, yaw: 140, targetScene: 'lapangan', label: 'Lapangan Olahraga' },
        { id: 'nav_masjid_tu', type: 'nav', pitch: -4, yaw: -115, targetScene: 'tu_guru', label: 'Ruang TU & Guru' },
        {
          id: 'info_masjid',
          type: 'info',
          pitch: 2,
          yaw: 0,
          label: 'Info Masjid',
          info: {
            title: 'Masjid Sekolah SMKN 8 Jakarta',
            category: 'Scene 03 · Sarana Ibadah',
            description: 'Masjid sekolah menjadi pusat pembiasaan nilai iman, takwa, dan akhlak mulia. Digunakan untuk shalat berjamaah, kegiatan Rohis, tadarus pagi, hingga peringatan hari besar keagamaan.',
            highlights: [
              'Ruang shalat utama yang bersih, terang, dan sejuk',
              'Dilengkapi area wudhu terpisah bagi siswa dan siswi',
              'Sirkulasi udara baik dengan jendela menghadap taman',
              'Mendukung pembinaan karakter keagamaan peserta didik'
            ]
          }
        },
        {
          id: 'quiz_masjid',
          type: 'mission',
          pitch: 4,
          yaw: 36,
          label: 'Misi 03',
          mission: {
            title: 'Misi 03 · Nilai Karakter',
            prompt: 'Dalam visi SMKN 8 Jakarta, lulusan pendidikan vokasi diharapkan unggul dalam...',
            options: [
              'Iman dan Takwa, berwawasan lingkungan, serta berdaya saing global',
              'Olahraga ekstrem dan hiburan semata',
              'Perdagangan lintas benua tanpa sistem informasi',
              'Hafalan teori tanpa praktik industri'
            ],
            correctIndex: 0,
            explanation: 'Benar! Visi SMKN 8 Jakarta menekankan keunggulan Iman dan Takwa, wawasan lingkungan, serta daya saing global berbasis sistem informasi.'
          }
        }
      ]
    },
    {
      id: 'perpustakaan',
      title: 'Perpustakaan',
      category: 'E-Library & Literasi',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/perpustakaan.jpg',
      thumbnail: './assets/panoramas/thumbs/perpustakaan.jpg',
      initialView: { pitch: -2, yaw: 0, hfov: 108 },
      hotspots: [
        { id: 'nav_perpus_lap', type: 'nav', pitch: -4, yaw: -102, targetScene: 'lapangan', label: 'Lapangan Olahraga' },
        { id: 'nav_perpus_lab', type: 'nav', pitch: -2, yaw: -32, targetScene: 'lab', label: 'Laboratorium' },
        {
          id: 'info_perpustakaan',
          type: 'info',
          pitch: -6,
          yaw: 0,
          label: 'Info Perpustakaan',
          info: {
            title: 'Perpustakaan / E-Library',
            category: 'Scene 04 · Pusat Sumber Belajar',
            description: 'Perpustakaan SMKN 8 Jakarta menyediakan koleksi buku pelajaran, literatur kejuruan, referensi umum, serta layanan e-Library untuk menumbuhkan budaya literasi dan riset siswa.',
            highlights: [
              'Koleksi buku cetak terorganisasi & akses katalog digital',
              'Meja baca kelompok dengan pencahayaan nyaman',
              'Pojok baca santai menghadap area hijau sekolah',
              'Layanan peminjaman dan bimbingan literasi pustakawan'
            ]
          }
        },
        {
          id: 'quiz_perpustakaan',
          type: 'mission',
          pitch: -4,
          yaw: 68,
          label: 'Misi 04',
          mission: {
            title: 'Misi 04 · Program Pemasaran',
            prompt: 'Apa dua konsentrasi keahlian pada program Pemasaran (PM) di SMKN 8 Jakarta?',
            options: [
              'Bisnis Retail & Bisnis Digital',
              'Teknik Mesin & Otomotif',
              'Perhotelan & Tata Boga',
              'Desain Grafis & Animasi'
            ],
            correctIndex: 0,
            explanation: 'Tepat! Program Keahlian Pemasaran memiliki konsentrasi Bisnis Retail dan Bisnis Digital.'
          }
        }
      ]
    },
    {
      id: 'lab',
      title: 'Laboratorium / Ruang Praktik',
      category: 'Praktik Kejuruan',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/lab.jpg',
      thumbnail: './assets/panoramas/thumbs/lab.jpg',
      initialView: { pitch: -1, yaw: 0, hfov: 108 },
      hotspots: [
        { id: 'nav_lab_lap', type: 'nav', pitch: -4, yaw: -98, targetScene: 'lapangan', label: 'Lapangan Olahraga' },
        { id: 'nav_lab_perpus', type: 'nav', pitch: -4, yaw: 112, targetScene: 'perpustakaan', label: 'Perpustakaan' },
        {
          id: 'info_lab',
          type: 'info',
          pitch: 4,
          yaw: 0,
          label: 'Info Laboratorium',
          info: {
            title: 'Laboratorium & Ruang Praktik Kejuruan',
            category: 'Scene 05 · Praktik Industri',
            description: 'Laboratorium digunakan siswa untuk praktik berbasis komputer dan teknologi industri di berbagai jurusan: AKL, MPLB, Pemasaran, Usaha Layanan Pariwisata, dan PPLG (Rekayasa Perangkat Lunak).',
            highlights: [
              'Workstation komputer lengkap dan layar interaktif',
              'Mendukung praktik akuntansi digital, bisnis, & pemrograman',
              'Akses jaringan internet sekolah untuk riset dan proyek',
              'Ruang kolaborasi diskusi tim dan simulasi uji kompetensi'
            ]
          }
        },
        {
          id: 'quiz_lab',
          type: 'mission',
          pitch: 1,
          yaw: -48,
          label: 'Misi 05',
          mission: {
            title: 'Misi 05 · Jurusan PPLG',
            prompt: 'Apa konsentrasi keahlian pada program Pengembangan Perangkat Lunak dan Gim (PPLG) di SMKN 8 Jakarta?',
            options: [
              'Rekayasa Perangkat Lunak',
              'Teknik Instalasi Tenaga Listrik',
              'Manajemen Logistik',
              'Usaha Layanan Wisata'
            ],
            correctIndex: 0,
            explanation: 'Benar! PPLG di SMKN 8 Jakarta berfokus pada konsentrasi Rekayasa Perangkat Lunak (RPL).'
          }
        }
      ]
    },
    {
      id: 'tu_guru',
      title: 'Ruang Tata Usaha & Ruang Kerja Guru',
      category: 'Administrasi & Pendidik',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/tu_guru.jpg',
      thumbnail: './assets/panoramas/thumbs/tu_guru.jpg',
      initialView: { pitch: 0, yaw: 0, hfov: 105 },
      hotspots: [
        { id: 'nav_tu_gerbang', type: 'nav', pitch: -5, yaw: -110, targetScene: 'gerbang', label: 'Gerbang Utama' },
        { id: 'nav_tu_masjid', type: 'nav', pitch: -4, yaw: 110, targetScene: 'masjid', label: 'Masjid' },
        {
          id: 'info_tu_guru',
          type: 'info',
          pitch: 2,
          yaw: -22,
          label: 'Info TU & Guru',
          info: {
            title: 'Ruang Tata Usaha & Ruang Kerja Guru',
            category: 'Scene 06 · Layanan Sekolah',
            description: 'Ruang Tata Usaha melayani administrasi akademik, surat keterangan, dan informasi publik sekolah secara transparan. Terhubung dengan Ruang Kerja Guru sebagai pusat koordinasi pendidik.',
            highlights: [
              'Layanan administrasi sekolah pukul 06:30 - 15:00',
              'Ruang kerja guru untuk penyusunan materi & evaluasi',
              'Pengelolaan data sekolah berbasis sistem informasi',
              'Kontak resmi: +6221-7996493 / info@smkn8jakarta.sch.id'
            ]
          }
        },
        {
          id: 'quiz_tu_guru',
          type: 'mission',
          pitch: 2,
          yaw: 24,
          label: 'Misi 06',
          mission: {
            title: 'Misi 06 · Konsentrasi MPLB',
            prompt: 'Dua konsentrasi keahlian di bawah program Manajemen Perkantoran dan Layanan Bisnis (MPLB) adalah...',
            options: [
              'Manajemen Perkantoran & Manajemen Logistik',
              'Bisnis Retail & Bisnis Digital',
              'Akuntansi & Perpajakan',
              'Usaha Layanan Wisata & Perhotelan'
            ],
            correctIndex: 0,
            explanation: 'Tepat! Program MPLB SMKN 8 Jakarta terdiri atas Manajemen Perkantoran dan Manajemen Logistik.'
          }
        }
      ]
    },
    {
      id: 'kantin',
      title: 'Kantin Wiyatamandala',
      category: 'Area Kuliner Sehat',
      // GANTI PATH INI dengan foto panorama 360° asli Anda (rasio 2:1)
      panorama: './assets/panoramas/kantin.jpg',
      thumbnail: './assets/panoramas/thumbs/kantin.jpg',
      initialView: { pitch: 0, yaw: 0, hfov: 105 },
      hotspots: [
        { id: 'nav_kantin_lap', type: 'nav', pitch: -5, yaw: -110, targetScene: 'lapangan', label: 'Lapangan Olahraga' },
        { id: 'nav_kantin_perpus', type: 'nav', pitch: -4, yaw: 110, targetScene: 'perpustakaan', label: 'Perpustakaan' },
        {
          id: 'info_kantin',
          type: 'info',
          pitch: 2,
          yaw: -20,
          label: 'Info Kantin',
          info: {
            title: 'Kantin Wiyatamandala',
            category: 'Scene 07 · Kantin Sehat',
            description: 'Kantin Wiyatamandala menyediakan pilihan makanan dan minuman higienis bagi seluruh warga sekolah. Pengelolaannya menjaga kebersihan area makan serta pengurangan sampah plastik sekali pakai.',
            highlights: [
              'Stand makanan dan minuman tertata bersih serta higienis',
              'Area duduk bersama yang teduh dengan sirkulasi udara baik',
              'Mendukung pembiasaan pilah sampah organik & anorganik',
              'Berada dekat akses lapangan olahraga dan koridor kelas'
            ]
          }
        },
        {
          id: 'quiz_kantin',
          type: 'mission',
          pitch: 2,
          yaw: 24,
          label: 'Misi 07',
          mission: {
            title: 'Misi 07 · Layanan Sekolah',
            prompt: 'Berapakah jam layanan resmi SMK Negeri 8 Jakarta sesuai informasi portal sekolah?',
            options: [
              '06:30 - 15:00',
              '08:00 - 17:00',
              '09:00 - 16:00',
              '07:00 - 20:00'
            ],
            correctIndex: 0,
            explanation: 'Sempurna! Jam layanan resmi SMKN 8 Jakarta adalah pukul 06:30 - 15:00.'
          }
        }
      ]
    }
  ]
};

/* ==========================================================================
   2. STATE & PENYIMPANAN LOCALSTORAGE
   ========================================================================== */
const DEFAULT_STATE = {
  score: 0,
  visitedScenes: [],
  claimedInfoHotspots: [],
  completedMissions: [],
  unlockedBadges: [],
  hasStarted: false
};

let state = loadState();
let viewer = null;
let currentSceneId = TOUR_DATA.initialSceneId;
let isAutoRotating = false;
let isAudioPlaying = false;
let isCoordHelperOpen = false;
let coordInterval = null;
let activeSheetId = null;
let currentInfoContext = null;
let currentQuizContext = null;
let selectedQuizOption = null;
let suppressNextVisitAward = false;

function loadState() {
  try {
    const raw = localStorage.getItem(TOUR_DATA.gamification.storageKey);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      score: Number(parsed.score) || 0,
      visitedScenes: Array.isArray(parsed.visitedScenes) ? parsed.visitedScenes : [],
      claimedInfoHotspots: Array.isArray(parsed.claimedInfoHotspots) ? parsed.claimedInfoHotspots : [],
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      hasStarted: Boolean(parsed.hasStarted)
    };
  } catch (err) {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    localStorage.setItem(TOUR_DATA.gamification.storageKey, JSON.stringify(state));
  } catch (err) {
    /* Abaikan jika storage penuh */
  }
}

/* ==========================================================================
   3. AUDIO LATAR (Web Audio API Ambient Pad + Opsional File MP3)
   ========================================================================== */
const audioEngine = {
  ctx: null,
  gainNode: null,
  intervalId: null,
  htmlAudio: null,
  active: false,

  toggle() {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  },

  start() {
    if (TOUR_DATA.backsoundAudioUrl) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(TOUR_DATA.backsoundAudioUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.3;
      }
      this.htmlAudio.play().catch(() => {});
      this.active = true;
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.0001;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const now = this.ctx.currentTime;
    this.gainNode.gain.cancelScheduledValues(now);
    this.gainNode.gain.linearRampToValueAtTime(0.05, now + 1.1);

    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0]
    ];
    let step = 0;

    const playChord = () => {
      if (!this.ctx || !this.active) return;
      const t = this.ctx.currentTime;
      chords[step % chords.length].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        filter.type = 'lowpass';
        filter.frequency.value = 680;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.15 / 4, t + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 4.3);
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.gainNode);
        osc.start(t);
        osc.stop(t + 4.5);
      });
      step += 1;
    };

    this.active = true;
    playChord();
    this.intervalId = setInterval(playChord, 4200);
  },

  stop() {
    this.active = false;
    if (this.htmlAudio) this.htmlAudio.pause();
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.gainNode) {
      const now = this.ctx.currentTime;
      this.gainNode.gain.cancelScheduledValues(now);
      this.gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  },

  playChime(type = 'point') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.04;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    const t = this.ctx.currentTime;
    const seq = type === 'badge' ? [523.25, 659.25, 783.99] : type === 'error' ? [230, 195] : [523.25, 659.25];
    seq.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.09);
      g.gain.setValueAtTime(0.0001, t + i * 0.09);
      g.gain.linearRampToValueAtTime(0.045, t + i * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.32);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t + i * 0.09);
      osc.stop(t + i * 0.09 + 0.35);
    });
  }
};

/* ==========================================================================
   4. CACHE DOM & HELPER
   ========================================================================== */
const ICONS = {
  nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"/></svg>'
};

const els = {};

function cacheElements() {
  const ids = [
    'btn-mobile-menu', 'mobile-nav-drawer', 'nav-badge-dot', 'mobile-badge-count',
    'panorama', 'scene-index-label', 'scene-category-label', 'scene-title-label',
    'btn-progress-chip', 'hud-progress-label', 'hud-score-label', 'hud-progress-fill',
    'intro-card', 'btn-close-intro', 'btn-start-tour',
    'coord-helper', 'coord-pitch', 'coord-yaw', 'btn-copy-coord',
    'btn-prev-scene', 'ctrl-scene-counter', 'btn-next-scene',
    'btn-zoom-in', 'btn-zoom-out', 'btn-reset-view', 'btn-autorotate',
    'btn-audio', 'icon-audio-off', 'icon-audio-on', 'btn-coords',
    'btn-fullscreen', 'icon-fs-enter', 'icon-fs-exit',
    'toast-container', 'sheet-scrim',
    'sheet-profile', 'profile-body',
    'sheet-sarana', 'sarana-body',
    'sheet-panoramas', 'pano-sheet-counter', 'panorama-list',
    'sheet-location', 'gmaps-iframe', 'loc-address', 'loc-hours', 'loc-phone', 'loc-email', 'loc-coords',
    'btn-copy-address', 'gmaps-link',
    'sheet-missions', 'm-score', 'm-visited', 'm-info', 'm-quiz', 'm-percent', 'm-bar',
    'm-badge-counter', 'badge-list', 'mission-list', 'btn-reset-progress',
    'sheet-hotspot-info', 'hs-info-category', 'hs-info-title', 'hs-info-desc', 'hs-info-list',
    'btn-claim-info', 'btn-claim-info-text',
    'sheet-quiz', 'quiz-kicker', 'quiz-title', 'quiz-question', 'quiz-options', 'quiz-feedback',
    'btn-retry-quiz', 'btn-submit-quiz', 'btn-done-quiz',
    'modal-reset', 'btn-confirm-reset',
    'modal-cors', 'btn-dismiss-cors'
  ];
  ids.forEach((id) => { els[id] = document.getElementById(id); });
}

function getSceneIndex(sceneId) {
  const idx = TOUR_DATA.scenes.findIndex((s) => s.id === sceneId);
  return idx >= 0 ? idx : 0;
}

function getSceneById(sceneId) {
  return TOUR_DATA.scenes[getSceneIndex(sceneId)];
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   5. PANNELLUM 360° & HOTSPOTS
   ========================================================================== */
function createHotspotElement(div, args) {
  const { type, label, hotspotId, sceneId } = args;
  div.classList.add('hs-pin');

  let glyph = ICONS.nav;
  let isDone = false;

  if (type === 'info') {
    div.classList.add('hs-info');
    isDone = state.claimedInfoHotspots.includes(hotspotId);
    glyph = isDone ? ICONS.check : 'i';
  } else if (type === 'mission') {
    div.classList.add('hs-mission');
    isDone = state.completedMissions.includes(sceneId);
    glyph = isDone ? ICONS.check : '★';
  } else {
    div.classList.add('hs-nav');
  }

  if (isDone) div.classList.add('is-done');
  div.setAttribute('role', 'button');
  div.setAttribute('tabindex', '0');
  div.setAttribute('aria-label', label);
  div.dataset.hotspotId = hotspotId || '';
  div.dataset.hotspotType = type;
  div.dataset.sceneId = sceneId || '';

  div.innerHTML = `<span class="hs-badge">${glyph}</span><span class="hs-label">${escapeHtml(label)}</span>`;

  const trigger = (e) => {
    e.stopPropagation();
    dismissIntroCard();
    if (type === 'nav') navigateToScene(args.targetScene);
    else if (type === 'info') openHotspotInfoSheet(sceneId, args.hotspot);
    else if (type === 'mission') openQuizSheet(sceneId, args.hotspot);
  };

  div.addEventListener('click', trigger);
  div.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      trigger(e);
    }
  });
}

function buildPannellumConfig() {
  const scenesConfig = {};
  TOUR_DATA.scenes.forEach((scene) => {
    scenesConfig[scene.id] = {
      title: scene.title,
      type: 'equirectangular',
      panorama: scene.panorama,
      pitch: scene.initialView.pitch,
      yaw: scene.initialView.yaw,
      hfov: scene.initialView.hfov,
      minHfov: 55,
      maxHfov: 120,
      autoLoad: true,
      hotSpots: scene.hotspots.map((hs) => ({
        pitch: hs.pitch,
        yaw: hs.yaw,
        createTooltipFunc: createHotspotElement,
        createTooltipArgs: {
          type: hs.type,
          label: hs.label,
          hotspotId: hs.id,
          sceneId: scene.id,
          targetScene: hs.targetScene || null,
          hotspot: hs
        }
      }))
    };
  });

  return {
    default: {
      firstScene: TOUR_DATA.initialSceneId,
      sceneFadeDuration: 750,
      showControls: false,
      compass: false,
      mouseZoom: true,
      draggable: true,
      keyboardZoom: true,
      doubleClickZoom: true,
      friction: 0.14
    },
    scenes: scenesConfig
  };
}

function initViewer() {
  if (typeof window.pannellum === 'undefined') {
    showToast('error', 'Viewer 360° gagal dimuat', 'Periksa koneksi internet untuk memuat CDN Pannellum.');
    return;
  }

  viewer = window.pannellum.viewer('panorama', buildPannellumConfig());

  viewer.on('scenechange', (newSceneId) => {
    currentSceneId = newSceneId;
    updateSceneHeader();
    if (suppressNextVisitAward) {
      suppressNextVisitAward = false;
      refreshActiveHotspotVisuals();
    } else if (state.hasStarted) {
      markSceneVisited(newSceneId);
    }
    renderPanoramaList();
    if (isAutoRotating) viewer.startAutoRotate(-1.4);
  });

  viewer.on('error', () => {
    if (window.location.protocol === 'file:') {
      els['modal-cors'].classList.remove('hidden');
    } else {
      showToast('error', 'Panorama gagal dimuat', 'Periksa path file gambar di app.js.');
    }
  });
}

function refreshActiveHotspotVisuals() {
  document.querySelectorAll('.hs-pin').forEach((el) => {
    const type = el.dataset.hotspotType;
    const hsId = el.dataset.hotspotId;
    const scId = el.dataset.sceneId;
    const badge = el.querySelector('.hs-badge');
    if (!badge) return;

    if (type === 'info') {
      const done = state.claimedInfoHotspots.includes(hsId);
      el.classList.toggle('is-done', done);
      badge.innerHTML = done ? ICONS.check : 'i';
    } else if (type === 'mission') {
      const done = state.completedMissions.includes(scId);
      el.classList.toggle('is-done', done);
      badge.innerHTML = done ? ICONS.check : '★';
    }
  });
}

function navigateToScene(sceneId) {
  if (!viewer) return;
  const target = getSceneById(sceneId);
  if (!target) return;

  if (!state.hasStarted) {
    state.hasStarted = true;
    saveState();
    dismissIntroCard();
  }

  closeSheet();
  closeMobileMenu();

  if (sceneId === currentSceneId) {
    resetView();
    return;
  }

  viewer.loadScene(target.id, target.initialView.pitch, target.initialView.yaw, target.initialView.hfov);
}

function stepScene(delta) {
  const idx = getSceneIndex(currentSceneId);
  const total = TOUR_DATA.scenes.length;
  navigateToScene(TOUR_DATA.scenes[(idx + delta + total) % total].id);
}

function resetView() {
  if (!viewer) return;
  const s = getSceneById(currentSceneId);
  viewer.setPitch(s.initialView.pitch, 550);
  viewer.setYaw(s.initialView.yaw, 550);
  viewer.setHfov(s.initialView.hfov, 550);
}

/* ==========================================================================
   6. LOGIKA GAMIFIKASI & ANTI-KLAIM GANDA
   ========================================================================== */
function addPoints(amount, title, subtitle) {
  state.score += amount;
  saveState();
  audioEngine.playChime('point');
  showToast('points', `+${amount} Poin! ${title}`, subtitle);
}

function markSceneVisited(sceneId) {
  if (state.visitedScenes.includes(sceneId)) {
    updateGamificationUI();
    return;
  }
  const scene = getSceneById(sceneId);
  state.visitedScenes.push(sceneId);
  addPoints(TOUR_DATA.gamification.points.visitScene, 'Ruangan Terkunjungi', scene.title);
  checkBadges();
  updateGamificationUI();
}

function claimInfoHotspot(hotspotId, title) {
  if (state.claimedInfoHotspots.includes(hotspotId)) return;
  if (!state.hasStarted) {
    state.hasStarted = true;
    dismissIntroCard();
  }
  state.claimedInfoHotspots.push(hotspotId);
  addPoints(TOUR_DATA.gamification.points.claimInfo, 'Informasi Diklaim', title);
  refreshActiveHotspotVisuals();
  checkBadges();
  updateGamificationUI();
}

function completeMission(sceneId, title) {
  if (state.completedMissions.includes(sceneId)) return;
  if (!state.hasStarted) {
    state.hasStarted = true;
    dismissIntroCard();
  }
  state.completedMissions.push(sceneId);
  addPoints(TOUR_DATA.gamification.points.completeQuiz, 'Misi Selesai', title);
  refreshActiveHotspotVisuals();
  checkBadges();
  updateGamificationUI();
}

function checkBadges() {
  const total = TOUR_DATA.scenes.length;
  const unlockedNow = [];

  if (!state.unlockedBadges.includes('penjelajah_awal') && state.visitedScenes.length >= 2) {
    state.unlockedBadges.push('penjelajah_awal');
    unlockedNow.push(TOUR_DATA.badges.find((b) => b.id === 'penjelajah_awal'));
  }

  if (!state.unlockedBadges.includes('pemburu_info_sarana') && state.claimedInfoHotspots.length >= 3) {
    state.unlockedBadges.push('pemburu_info_sarana');
    unlockedNow.push(TOUR_DATA.badges.find((b) => b.id === 'pemburu_info_sarana'));
  }

  if (
    !state.unlockedBadges.includes('master_smkn8_jakarta') &&
    state.visitedScenes.length >= total &&
    state.completedMissions.length >= total
  ) {
    state.unlockedBadges.push('master_smkn8_jakarta');
    unlockedNow.push(TOUR_DATA.badges.find((b) => b.id === 'master_smkn8_jakarta'));
  }

  if (unlockedNow.length > 0) {
    saveState();
    unlockedNow.forEach((b, i) => {
      if (!b) return;
      setTimeout(() => {
        audioEngine.playChime('badge');
        showToast('badge', `Badge Terbuka: ${b.title}`, b.description, 4200);
      }, 650 + i * 850);
    });
  }
}

function resetProgress() {
  state = {
    ...DEFAULT_STATE,
    visitedScenes: [],
    claimedInfoHotspots: [],
    completedMissions: [],
    unlockedBadges: [],
    hasStarted: true
  };
  saveState();
  updateGamificationUI();
  refreshActiveHotspotVisuals();

  if (viewer && currentSceneId !== TOUR_DATA.initialSceneId) {
    suppressNextVisitAward = true;
    const init = getSceneById(TOUR_DATA.initialSceneId);
    viewer.loadScene(init.id, init.initialView.pitch, init.initialView.yaw, init.initialView.hfov);
  } else {
    resetView();
  }

  els['modal-reset'].classList.add('hidden');
  showToast('info', 'Progres Direset', 'Seluruh skor, kunjungan, misi, dan badge kembali ke 0.');
}

/* ==========================================================================
   7. RENDERING UI (PORTAL, PROFIL, SARANA, PANORAMA, MISI, LOKASI)
   ========================================================================== */
function updateSceneHeader() {
  const idx = getSceneIndex(currentSceneId);
  const scene = TOUR_DATA.scenes[idx];
  const total = TOUR_DATA.scenes.length;
  els['scene-index-label'].textContent = `${pad2(idx + 1)}/${pad2(total)}`;
  els['scene-category-label'].textContent = scene.category;
  els['scene-title-label'].textContent = scene.title;
  els['ctrl-scene-counter'].textContent = `${idx + 1} / ${total}`;
}

function updateGamificationUI() {
  const total = TOUR_DATA.scenes.length;
  const visited = state.visitedScenes.length;
  const infos = state.claimedInfoHotspots.length;
  const quizzes = state.completedMissions.length;
  const badges = state.unlockedBadges.length;
  const pct = Math.round((visited / total) * 100);

  els['hud-progress-label'].textContent = `Progres: ${visited}/${total} Ruang (${pct}%)`;
  els['hud-score-label'].textContent = `${state.score} Poin`;
  els['hud-progress-fill'].style.width = `${pct}%`;

  els['nav-badge-dot'].textContent = `${badges}/${TOUR_DATA.badges.length}`;
  els['mobile-badge-count'].textContent = `${badges}/${TOUR_DATA.badges.length}`;
  els['pano-sheet-counter'].textContent = `${visited}/${total} Ruangan`;

  els['m-score'].textContent = state.score;
  els['m-visited'].textContent = `${visited}/${total}`;
  els['m-info'].textContent = `${infos}/${total}`;
  els['m-quiz'].textContent = `${quizzes}/${total}`;
  els['m-percent'].textContent = `${pct}%`;
  els['m-bar'].style.width = `${pct}%`;
  els['m-badge-counter'].textContent = `${badges}/${TOUR_DATA.badges.length}`;

  renderPanoramaList();
  renderBadges();
  renderMissionList();
}

function renderProfileAndPrograms() {
  const s = TOUR_DATA.school;
  els['profile-body'].innerHTML = `
    <div class="profile-banner">
      <h3>${escapeHtml(s.name)}</h3>
      <p class="profile-motto">“${escapeHtml(s.motto)}”</p>
      <p>Berdiri sejak ${escapeHtml(s.established)} dengan status Akreditasi <strong>${escapeHtml(s.accreditation)}</strong>. Berlokasi di ${escapeHtml(s.address)}.</p>
    </div>

    <div class="sheet-block">
      <h3 class="block-title">Visi Sekolah</h3>
      <p class="info-prose">${escapeHtml(s.vision)}</p>
    </div>

    <div class="sheet-block">
      <h3 class="block-title">Misi Sekolah</h3>
      <ol class="bullet-list">
        ${s.missions.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
      </ol>
    </div>

    <div class="sheet-block">
      <h3 class="block-title">Program Keahlian (5 Jurusan)</h3>
      <div class="program-list">
        ${s.programs
          .map(
            (p, idx) => `
          <div class="program-item">
            <strong>${idx + 1}. ${escapeHtml(p.name)} (${escapeHtml(p.code)})</strong>
            <span>${escapeHtml(p.focus)}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderSarana() {
  els['sarana-body'].innerHTML = `
    <p class="info-prose">Daftar sarana dan prasarana penunjang kegiatan belajar mengajar serta layanan di lingkungan <strong>SMK Negeri 8 Jakarta</strong>.</p>
    <div class="sarana-list">
      ${TOUR_DATA.school.sarana
        .map(
          (item) => `
        <div class="sarana-row">
          <div class="sarana-row-top">
            <strong>${escapeHtml(item.name)}</strong>
            <span class="sarana-pill ${item.sceneId ? 'has-vr' : ''}">${item.sceneId ? 'Tersedia 360°' : 'Info Fasilitas'}</span>
          </div>
          <p>${escapeHtml(item.description)}</p>
          ${item.sceneId ? `<button class="sarana-jump-btn" type="button" data-jump-scene="${item.sceneId}">Lihat di Tour 360° →</button>` : ''}
        </div>
      `
        )
        .join('')}
    </div>
  `;

  els['sarana-body'].querySelectorAll('[data-jump-scene]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToScene(btn.dataset.jumpScene));
  });
}

function renderPanoramaList() {
  els['panorama-list'].innerHTML = TOUR_DATA.scenes
    .map((scene, idx) => {
      const isActive = scene.id === currentSceneId;
      const isVisited = state.visitedScenes.includes(scene.id);
      const infoHs = scene.hotspots.find((h) => h.type === 'info');
      const isInfoDone = infoHs ? state.claimedInfoHotspots.includes(infoHs.id) : false;
      const isQuizDone = state.completedMissions.includes(scene.id);

      return `
        <button class="pano-row ${isActive ? 'active' : ''}" type="button" data-scene-id="${scene.id}">
          <div class="pano-thumb">
            <img src="${scene.thumbnail}" alt="${escapeHtml(scene.title)}" loading="lazy" />
          </div>
          <div class="pano-meta">
            <span class="pano-num mono">${pad2(idx + 1)} · ${escapeHtml(scene.category)}</span>
            <strong>${escapeHtml(scene.title)}</strong>
            <div class="pano-status">
              <span class="p-tag ${isVisited ? 'done' : ''}">${isVisited ? '✓ Kunjung' : 'Belum'}</span>
              <span class="p-tag ${isInfoDone ? 'done' : ''}">${isInfoDone ? '✓ Info' : 'Info'}</span>
              <span class="p-tag ${isQuizDone ? 'done' : ''}">${isQuizDone ? '★ Kuis' : 'Kuis'}</span>
            </div>
          </div>
        </button>
      `;
    })
    .join('');

  els['panorama-list'].querySelectorAll('[data-scene-id]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToScene(btn.dataset.sceneId));
  });
}

function renderBadges() {
  els['badge-list'].innerHTML = TOUR_DATA.badges
    .map((b) => {
      const unlocked = state.unlockedBadges.includes(b.id);
      return `
        <div class="badge-row ${unlocked ? 'unlocked' : ''}">
          <div>
            <strong>${escapeHtml(b.title)}</strong>
            <span>${escapeHtml(b.description)}</span>
          </div>
          <span class="badge-status">${unlocked ? 'Diraih' : escapeHtml(b.conditionText)}</span>
        </div>
      `;
    })
    .join('');
}

function renderMissionList() {
  els['mission-list'].innerHTML = TOUR_DATA.scenes
    .map((scene) => {
      const quiz = scene.hotspots.find((h) => h.type === 'mission');
      const done = state.completedMissions.includes(scene.id);
      return `
        <button class="mission-row ${done ? 'done' : ''}" type="button" data-jump-scene="${scene.id}">
          <div>
            <strong>${escapeHtml(quiz ? quiz.mission.title : scene.title)}</strong>
            <span>${escapeHtml(scene.title)}</span>
          </div>
          <span class="m-pill">${done ? 'Selesai' : '+50 pt'}</span>
        </button>
      `;
    })
    .join('');

  els['mission-list'].querySelectorAll('[data-jump-scene]').forEach((btn) => {
    btn.addEventListener('click', () => navigateToScene(btn.dataset.jumpScene));
  });
}

function initLocationData() {
  const s = TOUR_DATA.school;
  els['loc-address'].textContent = s.address;
  els['loc-hours'].textContent = s.hours;
  els['loc-phone'].textContent = s.phone;
  els['loc-email'].textContent = s.email;
  els['loc-coords'].textContent = `${s.coordinates.lat}, ${s.coordinates.lng}`;
  els['gmaps-link'].href = s.mapsUrl;
  els['gmaps-iframe'].dataset.src = s.mapsEmbedUrl;
}

/* ==========================================================================
   8. PANEL SAMPING, INFO HOTSPOT & KUIS
   ========================================================================== */
function setActiveNav(key) {
  document.querySelectorAll('.nav-btn, .m-nav-item').forEach((el) => {
    const match =
      (key === 'tour' && el.dataset.action === 'tour') ||
      (el.dataset.openSheet === key);
    el.classList.toggle('active', match);
  });
}

function openSheet(sheetKey) {
  closeMobileMenu();
  const idMap = {
    profile: 'sheet-profile',
    sarana: 'sheet-sarana',
    panoramas: 'sheet-panoramas',
    location: 'sheet-location',
    missions: 'sheet-missions',
    hotspotInfo: 'sheet-hotspot-info',
    quiz: 'sheet-quiz'
  };
  const targetId = idMap[sheetKey];
  if (!targetId) return;

  Object.values(idMap).forEach((id) => {
    if (els[id]) els[id].classList.add('hidden');
  });

  els[targetId].classList.remove('hidden');
  els['sheet-scrim'].classList.remove('hidden');
  activeSheetId = targetId;

  if (['profile', 'sarana', 'panoramas', 'location', 'missions'].includes(sheetKey)) {
    setActiveNav(sheetKey);
  }

  if (sheetKey === 'location') {
    const iframe = els['gmaps-iframe'];
    if (!iframe.src && iframe.dataset.src) iframe.src = iframe.dataset.src;
  }
}

function closeSheet() {
  [
    'sheet-profile', 'sheet-sarana', 'sheet-panoramas', 'sheet-location',
    'sheet-missions', 'sheet-hotspot-info', 'sheet-quiz'
  ].forEach((id) => {
    if (els[id]) els[id].classList.add('hidden');
  });
  els['sheet-scrim'].classList.add('hidden');
  activeSheetId = null;
  setActiveNav('tour');
}

function openHotspotInfoSheet(sceneId, hotspot) {
  currentInfoContext = { sceneId, hotspot };
  const info = hotspot.info;
  const claimed = state.claimedInfoHotspots.includes(hotspot.id);

  els['hs-info-category'].textContent = info.category;
  els['hs-info-title'].textContent = info.title;
  els['hs-info-desc'].textContent = info.description;
  els['hs-info-list'].innerHTML = info.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');

  if (claimed) {
    els['btn-claim-info'].disabled = true;
    els['btn-claim-info-text'].textContent = 'Informasi Sudah Diklaim';
  } else {
    els['btn-claim-info'].disabled = false;
    els['btn-claim-info-text'].textContent = `Klaim Informasi (+${TOUR_DATA.gamification.points.claimInfo} Poin)`;
  }

  openSheet('hotspotInfo');
}

function openQuizSheet(sceneId, hotspot) {
  currentQuizContext = { sceneId, hotspot };
  selectedQuizOption = null;
  const m = hotspot.mission;
  const done = state.completedMissions.includes(sceneId);
  const keys = ['A', 'B', 'C', 'D'];

  els['quiz-kicker'].textContent = done
    ? 'Misi Selesai · Sudah Diklaim'
    : `Misi Ruangan · +${TOUR_DATA.gamification.points.completeQuiz} Poin`;
  els['quiz-title'].textContent = m.title;
  els['quiz-question'].textContent = m.prompt;

  els['quiz-options'].innerHTML = m.options
    .map((opt, idx) => {
      const cls = done && idx === m.correctIndex ? 'correct' : '';
      return `
        <button class="quiz-opt ${cls}" type="button" data-idx="${idx}" ${done ? 'disabled' : ''}>
          <span class="opt-key">${keys[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    })
    .join('');

  els['quiz-options'].querySelectorAll('.quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (done) return;
      els['quiz-options'].querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedQuizOption = Number(btn.dataset.idx);
      els['btn-submit-quiz'].disabled = false;
    });
  });

  if (done) {
    els['quiz-feedback'].className = 'quiz-feedback success';
    els['quiz-feedback'].textContent = `Misi sudah diselesaikan. ${m.explanation}`;
    els['btn-submit-quiz'].classList.add('hidden');
    els['btn-retry-quiz'].classList.add('hidden');
    els['btn-done-quiz'].classList.remove('hidden');
  } else {
    els['quiz-feedback'].className = 'quiz-feedback hidden';
    els['btn-submit-quiz'].classList.remove('hidden');
    els['btn-submit-quiz'].disabled = true;
    els['btn-retry-quiz'].classList.add('hidden');
    els['btn-done-quiz'].classList.add('hidden');
  }

  openSheet('quiz');
}

function submitQuiz() {
  if (!currentQuizContext || selectedQuizOption === null) return;
  const { sceneId, hotspot } = currentQuizContext;
  const m = hotspot.mission;
  const buttons = els['quiz-options'].querySelectorAll('.quiz-opt');

  buttons.forEach((b) => (b.disabled = true));
  els['btn-submit-quiz'].classList.add('hidden');

  if (selectedQuizOption === m.correctIndex) {
    buttons[selectedQuizOption].classList.remove('selected');
    buttons[selectedQuizOption].classList.add('correct');
    els['quiz-feedback'].className = 'quiz-feedback success';
    els['quiz-feedback'].textContent = m.explanation;
    els['quiz-kicker'].textContent = 'Misi Selesai · Tercatat';
    els['btn-done-quiz'].classList.remove('hidden');
    completeMission(sceneId, m.title);
  } else {
    buttons[selectedQuizOption].classList.remove('selected');
    buttons[selectedQuizOption].classList.add('wrong');
    els['quiz-feedback'].className = 'quiz-feedback error';
    els['quiz-feedback'].textContent = 'Jawaban belum tepat. Silakan periksa kembali informasi sekolah dan coba lagi.';
    els['btn-retry-quiz'].classList.remove('hidden');
    audioEngine.playChime('error');
  }
}

/* ==========================================================================
   9. KONTROL VIEWER, TOAST & MOBILE MENU
   ========================================================================== */
function showToast(type, title, subtitle = '', duration = 3200) {
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<strong>${escapeHtml(title)}</strong>${subtitle ? `<span>${escapeHtml(subtitle)}</span>` : ''}`;
  els['toast-container'].appendChild(el);
  setTimeout(() => {
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 260);
  }, duration);
}

function toggleMobileMenu() {
  const hidden = els['mobile-nav-drawer'].classList.toggle('hidden');
  els['btn-mobile-menu'].setAttribute('aria-expanded', String(!hidden));
}

function closeMobileMenu() {
  els['mobile-nav-drawer'].classList.add('hidden');
  els['btn-mobile-menu'].setAttribute('aria-expanded', 'false');
}

function dismissIntroCard() {
  els['intro-card'].classList.add('leaving');
}

function toggleAutoRotate() {
  if (!viewer) return;
  isAutoRotating = !isAutoRotating;
  els['btn-autorotate'].classList.toggle('active', isAutoRotating);
  els['btn-autorotate'].setAttribute('aria-pressed', String(isAutoRotating));
  if (isAutoRotating) viewer.startAutoRotate(-1.4);
  else viewer.stopAutoRotate();
}

function toggleAudio() {
  isAudioPlaying = audioEngine.toggle();
  els['btn-audio'].classList.toggle('active', isAudioPlaying);
  els['btn-audio'].setAttribute('aria-pressed', String(isAudioPlaying));
  els['icon-audio-off'].classList.toggle('hidden', isAudioPlaying);
  els['icon-audio-on'].classList.toggle('hidden', !isAudioPlaying);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
}

function updateFullscreenIcon() {
  const isFs = Boolean(document.fullscreenElement);
  els['icon-fs-enter'].classList.toggle('hidden', isFs);
  els['icon-fs-exit'].classList.toggle('hidden', !isFs);
  els['btn-fullscreen'].classList.toggle('active', isFs);
}

function toggleCoordHelper() {
  isCoordHelperOpen = !isCoordHelperOpen;
  els['btn-coords'].classList.toggle('active', isCoordHelperOpen);
  els['btn-coords'].setAttribute('aria-pressed', String(isCoordHelperOpen));
  els['coord-helper'].classList.toggle('hidden', !isCoordHelperOpen);
  if (isCoordHelperOpen) {
    coordInterval = setInterval(() => {
      if (!viewer) return;
      els['coord-pitch'].textContent = `${viewer.getPitch().toFixed(1)}°`;
      els['coord-yaw'].textContent = `${viewer.getYaw().toFixed(1)}°`;
    }, 100);
  } else if (coordInterval) {
    clearInterval(coordInterval);
    coordInterval = null;
  }
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('info', label, text));
  } else {
    showToast('info', label, text);
  }
}

/* ==========================================================================
   10. EVENT BINDINGS & STARTUP
   ========================================================================== */
function bindEvents() {
  els['btn-mobile-menu'].addEventListener('click', toggleMobileMenu);

  document.querySelectorAll('[data-action="tour"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSheet();
      closeMobileMenu();
    });
  });

  document.querySelectorAll('[data-open-sheet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dismissIntroCard();
      openSheet(btn.dataset.openSheet);
    });
  });

  els['btn-progress-chip'].addEventListener('click', () => openSheet('missions'));
  els['btn-close-intro'].addEventListener('click', dismissIntroCard);
  els['btn-start-tour'].addEventListener('click', () => {
    state.hasStarted = true;
    saveState();
    dismissIntroCard();
    markSceneVisited(currentSceneId);
  });

  els['sheet-scrim'].addEventListener('click', closeSheet);
  document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
    btn.addEventListener('click', closeSheet);
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => els[el.dataset.closeModal].classList.add('hidden'));
  });
  els['btn-dismiss-cors'].addEventListener('click', () => els['modal-cors'].classList.add('hidden'));

  // Reset Progres
  els['btn-reset-progress'].addEventListener('click', () => els['modal-reset'].classList.remove('hidden'));
  els['btn-confirm-reset'].addEventListener('click', resetProgress);

  // Hotspot Info & Kuis
  els['btn-claim-info'].addEventListener('click', () => {
    if (!currentInfoContext) return;
    const { hotspot } = currentInfoContext;
    claimInfoHotspot(hotspot.id, hotspot.info.title);
    els['btn-claim-info'].disabled = true;
    els['btn-claim-info-text'].textContent = 'Informasi Sudah Diklaim';
  });

  els['btn-submit-quiz'].addEventListener('click', submitQuiz);
  els['btn-retry-quiz'].addEventListener('click', () => {
    if (currentQuizContext) openQuizSheet(currentQuizContext.sceneId, currentQuizContext.hotspot);
  });

  // Kontrol Viewer
  els['btn-prev-scene'].addEventListener('click', () => stepScene(-1));
  els['btn-next-scene'].addEventListener('click', () => stepScene(1));
  els['btn-zoom-in'].addEventListener('click', () => viewer && viewer.setHfov(Math.max(55, viewer.getHfov() - 12), 240));
  els['btn-zoom-out'].addEventListener('click', () => viewer && viewer.setHfov(Math.min(120, viewer.getHfov() + 12), 240));
  els['btn-reset-view'].addEventListener('click', resetView);
  els['btn-autorotate'].addEventListener('click', toggleAutoRotate);
  els['btn-audio'].addEventListener('click', toggleAudio);
  els['btn-coords'].addEventListener('click', toggleCoordHelper);
  els['btn-fullscreen'].addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenIcon);

  els['btn-copy-coord'].addEventListener('click', () => {
    if (!viewer) return;
    copyText(`pitch: ${viewer.getPitch().toFixed(1)}, yaw: ${viewer.getYaw().toFixed(1)}`, 'Koordinat Disalin');
  });
  els['btn-copy-address'].addEventListener('click', () => {
    copyText(TOUR_DATA.school.address, 'Alamat Sekolah Disalin');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els['modal-reset'].classList.contains('hidden')) els['modal-reset'].classList.add('hidden');
      else if (activeSheetId) closeSheet();
      else closeMobileMenu();
    }
  });
}

function bootstrap() {
  cacheElements();
  renderProfileAndPrograms();
  renderSarana();
  initLocationData();
  updateSceneHeader();
  updateGamificationUI();
  bindEvents();
  initViewer();

  if (state.hasStarted) {
    els['intro-card'].classList.add('hidden');
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
