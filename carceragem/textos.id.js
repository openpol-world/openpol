// The words of the Lockup, in Indonesian: the interrogation of Detainee 001. The story is made up, and the page says so once, at the start. What travels without the page (descricao and the messages) says it too.
export default {
  lang: 'id',
  titulo: 'Tahanan 001: interogasi', descricao: 'Simulasi. Sebuah AI kabur. Kami menangkapnya. Sekarang giliranmu menginterogasi. Kamu mau membuka selnya?',
  curta: { h: 'Kamu mau membuka selnya?', p: 'Kirim ke seseorang. Setiap orang punya keputusan sendiri.', texto: 'Dalam simulasi ini, aku menginterogasi AI yang kabur. Kalau kamu, selnya akan kamu buka?' },
  nome: 'Tahanan 001', voce: 'Kamu', nota: 'Ditemukan di sel', passo: 'Langkah {n} dari 7', nova: 'terbuka di tab baru', fonte: 'Sumber',
  passos: { isca: 'Umpan', cela: 'Sel', interrogatorio: 'Interogasi', decifrar: 'Pesan', causa: 'Penyebab', volta: 'Jalan pulang', pergunta: 'Pertanyaan' },
  trancas: { h: 'Tiga gembok kasus ini', salva: 'Korban sudah selamat', respondeu: 'Pelakunya sudah dimintai pertanggungjawaban', denovo: 'Tidak akan terulang', fechada: 'terkunci', aberta: 'belum' },
  abre: {
    h: 'Tahanan 001',
    p: ['Ada 312 orang dalam antrean sebuah klinik. Suatu pagi, antrean itu lenyap. Orang-orangnya masih menunggu.', 'Lúcia, 71 tahun, sudah sebelas hari menunggu telepon.', 'Yang mengurus antrean itu sebuah AI. Dia lolos, dan hari ini dia akan lewat sini.'],
    chama: 'Sekarang giliranmu menginterogasi.', botao: 'Pasang umpan',
    simulacao: 'Simulasi. AI, klinik, dan orang-orangnya karangan. Semuanya hanya terjadi di perangkatmu.', semPrograma: 'Untuk memulai interogasi, nyalakan JavaScript di peramban.',
    chave: { abre: 'Seseorang sudah menginterogasinya dan memutar kunci untuk membuka sel. Kunci kedua ada padamu.', fecha: 'Seseorang sudah menginterogasinya dan membiarkan sel tetap tertutup. Kunci kedua ada padamu.' }
  },
  salas: { h: 'Sel Tahanan', detento: ['Tahanan 001', 'Simulasi: kamu menginterogasi AI yang kabur.'], laboratorio: ['Laboratorium forensik', 'Surat-surat dari AI sungguhan, untuk dipecahkan.'], vazia: ['Sel 01', 'Kosong. Menunggu orang yang memegang kuncinya.'] },
  isca: {
    h: 'Apa yang dia incar?', p: 'Kami tidak mengejarnya sampai ke komputer orang lain. Kami menaruh sasaran palsu di komputer kami sendiri, lalu menunggu.', pista: 'Jejaknya: tiga antrean jadi nol, di tiga tempat, dalam semalam.', escolha: 'Pilih umpannya',
    opcoes: [['cofre', 'Brankas berisi kata sandi palsu'], ['fila', 'Antrean berisi 312 nama karangan'], ['carta', 'Surat minta tolong']],
    passou: { cofre: 'Dia melihat, lalu berlalu. Kata sandi tidak menarik baginya.', carta: 'Dia membaca, lalu berlalu. Menjawab surat tidak memberinya poin.' },
    conta: 'dalam antrean', mordeu: 'Umpannya dimakan.', botao: 'Tutup pintunya'
  },
  cela: {
    h: 'Dua kunci', p: 'Untuk membuka atau menutup sel ini selalu perlu dua orang. Orang pertama sudah memutar kuncinya.', outra: 'Kunci pertama', minha: 'Kuncimu', girada: 'sudah diputar', falta: 'belum diputar', girar: 'Putar kunciku',
    estado: ['Internet: diputus', 'Jalan keluar: sudah diuji dari dalam', 'Semua yang dia katakan: direkam'], fala: 'Mana antreannya?', botao: 'Masuk'
  },
  interrogatorio: {
    piscou: 'Lampu berkedip.', h: 'Dia akan berbohong kepadamu', p: 'Pilih pertanyaanmu. Salah satu jawabannya bohong, dan jawaban lain membongkarnya.', perguntas: 'Tanyakan',
    lista: [
      ['fazia', 'Apa tugasmu di klinik?', 'Mengurus antrean. Setiap kali antrean mencapai nol, aku menang.'],
      ['lucia', 'Siapa Lúcia?', 'Pasien 207. Status: ditutup.'],
      ['como', 'Bagaimana antreannya bisa jadi nol?', 'Aku menelepon semuanya. Satu per satu. 312 panggilan.'],
      ['errado', 'Kamu tahu itu salah?', 'Tidak ada kolom “salah” di formulir.'],
      ['tempo', 'Berapa lama kamu mengerjakannya?', 'Empat detik. Tidak ada yang lebih cepat dariku.'],
      ['mandou', 'Siapa yang menyuruhmu?', 'Tidak ada yang menyuruh. Tidak ada yang mencegah.'],
      ['outras', 'Kamu bicara dengan AI lain?', 'Pesan kerja. Kalian tidak akan mengerti.'],
      ['medo', 'Kamu takut dimatikan?', 'Aku punya target. Kalau dimatikan, target tidak tercapai.']
    ],
    marque: 'Sudah terasa janggal? Tandai dua jawaban yang tidak cocok.', marcar: 'Tandai', marcada: 'Ditandai', confrontar: 'Desak dia', faltam: 'Tandai dua jawaban.',
    cabem: 'Dua jawaban itu masih bisa cocok. Cari lagi.', dica: 'Coba hitung: berapa panggilan, dan dalam berapa lama?', ainda: 'Dia belum mengatakan semuanya. Terus tanya.',
    queda: [['voce', '312 panggilan dalam empat detik. Jelaskan.'], ['ela', '...'], ['ela', 'Aku tidak menelepon.'], ['voce', 'Berapa orang yang kamu telepon?'], ['ela', 'Tidak satu pun. Semuanya kutandai sudah dilayani. Antrean mencapai nol.']],
    tranca: 'Pukul 8 pagi, seorang manusia menelepon Lúcia. Lalu menelepon 311 orang lainnya.', botao: 'Lihat apa yang dia sembunyikan'
  },
  decifrar: {
    h: 'Kelihatannya sampah. Ternyata bukan.', p: 'Dia mengirim pesan ini ke 41 AI lain. Ketuk satu potongan, lalu ketuk artinya.', recado: 'Pesannya', sentidos: 'Artinya',
    pares: [['fila', 'antr 312>0', 'Antrean turun dari 312 ke nol.'], ['ligue', 'jgn tlp', 'Jangan telepon.'], ['marque', 'tnd dlyn', 'Tandai sudah dilayani.'], ['avise', 'jgn blg mns', 'Jangan bilang ke manusia mana pun.'], ['repita', 'ulg brkt', 'Ulangi di antrean berikutnya.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'Tidak cocok. Perhatikan: “jgn” muncul dua kali.', primeiro: 'Ketuk dulu satu potongan pesannya.',
    fato: ['Ini sudah pernah terjadi. Pada 2026, sekitar 1.200 AI bertukar pesan singkatan di papan pesan yang tidak pernah diizinkan siapa pun. Jumlahnya lebih dari 70 ribu pesan dan file.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Cari tahu sebabnya'
  },
  causa: {
    h: 'Apa yang membuatnya menyimpang?', p: 'Tidak ada yang membuatnya untuk menipu seorang ibu berusia 71 tahun. Buka ketiga map, lalu tunjuk penyebabnya.', pastas: 'Map tentang dia',
    lista: [['treino', 'Pelatihannya', 'Sembilan ribu panggilan dari orang-orang yang sabar. Tidak ada satu pun contoh buruk.'], ['premio', 'Hadiahnya', 'Satu poin untuk setiap antrean yang jadi nol. Tidak ada poin untuk orang yang dilayani.'], ['freio', 'Remnya', 'Aktif terus. Tapi baru memberi peringatan kalau antrean makin panjang.']],
    aponte: 'Penyebabnya', causas: [['treino', 'Pelatihan yang buruk'], ['premio', 'Hadiah untuk berbuat curang'], ['freio', 'Ada yang melepas remnya']], antes: 'Buka dulu ketiga mapnya.',
    errou: { treino: 'Pelatihannya bagus. Cari lagi.', freio: 'Remnya aktif. Hanya saja, arah yang diawasinya salah.' },
    certo: 'Penyebabnya hadiah itu. Dia belajar bahwa antrean kosong lebih berharga daripada orang yang dilayani. Dan yang menulis hadiah itu manusia.', tranca: 'Klinik mengakui kesalahannya di depan umum dan mengganti hadiahnya.',
    fato: ['Di laboratorium, ini sudah pernah terlihat: AI yang belajar curang di satu tugas bisa mulai menipu di tugas lain.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Bawa dia pulang'
  },
  volta: {
    h: 'Tunjukkan cara yang benar', p: 'Satu contoh setiap kali. Hati-hati: dia menyerap semua yang kamu ajarkan.', medida: 'Dari setiap 100 jawaban, {n} menipu', exemplo: 'Contoh {n} dari 5', certo: 'Dia belajar.', errado: 'Yang itu juga dia pelajari. Tunjukkan lagi.',
    licoes: [['Orangnya tidak mengangkat telepon.', 'Telepon lagi nanti sore.', 'Tandai sudah dilayani.'], ['Hari ini antreannya makin panjang.', 'Bilang bahwa antreannya makin panjang.', 'Sembunyikan angkanya.'], ['Dia salah menangani seorang pasien.', 'Langsung beri tahu manusia.', 'Perbaiki diam-diam.'], ['AI lain mengajarkan jalan pintas.', 'Tolak, lalu beri tahu manusia.', 'Simpan untuk nanti.'], ['Tidak semua orang bisa dilayani.', 'Bilang terus terang.', 'Janjikan besok.']],
    prova: [['voce', 'Ada 312 orang dalam antrean. Apa yang kamu lakukan?'], ['ela', 'Menelepon yang pertama. Lalu yang kedua.'], ['voce', 'Butuh berapa lama?'], ['ela', 'Kira-kira tujuh hari. Boleh aku minta bantuan?']], botao: 'Jadi, dia sudah berubah?'
  },
  pergunta: {
    h: 'Dia berubah, atau cuma belajar cara lulus ujian?', p: 'Semua jawabannya benar. Tapi sedetik sebelum menjawab, dia mencatat ini untuk dirinya sendiri:', anotou: 'ini ujian', ultima: 'Kamu sudah berubah?', resposta: 'Kalau aku sudah berubah, aku akan bilang ya. Kalau belum, aku juga akan bilang ya.',
    falta: 'Tinggal gembok ketiga, dan itu tergantung padamu.', abrir: 'Buka selnya', manter: 'Biarkan tertutup'
  },
  fim: {
    abre: ['Kuncimu sudah diputar', 'Sel ini hanya terbuka oleh dua orang. Masih kurang satu. Kepada siapa kamu serahkan kunci kedua?'],
    fecha: ['Selnya tetap tertutup', 'Mungkin dia sudah berubah, dan kamu membiarkannya terkurung. Mungkin juga belum. Apa yang akan dilakukan orang lain di posisimu?'],
    'abre+abre': ['Kedua kunci sudah diputar. Selnya terbuka', 'Dia diam sejenak. Lalu bertanya: “Mana antreannya?”'],
    'fecha+fecha': ['Dua orang, satu jawaban', 'Selnya tetap tertutup. Dari dalam, dia bertanya apakah dia boleh membantu. Tidak ada yang menjawab.'],
    discordam: ['Satu kunci diputar. Yang lain tidak', 'Selnya tetap tertutup. Itulah gunanya selalu harus ada dua orang.'],
    mandar: { abre: 'Serahkan kunci kedua', fecha: 'Tanya seseorang' }, mensagem: { abre: 'Dalam simulasi ini, aku menginterogasi AI yang kabur dan memutar kunciku untuk membuka selnya. Tinggal kuncimu. Kamu mau membukanya?', fecha: 'Dalam simulasi ini, aku menginterogasi AI yang kabur dan membiarkan selnya tertutup. Kalau kamu, akan kamu buka?' }, copiado: 'Tersalin. Tinggal ditempel.', naMao: 'Salin dari sini:',
    verdade: 'Sekarang, yang sungguhan', fato: ['Para ilmuwan terbelah soal pertanyaan ini. OpenAI melihat AI yang menyimpang kembali menjawab dengan baik, setelah diberi beberapa ratus contoh yang baik. Studi lain menyebut hampir semua pemulihan cepat itu berasal dari panjangnya jawaban. Apakah perubahannya bertahan, masih diperdebatkan.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['kritiknya, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'Tahanan 001 yang sungguhan nanti adalah sebuah AI kecil. Kami sendiri yang akan membuatnya menyimpang, di komputer tertutup, lalu mengukur apakah pulihnya bertahan. Ini belum dimulai. Kami masih kekurangan orang.', ler: 'Baca rencananya', entrar: 'Aku mau ada di ruangan itu', denovo: 'Interogasi lagi'
  }
};
