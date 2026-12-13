/* =========================================================
   DATA GALERI FOTO PER KATEGORI
   Cara menambah foto baru:
   1. Simpan file foto Anda di folder sesuai kategori:
      - assets/img/galeri/astro/
      - assets/img/galeri/nature/
      - assets/img/galeri/street/
      - assets/img/galeri/bw/
      - assets/img/galeri/random/
   2. Tambahkan objek { src: "...", judul: "...", keterangan: "..." }
      ke dalam array "fotos" pada kategori yang sesuai di bawah ini.
   ========================================================= */

const GALERI_DATA = {
  astrophotography: {
    judul: "Astrophotography",
    deskripsi:
      "Koleksi foto langit malam, hamparan bintang, dan galaksi Bima Sakti yang diabadikan menggunakan kamera smartphone.",
    fotos: [
      {
        src: "assets/img/galeri/cover-astro.jpg",
        judul: "Milky Way di Langit Kolaka",
        keterangan: "Long exposure smartphone — Astrophotography"
      }

      ,{
        src: "assets/img/galeri/astro/A-1.jpg",
        judul: "Milky Way di Langit Gu Timur",
        keterangan: "Long exposure smartphone — Astrophotography"
      }
      // Tambahkan foto Astrophotography baru di sini:
      // ,{
      //   src: "assets/img/galeri/astro/foto-2.jpg",
      //   judul: "Judul Foto",
      //   keterangan: "Lokasi / Keterangan singkat"
      // }
    ]
  },

  nature: {
    judul: "Nature Photography",
    deskripsi:
      "Menangkap ketenangan alam terbuka, detail flora, serta cahaya alami dalam komposisi sederhana.",
    fotos: [
      {
        src: "assets/img/galeri/cover-nature.jpg",
        judul: "Bunga Celosia di Lahan Terbuka",
        keterangan: "Natural light — Mobile Photography"
      }

      ,{
        src: "assets/img/galeri/nature/N-1.jpg",
        judul: "Pemandangan di Tepi Pantai",
        keterangan: "Natural Place — Mobile Photography"
      }
      // Tambahkan foto Nature Photography baru di sini
    ]
  },

  street: {
    judul: "Street Photography",
    deskripsi:
      "Rekaman dinamika jalanan, gerak kendaraan, dan momen spontan kehidupan ruang publik.",
    fotos: [
      {
        src: "assets/img/galeri/cover-street.jpg",
        judul: "Senja di Sudut Jalan",
        keterangan: "Panning shot — Street Photography"
      }

      ,{
        src: "assets/img/galeri/street/S-1.jpg",
        judul: "Rutinitas yang Terlewatkan",
        keterangan: "Panning shot — Street Photography"
      }
      // Tambahkan foto Street Photography baru di sini
    ]
  },

  bw: {
    judul: "B&W Photography",
    deskripsi:
      "Karya monokrom yang menonjolkan permainan kontras, bayangan, tekstur, dan emosi tanpa distraksi warna.",
    fotos: [
      {
        src: "assets/img/galeri/cover-bw.jpg",
        judul: "Genggaman dalam Monokrom",
        keterangan: "Black & White — Mobile Photography"
      }

      ,{
        src: "assets/img/galeri/bw/B-1.jpg",
        judul: "Genggaman dalam Monokrom",
        keterangan: "Black & White — Mobile Photography"
      }
      // Tambahkan foto B&W Photography baru di sini
    ]
  },

  random: {
    judul: "Random Photography",
    deskripsi:
      "Kumpulan bidikan eksperimental dan objek-objek tak terduga sehari-hari yang menarik perhatian secara spontan.",
    fotos: [
      {
        src: "assets/img/galeri/cover-random.jpg",
        judul: "Detail Iris & Cahaya",
        keterangan: "Macro / Close-up — Smartphone"
      }

      ,{
        src: "assets/img/galeri/random/R-1.jpg",
        judul: "Terjebak Hujan",
        keterangan: "Wide — Smartphone"
      }
      // Tambahkan foto Random Photography baru di sini
    ]
  }
};
