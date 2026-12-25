// Steps for those whose work has stopped, by kind of place (Indonesian).
const REDE = { acao: 'Cabut perangkat yang terkena dari jaringan. Jangan hapus apa pun.', porque: 'Ini menahan serangan dan menjaga bukti untuk yang akan menyelidiki.' };
const BANCO = { acao: 'Telepon bank, ke nomor yang ada di kartu, dan ceritakan apa yang terjadi.', porque: 'Minta mereka mengawasi pembayaran baru, dan blokir akses yang tidak kamu kenal.' };
const CONTAS = { acao: 'Bekukan semua perubahan rekening tujuan pembayaran.', porque: 'Saat kacau, pesan palsu "kami ganti bank" mudah lolos. Pastikan lewat suara, ke nomor lama.' };
const RESGATE = { acao: 'Jangan bayar tebusan. Cek dulu No More Ransom.', porque: 'Membayar tidak menjamin apa pun kembali. Situs itu mengumpulkan kunci untuk beberapa serangan.', contato: 'resgate' };
const AVISO = { acao: 'Beri tahu tim dan pelanggan lewat saluran yang tidak terkena.', porque: 'Orang yang tahu apa yang terjadi tidak akan membayar tagihan palsu, dan mau menunggumu.', vai: 'avisos' };
const HOJE = [
  { acao: 'Terbitkan halaman darurat.', porque: 'Satu halaman sederhana memberi tahu bahwa kalian masih ada dan cara menghubungi kalian.', vai: 'pagina' },
  { acao: 'Buat saluran sementara, di perangkat yang bersih dan dengan kata sandi baru.', porque: 'Saluran lama bisa jadi sudah dipegang penyerang.' },
  { acao: 'Kalau punya asuransi, beri tahu mereka sebelum menyentuh komputernya.', porque: 'Kontraknya bisa mewajibkan itu.' },
  { acao: 'Buat juga laporan polisi dan simpan nomornya.', porque: 'Bank, asuransi, dan platform biasanya memintanya.' },
  { acao: 'Kalau data orang mungkin bocor, cek hari ini juga batas waktu untuk memberi tahu mereka.', porque: 'Hukum biasanya hanya memberi beberapa hari. Bicaralah dengan orang yang mengurus hal ini di tempat kalian.', contato: 'dados' }];
const TRES = [
  { acao: 'Mulai lagi menerima pesanan di lembar kerja baru, di perangkat yang bersih.', porque: 'Ketik ulang yang perlu saja. Jangan salin file dari komputer yang terkena.' },
  { acao: 'Panggil teknisi tepercaya untuk mencari dari mana mereka masuk.', porque: 'Menyalakan lagi sebelum itu bisa membawa serangan kembali.' },
  { acao: 'Uji salinan cadangan di perangkat terpisah.', porque: 'Cadangan yang belum pernah diuji bisa saja tidak terbuka.' },
  { acao: 'Laporkan serangan ini ke pihak yang mengurusnya di negaramu.', porque: 'Mereka mengumpulkan kasus dan bisa memberi arahan. Siapkan catatan sistem, lengkap dengan tanggal dan jam.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Rumah sakit, klinik, atau tempat praktik', [
    { acao: 'Pasien dulu. Jalankan rencana darurat dan pindah ke kertas.', porque: 'Perawatan tidak menunggu sistem: nama, alergi, obat, dan jamnya siap di tangan, diperiksa dua orang.' },
    { acao: 'Beri tahu pusat rujukan pasien dan fasilitas kesehatan di sekitar.', porque: 'Mereka perlu tahu apa yang bisa dan tidak bisa kalian terima sekarang.' }],
    [{ acao: 'Telepon pasien yang punya jadwal tindakan hari ini dan besok.', porque: 'Pakai jadwal di kertas dan ingatan tim untuk menyusun ulang daftarnya.' }]),
  escola: t('Sekolah, penitipan anak, atau tempat kursus', [
    { acao: 'Pastikan masuk dan pulang tercatat di kertas: siapa yang boleh menjemput tiap anak.', porque: 'Keselamatan anak lebih dulu daripada nilai dan sistem.' }],
    [{ acao: 'Beri tahu keluarga lewat surat dan saluran yang sudah mereka kenal.', porque: 'Nomor baru, sendirian, terlihat seperti penipuan.' }], [{ acao: 'Susun ulang absen dan kontak di kertas, kelas demi kelas.', porque: 'Itu dasar supaya semuanya jalan lagi, tanpa bergantung pada komputer yang terkena.' }]),
  comercio: t('Toko, restoran, atau pengantaran', [
    { acao: 'Tetap berjualan dengan kertas: pesanan, harga, nama, dan telepon.', porque: 'Satu lembar per pesanan membuat pintu tetap terbuka hari ini.' },
    { acao: 'Terima pembayaran hanya lewat mesin kartu atau aplikasi resmi bank.', porque: 'Dan di perangkat yang tidak terkena.' }], [], [{ acao: 'Hitung stok barang yang paling laku.', porque: 'Sepuluh barang yang dihitung dengan benar sudah cukup untuk berjualan dengan aman.' }]),
  servico: t('Kantor, bengkel, salon, atau jasa', [
    { acao: 'Susun ulang di kertas jadwal hari ini dan besok.', porque: 'Ponsel, kuitansi, dan ingatan tim bisa membantu.' }], [{ acao: 'Periksa pembayaran minggu ini bersama akuntan.', porque: 'Gaji dan pajak ada tanggalnya. Akuntan punya salinan sebagian datanya.' }]),
  publico: t('Perkumpulan, LSM, atau layanan publik', [
    { acao: 'Teruskan layanan tatap muka dengan formulir kertas.', porque: 'Orang yang bergantung pada kalian tidak boleh kehilangan pintu.' },
    { acao: 'Daftar siapa yang terancam kalau tidak terlayani, dan telepon mereka lebih dulu.', porque: 'Tidak semua orang bisa menunggu sistem pulih.' }])
};
export const ETAPAS = { hora: 'Satu jam pertama', hoje: 'Masih hari ini', tres: 'Sampai hari ketiga' };
export const MOCHILA = [
  ['papel', 'Daftar kontak di kertas', 'Bank, akuntan, asuransi, teknisi, pemasok, dan sepuluh pelanggan. Di bawah ada lembar yang siap dicetak.'],
  ['copia', 'Satu salinan data di luar jaringan', 'Sebuah hard disk yang disimpan dalam keadaan mati. Tiga bulan sekali, uji apakah isinya terbuka.'],
  ['etapas', 'Verifikasi dua langkah di akun-akun utama', 'Email, bank, pesan, dan media sosial. Simpan kode pemulihannya di kertas.'],
  ['dominio', 'Alamat situs atas nama perusahaan', 'Dengan akses di tangan kalian, bukan hanya di tangan pembuat situsnya.'],
  ['pagina', 'Halaman darurat yang sudah siap', 'Buat sekarang, dengan tenang, dan simpan filenya di luar jaringan.'],
  ['avisos', 'Pemberitahuan yang sudah ditulis', 'Untuk pelanggan, pemasok, dan tim.'],
  ['pessoas', 'Siapa yang memutuskan dan siapa penggantinya', 'Dua nama untuk bicara dengan bank, dan dua untuk bicara dengan umum.'],
  ['ensaio', 'Latihan 30 menit', '"Besok tidak ada yang menyala." Tiap orang menyebut apa yang akan ia lakukan. Catat apa yang kurang.']
];
