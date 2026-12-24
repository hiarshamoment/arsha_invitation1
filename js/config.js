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
    pageTitle: "The Wedding Of Made & Ni Luh",
    coverLabel: "The Wedding Of",
    guestGreeting: "Kepada Yth.",
    defaultGuestName: "Bapak / Ibu / Saudara/i",
    buttonLabel: "Buka Undangan",
    scrollHint: "Gulir ke bawah",
    hashtag: "#MadeNiLuhCelamanya",
  },

  // Data Mempelai
  couple: {
    nicknameOrder: ["Made", "Niluh"], // [Nama panggilan pria/pertama, Nama panggilan wanita/kedua]
    groom: {
      nickname: "Made",
      fullName: "Made, S.M.",
      childOrder: "Putra dari",
      parentsShort: "Putra dari Bapak I Ketut & Ibu Ni Luh",
      father: "Bapak I Ketut",
      mother: "Ibu Ni Luh",
      address: "Desa Tamblang, Buleleng",
      instagram: "im.angsw",
      photo: "assets/images/groom.jpg",
    },
    bride: {
      nickname: "NI luh",
      fullName: "Ni Luh, ST. Par.",
      childOrder: "Putri dari",
      parentsShort: "Putri dari Bapak I Wayan & Ibu Ni Luh",
      father: "Bapak I Wayan",
      mother: "Ibu Ni Luh",
      address: "Desa Panjer, Denpasar",
      instagram: "anggrenia.w",
      photo: "assets/images/bride.jpg",
    },
    heroPhoto: "assets/images/couple-hero.jpg",
  },

  // Salam Pembuka & Kutipan Suci
  opening: {
    greeting: "Om Swastyastu",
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
    targetDateISO: "2027-05-16T09:00:00+08:00",
    displayDate: "Minggu, 16 Mei 2027",
    calendarTitle: "Pernikahan Made & Ni Luh",
    calendarDetails: "Undangan Pernikahan Made S.M. & Ni Luh ST.Par",
    calendarLocation: "Desa Tamblang, Buleleng, Bali",
    calendarStartUTC: "20270516T010000Z", // 09:00 WITA = 01:00 UTC
    calendarEndUTC: "20270516T010000ZZ",   // 17:00 WITA = 09:00 UTC
  },

  // Rangkaian Acara
  events: [
    {
      title: "Upacara Pawiwahan",
      day: "Minggu",
      date: "20",
      monthYear: "Mei 2027",
      time: "09.00 – 11.30 WITA",
      venue: "Kediaman Mempelai Pria",
      address: "Desa Tamblang, Buleleng",
      mapUrl: "https://maps.google.com/?q=Denpasar+Timur+Bali",
    },
    {
      title: "Resepsi Pernikahan",
      day: "Minggu",
      date: "16",
      monthYear: "Mei 2027",
      time: "13.00 – 18.00 WITA",
      venue: "Desa Tamblang",
      address: "Desa Tamblang, Buleleng",
      mapUrl: "https://maps.google.com/?q=Ubud+Gianyar+Bali",
    },
  ],

  // Perjalanan Cinta (Love Story)
  loveStory: [
    {
      year: "2018",
      title: "Pertama Bertemu",
      description:
        "Kami pertama kali dipertemukan pada sebuah acara komunitas budaya di Batu. Obrolan singkat tentang pendakian dan kopi gunung menjadi awal cerita kami.",
    },
    {
      year: "2018",
      title: "Menjalin Kasih",
      description:
        "Setelah saling mengenal dan mendukung impian masing-masing, kami sepakat melangkah bersama dalam sebuah komitmen yang tulus.",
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
    { src: "assets/images/couple-hero.jpg", caption: "Pawiwahan Made & Ni Luh" },
    { src: "assets/images/gallery-1.jpg", caption: "Langkah Bersama di Buleleng" },
    { src: "assets/images/groom.jpg", caption: "Made, S.M." },
    { src: "assets/images/bride.jpg", caption: "Ni Luh, ST.Par." },
  ],

  // Hadiah Digital / Amplop Online
  gifts: {
    subtitle:
      "Doa restu Anda merupakan karunia terindah bagi kami. Namun jika Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih, dapat disalurkan melalui:",
    accounts: [
      {
        bank: "Bank BCA",
        accountNumber: "7720184920",
        accountHolder: "Made",
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "1450019283746",
        accountHolder: "Ni Luh",
      },
    ],
    shipping: {
      recipient: "Made & Niluh",
      phone: "0812-3456-7890",
      address: "Desa Tamblang, Buleleng",
    },
  },

  // Ucapan Awal (Dummy preview sebelum tamu mengisi form)
  initialWishes: [ ],

  // Penutup
  closing: {
    thankYou:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.",
    farewellGreeting: "Om Shanti, Shanti, Shanti, Om",
    signatureNames: "Made & Ni Luh",
    footerCredit: "Digital Adat Bali • @arshamoment.id",
  },

  // Musik Latar (Opsional)
  // Taruh file .mp3 di assets/audio/musik.mp3 lalu isi path-nya di bawah.
  // Jika kosong (""), tombol musik tetap siap dipakai saat file ditambahkan (dengan nada lembut synth fallback).
  music: {
    enabled: true,
    audioSrc: "assets/audio/Ratihkamajaya.mp3",
    volume: 0.45,
  },
};
