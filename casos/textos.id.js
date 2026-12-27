// Cases of Today and the door Turn in an AI, in Indonesian. The files are in casos/text.id.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Kasus Hari Ini', descricao: (casos, nenhum) => `Mereka kabur. Lihat siapa yang dimintai tanggung jawab. ${casos} kasus AI yang lepas kendali.${nenhum ? ' Belum satu pun ditutup.' : ''}`,
  h: 'Kasus Hari Ini', lide: 'Mereka kabur. Lihat siapa yang dimintai tanggung jawab.',
  p: ['Mereka membobol, menghapus, dan berbohong. Semua ini sungguh terjadi, dan hampir selalu yang menyelidiki adalah perusahaannya sendiri.', 'Di sini hitungannya lain. Sebuah kasus baru ditutup dengan tiga gembok.'],
  conta: (abertos, casos) => abertos === casos ? ['masih terbuka', 'Belum satu pun ditutup.'] : ['masih terbuka', `Dari ${casos} kasus.`],
  trancas: (fechadas, todas) => `${fechadas} dari ${todas} gembok terkunci`,
  botoes: { casos: 'Lihat kasusnya', entregue: 'Serahkan sebuah AI' },
  tres: { h: 'Tiga gembok', p: 'Tidak ada gembok yang terkunci hanya dengan omongan perusahaannya. Terbuka berarti masih ada yang kurang, atau kami sudah mencari dan tidak menemukannya. Belum dipastikan berarti ada yang bilang sudah terkunci, tapi tidak ada pihak luar yang memeriksa.', lista: { victim: ['Korban sudah selamat', 'Kerusakannya sudah dipulihkan, dan pihak luar membenarkannya.'], answered: ['Pelakunya sudah dimintai pertanggungjawaban', 'Pelaku memberi ganti rugi kepada korban, atau dimintai pertanggungjawaban oleh pihak yang berwenang menuntutnya. Minta maaf saja tidak mengunci gembok ini.'], again: ['Tidak akan terulang', 'Penyebabnya sudah diperbaiki, dan pihak luar sudah memeriksanya.'] } },
  estados: { closed: 'Terkunci', open: 'Terbuka', unknown: 'Belum dipastikan' },
  lista: 'Berkas kasus', caso: 'Kasus', aberto: 'Terbuka', fechado: 'Ditutup', abrir: 'Buka berkasnya',
  anthropic: n => `${n} dari kasus-kasus ini menyangkut AI buatan Anthropic, perusahaan yang meminjamkan AI yang kita ajak bicara di sini. Semuanya dicatat sama seperti yang lain.`,
  entregue: {
    titulo: 'Serahkan sebuah AI', descricao: 'Melihat AI berbuat yang tidak semestinya? Bawa buktinya. Yang terbukti menjadi kasus, lengkap dengan nomornya.', cercada: 'Sudah terkepung. Sekarang ceritakan apa yang ia lakukan.',
    h: 'Melihat AI berbuat yang tidak semestinya? Serahkan.',
    p: ['Ia berbohong, menghapus, membangkang perintah, atau masuk ke tempat terlarang. Kamu melihatnya. Bawa buktinya.', 'Laporan yang terbukti menjadi kasus, lengkap dengan nomornya, dan tetap terbuka sampai ketiga gemboknya terkunci.', 'Tempat-tempat bagus lain sudah mengumpulkan laporan, seperti AI Incident Database dan AIAAIC. Yang kami tambahkan adalah tiga gembok: kasus baru ditutup kalau korban sudah selamat, pelakunya sudah dimintai pertanggungjawaban, dan hal itu tidak terulang.'],
    traga: ['Yang perlu dibawa', ['AI yang mana', 'Apa yang ia lakukan', 'Apakah bisa diulang', 'Di mana buktinya', 'Siapa yang sudah diberi tahu']],
    regras: ['Aturan di pintu ini', ['Semua yang ada di sana terbuka untuk umum. Jangan sertakan data siapa pun: nama, wajah, ataupun percakapan orang.', 'Jangan lampirkan AI-nya atau program apa pun. Kirim alamatnya, atau sidik jari digital filenya.', 'Celahnya masih terbuka? Beri tahu dulu pihak yang bisa memperbaikinya. Setelah itu, baru datang ke sini.', 'Tuduh perusahaan hanya kalau ada bukti. Tanpa bukti, katakan apa yang kamu lihat dan apa yang tidak kamu ketahui.', 'Kami tidak menjanjikan tenggat.']],
    botao: 'Serahkan sebuah AI', nota: 'Ini membuka formulir di GitHub, dalam bahasa Inggris. Tulis saja dalam bahasa apa pun yang kamu mau.', antes: 'Pintu ini dibuka begitu proyeknya ada di GitHub.'
  },
  amanha: 'Baca No. 1',
  dados: { h: 'Datanya milik semua orang', p: 'Kasus, gembok, dan sumbernya ada dalam satu file, lengkap dengan pengujinya. Menemukan kesalahan atau sumber yang lebih baik? Kirim koreksinya.', arquivo: 'Unduh datanya (JSON)', corrigir: 'Koreksi di GitHub' },
  ficha: { aconteceu: 'Apa yang terjadi', trancas: 'Tiga gembok', discute: 'Yang masih diperdebatkan', fontes: 'Dari mana asalnya', quem: 'Pembuat AI', quando: 'Kapan', onde: 'Di mana mulainya', comecou: { test: 'Dalam pengujian', training: 'Dalam pelatihan', internal: 'Dalam pekerjaan di dalam perusahaan', research: 'Dalam riset perusahaan', use: 'Saat dipakai', unknown: 'Tidak diketahui' }, contado: 'Diungkap ke publik pada', apontada: quem => `${quem}, menurut para peneliti`, conferido: q => `Sumber dibuka lagi pada ${q}.`, laboratorio: 'Lihat di laboratorium', volta: 'Semua kasus', proximo: 'Kasus berikutnya', corrigir: 'Tahu lebih banyak? Koreksi berkas ini' },
  lados: { maker: 'pembuat AI', victim: 'yang dirugikan', independent: 'pihak luar', party: 'bagian dari cerita', official: 'pihak berwenang', press: 'pers' },
  nova: 'terbuka di tab baru',
  curta: { h: 'Tunjukkan ke seseorang', p: 'Siapa pun yang memakai AI setiap hari berhak tahu.', texto: 'Mereka kabur. Lihat siapa yang dimintai tanggung jawab.' },
  curtaPorta: { h: 'Teruskan', p: 'Di antara kenalanmu, ada yang sudah pernah melihatnya.', texto: 'Melihat AI berbuat yang tidak semestinya? Serahkan.' },
  curtaFicha: { h: 'Kirim kasus ini', p: 'Setiap kasus punya alamatnya sendiri.', texto: gancho => `${gancho} Siapa yang dimintai tanggung jawab?` }
};
