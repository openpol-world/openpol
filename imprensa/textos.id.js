// The press page. The words came from the people who started this: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Pers', descricao: 'Fakta, siaran pers, wawancara, dan gambar OpenPOL, untuk menceritakan kisah ini, yang mendukung atau yang menentang.',
  h: 'Pers', lide: 'Semua yang kamu perlukan untuk menceritakan kisah ini, mendukung atau menentang.', p: 'Boleh menyalin, mengutip, dan memakai gambarnya tanpa minta izin. Kalau kamu menemukan kesalahan kami, ceritakan juga.',
  botoes: { escrever: 'Tulis ke kami', kit: 'Unduh kit pers', real: 'Apa yang nyata dan apa yang tidak' }, assunto: 'Pers',
  contato: { h: 'Kontak', p: ['Ini satu-satunya email kami. Sebutkan nama mediamu dan tenggat waktumu.', 'Kami menjawab secara tertulis; kami tidak memberi wawancara dengan nama, wajah, atau suara.'] },
  indice: 'Di halaman ini', copiar: 'Salin', copiarEmail: 'Salin alamat email', copiado: 'Tersalin.', naMao: 'Teksnya sudah ditandai. Salin dengan papan ketik atau lewat menu di HP-mu.', aspas: ['“', '”'],
  palavras: { h: 'Singkatnya', lista: [
    ['Satu kalimat', 'OpenPOL adalah proyek terbuka untuk membangun kecerdasan buatan yang menjadi milik semua orang, dimulai dengan melindungi orang yang diserang di internet.'],
    ['Satu paragraf', 'OpenPOL adalah proyek terbuka berskala dunia untuk membangun kecerdasan buatan yang menjadi milik semua orang. Tugas pertamanya nanti adalah membantu orang, usaha kecil, dan kelompok yang diserang di internet. Proyek ini dibuka untuk umum pada 25 Desember 2026 oleh lima orang dari tiga benua, yang memilih tidak mencantumkan nama. Kode dan aturannya terbuka. Proyek ini masih dibangun dan belum menangani kasus.']
  ] },
  real: { h: 'Apa yang nyata dan apa yang tidak', colunas: [
    ['Sudah berguna sekarang', [`Kontak resmi dari ${PAISES_NA_LISTA} negara, dengan sumber dan tanggalnya`, 'Langkah-langkah pertama untuk usaha yang diserang', 'Paket terbuka berisi nomor telepon darurat', 'NeoCOP, yang mengobrol lewat model pinjaman, untuk usia 18 tahun ke atas', 'Seluruh kodenya, untuk dibaca dan diuji']],
    ['Hanya contoh', ['Kantor Polisi, dengan kasus karangan', '“Lapor kejahatan”: tidak ada yang dikirim kepada siapa pun', 'Ruang-ruang lain di situs ini']],
    ['Belum ada', ['AI kami sendiri', 'Penanganan kasus', 'Penyelidikan kasus nyata', 'Sel Tahanan, yang baru berupa gagasan', 'Pengurus terpilih']]
  ] },
  fatos: { h: 'Fakta', lista: [
    ['Dibuka untuk umum', '25 Desember 2026.'],
    ['Siapa yang memulai', 'Lima orang, dari tiga benua, tanpa mencantumkan nama.'],
    ['Bahasa di situs', `${IDIOMAS.length}.`],
    ['Kontak resmi', `${PAISES_NA_LISTA} negara.`],
    ['Tes otomatis', 'Lebih dari 1.200. Siapa saja bisa menjalankannya.'],
    ['Serah terima kepemimpinan', 'Kalau sudah ada 50 orang, dari 10 negara, masing-masing dengan 12 jam kerja yang hasilnya diterima, dan daftarnya sudah dibuka selama 21 hari, komunitas memilih Pengurus pertama. Para pendiri tinggal punya satu kursi dari sebelas.'],
    ['Uang', 'Donasi dalam bitcoin, di dompet yang terbuka untuk umum. Setiap pengeluaran butuh dua dari tiga kunci. Saat ini, ketiganya dipegang para pendiri. Satu juta dolar nilainya sama dengan dua belas jam kerja: satu suara. Suara yang didapat lewat donasi tidak pernah lebih dari sepertiga, dan tidak dihitung dalam pemilihan Pengurus pertama.'],
    ['Koin atau token', 'Tidak ada dan tidak akan pernah ada.'],
    ['Teknologi pinjaman', 'NeoCOP memakai model dari Anthropic, dan suaranya dari ElevenLabs.'],
    ['Dibuat dengan AI', 'Manusia yang memikirkan, memilih, dan mengarahkan; sebuah AI menulis kode dan teksnya bersama mereka.']
  ] },
  casa: { h: 'Di dalam rumah ini', lista: [
    ['Kantor Polisi', 'Contoh', 'Orang menceritakan apa yang terjadi dan melihat akan seperti apa penanganannya: melindungi dulu, membuka kasus, mengikuti jejak, dan mendesak pihak yang bisa menyelesaikannya. Kasusnya karangan.'],
    ['Lapor kejahatan', 'Contoh', 'Menunjukkan bagaimana seseorang bisa menceritakan sebuah kejahatan tanpa memperlihatkan wajahnya. Dari ceritanya dihapus nama, tempat, dan gaya bicara; dari fotonya dihapus jejaknya; fakta dan pendapat dipisahkan. Apa pun yang ditulis di sana tidak keluar dari perangkat. Dan aturannya ada di layar: laporan bukan bukti.'],
    ['Penyelidikan', 'Belum ada', 'Kalau rumah ini sudah dibuka, AI dan orang-orang terlatih akan mengikuti jejak bersama-sama, dan yang memeriksa tidak pernah sama dengan yang menyelidiki. Tidak ada yang membobol, berpura-pura menjadi orang lain, atau berbicara dengan orang yang dicurigai. Buktinya diserahkan kepada pihak berwenang.'],
    ['Sel Tahanan', 'Masih berupa gagasan', '“Kami tidak mengurung orang. Kami mengurung ancaman.” Bentuknya nanti komputer terisolasi, tanpa internet, tempat virus dan penipuan dipelajari untuk dijadikan perlindungan. Setiap sel hanya bisa dibuka oleh dua orang. Belum ada yang merancang sel yang aman.'],
    ['NeoCOP', 'Berfungsi, pinjaman', 'Dialah suara yang menyambut siapa pun yang datang. Dia mengobrol lewat teks atau suara, berjalan dengan model milik perusahaan lain, dan punya batas pemakaian per hari. Dia tidak pernah menelepon siapa pun, tidak pernah meminta uang, dan tidak pernah meminta kata sandi.'],
    ['Pengurus', 'Belum dipilih', 'Sebelas kursi: lima dipilih, lima diundi, dan satu untuk para pendiri. Uang tidak bisa membeli kursi, juga tidak bisa membeli suara kedua.']
  ] },
  historias: { h: 'Kisah yang bisa diceritakan', cuidado: 'Hati-hati', lista: [
    { h: 'Nomor-nomor yang tidak tercantum.', p: 'Kami membaca daftar publik nomor darurat yang dipakai oleh program dan HP. Di 13 negara, ada nomor resmi yang tidak tercantum di libphonenumber; di 8 negara, ada yang tidak tercantum di daftar Android.', cuidado: 'kami membaca daftar, bukan menguji HP. Ini tidak membuktikan bahwa ada panggilan yang gagal.', liga: 'Lihat perbandingannya (dalam bahasa Inggris)' },
    { h: 'Bisakah sebuah AI menjadi milik semua orang?', p: 'Proyek yang mengkritik perusahaan-perusahaan besar dan mengakui bahwa hari ini memakai teknologi salah satunya.' },
    { h: 'Para pendiri yang jalan keluarnya tertulis dalam aturan.', p: 'Lima orang yang tidak dikenal siapa pun menulis aturan yang mengambil kepemimpinan dari tangan mereka sendiri.' },
    { h: 'Percaya pada orang yang tidak mencantumkan nama.', p: 'Mereka meminta supaya tidak ada yang percaya, dan supaya semua orang memeriksa. Apakah itu cukup?' },
    { h: 'Polisi tanpa polisi.', p: 'Apa yang bisa dilakukan sebuah komunitas untuk melawan kejahatan digital, dan di mana mereka harus berhenti.' }
  ] },
  frases: { h: 'Kutipan yang bisa dipakai', atribui: 'salah satu pendiri OpenPOL, yang tidak mencantumkan nama mereka', p: 'Semuanya dari wawancara yang sudah disetujui.', como: 'Atribusi', lista: [
    'Kami tidak mencari persetujuan. Kami mencari orang yang mau membantu menemukan apa yang belum bisa kami lihat.',
    'Kami tidak meminta kepercayaan tanpa syarat. Kami ingin menyediakan kondisi supaya kepercayaan itu bisa dibangun.',
    'Kami tidak akan menjanjikan layanan, keamanan, atau bantuan yang belum mampu kami berikan.',
    'Tidak masuk akal kalau kami membela desentralisasi untuk dunia, tapi mempertahankan struktur yang selamanya terpusat di dalam proyek kami sendiri.'
  ], ler: 'Baca wawancara lengkapnya' },
  dificeis: { h: 'Pertanyaan sulit', lista: [
    ['Apakah kalian polisi?', 'Kami bukan pihak berwenang. “Polisi digital” adalah nama sebuah gagasan: orang-orang biasa yang saling melindungi. Kami tidak menangkap, tidak menghukum, tidak menyerang, dan tidak menggantikan polisi di negara mana pun.'],
    ['Kenapa harus percaya pada orang yang tidak menyebutkan identitasnya?', 'Jangan percaya: periksa. Kode, aturan, dan keuangannya terbuka. Anonimitas tidak membuat kami kebal hukum.'],
    ['Siapa yang mengendalikan uangnya?', 'Saat ini, para pendiri. Dua dari mereka, bersama-sama, bisa menggerakkan isi brankas. Kami mengatakannya karena ini keterbatasan yang nyata, dan baru berakhir kalau Pengurus terpilih sudah menerima kuncinya.'],
    ['Kalian mengkritik perusahaan besar dan memakai teknologi salah satunya?', 'Ya. Dari situlah kami bisa memulai, dan bukan di situ kami ingin menetap.'],
    ['Apakah ini yang pertama di dunia?', 'Ada proyek-proyek lain yang membantu korban, dan sebagian melakukannya dengan sangat baik. Yang tidak kami temukan di tempat lain adalah gabungan ini: kode dan aturan yang terbuka, AI yang menjadi milik komunitas, dan serah terima kepemimpinan yang ditetapkan dalam aturan. Kalau kamu tahu yang lain, ceritakan kepada kami.'],
    ['Apakah kalian ada hubungannya dengan OpenPol.org?', 'Tidak. Itu proyek lain dengan nama yang mirip.'],
    ['Bagaimana kalau gagal?', 'Kodenya terbuka. Orang lain bisa melanjutkannya tanpa kami.']
  ] },
  glossario: { h: 'Daftar istilah', lista: [
    ['OpenPOL', 'nama proyek ini. POL ditulis dengan huruf kapital.'], ['NeoCOP', 'tokoh yang mengobrol di situs ini. Saat ini dia berbicara lewat model pinjaman.'],
    ['Kantor Polisi', 'ruang yang menunjukkan bagaimana nanti orang yang diserang akan ditangani.'], ['Lapor kejahatan', 'bagian dari Kantor Polisi untuk orang yang melihat kejahatan.'],
    ['Penelusuran Digital', 'catatan sebuah kasus, dari awal sampai terpecahkan.'], ['Sel Tahanan', 'gagasan tentang komputer terisolasi untuk mempelajari ancaman. Tidak mengurung orang.'],
    ['Penjaga', 'orang yang sudah lulus pelatihan dan ujian untuk ikut menangani kasus. Saat ini belum ada satu pun.'], ['Petugas Patroli', 'orang yang nanti pertama melayani dan mencari penipuan di tempat yang bisa dilihat siapa saja.'],
    ['Pengurus', 'kelompok berisi sebelas orang yang akan memimpin, lewat pemilihan dan undian.'], ['Pendiri', 'lima orang yang memulai.'], ['Brankas', 'dompet donasi yang terbuka untuk umum.'],
    ['Misi', 'tugas yang terbuka bagi siapa saja. Dua belas jam kerja yang hasilnya diterima memberi satu suara, untuk satu tahun.'],
    ['Model AI', 'program terlatih yang memahami dan menulis.'], ['Model terbuka', 'model yang bisa diunduh dan dipakai siapa saja.'],
    ['Deepfake', 'gambar, suara, atau video palsu, dibuat dengan AI, yang meniru seseorang.']
  ] },
  comunicado: { h: 'Siaran pers', copiar: 'Salin siaran pers', titulo: 'OpenPOL dibuka untuk umum dan mengajak dunia membangun AI milik semua orang',
    sub: 'Digagas lima orang yang tidak mencantumkan nama, proyek ini dimulai dengan melindungi orang yang diserang di internet, dan sudah menetapkan dalam aturan bahwa para pendirinya akan melepas kepemimpinan.', dia: '26 Desember 2026.',
    texto: [
      'OpenPOL, proyek komunitas untuk membangun kecerdasan buatan yang tidak dimiliki perusahaan mana pun, kini dibuka untuk umum. Tugas pertama AI itu nanti adalah membantu orang, usaha kecil, dan kelompok yang diserang di internet.',
      `Proyek ini masih dibangun dan mengatakannya secara terbuka: belum menangani kasus dan belum punya AI sendiri. Pengunjung situsnya, yang tersedia dalam ${IDIOMAS.length} bahasa, akan menemukan kontak resmi dari ${PAISES_NA_LISTA} negara serta contoh, dengan kasus karangan, tentang bagaimana sebuah kantor polisi digital dan sistem pelaporan kejahatan akan bekerja.`,
      'Hal pertama yang siap dipakai adalah daftar terbuka nomor telepon darurat. Setelah membandingkannya dengan dua daftar publik yang dipakai oleh program dan HP, proyek ini menemukan bahwa di 13 negara, sedikitnya satu nomor resmi tidak tercantum di libphonenumber; di 8 negara, sedikitnya satu nomor resmi tidak tercantum di daftar publik Android. Yang dibandingkan adalah daftarnya, bukan perangkatnya, dan hasilnya tidak menunjukkan bahwa ada panggilan yang gagal.',
      'Kelima pendirinya, dari tiga benua, memilih tidak mengungkapkan identitas. Kalau sudah ada 50 kontributor dari 10 negara, masing-masing dengan 12 jam kerja yang hasilnya diterima, komunitas akan memilih Pengurus yang berisi sebelas orang. Para pendiri akan tinggal punya satu kursi.',
      '“Kami tidak meminta kepercayaan tanpa syarat. Kami ingin menyediakan kondisi supaya kepercayaan itu bisa dibangun,” kata salah satu dari mereka.',
      'Kodenya terbuka. Proyek ini menerima donasi bitcoin di dompet yang terbuka untuk umum dan menyatakan tidak akan pernah menerbitkan koin atau token.'
    ],
    sobre: ['Tentang OpenPOL', 'proyek terbuka berskala dunia untuk membangun AI milik semua orang, dimulai dengan melindungi orang yang diserang di internet. OpenPOL bukan pihak berwenang dan tidak menggantikan polisi di negara mana pun.'],
    onde: { site: 'Situs', codigo: 'Kode', email: 'Pers' } },
  kit: { h: 'Kit pers', p: 'Pers boleh memakai nama, simbol, wajah NeoCOP, dan tangkapan layar untuk memberitakan OpenPOL, mendukung atau menentang, tanpa minta izin. Tangkapan layar dan teks di kit ini berbahasa Inggris.', tudo: 'Unduh semuanya dalam satu file', videos: ['videos/', 'Video-videonya'], permissao: 'Izinnya, secara tertulis (dalam bahasa Inggris)', trabalhar: ['casa/#imprensa', 'Aku mau bekerja bersama kalian'],
    imagens: { simbolo: 'Simbol, untuk latar terang', 'simbolo-escuro': 'Simbol, untuk latar gelap', neocop: 'NeoCOP', capa: 'Gambar sampul', 'tela-inicio': 'Halaman utama', 'tela-delegacia': 'Kantor Polisi, dengan kasus karangan', 'tela-denuncia': '“Lapor kejahatan”, dengan kasus karangan', 'tela-neocop': 'Percakapan dengan NeoCOP', 'tela-contatos': 'Kontak resmi', 'tela-plano': 'Rencana' },
    textos: { comunicado: 'Siaran pers, dalam bentuk teks (dalam bahasa Inggris)', entrevista: 'Wawancara, dalam bentuk teks (dalam bahasa Inggris)' } }
};
