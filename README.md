# Template Undangan Online Adat Bali (Made & Ayu)

Template undangan pernikahan digital bergaya mewah adat Bali (nuansa *ivory cream*, emas antik, ukiran *arch*, bunga kamboja, dan aksen kain poleng). Dirancang tanpa *build tool* (HTML + CSS + JavaScript murni) agar mudah diedit, dikembangkan, dan di-deploy.

## Struktur Folder

```text
undangan-bali/
├── index.html          # Struktur halaman (Cover, Opening, Mempelai, Countdown, Acara, Story, Galeri, Gift, RSVP, Penutup)
├── css/
│   ├── style.css       # Tema, palet warna (:root), tata letak mobile-first & desktop centered
│   └── animations.css  # Animasi buka undangan, kelopak bunga jatuh, reveal saat scroll
├── js/
│   ├── config.js       # ★ FILE UTAMA: ubah nama, orang tua, tanggal, alamat, rekening, foto, musik
│   └── app.js          # Logika interaktif (render config, ?to= tamu, countdown, lightbox, copy, RSVP)
└── assets/
    └── images/         # Foto mempelai, galeri, tekstur sutra, dan ornamen bunga kamboja
```

## Cara Menjalankan

1. **Langsung di browser**: klik dua kali `index.html`.
2. **Dengan nama tamu dinamis**: tambahkan `?to=Nama+Tamu` di akhir URL, contoh:
   `index.html?to=Bapak+Putu+%26+Keluarga`
3. **Dengan VS Code Live Server** (direkomendasikan saat mengedit kode): buka folder `undangan-bali` di VS Code → klik kanan `index.html` → **Open with Live Server**.

## Cara Edit Data (Cepat)

Buka file **`js/config.js`**, lalu sesuaikan:
- `meta`: judul tab browser, sapaan tamu, hashtag.
- `couple`: nama panggilan, nama lengkap, orang tua, alamat, Instagram, dan path foto.
- `opening`: salam pembuka & kutipan suci.
- `countdown.targetDateISO`: format `YYYY-MM-DDTHH:mm:ss+08:00` (WITA).
- `events`: daftar acara (Pawiwahan, Resepsi, dsb.) beserta link Google Maps.
- `loveStory`: timeline perjalanan cinta.
- `gallery`: daftar foto galeri & caption.
- `gifts`: nomor rekening & alamat pengiriman kado fisik.
- `music.audioSrc`: taruh file `.mp3` ke `assets/audio/musik.mp3`, lalu isi `"assets/audio/musik.mp3"`.

## Cara Edit Warna & Font

Buka bagian `:root` paling atas di **`css/style.css`**:
```css
:root {
  --bg-ivory: #faf3e6;        /* Latar utama krem gading */
  --gold-primary: #b98932;    /* Emas utama */
  --gold-dark: #8e6420;       /* Emas tua */
  --accent-green: #2c4324;    /* Warna hijau zaitun nama panggilan */
  --font-script: "Great Vibes", cursive;
  --font-serif: "Cormorant Garamond", Georgia, serif;
}
```

## Pengembangan Lanjutan (RSVP Online)

Saat ini ucapan & konfirmasi kehadiran disimpan di `localStorage` browser agar langsung berfungsi tanpa server. Untuk menyimpan secara online (terlihat oleh semua tamu), Anda bisa mengganti fungsi `loadWishes()` / `saveWishes()` di `js/app.js` dengan:
- **Firebase Firestore**
- **Supabase**
- **Google Apps Script + Google Sheets**
- **REST API sendiri** (Node.js / PHP / Laravel)

## Deploy Gratis

Upload seluruh isi folder `undangan-bali/` ke salah satu platform berikut:
- **GitHub Pages**
- **Netlify** (drag & drop folder)
- **Vercel**
