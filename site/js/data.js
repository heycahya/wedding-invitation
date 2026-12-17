// Seed data untuk Undangan Pernikahan Azure Modern (Plain JS)
window.AZURE_SEED = {
  "meta": {
    "seedId": "showcase-seed-v4",
    "language": "id",
    "guestParam": "to"
  },
  "schedule": {
    "mode": "relativeToVisit",
    "minDaysAhead": 60,
    "weekday": "saturday",
    "fixedDate": null,
    "timezone": "Asia/Jakarta",
    "timezoneLabel": "WIB",
    "rsvpDeadlineDaysBefore": 14
  },
  "config": {
    "audio": {
      "enabled": true,
      "src": "./assets/audio/track.mp3",
      "title": "Lagu Latar Pernikahan",
      "loop": true,
      "autoPlayOnOpen": true,
      "fallbackSynth": true
    },
    "aiImages": {
      "enabled": false,
      "preferLocalFirst": true,
      "cacheInBrowser": true,
      "fallbackToStyledPlaceholder": true
    },
    "defaultGuestLabel": "Bapak/Ibu/Saudara/i",
    "guestNameMaxLength": 40
  },
  "navigation": {
    "maxItems": 5,
    "items": [
      {
        "id": "nav-couple",
        "label": "Mempelai",
        "targetId": "couple",
        "icon": "heart"
      },
      {
        "id": "nav-events",
        "label": "Acara",
        "targetId": "events",
        "icon": "calendar"
      },
      {
        "id": "nav-gallery",
        "label": "Galeri",
        "targetId": "gallery",
        "icon": "image"
      },
      {
        "id": "nav-rsvp",
        "label": "RSVP",
        "targetId": "rsvp",
        "icon": "check-circle"
      },
      {
        "id": "nav-gift",
        "label": "Hadiah",
        "targetId": "gift",
        "icon": "gift"
      }
    ]
  },
  "brand": {
    "isPlaceholder": false,
    "name": "Nikahiya",
    "logo": {
      "src": "./assets/images/brand-logo.svg",
      "alt": "Logo Nikahiya"
    },
    "tagline": "Undangan pernikahan digital modern",
    "socials": [
      {
        "type": "instagram",
        "handle": "@nikahiya.id",
        "url": "https://www.instagram.com/nikahiya.id/"
      },
      {
        "type": "whatsapp",
        "handle": "0877-2314-3269",
        "url": "https://wa.me/6287723143269?text=Halo%20Nikahiya%2C%20saya%20tertarik%20pesan%20undangan%20digital%20tema%20Azure%20Modern."
      }
    ],
    "showcaseCta": {
      "enabled": true,
      "label": "Pesan Undangan Seperti Ini",
      "url": "https://clicky.id/nikahiya"
    }
  },
  "cover": {
    "eyebrow": "Undangan Pernikahan",
    "coupleShortNames": [
      "Anin",
      "Raka"
    ],
    "guestGreeting": "Kepada Yth.",
    "invitationLine": "Dengan penuh kebahagiaan, kami mengundang Anda hadir di hari istimewa kami.",
    "openButtonLabel": "Buka Undangan",
    "photo": {
      "id": "cover",
      "src": "./assets/images/cover.webp",
      "alt": "Anin dan Raka berdiri berdampingan di teras putih terang menghadap langit biru cerah",
      "width": 1086,
      "height": 1448,
      "orientation": "portrait",
      "brief": "Potret vertikal pasangan dengan pencahayaan siang cerah, ruang langit lega di atas/bawah.",
      "aiPrompt": "Young Indonesian couple in modern minimalist ivory and soft blue wedding attire standing together on a sunlit white architectural terrace overlooking a bright clear sky, joyful calm expression, plenty of airy negative space for typography"
    }
  },
  "hero": {
    "eyebrow": "SAVE THE DATE",
    "headline": "Anin & Raka",
    "headlinePrefix": "The Wedding of",
    "locationText": "Jakarta Selatan",
    "tagline": "Kami akan menikah, dan akan senang sekali kalau Anda bisa merayakannya bersama kami.",
    "quickCtaLabel": "Konfirmasi RSVP",
    "photo": {
      "id": "hero",
      "src": "./assets/images/hero.webp",
      "alt": "Anin tertawa sambil menggandeng tangan Raka berjalan di taman terbuka dengan arsitektur putih cerah",
      "width": 1086,
      "height": 1448,
      "orientation": "portrait",
      "brief": "Foto lanskap terang dan spontan, latar langit biru cerah dan arsitektur putih bersih.",
      "aiPrompt": "Candid wide landscape photo of a happy young Indonesian couple laughing and holding hands while walking past bright white sunlit modern villas under a crisp blue sky, airy coastal garden atmosphere, subject framed slightly to the right leaving clean bright sky space on the left for text"
    }
  },
  "quote": {
    "title": "Pembuka",
    "opening": {
      "bismillah": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "salam": "Assalamu'alaikum Warahmatullahi Wabarakatuh"
    },
    "arabicText": "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    "translation": "Di antara tanda-tanda kebesaran-Nya, Dia menciptakan pasangan untukmu dari dirimu sendiri, supaya kamu menemukan ketenangan bersamanya. Dia menanamkan cinta dan kasih sayang di antara kalian. Pada yang demikian itu ada tanda-tanda bagi orang yang mau berpikir.",
    "source": "QS. Ar-Rum: 21"
  },
  "couple": {
    "title": "Mempelai",
    "subtitle": "Mengenal lebih dekat kedua mempelai",
    "intro": "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di pernikahan kami.",
    "people": [
      {
        "id": "bride",
        "role": "Mempelai Wanita",
        "fullName": "Anindya Putri Prameswari",
        "nickname": "Anin",
        "childOrder": "Putri pertama dari",
        "parents": "Bapak Hendra Prameswari & Ibu Ratna Dewi",
        "bio": "Arsitek. Suka menggambar denah rumah orang lain, dan baru membalas chat kalau pekerjaannya sudah selesai.",
        "instagram": "@anin.prameswari",
        "photo": {
          "id": "bride",
          "src": "./assets/images/bride.webp",
          "alt": "Potret Anin tersenyum hangat mengenakan busana putih modern di cahaya natural",
          "width": 1086,
          "height": 1448,
          "orientation": "portrait",
          "brief": "Potret setengah badan, cahaya natural siang hari, latar arsitektur putih lembut.",
          "aiPrompt": "Editorial portrait of a graceful young Indonesian bride smiling warmly in a modern minimalist white linen wedding dress, soft natural daylight against a clean sunlit white wall and subtle soft blue sky shadow"
        }
      },
      {
        "id": "groom",
        "role": "Mempelai Pria",
        "fullName": "Raka Aditya Wijaya",
        "nickname": "Raka",
        "childOrder": "Putra kedua dari",
        "parents": "Bapak Bambang Wijaya & Ibu Sari Lestari",
        "bio": "Software engineer. Masakannya lebih enak daripada pengakuannya sendiri, dan hampir selalu datang tepat waktu kecuali sedang membawa gorengan.",
        "instagram": "@rakaaditya",
        "photo": {
          "id": "groom",
          "src": "./assets/images/groom.webp",
          "alt": "Potret Raka tersenyum mengenakan jas biru muda dan kemeja putih bersih",
          "width": 1086,
          "height": 1448,
          "orientation": "portrait",
          "brief": "Potret setengah badan, selaras gaya cerah dengan foto mempelai wanita.",
          "aiPrompt": "Editorial portrait of a cheerful young Indonesian groom smiling naturally in a crisp white shirt and tailored light slate-blue summer suit, bright natural daylight against clean white architectural backdrop"
        }
      }
    ]
  },
  "events": {
    "title": "Rangkaian Acara",
    "subtitle": "Catat tanggal dan lokasi hari bahagia kami",
    "mapButtonLabel": "Buka Peta",
    "calendarButtonLabel": "Tambah ke Kalender",
    "items": [
      {
        "id": "akad",
        "name": "Akad Nikah",
        "badge": "Acara Inti",
        "dayOffset": 0,
        "startTime": "08:00",
        "endTime": "09:30",
        "venueName": "Rumah Keluarga Prameswari",
        "address": "Jl. Cempaka Raya No. 12, Kebayoran Baru, Jakarta Selatan",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kebayoran+Baru+Jakarta",
        "note": "Akad dilangsungkan secara khidmat untuk keluarga dan kerabat dekat."
      },
      {
        "id": "resepsi",
        "name": "Resepsi",
        "badge": "Terbuka untuk Tamu",
        "dayOffset": 0,
        "startTime": "11:00",
        "endTime": "14:00",
        "venueName": "Taman Cempaka Garden Hall",
        "address": "Jl. Taman Cempaka No. 8, Kebayoran Baru, Jakarta Selatan",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kebayoran+Baru+Jakarta",
        "note": "Kami tidak mengatur pakaian tertentu. Datang dengan pakaian yang membuat Anda nyaman saja."
      }
    ]
  },
  "countdown": {
    "title": "Hitung Mundur",
    "targetEventId": "akad",
    "beforeText": "Menuju hari pernikahan kami",
    "duringText": "Hari ini hari pernikahan kami.",
    "afterText": "Terima kasih sudah ikut berbahagia bersama kami."
  },
  "loveStory": {
    "title": "Cerita Kami",
    "subtitle": "Perjalanan singkat yang membawa kami ke hari ini",
    "moments": [
      {
        "id": "ls1",
        "yearsBeforeWedding": 9,
        "title": "Satu Kelompok Tugas",
        "text": "Kami sama-sama kebagian kelompok di mata kuliah yang sama-sama kami benci. Anin menyusun jadwal kerja sampai ke jam-jamnya. Raka selalu datang terlambat, tapi membawa gorengan. Nilai tugasnya cuma B+, tapi kami pulang dengan satu teman baru.",
        "photo": {
          "id": "ls1",
          "src": "./assets/images/story-1.webp",
          "alt": "Dua cangkir kopi dan buku catatan di meja putih diterangi cahaya matahari pagi",
          "width": 1086,
          "height": 1448,
          "orientation": "portrait",
          "brief": "Foto benda yang bercerita (kopi, catatan) dengan pencahayaan terang dan bersih.",
          "aiPrompt": "Overhead sunlit lifestyle photo of two iced coffee cups, open architectural sketchbook, and neatly arranged notebooks on a clean white cafe table by a bright window, crisp airy morning light"
        }
      },
      {
        "id": "ls2",
        "yearsBeforeWedding": 5,
        "title": "Akhirnya Bilang",
        "text": "Setelah lulus dan sama-sama bekerja, kami tetap jadi orang pertama yang dicari kalau ada kabar baik atau hari yang buruk. Raka butuh tiga kali gagal bilang sebelum akhirnya berhasil mengatakannya di parkiran kantor Anin. Jawaban Anin: \"Lama banget.\"",
        "photo": null
      },
      {
        "id": "ls3",
        "yearsBeforeWedding": 3,
        "title": "Setahun Dua Kota",
        "text": "Raka dipindahtugaskan ke Surabaya. Selama setahun kami bolak-balik naik kereta tiap dua minggu dan menelepon tiap malam, kadang cuma untuk diam bersama. Dari situ kami belajar bahwa yang berat dari jarak adalah kabar yang terlambat sampai, bukan kilometernya.",
        "photo": {
          "id": "ls3",
          "src": "./assets/images/story-3.webp",
          "alt": "Pemandangan jendela kereta pagi yang cerah dengan dua tiket perjalanan",
          "width": 1086,
          "height": 1448,
          "orientation": "portrait",
          "brief": "Foto naratif tentang perjalanan dan jarak dengan nuansa siang hari yang bersih.",
          "aiPrompt": "Aesthetic sunlit travel photo looking out a clean modern train window toward blue sky and bright landscape, two paper train tickets and a coffee cup resting on the light tray table, calm nostalgic mood"
        }
      },
      {
        "id": "ls4",
        "yearsBeforeWedding": 2,
        "title": "Raka Pulang",
        "text": "Raka kembali ke Jakarta, dan untuk pertama kalinya kami bisa makan malam tanpa melirik jam. Obrolan kami berubah pelan-pelan: bukan lagi \"akhir pekan ke mana\", tapi \"nanti kita tinggal di mana\".",
        "photo": null
      },
      {
        "id": "ls5",
        "yearsBeforeWedding": 1,
        "title": "Reservasi yang Salah Tanggal",
        "text": "Raka sudah menyiapkan kejutan di sebuah restoran, tapi reservasinya salah tanggal. Akhirnya dia melamar di teras rumah Anin, dengan cincin yang sebulan terakhir ia bawa-bawa di dalam tas. Anin bilang iya, lalu menertawakan reservasinya.",
        "photo": {
          "id": "ls5",
          "src": "./assets/images/story-5.webp",
          "alt": "Raka dan Anin berpelukan bahagia di teras putih diterangi cahaya sore cerah",
          "width": 1086,
          "height": 1448,
          "orientation": "portrait",
          "brief": "Momen lamaran yang jujur, hangat, dan tidak dipose berlebihan.",
          "aiPrompt": "Candid romantic photo of a young Indonesian couple hugging and laughing joyfully on a bright white sunlit house terrace in late afternoon golden-blue light, minimalist engagement ring visible, authentic documentary feel"
        }
      }
    ]
  },
  "gallery": {
    "title": "Potret Kami",
    "subtitle": "Beberapa momen yang ingin kami bagikan",
    "photos": [
      {
        "id": "g01",
        "src": "./assets/images/gallery-01.webp",
        "alt": "Anin dan Raka berjalan di lorong putih cerah dengan bayangan daun",
        "caption": "Jalan sore",
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Indonesian couple in white and light blue attire walking hand in hand along a sunlit white stone pathway with crisp blue sky above"
      },
      {
        "id": "g02",
        "src": "./assets/images/gallery-02.webp",
        "alt": "Raka menuang kopi untuk Anin di teras putih terang",
        "caption": "Sarapan",
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Young Indonesian couple smiling over morning coffee at a bright white outdoor terrace table with blue coastal breeze vibes"
      },
      {
        "id": "g03",
        "src": "./assets/images/gallery-03.webp",
        "alt": "Dua tangan saling menggenggam dengan cincin sederhana",
        "caption": null,
        "width": 1254,
        "height": 1254,
        "orientation": "square",
        "aiPrompt": "Close-up sunlit photo of couple hands gently intertwined showing minimalist gold wedding rings against soft white linen fabric"
      },
      {
        "id": "g04",
        "src": "./assets/images/gallery-04.webp",
        "alt": "Anin tertawa sambil menoleh ke samping di bawah sinar matahari",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Candid sunlit portrait of a smiling Indonesian bride looking over her shoulder in a flowing white dress, bright airy outdoor background"
      },
      {
        "id": "g05",
        "src": "./assets/images/gallery-05.webp",
        "alt": "Pasangan duduk di tepi dermaga menatap laut biru cerah",
        "caption": "Dermaga",
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Wide scenic photo of a couple sitting together on a clean wooden pier looking out over calm sparkling azure water under a clear blue sky"
      },
      {
        "id": "g06",
        "src": "./assets/images/gallery-06.webp",
        "alt": "Raka merapikan jas biru mudanya sambil tersenyum",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Crisp daylight portrait of an Indonesian groom adjusting his light blue blazer cuff with a relaxed smile near white minimalist columns"
      },
      {
        "id": "g07",
        "src": "./assets/images/gallery-07.webp",
        "alt": "Detail buket bunga putih dan biru lembut di atas meja cerah",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Minimalist modern wedding bouquet of white roses, baby's breath, and soft blue delphinium resting on a sunlit white marble surface"
      },
      {
        "id": "g08",
        "src": "./assets/images/gallery-08.webp",
        "alt": "Pasangan berdansa santai di halaman terbuka",
        "caption": "Dansa tanpa musik",
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Joyful Indonesian couple slow dancing playfully in an airy sunlit courtyard with white walls and soft shadows"
      },
      {
        "id": "g09",
        "src": "./assets/images/gallery-09.webp",
        "alt": "Anin memandang keluar jendela besar yang bermandikan cahaya biru langit",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Serene back-view photo of an Indonesian bride in a sleek white gown standing by a tall arched window looking at bright blue sky"
      },
      {
        "id": "g10",
        "src": "./assets/images/gallery-10.webp",
        "alt": "Momen hangat bersama keluarga di taman cerah",
        "caption": "Bersama keluarga",
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Warm sunlit outdoor group portrait of a smiling Indonesian couple with close family in coordinated white and pastel blue outfits in a bright garden"
      },
      {
        "id": "g11",
        "src": "./assets/images/gallery-11.webp",
        "alt": "Dua pasang sepatu pernikahan berdampingan di tangga batu putih",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Minimalist aesthetic detail shot of bride white heels and groom classic leather loafers placed side by side on bright sunlit white stone steps"
      },
      {
        "id": "g12",
        "src": "./assets/images/gallery-12.webp",
        "alt": "Raka mencium kening Anin dengan latar langit sore biru lembut",
        "caption": null,
        "width": 1086,
        "height": 1448,
        "orientation": "portrait",
        "aiPrompt": "Tender romantic portrait of an Indonesian groom gently kissing the bride's forehead outdoors against a luminous pastel blue afternoon sky"
      }
    ]
  },
  "rsvp": {
    "title": "Konfirmasi Kehadiran",
    "subtitle": "Kehadiran Anda adalah kebahagiaan bagi kami",
    "intro": "Mohon kabari kami, ya, supaya kami bisa menyiapkan tempat terbaik untuk Anda.",
    "deadlineLabel": "Mohon konfirmasi paling lambat",
    "attendanceOptions": [
      {
        "value": "yes",
        "label": "Hadir"
      },
      {
        "value": "no",
        "label": "Tidak Hadir"
      },
      {
        "value": "maybe",
        "label": "Belum Pasti"
      }
    ],
    "maxGuests": 4,
    "submitLabel": "Kirim Konfirmasi",
    "successText": "Terima kasih, konfirmasinya sudah kami terima.",
    "errorText": "Maaf, konfirmasi belum terkirim. Coba lagi sebentar ya."
  },
  "guestbook": {
    "title": "Ucapan & Doa",
    "subtitle": "Doa hangat dari keluarga dan sahabat",
    "intro": "Tinggalkan ucapan dan doa terbaik untuk perjalanan baru kami.",
    "emptyText": "Belum ada ucapan. Jadilah yang pertama.",
    "submitLabel": "Kirim Ucapan",
    "loadMoreLabel": "Muat lebih banyak",
    "pageSize": 5,
    "maxMessageLength": 300,
    "messages": [
      {
        "id": "m01",
        "name": "Dewi Lestari",
        "message": "Selamat ya Anin, Raka! Semoga lancar sampai hari H.",
        "daysAgo": 12,
        "time": "09:14"
      },
      {
        "id": "m02",
        "name": "Pak Budi & Keluarga",
        "message": "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Kami turut berbahagia.",
        "daysAgo": 12,
        "time": "11:40"
      },
      {
        "id": "m03",
        "name": "Tasya",
        "message": "Akhirnyaaa! Aku udah lihat kalian dari zaman kantin kampus. Selamat ya!",
        "daysAgo": 11,
        "time": "08:05"
      },
      {
        "id": "m04",
        "name": "Rizky Ramadhan",
        "message": "Congrats bro! Sampai ketemu di hari H.",
        "daysAgo": 11,
        "time": "19:22"
      },
      {
        "id": "m05",
        "name": "Tante Maya",
        "message": "Anin, dari kecil Tante lihat kamu tumbuh. Sekarang Tante senang lihat kamu ketemu orang yang tepat. Semoga rumah tangga kalian penuh tawa dan sabar. Tante doakan yang terbaik buat kalian berdua.",
        "daysAgo": 10,
        "time": "07:30"
      },
      {
        "id": "m06",
        "name": "Kevin",
        "message": "Selamat menempuh hidup baru!",
        "daysAgo": 10,
        "time": "13:10"
      },
      {
        "id": "m07",
        "name": "Nadia Putri",
        "message": "Raka, jagain Anin ya. Anin, sabarin Raka ya. Selamat, sahabat-sahabatku!",
        "daysAgo": 9,
        "time": "10:00"
      },
      {
        "id": "m08",
        "name": "Keluarga Besar Wijaya",
        "message": "Selamat atas pernikahannya. Semoga langgeng dan selalu bahagia.",
        "daysAgo": 8,
        "time": "16:45"
      },
      {
        "id": "m09",
        "name": "Mbak Laras",
        "message": "Undangannya bagus banget. Nggak sabar datang!",
        "daysAgo": 6,
        "time": "09:00"
      },
      {
        "id": "m10",
        "name": "Fajar",
        "message": "Barakallah, semoga dilancarkan semuanya.",
        "daysAgo": 3,
        "time": "21:18"
      }
    ]
  },
  "gift": {
    "title": "Tanda Kasih",
    "subtitle": "Berbagi kebahagiaan tanpa paksaan",
    "intro": "Doa restu Anda sudah sangat berarti bagi kami. Kalau ingin berbagi tanda kasih, bisa lewat salah satu cara di bawah ini, tapi sama sekali tidak wajib.",
    "copyLabel": "Salin Nomor",
    "copiedLabel": "Tersalin",
    "copyFallbackLabel": "Salin manual",
    "methods": [
      {
        "id": "bank-1",
        "type": "bank",
        "provider": "BCA",
        "logoSrc": "./assets/icons/bca.png",
        "accountNumber": "1234567890",
        "accountName": "Anindya Putri Prameswari"
      },
      {
        "id": "bank-2",
        "type": "bank",
        "provider": "Mandiri",
        "logoSrc": "./assets/icons/mandiri.png",
        "accountNumber": "9876543210123",
        "accountName": "Raka Aditya Wijaya"
      },
      {
        "id": "ewallet-1",
        "type": "ewallet",
        "provider": "GoPay",
        "logoSrc": "./assets/icons/gopay.png",
        "accountNumber": "081234567890",
        "accountName": "Anindya Putri Prameswari"
      }
    ],
    "shippingAddress": {
      "label": "Kirim Hadiah",
      "recipient": "Anindya & Raka",
      "address": "Jl. Cempaka Raya No. 12, Kebayoran Baru, Jakarta Selatan 12120",
      "phone": "081234567890"
    }
  },
  "closing": {
    "eyebrow": "SAMPAI JUMPA DI HARI BAHAGIA",
    "headline": "Terima Kasih",
    "text": "Terima kasih sudah meluangkan waktu membuka undangan ini. Kehadiran dan doa Anda sangat berarti bagi kami.",
    "salam": "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
    "signature": "Salam hangat,",
    "names": "Anin & Raka",
    "photo": {
      "id": "closing",
      "src": "./assets/images/closing.webp",
      "alt": "Anin dan Raka berpegangan tangan memandang cakrawala laut dan langit cerah",
      "width": 1086,
      "height": 1448,
      "orientation": "portrait",
      "brief": "Foto penutup lanskap yang cerah dan tenang dengan ruang untuk teks di sisi kiri/tengah.",
      "aiPrompt": "Serene wide coastal landscape photo of a young Indonesian couple from behind holding hands while looking out at a bright turquoise horizon and sunlit sky, clean modern vacation editorial mood, warm sunlight"
    },
    "showBrandFooter": true
  }
};
