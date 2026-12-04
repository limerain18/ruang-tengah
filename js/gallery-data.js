/* ============================================================
   Data galeri kampanye
   Ganti isi daftar ini dengan karya kelompok kalian.

   Field:
   - type  : "poster" | "infografis" | "meme" | "video" | "audio"
   - title : judul karya
   - desc  : keterangan satu atau dua kalimat
   - src   : lokasi file
               poster/infografis/meme -> "assets/poster/nama-file.jpg"
               video -> "assets/video/nama.mp4" atau tautan embed YouTube,
                        contoh "https://www.youtube.com/embed/ID_VIDEO"
               audio -> "assets/audio/nama.mp3"
   - thumb : (opsional) gambar sampul untuk video atau audio

   Kalau src dikosongkan, kartu tetap tampil dengan sampul polos dan
   lightbox akan menampilkan pesan bahwa file belum diunggah.
   Judul di bawah ini hanya contoh; ganti dengan karya kalian.
   ============================================================ */

const GALLERY_DATA = [
  {
    type: "poster",
    title: "Saring Sebelum Sharing",
    desc: "Poster ajakan memeriksa sumber sebelum meneruskan pesan di grup.",
    src: "assets/poster/Bijak Bermedia Sosial.webp"
  },
  {
    type: "poster",
    title: "Ruang Digital, Ruang Toleransi",
    desc: "Poster tentang etika berkomentar saat tidak sependapat.",
    src: "assets/poster/Toleransi di Ruang Digital.webp"
  },
  {
    type: "infografis",
    title: "Ruang Digital yang rukun",
    desc: "Hargai perbedaan, rawat kerukunan",
    src: "assets/poster/Toleransi di Ruang Digital (2).webp"
  },
  {
    type: "infografis",
    title: "Alur Moderasi Beragama",
    desc: "Langkah-langkah melakukan moderasi beragama",
    src: "assets/poster/Moderasi Beragama di Era Digital.webp"
  },
  {
    type: "meme",
    title: "Debat vs Tetangga ",
    desc: "jam 03.00 sibuk debat siapa yang masuk surga, jam 07.00 diselamatin motor tetangga beda agama.",
    src: "assets/poster/Debat vs tetangga.png"
  },
  {
    type: "meme",
    title: "Iman santai vs panik",
    desc: "reaksi dua orang pas tetangga ngerayain hari raya, lengkap dengan 'baterai iman'. Pas juga buat musim Desember.",
    src: "assets/poster/Iman santai vs panik.png"
  },
  {
    type: "video",
    title: "Video Pendek Aksi Moderasi Beragama",
    src: "assets/video/JUARA 1 Lomba Video Pendek Aksi Moderasi Beragama - Kategori Siswa.mp4"
  },
  {
    type: "audio",
    title: "Podcast: Moderasi Beragama, M. Quraish Shihab",
    src: "assets/audio/Religious Moderation _ M. Quraish Shihab Podcast.mp3"
  }
];
