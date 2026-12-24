/**
 * =====================================================================
 *  CONFIG.JS — FILE UTAMA UNTUK MENGUBAH DATA UNDANGAN
 * =====================================================================
 *  Cukup ubah nilai di bawah ini untuk mengganti:
 *  - Nama mempelai & orang tua
 *  - Tanggal, waktu, dan alamat acara
 *  - Link Google Maps & Instagram
 *  - Cerita cinta, galeri foto, nomor rekening / kado digital
 *  - Musik latar (opsional file .mp3 lokal di assets/audio/)
 *
 *  Tip: Untuk nama tamu dinamis, buka link dengan tambahan ?to=Nama+Tamu
 *  Contoh: index.html?to=Bapak+Putu+%26+Keluarga
 * =====================================================================
 */

const INVITATION_CONFIG = {
  // Pengaturan Umum & Meta
  meta: {
    pageTitle: "The Wedding Of Made & Ayu",
    coverLabel: "The Wedding Of",
    guestGreeting: "Kepada Yth.",
    defaultGuestName: "Bapak / Ibu / Saudara/i",
    buttonLabel: "Buka Undangan",
    scrollHint: "Gulir ke bawah",
    hashtag: "#MadeAyuForever",
  },

  // Data Mempelai
  couple: {
    nicknameOrder: ["Made", "Ayu"], // [Nama panggilan pria/pertama, Nama panggilan wanita/kedua]
    groom: {
      nickname: "Made",
      fullName: "Made Wirawan, S.T.",
      childOrder: "Putra dari",
      parentsShort: "Putra dari Bapak I Made Wirawan & Ibu Ni Made Sudiani",
      father: "Bapak I Made Wirawan",
      mother: "Ibu Ni Made Sudiani",
      address: "Banjar Tegal, Denpasar Timur, Bali",
      instagram: "madewirawan",
      photo: "assets/images/groom.jpg",
    },
    bride: {
      nickname: "Ayu",
      fullName: "Ni Luh Ayu Paramita, S.Pd.",
      childOrder: "Putri dari",
      parentsShort: "Putri dari Bapak I Nyoman Paramita & Ibu Ni Ketut Artini",
      father: "Bapak I Nyoman Paramita",
      mother: "Ibu Ni Ketut Artini",
      address: "Banjar Penatih, Denpasar Utara, Bali",
      instagram: "ayuparamita",
      photo: "assets/images/bride.jpg",
    },
    heroPhoto: "assets/images/couple-hero.jpg",
  },

  // Salam Pembuka & Kutipan Suci
  opening: {
    greeting: "Om Swastiastu",
    introText:
      "Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa / Tuhan Yang Maha Esa, kami bermaksud mengundang Bapak/Ibu/Saudara/i pada Upacara Manusa Yadnya Pawiwahan (Pernikahan) putra-putri kami.",
    quoteText:
      "“Ihaiva stam ma vi yaustam, visvam ayur vyasnutam. Kridantau putrair naptrbhih, modamanau sve grhe.”",
    quoteTranslation:
      "Ya Tuhan Yang Maha Pemurah, anugerahkanlah kepada pasangan pengantin ini agar tetap bersatu dan tidak pernah terpisahkan. Semoga mereka dikaruniai kebahagiaan, kesehatan, serta umur panjang di dalam rumah tangga mereka.",
    quoteSource: "Rg Veda X.85.42",
  },

  // Tanggal Utama untuk Countdown (format ISO dengan timezone WITA +08:00)
  countdown: {
    targetDateISO: "2027-06-20T09:00:00+08:00",
    displayDate: "Minggu, 20 Juni 2027",
    calendarTitle: "Pernikahan Made & Ayu",
    calendarDetails: "Undangan Pernikahan Made Wirawan, S.T. & Ni Luh Ayu Paramita, S.Pd.",
    calendarLocation: "Puri Saren Agung, Ubud, Gianyar, Bali",
    calendarStartUTC: "20270620T010000Z", // 09:00 WITA = 01:00 UTC
    calendarEndUTC: "20270620T090000Z",   // 17:00 WITA = 09:00 UTC
  },

  // Rangkaian Acara
  events: [
    {
      title: "Upacara Pawiwahan",
      day: "Minggu",
      date: "20",
      monthYear: "Juni 2027",
      time: "09.00 – 11.30 WITA",
      venue: "Kediaman Mempelai Pria",
      address: "Jl. Raya Penatih No. 88, Denpasar Timur, Kota Denpasar, Bali",
      mapUrl: "https://maps.google.com/?q=Denpasar+Timur+Bali",
    },
    {
      title: "Resepsi Pernikahan",
      day: "Minggu",
      date: "20",
      monthYear: "Juni 2027",
      time: "13.00 – 18.00 WITA",
      venue: "Puri Saren Garden Pavilion",
      address: "Jl. Raya Ubud No. 12, Ubud, Kabupaten Gianyar, Bali",
      mapUrl: "https://maps.google.com/?q=Ubud+Gianyar+Bali",
    },
  ],

  // Perjalanan Cinta (Love Story)
  loveStory: [
    {
      year: "2022",
      title: "Pertama Bertemu",
      description:
        "Kami pertama kali dipertemukan pada sebuah acara komunitas budaya di Denpasar. Obrolan singkat tentang tradisi dan kopi sore menjadi awal cerita kami.",
    },
    {
      year: "2024",
      title: "Menjalin Kasih",
      description:
        "Setelah dua tahun saling mengenal dan mendukung impian masing-masing, kami sepakat melangkah bersama dalam sebuah komitmen yang tulus.",
    },
    {
      year: "2026",
      title: "Meminta Restu",
      description:
        "Dengan penuh rasa syukur, kedua keluarga bertemu untuk saling mengikat janji dan memohon restu menuju kehidupan rumah tangga.",
    },
    {
      year: "2027",
      title: "Hari Bahagia",
      description:
        "Atas restu Ida Sang Hyang Widhi Wasa dan kedua keluarga, kami siap memulai lembaran baru bersama selamanya.",
    },
  ],

  // Galeri Foto
  gallery: [
    { src: "assets/images/couple-hero.jpg", caption: "Pawiwahan Made & Ayu" },
    { src: "assets/images/gallery-1.jpg", caption: "Langkah Bersama di Ubud" },
    { src: "assets/images/groom.jpg", caption: "Made Wirawan, S.T." },
    { src: "assets/images/bride.jpg", caption: "Ni Luh Ayu Paramita, S.Pd." },
  ],

  // Hadiah Digital / Amplop Online
  gifts: {
    subtitle:
      "Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih, dapat disalurkan melalui:",
    accounts: [
      {
        bank: "Bank BCA",
        accountNumber: "7720184920",
        accountHolder: "Made Wirawan",
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "1450019283746",
        accountHolder: "Ni Luh Ayu Paramita",
      },
    ],
    shipping: {
      recipient: "Made Wirawan & Ayu Paramita",
      phone: "0812-3456-7890",
      address: "Jl. Raya Penatih No. 88, Denpasar Timur, Kota Denpasar, Bali 80238",
    },
  },

  // Ucapan Awal (Dummy preview sebelum tamu mengisi form)
  initialWishes: [
    {
      name: "Keluarga Besar Bapak Wayan",
      attendance: "Hadir",
      message:
        "Selamat menempuh hidup baru Made & Ayu. Semoga langgeng riwekasan dan selalu diberkahi kebahagiaan.",
      time: "2 jam lalu",
    },
    {
      name: "Ni Komang Sari & Suami",
      attendance: "Hadir",
      message:
        "Turut berbahagia untuk kalian berdua! Sampai jumpa di hari resepsi nanti ya.",
      time: "5 jam lalu",
    },
    {
      name: "Putu Adi Pratama",
      attendance: "Tidak Hadir",
      message:
        "Mohon maaf belum bisa hadir langsung karena tugas di luar pulau. Doa terbaik untuk Made & Ayu!",
      time: "1 hari lalu",
    },
  ],

  // Penutup
  closing: {
    thankYou:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.",
    farewellGreeting: "Om Shanti, Shanti, Shanti, Om",
    signatureNames: "Made & Ayu",
    footerCredit: "Template Undangan Digital Adat Bali • Edit di js/config.js",
  },

  // Musik Latar (Opsional)
  // Taruh file .mp3 di assets/audio/musik.mp3 lalu isi path-nya di bawah.
  // Jika kosong (""), tombol musik tetap siap dipakai saat file ditambahkan (dengan nada lembut synth fallback).
  music: {
    enabled: true,
    audioSrc: "",
    volume: 0.45,
  },
};
