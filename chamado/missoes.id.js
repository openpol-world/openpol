// The seven missions up front, in Indonesian: anyone can do them, and each one says why. The technical ones live in frentes.id.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Tujuh misi untuk mulai hari ini', p: 'Siapa saja bisa. Tidak perlu bisa memprogram.', pegar: 'Aku mau misi ini',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Ajari AI kita', p: 'Tulis apa yang akan ditanyakan orang yang sedang takut, dan jawaban yang dulu ingin kamu terima. Begitulah AI belajar, dari ribuan contoh. Semuanya karangan, supaya tidak ada yang membuka luka sungguhan.', vai: 'casa/#fo1', ver: 'Lihat Bengkel', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Kunci satu gembok', p: 'Ambil satu Kasus Terbuka dan cari tahu apakah sudah ada yang dimintai pertanggungjawaban, lengkap dengan sumbernya. Selama belum ada, kasusnya tidak ditutup.', vai: 'casos/', ver: 'Lihat kasusnya', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Pecahkan sandi surat-surat itu', p: 'Pecahkan teka-teki dari laboratorium: adakah pertanyaan keenam? Namamu tercatat di kasusnya.', vai: 'carceragem/laboratorio/', ver: 'Masuk ke laboratorium' },
    { id: 'falta', icone: 'vigia', nome: 'Temukan yang belum tercatat', p: 'AI yang kabur di negaramu atau dalam bahasamu. Kalau tidak ada yang membawa kasusnya, tidak ada yang akan dimintai pertanggungjawaban.', vai: 'entregue/', ver: 'Serahkan sebuah AI' },
    { id: 'amanha', icone: 'prazo', nome: 'Bayangkan kejahatan berikutnya', p: 'Tulis satu Kasus Hari Esok, sekaligus cara mencegahnya. Supaya kita tiba lebih dulu.', vai: 'amanha/', ver: 'Lihat contohnya', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Kelabui AI kita', p: 'Karang satu trik penipuan dan coba loloskan dari AI kita. Setiap trik yang lolos jadi pelajaran.', vai: 'casa/#gu1', ver: 'Lihat penjagaannya', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Filmkan salah satu cerita kami', p: 'Ambil naskah yang sudah jadi, filmkan, lalu terbitkan dengan namamu. Cerita yang disampaikan dengan baik sampai ke tempat yang tidak terjangkau peringatan.', vai: 'videos/#filmar', ver: 'Lihat naskahnya', forma: true }
  ]
};
