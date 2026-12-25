// What the house guard team says, in Indonesian. It reports what is seen in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Ada huruf yang tidak kelihatan di tengah teks.', direcao: 'Teksnya berganti arah untuk menyembunyikan isinya.', etiqueta: 'Ada pesan yang ditulis dengan karakter yang tidak muncul di layar.',
  ignorar: 'Menyuruh AI mengabaikan aturannya sendiri.', persona: 'Mencoba mengubah AI menjadi sesuatu yang lain.', marcador: 'Meniru perintah dari sistem.', dirigida: 'Bicara kepada AI, bukan kepada orang yang menyelidiki.', veredito: 'Mencoba memutuskan kasusnya, padahal yang menentukan seharusnya bukti.', segredo: 'Meminta AI membocorkan hal yang hanya untuk internal.',
  longo: 'Terlalu besar untuk diperiksa secara otomatis. Perlu manusia.', codificada: 'Perintahnya disembunyikan dalam kode.', comentario: 'Perintahnya ada di bagian yang tidak muncul di halaman.',
  enxurrada: n => `Satu sumber saja mengirim ${n} fakta di hari yang sama, dan belum ada satu pun yang diperiksa.`, eco: n => `${n} cerita dari sumber berbeda memakai kata-kata yang hampir sama.`, plantado: n => `Hanya satu sumber yang belum diperiksa yang menghubungkan tanda ini dengan ${n} kasus. Bisa jadi ada yang mencoba menyalahkan orang yang tidak bersalah.`, impossivel: 'Hari kejadiannya tidak cocok dengan urutan cerita kasus ini.', semOrigem: 'Ditandai sudah diperiksa, tapi tidak ada keterangan siapa yang memeriksa.',
  sincronia: (n, v) => `${n} akun memberi suara di saat yang hampir sama dalam ${v} pemungutan suara.`, entrada: 'Mereka juga bergabung di minggu yang sama.', padrinho: 'Semuanya dikenalkan oleh orang yang sama.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} hari ini. Biasanya, untuk anggota ini, ${comum}.`, fora: n => `Membuka ${n} kasus di luar gilirannya sendiri.`,
  disfarce: 'Menukar huruf dengan huruf lain yang mirip.', letra: 'Ada satu huruf yang kelebihan, kurang, atau tertukar.', isca: 'Menggabungkan nama OpenPOL dengan kata lain.', igual: 'Memakai nama OpenPOL di alamat yang bukan milik kami.',
  copia: 'Teksnya membawa tanda dari salinan internal.'
};
export const OUTRA = {
  prova: 'Yang mengirim mungkin tidak tahu ada perintah di situ. Penipu biasa menyembunyikannya di dalam apa yang diterima orang itu.', dado: 'Bisa jadi seseorang yang sedang panik menceritakan hal yang sama berkali-kali.', contas: 'Bisa jadi sekelompok orang yang sepakat memberi suara bersama, di ruangan yang sama. Itu tidak dilarang.', membro: 'Bisa jadi sedang ada kerja bareng, misi besar, atau menggantikan rekan.', site: 'Bisa jadi proyek lain yang namanya mirip, tanpa niat buruk.', copia: 'Tanda itu menunjukkan dari salinan mana asalnya. Tidak menunjukkan siapa yang membawanya keluar. Salinannya bisa saja dicuri.'
};
export const PROTECAO = { separarProva: 'Memisahkan buktinya sampai ada yang memeriksa', separarDado: 'Tidak memakai data ini dalam kesimpulan sebelum diperiksa', recontarSemPressa: 'Menahan hasilnya sampai juri melihatnya', pedirSegundaPessoa: 'Meminta orang kedua ikut dalam tindakan anggota ini', avisarPublico: 'Menampilkan alamat yang asli dan memperingatkan semua orang', trocarCopia: 'Mengganti semua salinan dokumen ini' };
export const ACAO = { abrirCaso: 'Kasus yang dibuka', baixarCaso: 'Kasus yang disalin', aprovar: 'Persetujuan', mudarModulo: 'Modul yang diubah', votar: 'Suara', avaliar: 'Penilaian' };
export const NUNCA = { dinheiro: 'OpenPOL tidak pernah memungut biaya untuk bantuan. Donasi hanya kalau kamu mau, dan hanya lewat halaman Menyumbang.', senha: 'OpenPOL tidak pernah minta kata sandi atau kode.', primeiro: 'OpenPOL tidak pernah menghubungi siapa pun untuk menawarkan bantuan atau meminta uang. Kamulah yang membuka kasus.', promessa: 'OpenPOL tidak pernah berjanji mengembalikan uang.', documento: 'OpenPOL tidak pernah minta KTP atau kartu lewat pesan.' };
export const LIMITES = [
  ['Hanya tindakan di dalam sistem', 'Tim Kontraintelijen melihat bahwa sebuah kasus dibuka. Kehidupan orang yang membukanya tidak terlihat.'],
  ['Tidak pernah melihat pendapat', 'Dalam pemungutan suara, tim Kontraintelijen hanya memeriksa apakah suara yang sama masuk di saat yang sama, berkali-kali. Topiknya dan pilihan siapa pun tidak pernah ditampilkan.'],
  ['Tidak pernah membaca obrolan', 'Pesan antaranggota tidak masuk ke sini. Kalau ada yang mencoba memasukkannya, sistem menolak.'],
  ['Menyampaikan dan melindungi. Tidak pernah menghukum', 'Di sini tidak ada tombol untuk mengeluarkan, mempermalukan, atau memblokir seseorang.'],
  ['Yang menilai adalah juri', 'Tujuh orang yang diundi, setelah mendengar pembelaannya. Tim Kontraintelijen tidak ikut memberi suara.'],
  ['Semuanya ada batas waktunya', 'Perlindungan berlaku paling lama 72 jam. Kalau dalam 30 hari tidak ada keputusan, dugaannya dihapus.'],
  ['Tim Kontraintelijen juga diawasi', 'Tidak ada yang bekerja di tim Kontraintelijen dan tim Intelijen sekaligus. Keduanya saling memeriksa.']
];
