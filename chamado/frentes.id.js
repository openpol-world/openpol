// The teams of the house and their real tasks, in Indonesian. Ids, sizes and audiences as in frentes.pt.js.
export const TAMANHOS = { minutos: 'Beberapa menit', hora: 'Satu jam', dia: 'Satu hari', semana: 'Seminggu atau lebih' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Bengkel', pasta: 'forja', faz: 'Melatih, menguji, dan menyerang AI kita sendiri.', roda: 'Perjalanan satu versi AI dalam tujuh langkah, dan ujian yang menilai dirinya sendiri.', falta: 'Menyambungkan model terbuka yang pertama dan mengukur berapa banyak jawabannya yang benar.', tarefas: [
    ['fo1', 'Mengajari AI kita, dengan sepuluh percakapan karangan', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Masing-masing berisi apa yang akan ditanyakan orang yang sedang takut dan jawaban yang dulu ingin kamu terima. Dua orang sudah membacanya, dan tidak ada yang tentang orang nyata.'],
    ['fo2', 'Membuat sepuluh soal baru untuk ujian', 'dia', ['ia', 'direito', 'cuidado'], 'Soalnya dibuat orang yang tidak ikut menulis aturan, dan nilainya diukur lagi.'],
    ['fo3', 'Menyambungkan model terbuka dan mengukur nilainya', 'semana', ['ia', 'maquina', 'dev'], 'Ujiannya berjalan dengan model itu, dan siapa saja bisa mengulangnya.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Inti', pasta: 'conselho/#diario', faz: 'Mesin rumah ini: kasus, tiga kunci, dan Jurnal.', roda: 'Kunci, Jurnal bersegel, undian yang bisa diperiksa, dan rem, lengkap dengan tesnya.', falta: 'Identitas sungguhan, dan berjalan di banyak perangkat tanpa server pusat.', tarefas: [
    ['nu1', 'Mengecoh Pemeriksa Kunci supaya meloloskan yang tidak boleh', 'hora', ['dev', 'seguranca'], 'Sebuah tes menunjukkan celahnya, walaupun belum diperbaiki.'],
    ['nu4', 'Menjalankan tes di komputermu dan mengirim hasilnya', 'hora', ['maquina', 'dev'], 'Hasilnya, dengan nama sistem dan versinya.'],
    ['nu2', 'Tanda tangan diperiksa langsung oleh Pemeriksa Kunci', 'semana', ['dev', 'seguranca'], 'Permintaan dengan tanda tangan yang ditukar ditolak.'],
    ['nu3', 'Jurnal yang sama di banyak perangkat', 'semana', ['dev', 'maquina'], 'Tiga perangkat menceritakan kisah yang sama, dan kalau salah satunya bohong, langsung ketahuan.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Kantor Polisi', pasta: 'porta', faz: 'Di sini nanti orang yang diserang atau melihat kejahatan akan diterima dan dilindungi, lalu kasusnya mulai ditelusuri.', roda: 'Jalan dari cerita pertama sampai menjadi Catatan OpenPOL, hanya di perangkat orang itu. Dan “Lapor kejahatan”, sebagai contoh.', falta: 'Orang yang terlatih untuk menerima, kontak resmi dari negara yang belum ada, dan cara menerima laporan tanpa menyimpan siapa yang bicara.', tarefas: [
    ['de1', 'Kontak resmi di negaramu', 'minutos', ['idiomas', 'direito', 'todos'], 'Setiap kontak punya sumber yang sudah dibaca dan tanggalnya.'],
    ['de4', 'Meninjau lima kalimat untuk orang yang datang dengan rasa takut', 'hora', ['cuidado'], 'Setiap kalimat yang diganti disertai alasannya.'],
    ['de2', 'Meninjau kalimat untuk orang yang datang dalam keadaan krisis', 'dia', ['cuidado'], 'Setiap kalimat yang diganti disertai alasannya.'],
    ['de3', 'Memakai Kantor Polisi OpenPOL hanya dengan pembaca layar', 'dia', ['design', 'dev'], 'Daftar bagian yang macet, langkah demi langkah.'],
    ['de5', 'Menemukan apa yang masih membuka identitas orang dalam cerita contoh', 'hora', ['seguranca', 'todos'], 'Daftar hal yang membuka identitasnya, dengan alasan untuk setiap hal.'],
    ['de6', 'Mencegah laporan menjadi senjata terhadap orang yang tidak bersalah', 'dia', ['direito', 'cuidado'], 'Tiga laporan palsu karangan, dan aturan yang menghentikan masing-masing.'],
    ['de7', 'Menjelaskan siapa yang boleh membaca laporan, dan siapa yang memeriksa', 'dia', ['direito', 'cuidado'], 'Satu halaman: siapa yang membaca, siapa yang memeriksa, dan apa yang tidak dibaca seorang diri.'],
    ['de8', 'Menerima laporan tanpa menyimpan siapa yang bicara', 'semana', ['seguranca', 'dev'], 'Orang lain mencoba mencari tahu siapa yang menulis, dengan semua yang tersimpan, dan tidak bisa.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Ruang Krisis', pasta: 'ponte', faz: 'Menjaga usaha apa pun yang diserang tetap berjalan, di infrastruktur kami, selagi kami melawan serangannya.', roda: 'Langkah-langkah pertama untuk tiap jenis usaha, dan halaman darurat.', falta: 'Tempat yang bersih untuk menampung sistem yang tumbang.', tarefas: [
    ['po1', 'Langkah-langkah pertama untuk bidang usahamu', 'hora', ['todos', 'atacado', 'voz'], 'Seseorang dari bidang yang sama sudah membacanya dan mau memakainya.'],
    ['po2', 'Halaman darurat dalam bahasa lain', 'hora', ['idiomas'], 'Sudah diperiksa orang lain yang menguasai bahasa itu.'],
    ['po4', 'Meninjau langkah-langkah pertama untuk klinik yang sistemnya lumpuh', 'hora', ['cuidado'], 'Setiap perbaikan disertai alasannya, dan sudah dibaca orang yang bekerja di bidang kesehatan.'],
    ['po3', 'Tempat yang bersih untuk menampung sistem yang tumbang', 'semana', ['maquina', 'dev'], 'Sebuah rencana dengan biaya, batas, dan siapa yang bertanggung jawab.']] },
  { id: 'central', icone: 'vigia', nome: 'Ruang Kasus', pasta: 'central', faz: 'Tempat orang-orang bergantian bertugas dan ikut dalam kasus.', roda: 'Giliran tugas, juri yang diundi, dan laporan, dengan kasus karangan.', falta: 'Berjalan dengan dua orang sungguhan pada saat yang sama.', tarefas: [
    ['ce1', 'Mengarang satu kasus untuk latihan Ruang Kasus', 'hora', ['todos', 'voz', 'atacado'], 'Ada awal, bukti, dan penyelesaiannya, dan tidak ada yang mengarah ke orang nyata.'],
    ['ce2', 'Angka awal yang terbuka untuk undian juri', 'dia', ['dev'], 'Siapa saja bisa mengulang undiannya dan mendapat hasil yang sama.'],
    ['ce3', 'Giliran tugas dengan dua orang sungguhan', 'semana', ['dev'], 'Dua perangkat melihat orang-orang yang sama di kasus yang sama.'],
    ['ce4', 'Ikut mengerjakan aplikasi kesatria', 'semana', ['dev', 'seguranca', 'design'], 'Dengan misi karangan, orang lain memegang HP itu dan tidak menyadari bahwa pemiliknya seorang kesatria.']] },
  { id: 'teia', icone: 'teia', nome: 'Intelijen', pasta: 'escuta', faz: 'Membesarkan mata-mata untuk memahami apa yang dikatakan AI satu sama lain.', roda: 'Pusat ini, dengan sekolah mata-mata dan bahasa mesin.', falta: 'Membesarkan yang pertama sungguhan.', porta: 'Masuk ke pusat', sala: 'Buka peta kasus', tarefas: [
    ['te1', 'Satu tanda baru dari penipuan yang kamu tahu', 'hora', ['todos', 'atacado', 'seguranca'], 'Tandanya muncul di kasus karangan dan tidak muncul di pesan yang jujur.'],
    ['te2', 'Sepuluh ribu kasus di peta, tanpa macet', 'dia', ['dev', 'design'], 'Petanya tetap ringan di HP biasa.'],
    ['te3', 'Menghubungkan dua kasus tanpa memperlihatkan datanya', 'semana', ['ia', 'seguranca', 'dev'], 'Dua pihak menemukan hubungannya tanpa saling membuka nilainya.'],
    ['te4', 'Mengumpulkan percakapan terbuka antar-AI untuk dipelajari mata-mata', 'dia', ['todos', 'ia'], 'Setiap percakapan punya tautan, dan tak satu pun menampilkan data orang.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Kontra\u00adintelijen', pasta: 'escuta/#contra', faz: 'Mengecoh AI yang mencoba menyusup, lalu mengikuti jejaknya sampai ke pengirimnya.', roda: 'Rumah cermin, dan ujian untuk menemukan pengkhianat.', falta: 'Memasang jebakan sungguhan yang pertama.', porta: 'Masuk ke pusat', sala: 'Buka pos jaga', tarefas: [
    ['gu1', 'Mengelabui AI kita, dengan serangan uji coba yang lolos', 'hora', ['seguranca', 'todos'], 'Teksnya masuk daftar tes, dengan namamu.'],
    ['gu2', 'Menutup salah satu trik yang masih lolos', 'dia', ['seguranca', 'dev'], 'Triknya tertahan, dan tidak ada teks jujur yang ikut tertahan.'],
    ['gu3', 'Mengukur berapa teks jujur yang ikut tertahan', 'dia', ['ia', 'seguranca'], 'Satu angka, dan daftar teksnya supaya siapa saja bisa mengulang.'],
    ['gu4', 'Merancang sel tahanan yang aman', 'semana', ['seguranca', 'dev'], 'Hanya rancangannya, tanpa satu pun file mencurigakan. Tiga batasnya dipatuhi: komputer tersendiri dan tanpa internet, yang hanya dibuka oleh dua orang bersama-sama; tidak pernah masuk ke komputer orang lain; tidak pernah menyimpan gambar kekerasan seksual terhadap anak.'],
    ['gu5', 'Mengarang rahasia palsu yang hanya akan diambil penyusup', 'hora', ['todos', 'seguranca'], 'Tampak asli, tidak menunjuk orang nyata, dan bisa dikenali bila muncul di luar.']] },
  { id: 'academia', icone: 'academia', nome: 'Sekolah', pasta: 'academia', faz: 'Mendidik orang yang akan mengarahkan AI ini. Tidak ada yang bisa membeli tempat.', roda: 'Enam langkah, dari memilih keahlian sampai Janji Penjaga.', falta: 'Pembimbing sungguhan dan kasus baru untuk Ujian Akhir.', tarefas: [
    ['ac1', 'Mengikuti Ujian Akhir dan menceritakan di mana kamu macet', 'hora', ['todos', 'cuidado'], 'Cerita yang jujur tentang apa yang tidak jelas.'],
    ['ac3', 'Pelajaran satu jam tentang penipuan', 'hora', ['cuidado', 'voz'], 'Orang lain bisa memberikan pelajaran yang sama hanya dengan panduan darimu.'],
    ['ac2', 'Kasus baru untuk Ujian Akhir', 'dia', ['direito', 'seguranca', 'voz'], 'Ada satu kebohongan yang bisa ditemukan dengan membaca, bukan menebak.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Pengurus', pasta: 'conselho', faz: 'Tempat keputusan diambil. Tidak ada yang berkuasa sendirian.', roda: 'Pemungutan suara, kas, rem, Pengawasan Internal, dan aturan yang tidak bisa diubah siapa pun.', falta: 'Sepuluh orang yang akan dipilih dan diundi oleh komunitas. Kursinya masih kosong.', tarefas: [
    ['co1', 'Mencari cara mencurangi rencana kunci', 'hora', ['direito', 'seguranca', 'doar'], 'Satu celah yang dijelaskan, dengan cara menutupnya.'],
    ['co5', 'Menyebutkan informasi yang kurang dalam laporan keuangan kami yang terbuka', 'hora', ['doar', 'direito'], 'Daftar hal yang akan diminta seorang akuntan, dengan alasan untuk masing-masing.'],
    ['co6', 'Membaca aturan rumah ini dan menandai yang lemah', 'hora', ['direito'], 'Setiap titik lemah disertai alasannya, dengan kata-kata sederhana.'],
    ['co2', 'Bentuk badan hukum di negaramu', 'dia', ['direito'], 'Jalan untuk berdiri secara sah, dengan biaya, waktu, dan risikonya.'],
    ['co3', 'Kotak suara untuk orang yang saling berjauhan', 'semana', ['dev', 'seguranca'], 'Sebelum Pengurus dipilih, setiap orang bisa memeriksa suaranya sendiri, dan tidak ada yang melihat suara orang lain.'],
    ['co4', 'Panduan tiga kunci brankas', 'dia', ['doar', 'direito', 'seguranca'], 'Orang yang belum pernah punya dompet bitcoin bisa membuat kuncinya, menyimpannya, dan memulihkannya, tanpa kehilangan apa pun dan tanpa memberi tahu siapa pun.']] },
  { id: 'voz', icone: 'voz', nome: 'Gema', faz: 'Membawa ajakan ini ke seluruh dunia, dalam semua bahasa.', roda: 'Satu video, gambar, dan teksnya dalam bahasamu, siap diposting, dan lebih banyak lagi dalam bahasa lain.', falta: 'Penerjemah, video pendek, dan satu orang di setiap negara.', tarefas: [
    ['vo1', 'Menerjemahkan halaman pertama', 'hora', ['idiomas'], 'Sudah diperiksa orang lain yang menguasai bahasa itu.'],
    ['vo2', 'Menceritakan ini ke seseorang dan mencatat apa yang tidak jelas', 'hora', ['voz', 'todos', 'doar'], 'Kalimat yang membingungkan dan usul kalimat yang lebih baik.'],
    ['vo3', 'Video lima belas detik', 'dia', ['voz', 'design'], 'Orang yang belum pernah dengar tentang kita bisa mengerti tanpa suara.'],
    ['vo4', 'Filmkan salah satu cerita kami', 'semana', ['voz', 'design', 'todos'], 'Filmnya sudah diposting dengan namamu dan kredit naskahnya, dan sudah ditunjukkan di halaman video.']] },
  { id: 'design', icone: 'juri', nome: 'Desain', pasta: 'design/guia.html', faz: 'Menjaga supaya semuanya jelas, indah, dan tenang.', roda: 'Panduan berisi semua bagian yang dipakai.', falta: 'Uji coba di perangkat sungguhan dan bersama orang yang tidak bisa melihat.', tarefas: [
    ['ds1', 'Membuka rumah ini di HP-mu dan menceritakan apa yang rusak', 'hora', ['design', 'todos'], 'Foto layarnya dan tipe HP-nya.'],
    ['ds4', 'Memilih satu layar yang membingungkan dan menggambar yang lebih baik', 'hora', ['design'], 'Sebelum dan sesudahnya, berdampingan, dengan alasan setiap perubahan.'],
    ['ds2', 'Huruf bebas pakai untuk bahasa Tionghoa, Jepang, dan Korea', 'dia', ['design', 'idiomas'], 'Hurufnya bebas dipakai, ringan, dan cocok dengan rumah ini.'],
    ['ds3', 'Layar yang menenangkan', 'dia', ['design', 'cuidado'], 'Lima orang menemukan langkah berikutnya tanpa dibantu.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Pers', faz: 'Menceritakan kisah rumah ini dan menjawab siapa pun yang mau menceritakannya.', roda: 'Halaman pers, berisi fakta, siaran pers, wawancara, dan gambar.', falta: 'Jurnalis dan humas yang mengenal redaksi di negaranya.', tarefas: [
    ['im1', 'Membaca siaran pers dengan mata redaktur', 'hora', ['jornalista', 'voz'], 'Setiap perubahan disertai alasannya, dan judulnya memikat.'],
    ['im2', 'Menyesuaikan siaran pers untuk negaramu', 'dia', ['jornalista', 'idiomas'], 'Ada satu fakta tentang negara itu, dengan sumbernya, dan orang lain dari bidang yang sama sudah membacanya.'],
    ['im3', 'Mendata redaksi di negaramu yang meliput topik ini', 'hora', ['jornalista', 'voz'], 'Hanya kontak redaksi yang dimuat di situs media itu sendiri, dengan alamat halamannya.'],
    ['im4', 'Memeriksa satu fakta yang kami terbitkan', 'hora', ['jornalista', 'direito'], 'Sumbernya sudah dibaca, dan kalau ada yang salah, tim sudah diberi tahu.'],
    ['im5', 'Piket melayani pers selama seminggu', 'semana', ['jornalista'], 'Draf jawaban sudah siap untuk pertanyaan yang masuk.']] }
];
