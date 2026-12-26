// What this house costs, where the AI starts, what each person risks, who is here and the help button, in Indonesian.
export default {
  lang: 'id',
  sos: 'SOS, minta bantuan. Hanya contoh',
  pedimos: { h: 'Platform seperti ini butuh tenaga manusia dan juga peralatan. Dua-duanya berat.', p: 'Karena itu kami meminta keduanya sekaligus, sejak hari pertama.', botao: 'Lihat biayanya' },
  maquina: 'Meminjamkan komputer atau kredit komputasi baru dibuka saat ada pelatihan AI yang pertama. Sampai saat itu, ceritakan di GitHub apa yang kamu punya, bisa dilihat semua orang: itu membantu kami menyusun rencana, dan belum menambah jam.',
  primeiro: { p: 'Langkah pertama: menyambungkan model terbuka dan mengumumkan nilainya di ujian kita.', botao: 'Lihat misinya' },
  base: { h: 'AI kita berangkat dari mana', p: ['Kita mulai dengan model terbuka berisi 2,8 triliun parameter, buatan sebuah perusahaan, Moonshot AI.', 'Bersamaan dengan itu, kita akan melatih AI kita sendiri dari nol, mulai dari yang kecil.', 'Aliansi Kesatria memberi suara untuk setiap langkahnya.'], fonte: ['Halaman resmi model ini', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Siapa yang ada di sini', p: 'Orang-orang sungguhan, dengan nama samaran pilihan masing-masing.', recado: q => `Pesan dari ${q}` },
  pais: { p: 'Satu kontak saja sudah membantu. Ini misi beberapa menit: menemukan nomornya di halaman resmi, lalu menyimpan sumber dan tanggalnya.', relogio: 'Negaranya diambil dari jam dan bahasa di perangkatmu. Pilihanmu tetap ada di perangkat itu.', botao: 'Lihat misinya' },
  fila: { h: 'Siapa yang nanti ditolong lebih dulu', p: ['Antreannya nanti mengikuti tingkat bahayanya: nyawa yang terancam dan anak-anak lebih dulu, lalu serangan yang saat itu sedang terjadi, lalu yang lainnya. Kalau sama, yang datang lebih dulu.', 'Menyumbang tidak membuat siapa pun didahulukan.', 'Perusahaan yang butuh jaminan bisa menjalankan salinannya sendiri, dengan komputernya sendiri.', 'Perusahaan yang menyumbang menambah kapasitas untuk semua orang.'] },
  semSaida: 'Belum ada uang yang keluar dari brankas.',
  outraMoeda: { botao: 'Menyumbang dengan mata uang lain', aviso: 'Bingkai ini milik NOWPayments. Begitu kamu membukanya, mereka tahu kamu pernah ke sini. Donasinya lewat dulu di akun OpenPOL di NOWPayments. Yang bisa kamu periksa di catatan publik adalah masuknya uang itu ke brankas.', minimo: 'Jumlah paling kecil sekitar 13 dolar, dan bisa berubah. Mereka mengenakan biaya: 1%, menurut halaman harga mereka.', onde: 'Mereka tidak melayani orang yang berada di Amerika Serikat, Uni Eropa, Inggris Raya, Uni Emirat Arab, dan Rusia.',
    ingles: 'Bingkainya milik mereka, dalam bahasa Inggris.', endereco: 'Alamat yang muncul di sini milik NOWPayments, hanya untuk donasi ini. Uangnya lewat dulu di akun OpenPOL di sana, lalu diteruskan ke brankas kami.', titulo: 'Bingkai donasi NOWPayments' },
  custo: {
    h: 'Berapa biaya AI kita', p: 'Lima tingkat, dari yang sudah bisa dilakukan sampai yang paling sulit.', selo: 'Perkiraan kami sendiri', colunas: ['Tingkat', 'Mesin', 'Uang'],
    degraus: [
      ['Memberi aturan kita ke model yang sudah ada', 'Model terbuka bekerja dengan aturan kita, disewa dari pihak yang sudah menjalankannya.', 'Tidak pakai mesin kita sendiri', v => `US$ ${v} per kasus`],
      ['Melatih khusus model kecil', 'Model terbuka yang kecil mempelajari penipuan dan cara mendampingi orang.', '8 kartu grafis selama 10 jam', v => `US$ ${v} per putaran`],
      ['Menyetel model besar', 'Model berisi 2,8 triliun parameter mempelajari pekerjaan kita.', 'Paling sedikit 16 kartu grafis', v => `US$ ${v} per hari pelatihan`],
      ['Menjalankan model besar tanpa henti', 'Siang dan malam, di komputer yang disewa hanya untuk kita.', 'Paling sedikit 16 kartu grafis', (a, b) => `US$ ${a} sampai ${b} per bulan`],
      ['Melatih model kita sendiri dari nol', 'Dengan 72 miliar parameter, seukuran model yang sudah pernah dilatih bersama-sama lewat internet. Yang pertama nanti kecil, dan biayanya lebih kecil.', '135 kartu grafis selama 54 hari', (a, b) => `US$ ${a} sampai ${b}`]
    ],
    abrir: 'Lihat seluruh hitungannya', conta: [
      ['Memberi aturan kita ke model yang sudah ada', 'Hitungan per kasus ada tepat di bawah, di bagian “Berapa biaya melindungi satu orang”.'],
      ['Melatih khusus model kecil', '8 kartu grafis × 10 jam × US$ 11 per jam. Itu harga yang kami baca untuk menyetel model besar. Memakai harga yang sama untuk model kecil adalah dugaan kami.'],
      ['Menyetel model besar', '16 kartu grafis × 24 jam × US$ 11 per jam. Jumlah kartunya adalah dugaan: untuk menyimpan modelnya saja perlu 1,4 terabyte, dan kami gandakan supaya bisa dipakai bekerja.'],
      ['Menjalankan model besar tanpa henti', '16 kartu grafis × 730 jam, antara US$ 5,14 dan US$ 8,81 per jam.'],
      ['Melatih model kita sendiri dari nol', '110 ribu langkah, 30 per putaran, 21 menit per putaran, dengan rata-rata 17 kelompok berisi 8 kartu grafis, antara US$ 5,29 dan US$ 8,81 per jam. Totalnya tidak ada di penelitian itu: hitungannya dari kami.']
    ],
    nota: 'Ini hanya mesinnya, belum termasuk kerja orang-orangnya, data, dan percobaan yang gagal. Semua ini belum pernah kami uji sendiri. Harganya per 24 Desember 2026 dan berubah setiap minggu.',
    fontes: [['Sewa kartu grafis', 'https://singularityresearchfund.com/gpu-prices'], ['Penyetelan model besar', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Pelatihan bersama lewat internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
