// How much work or money gives one vote, in Indonesian. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'id',
  frase: (horas, valor) => `Dengan ${horas} jam mengerjakan hal yang kamu bisa, kamu dapat satu suara yang berlaku satu tahun. Kalau tidak bisa memberi semuanya, setiap ${valor} dolar dihitung sebagai satu jam.`,
  razao: 'Nilai satu jam di sini sama dengan nilai rata-rata satu jam kerja di dunia.',
  primeira: horas => `Untuk memilih Pengurus pertama, yang ikut memilih hanya orang yang punya ${horas} jam kerja yang hasilnya sudah diterima. Orang yang baru mencapai ${horas} jam kalau donasinya ikut dihitung, ikut memilih setelah itu, untuk hal-hal berikutnya.`,
  breve: 'Donasi uang akan segera dibuka. Kerja yang kamu lakukan di sini sudah dihitung untuk suara.',
  nunca: 'Siapa pun yang diserang tidak pernah perlu membayar kami.',
  doar: {
    h: 'Donasimu dihitung berapa jam', rotulo: 'Jumlah jam yang mau kamu berikan dalam bentuk uang',
    da: (horas, valor) => `${horas} jam: ${valor} dolar`,
    falta: horas => `Dengan ${horas} jam kerja lagi, kamu punya satu suara, untuk satu tahun.`,
    chega: 'Ini cukup untuk satu suara, untuk satu tahun.', demais: 'Kelebihannya sudah ikut dihitung supaya kamu bisa terus memilih.',
    colunas: ['Donasi', 'Dihitung sebagai', 'Kurangnya untuk satu suara'], dolares: v => `${v} dolar`, horas: h => `${h} jam`, nada: 'Tidak ada',
    lista: [
      continuar => `Beberapa donasi dijumlahkan, bersama kerjamu. Supaya bisa terus memilih, perlu ${continuar} jam setiap tahun.`,
      () => 'Donasi yang kurang dari satu jam juga kami sambut, tapi tidak dihitung untuk suara.',
      () => 'Suara yang didapat lewat donasi tidak pernah lebih dari sepertiga. Kalau jumlahnya lebih, undian terbuka menentukan mana yang dihitung.',
      () => 'Menyumbang tidak memberi peran, perlakuan khusus, atau suara kedua.'] },
  conta: { abrir: 'Dari mana asal nilai satu jam', p: ['Ini hitungan kasar kami sendiri. Pada 2025, sekitar 62 triliun dolar diterima oleh orang-orang yang bekerja: 52,6% dari ekonomi dunia.', 'Kami membaginya dengan 3,56 miliar orang yang bekerja, 41 jam seminggu, sepanjang tahun. Hasilnya sedikit di atas 8 dolar.', 'Kami menghitungnya lagi setahun sekali, secara terbuka. Perubahannya tidak berdampak pada orang yang sudah punya hak suara.'],
    fontes: [['Bank Dunia', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['ILO, bagian tenaga kerja dalam ekonomi', 'https://doi.org/10.54394/AHRT2681'], ['ILO, jam kerja per minggu', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'Yang dihitung adalah harga bitcoin pada hari pengiriman. Karena harganya naik turun, kurang sampai 10% masih kami terima.',
  hoje: (valor, quando, dolares) => `Dengan harga pada ${quando}, ${dolares} dolar sama dengan ${valor} bitcoin, sudah dengan empat angkamu di bagian akhir.`,
  semPreco: dolares => `Lihat di dompetmu berapa bitcoin nilai ${dolares} dolar hari ini. Kirim sejumlah itu, atau sedikit lebih, dengan empat angkamu di bagian akhir.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Dihitung setengah jam.' : `Dihitung ${horas} jam.`, combinar: 'Jumlah jamnya disepakati dulu dengan tim.', rapida: 'Namamu masuk daftar. Tidak menambah jam.',
    coluna: 'Jumlah jam', combinarCurto: 'Disepakati dulu', rapidaCurto: 'Hanya nama di daftar',
    p: (horas, teto) => `Ini hanya saran. Kamu juga bisa mengusulkan hal yang kamu bisa: tim menyepakati dulu denganmu berapa jam nilainya, lalu anggota lain menerima hasilnya. Dengan ${horas} jam yang sudah diterima, kamu punya satu suara, untuk satu tahun. Kalau misi yang sama diulang, yang dihitung paling banyak ${teto} jam.` }
};
