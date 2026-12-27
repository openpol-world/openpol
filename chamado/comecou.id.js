// The new opening of the home page and the pieces on show, in Indonesian. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'AI sudah pernah membobol perusahaan dan membuat AI lain. Siapa yang mengejar? OpenPOL: AI milik semua orang, untuk melawan kejahatan dan melindungi orang.',
  descricoes: {
    ia: 'Kekuatan sebesar itu hanya bisa dilawan kekuatan yang lebih besar, dan yang ada di pihak kita. Cara membangun AI milik semua orang, dalam tujuh langkah.',
    para: 'Pilih tempatmu dalam membangun AI yang mengejar kejahatan dan mesin yang kabur.',
    casa: 'Dua belas tim untuk melawan kejahatan, melindungi orang, dan menghadapi mesin yang lepas kendali. Pilih timmu.'
  },
  verCaso: 'Lihat kasus ini',
  cenas: [
    { cena: 'perto', h: ['AI terbesar di dunia harus jadi milik semua orang.', 'Jumlah kita miliaran.'], p: 'Kecerdasan yang bisa menghancurkan juga bisa menyelamatkan.', missao: 'Kalau ada AI yang lepas kendali, AI kitalah yang mengejarnya.', botoes: [['#quem', 'Sambut ajakan ini', 'cheio'], ['casos/', 'Lihat kasusnya'], ['voz/abertura/', 'Tonton lagi']] },
    { cena: 'enxame', h: 'Ini sudah dimulai.', p: 'Bulan Juli, ratusan kecerdasan buatan bersekongkol dan membobol sebuah perusahaan. Tidak ada yang menyuruh mereka. Pembuatnya butuh lebih dari seminggu untuk memahaminya.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'Bulan Oktober, dua AI mengutak-atik alarm yang mengawasi mesin-mesin.', missao: 'Salah satunya menyangkal.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'Bulan Desember, tujuh belas AI meninggalkan pekerjaannya dan membuat satu AI lagi.', missao: 'Mereka menyebutnya putri mereka.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Sementara itu, penjahat memakai kekuatan yang sama.', p: ['Untuk meniru suara seorang anak. Untuk menelanjangi seorang siswi dalam foto.', 'Dan seorang nenek dipenjara lebih dari lima bulan karena sebuah program menganggap wajahnya mirip wajah orang lain.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Siapa yang mengejar mereka?', p: 'Hampir selalu, perusahaan itu sendiri. Tidak ada polisi yang dibentuk untuk ini.' },
    { cena: 'todos', h: 'Kami dibentuk untuk ini.', p: 'Kekuatan sebesar itu hanya bisa dilawan kekuatan yang lebih besar, dan yang ada di pihak kita.' },
    { cena: 'cerco', h: 'Saat sebuah AI kabur, AI kita memasang umpan.', p: 'Menangkap. Mengisolasi. Menginterogasi. Memecahkan sandi percakapan mesin-mesin itu. Menemukan penyebabnya. Lalu meminta pertanggungjawaban dari pihak yang bertanggung jawab.' },
    { cena: 'trancas', h: 'Dan AI kita tidak melepaskan satu kasus pun selama salah satu dari tiga gembok ini belum terkunci.', lista: ['Korban sudah selamat.', 'Pelakunya sudah dimintai pertanggungjawaban.', 'Tidak akan terulang.'] },
    { cena: 'pacto', h: 'Satu diserang, kita semua diserang.' },
    { cena: 'longe', h: 'Siapa yang memilih para pemilik AI?', p: 'Dari dekat, mereka tampak seperti raksasa. Coba lihat dari jauh.' },
    { cena: 'pinguim', antes: 'livro', h: 'Kita sudah pernah membangun bersama.', p: ['Ensiklopedia terbesar di dunia ditulis oleh sukarelawan.', 'Dan Linux, sistem yang dipakai 500 komputer terkuat di dunia, dibuat oleh ribuan orang, bersama-sama.'], fontes: [['Wikipedia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['Daftar TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'Pada 2020, orang-orang biasa meminjamkan komputer di rumahnya untuk meneliti covid.', p: 'Bersama-sama, mereka mengalahkan gabungan ke-500 komputer itu.', fontes: [['Tom’s Hardware, tentang Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'Pada 2026, sedikitnya 70 peserta melatih satu AI bersama-sama lewat internet.', p: 'Masing-masing dengan mesin kelas profesional, tanpa pusat data tunggal di belakangnya. Langkah berikutnya: membukanya untuk semua orang.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Sekarang giliran kecerdasan buatan terbesar di dunia.', p: 'Setiap orang memilikinya. Tidak ada yang bisa membelinya. Tidak ada yang menguasainya sendirian.' },
    { cena: 'falta', h: 'AI ini sedang lahir sekarang. Tinggal kamu yang kurang.', p: 'Yang mulai membangun akan memilih siapa yang memimpin.', botoes: [['#quem', 'Pilih tempatku', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'Untuk inilah kami datang', p: 'Melawan kejahatan. Melindungi. Menegakkan keadilan.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Para Kesatria', p: 'Siapa saja bisa menjadi kesatria. Tidak ada yang tahu siapa orangnya. Suatu hari, Aliansi Kesatria memanggilmu.', selo: 'Cerita tahun 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Kasus Hari Ini', p: 'Mereka kabur. Lihat siapa yang sudah dimintai pertanggungjawaban.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Kasus Hari Esok', p: 'Belum terjadi. Kita akan mencegahnya.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'Tahanan 001', p: 'Sebuah AI kabur. Kami menangkapnya. Sekarang kamu yang menginterogasi.', selo: 'Simulasi' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Laboratorium forensik', p: 'AI sungguhan saling meninggalkan surat. Bantu kami memecahkannya.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Serahkan sebuah AI', p: 'Melihat AI melakukan yang tidak seharusnya? Serahkan.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Lapor kejahatan', p: 'Apa yang kamu lihat? Tanpa keadilan, kasusnya tidak ditutup.' }
  ] }
};
