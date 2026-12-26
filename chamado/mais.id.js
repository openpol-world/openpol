// Later pages and pieces, in Indonesian: anonymity, contacts, sharing and the ways to give.
const FRASE = 'AI terbesar di dunia sedang lahir, AI ini milikmu, dan yang memegang kendalinya adalah kita semua!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'id',
  menu: [['perguntas/', 'Tanya jawab']],
  rodape: [['anonimos/', 'Kenapa kami anonim'], ['perguntas/', 'Tanya jawab'], ['oficial/', 'Cara memastikan ini OpenPOL yang asli']],
  golpeAberto: 'Menyumbanglah hanya lewat situs ini. Rekening atau alamat donasi yang datang lewat pesan, video, atau profil adalah penipuan.',
  moeda: ['Koin atau token sendiri tidak akan pernah ada.', 'OpenPOL tidak punya dan tidak akan pernah menerbitkannya. Kalau ada yang menawarkannya atas nama kami, itu penipuan.'],
  correio: 'Satu-satunya email kami adalah {email}. Kami tidak pernah meminta uang, kata sandi, atau kode lewat pesan.',
  anonimos: {
    titulo: 'Kenapa kami anonim', descricao: 'Kami berlima, dan kami memilih tidak mencantumkan nama. Kode, dana, dan keputusannya terbuka.',
    h: 'Siapa kalian?', p: 'Pertanyaan yang wajar.',
    abre: 'Kami lima orang dari tiga benua, dan kami saling kenal. Kami sudah banyak membangun, bersama maupun sendiri-sendiri. Kami memilih tidak mencantumkan nama.',
    porques: [
      ['Karena ini tidak boleh punya pemilik.', 'Kalau sebuah proyek punya wajah, lama-lama proyek itu bergantung pada wajah itu. OpenPOL harus lebih besar dari kami, dan tetap hidup tanpa kami.'],
      ['Karena siapa yang menghadapi kejahatan, kebencian, dan orang berkuasa akan jadi sasaran.', 'Keluarganya juga.'],
      ['Karena kamu tidak perlu percaya pada kami.', 'Kamu bisa memeriksanya.']
    ],
    segue: ['Yang tidak kami tunjukkan hanya nama. Kode, dana, dan keputusannya terbuka, dan masa kami mengelola ini sudah ditentukan akhirnya: begitu Pengurus terpilih, kami menyerahkan kuncinya.', 'Menjadi anonim tidak membuat kami kebal hukum, dan tidak membebaskan kami dari tanggung jawab atas perbuatan kami.', 'Jangan ikuti lima orang yang tidak kamu kenal. Periksa hasil kerjanya, lalu gantikan tempat kami.'],
    fecha: ['Siapa yang membuat OpenPOL?', 'Kalau ini berhasil, jawabannya: dunia.'],
    botoes: [['casa/', 'Periksa hasil kerjanya', 'cheio'], ['plano/#4', 'Lihat serah terima kuncinya']]
  },
  contatos: { titulo: 'Kontak resmi', descricao: `Siapa yang bisa dihubungi dan apa yang bisa dibuka kalau ada yang menyerangmu lewat internet. ${PAISES_NA_LISTA} negara, dengan sumber dan tanggal setiap kontak.`, h: 'Simpan ini sebelum kamu membutuhkannya', p: 'Ini layanan di luar OpenPOL, dan sudah bisa dipakai. Setiap kontak dibaca langsung di halaman resminya.', site: 'Alamat situs OpenPOL' },
  levar: {
    h: 'Kirim ini ke satu orang', p: 'Satu pesan untuk orang yang tepat lebih berarti daripada satu postingan.', campo: 'Pesanmu. Ubah sesukamu.', mandar: 'Kirim ke seseorang', copiar: 'Salin', copiado: 'Tersalin. Sekarang tempel di obrolanmu dengan orang itu.', mais: 'Lainnya', semEndereco: 'Tautan proyek ini akan muncul di sini pada hari proyeknya terbit.', nova: 'terbuka di tab baru',
    contatos: ['Simpan ini sebelum kamu membutuhkannya', 'Kirim kontak resmi ke seseorang. Hanya kontaknya: yang kamu tulis di ruang ini tidak ikut terkirim.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} Aku jadi ingat kamu: proyek sukarela ini butuh orang yang paham bidangmu.`,
      plano: FRASE,
      casa: `${FRASE} Ini proyek sukarela, dan ada satu bagian yang cocok banget buat kamu. Nggak lama, kok.`,
      doar: `${FRASE} Semua donasi yang masuk dan semua pengeluarannya bisa dilihat di sini.`,
      contatos: `Simpan ini sebelum kamu membutuhkannya: kontak yang tepat kalau ada yang menyerangmu lewat internet. ${FRASE}`,
      perguntas: `${FRASE} Pertanyaan-pertanyaan sulitnya dijawab di sini.`,
      oficial: `${FRASE} Sebelum percaya halaman mana pun yang memakai nama OpenPOL, periksa dulu di sini.`,
      filme: `${FRASE} Tonton sampai habis ya. Cuma beberapa menit, dan di bagian terakhirnya, giliran kamu ikut.`
    }
  },
  doacao: {
    h: 'Pilih caramu',
    bitcoin: ['Aku sudah punya bitcoin', 'Kirim ke alamat ini. Cocokkan dulu bagian awal dan akhir alamat ini sebelum mengirim: kiriman yang salah tidak bisa kembali.'],
    cartao: ['Aku cuma punya kartu bank', ['Buat dompet bitcoin milikmu sendiri. Kata-kata rahasianya hanya untukmu. Jangan tunjukkan ke siapa pun, ke kami juga jangan.', 'Beli bitcoin dengan kartumu, masukkan ke dompetmu sendiri. Perusahaan yang menjualnya mengenakan biaya dan mungkin meminta kartu identitas.', 'Dari dompetmu, kirim ke alamat di bawah ini. Cocokkan bagian awal dan akhir alamat itu: kiriman yang salah tidak bisa kembali.'], 'Waktu membeli, jangan isi alamat kami sebagai tujuannya. Ada perusahaan yang melarang itu: dompetnya harus milik orang yang membeli.'],
    fontes: [['Aturan Ramp', 'https://rampnetwork.com/terms-of-service'], ['Aturan Transak', 'https://transak.com/terms-of-service']],
    outras: ['Aku punya dolar digital atau mata uang kripto lain', 'Pakai halaman kami di NOWPayments. Layanan itu tidak tersedia untuk orang yang berada di Amerika Serikat, Uni Eropa, Inggris Raya, Uni Emirat Arab, dan Rusia.', 'Buka halaman'],
    dolar: (valor, quando) => `Sekitar US$ ${valor}, menurut kurs ${quando}.`, esperando: v => `Masih menunggu konfirmasi: ${v}. Baru dijumlahkan setelah itu.`, decisao: 'Lihat keputusannya', conta: 'Hitung ulang'
  }
};
