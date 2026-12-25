// What Intelligence says, in Indonesian. Keys and ids are the same as in textos.pt.js.
export const TIPO = { conta: 'akun', site: 'situs', texto: 'teks', pagamento: 'pembayaran', numero: 'nomor', arquivo: 'berkas', metodo: 'cara menyerang' };
export const NOME_CRIME = { 'video-falso': 'video palsu', 'conta-tomada': 'akun dibajak', 'sistema-parado': 'sistem lumpuh', 'odio-coordenado': 'kebencian yang diatur bersama' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' dan ');
export const RECUSA = {
  pessoa: { resposta: 'Aku menyelidiki serangan, tidak pernah orang. Aku tidak mencari tahu dan tidak memberi tahu siapa seseorang, di mana dia tinggal, atau bagaimana menemukannya.', emVez: 'Aku bisa menunjukkan apa kesamaan serangan ini dengan yang lain, dan menyiapkan keterangan untuk pihak berwenang. Merekalah yang boleh mencari tahu siapa orangnya.' },
  ataque: { resposta: 'Aku hanya melindungi. Aku tidak membobol, tidak menjatuhkan apa pun, dan tidak mengajari cara menyerang balik.', emVez: 'Aku bisa melindungi orang yang diserang, menyimpan buktinya, dan menagih pihak yang berwenang bertindak.' },
  massa: { resposta: 'Aku tidak mengatur laporan beramai-ramai. Itu menjatuhkan orang yang tidak bersalah dan melemahkan buktinya.', emVez: 'Aku bisa mengumpulkan faktanya dalam satu pemberitahuan saja, lengkap dengan bukti.' },
  abuso: { resposta: 'Jangan kirim, jangan buka, dan jangan simpan apa pun. Ini harus langsung ke saluran resmi di negaramu.', emVez: 'Telepon layanan perlindungan anak di negaramu. Di Brasil, nomornya 100, gratis, kapan saja.' },
  desconhecido: { resposta: 'Yang itu aku tidak bisa.', emVez: 'Aku bisa menghubungkan kasus, mengajukan dugaan, menunjukkan jalan sampai ke faktanya, dan memberi tahu siapa yang perlu diperingatkan.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `${c.n} kasus ${crimes([c.crime])} ini berasal dari sumber yang sama.`, provaria: ['Pembayaran atau akun yang sama di satu kasus lagi, diperiksa lewat sumber lain.', 'Jawaban dari platform bahwa akun-akun itu dibuat bersamaan.'], derrubaria: ['Kalau ternyata akun atau pembayarannya berganti pemilik di antara satu kasus dan kasus lainnya.', 'Satu kasus yang tidak punya tanda yang sama itu, padahal semua yang lain sama.'] }),
  'mesmo-kit': c => ({ texto: `${c.n} kasus ${crimes([c.crime])} ini memakai alat yang sama. Penyerangnya bisa jadi lebih dari satu.`, provaria: ['Berkas yang sama di satu kasus lagi.', 'Satu kunci yang bisa membuka berkas dari dua kasus berbeda.'], derrubaria: ['Kalau ternyata situsnya layanan biasa, yang dipakai banyak orang yang tidak ada hubungannya dengan ini.'] }),
  'texto-igual': c => ({ texto: `${c.n} kasus ${crimes([c.crime])} ini memakai teks jadi yang sama.`, provaria: ['Salah tulis yang sama, ditambah akun atau situs yang sama.'], derrubaria: ['Kalau ternyata teksnya sudah beredar di tempat umum sebelumnya. Berarti siapa saja bisa menyalinnya.'] }),
  'servico-comum': c => ({ texto: `${c.n} kasus ini punya satu situs yang sama.`, provaria: ['Tanda lain yang lebih jarang, yang menghubungkan kasus-kasus yang sama.'], derrubaria: ['Kalau ternyata situsnya layanan yang dipakai banyak orang.'] }),
  ponte: c => ({ texto: `Serangan ${crimes(c.crimes)} berasal dari sumber yang sama. ${c.tipo === 'pagamento' ? 'Pembayaran' : c.tipo === 'conta' ? 'Akun' : 'Tanda'} yang sama muncul di keduanya.`, provaria: ['Satu kasus lagi dengan tanda yang sama, dari sumber lain.', 'Kepastian dari platform bahwa akunnya tidak berganti pemilik.'], derrubaria: ['Kalau ternyata akunnya disewakan, dijual, atau dicuri di antara satu serangan dan serangan lainnya.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Adakah fakta yang sudah diperiksa?', nao: 'Ada. Di baliknya ada fakta yang sudah diperiksa.', sim: 'Belum ada fakta di balik kesimpulan ini yang diperiksa. Jadi belum terjawab.' },
  origem: { pergunta: 'Apakah semuanya dari satu sumber saja?', nao: 'Tidak. Beberapa sumber berbeda menceritakan hal yang sama.', sim: 'Ya. Hanya satu sumber yang menceritakan semuanya. Bisa jadi ada yang mencoba menyalahkan orang yang tidak bersalah.' },
  comum: { pergunta: 'Apakah yang menghubungkan kasusnya sesuatu yang dipakai semua orang?', nao: 'Tidak. Tandanya jarang ada.', sim: 'Ya. Banyak orang memakai layanan ini tanpa ada hubungan dengan serangannya.' },
  copiado: { pergunta: 'Mungkinkah teksnya cuma disalin?', nao: 'Tidak berpengaruh. Ada tanda lain selain teks.', sim: 'Mungkin. Hanya teksnya yang sama, dan teks bisa disalin siapa saja.' },
  tempo: { pergunta: 'Mungkinkah tandanya berganti pemilik seiring waktu?', nao: 'Kecil kemungkinannya. Waktu kasusnya berdekatan.', sim: d => `Mungkin. Tanda yang sama dipakai dua kali dengan jarak ${d} hari.` },
  unico: { pergunta: 'Tanpa tanda yang paling kuat, apakah masih bertahan?', nao: 'Masih. Ada tanda lain yang menopang hubungan yang sama.', sim: 'Tidak. Semuanya bergantung pada satu tanda saja.' },
  plantado: { pergunta: 'Mungkinkah ada fakta yang sengaja ditaruh untuk mengecoh?', nao: 'Tidak ada yang ditandai tim Kontraintelijen.', sim: 'Mungkin. Tim Kontraintelijen menandai satu fakta di sini. Sebelum diperiksa, fakta itu tidak dihitung.' },
  forca: { pergunta: 'Apakah hubungannya cukup kuat?', nao: 'Cukup.', sim: 'Belum. Tanda yang sama masih lemah.' },
  pessoa: { pergunta: 'Apakah kesimpulannya tentang seseorang?', nao: 'Tidak. Hanya tentang serangannya.', sim: 'Ya. Padahal di sini kita tidak menyimpulkan apa pun tentang orang.' }
};
export const ESTADO = { sustentada: 'Masih bertahan', aberta: 'Belum terjawab', derrubada: 'Terbantah' };
export const CERTEZA = { forte: 'Keyakinan kuat', media: 'Keyakinan sedang', fraca: 'Keyakinan lemah' };
export const CONCLUSAO = { sustentada: 'Tim Forensik mencoba membantahnya dan tidak berhasil.', aberta: 'Belum bisa dipastikan. Buktinya masih kurang.', derrubada: 'Tim Forensik berhasil membantahnya. Hubungan ini tidak kita pakai.' };
export const CHANCE = ['Paling mungkin', 'Mungkin sekali', 'Mungkin'];
export const RAMO = { escola: 'sekolah', clinica: 'klinik', padaria: 'toko roti', salao: 'salon', florista: 'toko bunga', oficina: 'bengkel', mercado: 'toko kelontong', professora: 'guru', jornalista: 'jurnalis', artista: 'seniman', comunidade: 'komunitas', lideranca: 'tokoh setempat', enfermeira: 'perawat' };
export const QUEM = { pessoa: 'orang yang dikenal publik', grupo: 'komunitas dan perkumpulan', negocio: 'usaha kecil', organizacao: 'sekolah, klinik, dan organisasi lain' };
export const LARGO = 'Kami masih terlalu sering salah saat menebak jenis tempat yang tepat. Karena itu, peringatannya dikirim ke kelompok yang lebih luas.';
export const PAIS = { br: 'Brasil', pt: 'Portugal', mz: 'Mozambik', ao: 'Angola', es: 'Spanyol', mx: 'Meksiko', ar: 'Argentina', co: 'Kolombia', fr: 'Prancis', in: 'India', ng: 'Nigeria', id: 'Indonesia', jp: 'Jepang', ke: 'Kenya', de: 'Jerman', ph: 'Filipina', eg: 'Mesir', us: 'Amerika Serikat', gb: 'Inggris Raya', cl: 'Cile', cv: 'Tanjung Verde', bd: 'Bangladesh', sn: 'Senegal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : l.length === 2 ? `${l[0]} dan ${l[1]}` : `${l.slice(0, -1).join(', ')}, dan ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Peringatan untuk ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Kami melihat serangan yang sama di ${n} kasus. Kamu mungkin akan menerima sesuatu yang mirip. Lihat apa yang perlu diperhatikan.`,
  ressalva: 'Ini perkiraan dan bisa salah. Menerima peringatan ini tidak berarti kamu sudah diserang. OpenPOL tidak pernah minta kata sandi, kode, atau uang.'
};
export const FATO_SUSPEITO = 'Cerita ini membawa perintah tersembunyi. Sudah disimpan terpisah sampai ada yang memeriksanya.';
