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
        src: "assets/img/galeri/astro/A-0.jpg",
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
        src: "assets/img/galeri/nature/N-0.jpg",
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
        src: "assets/img/galeri/street/S-0.jpg",
        judul: "Senja di Sudut Jalan",
        keterangan: "Panning shot — Street Photography"
      }

      ,{
        src: "assets/img/galeri/street/S-1.jpg",
        judul: "Rutinitas yang Terlewatkan",
        keterangan: "Panning shot — Street Photography"
      }

      ,{
        src: "assets/img/galeri/street/S-3.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/street/S-4.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/street/S-5.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/street/S-7.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/street/S-8.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/street/S-9.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/street/S-11.jpg",
        judul: "...",
        keterangan: "..."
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
        src: "assets/img/galeri/bw/B-0.jpg",
        judul: "Genggaman dalam Monokrom",
        keterangan: "Black & White — Mobile Photography"
      }

      ,{
        src: "assets/img/galeri/bw/B-1.jpg",
        judul: "Genggaman dalam Monokrom",
        keterangan: "Black & White — Mobile Photography"
      }

      ,{
        src: "assets/img/galeri/bw/B-2.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-3.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-6.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-8.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-10.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-11.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-12.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-13.jpg",
        judul: "...",
        keterangan: "..."
      }

      ,{
        src: "assets/img/galeri/bw/B-14.jpg",
        judul: "...",
        keterangan: "..."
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
        src: "assets/img/galeri/random/R-0.jpg",
        judul: "Detail Iris & Cahaya",
        keterangan: "Macro / Close-up — Smartphone"
      }

      ,{
        src: "assets/img/galeri/random/R-1.jpg",
        judul: "Terjebak Hujan",
        keterangan: "Wide — Smartphone"
      }

      ,{
        src: "assets/img/galeri/random/R-3.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-4.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-5.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-6.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-7.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-8.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-9.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-14.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-15.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-17.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-18.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-19.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-20.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-21.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-22.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-23.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-24.jpg",
        judul: "...",
        keterangan: "..."
      }

      
      ,{
        src: "assets/img/galeri/random/R-25.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-26.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-27.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-31.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-32.jpg",
        judul: "...",
        keterangan: "..."
      }

      
      ,{
        src: "assets/img/galeri/random/R-33.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-34.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-35.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-36.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-37.jpg",
        judul: "...",
        keterangan: "..."
      }

      
      ,{
        src: "assets/img/galeri/random/R-38.jpg",
        judul: "...",
        keterangan: "..."
      }
      ,{
        src: "assets/img/galeri/random/R-39.jpg",
        judul: "...",
        keterangan: "..."
      }
      
      ,{
        src: "assets/img/galeri/random/R-40.jpg",
        judul: "...",
        keterangan: "..."
      }
      // Tambahkan foto Random Photography baru di sini
    ]
  },

  typo: {
    judul: "Typo-Photography",
    deskripsi:
      "Perpaduan bidikan visual spontan sehari-hari dengan sentuhan tipografi kreatif yang memperkuat suasana dan cerita foto.",
    fotos: [
      

      // Tambahkan foto Typo-Photography baru di sini:
      ,{
         src: "assets/img/galeri/typo/T-65.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-64.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-63.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-62.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-61.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-60.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-59.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-58.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-57.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-56.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-55.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-54.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-53.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-52.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-51.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-50.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }
       
       ,{
         src: "assets/img/galeri/typo/T-49.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-48.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-47.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-46.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-45.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-44.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-43.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-42.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-41.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-40.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-39.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-38.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-37.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-36.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-35.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-34.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-33.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-32.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-31.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-30.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-29.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-28.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-27.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-26.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-25.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-24.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-23.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-22.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-21.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-20.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-19.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-18.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-17.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-16.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-15.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-14.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-13.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-12.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-11.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-10.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-9.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-8.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-7.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-6.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-5.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-4.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-3.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-2.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

       ,{
         src: "assets/img/galeri/typo/T-1.jpg",
         judul: "Judul Foto",
         keterangan: "Keterangan singkat"
       }

    ]
  }
  
};
