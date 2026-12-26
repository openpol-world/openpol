// The Report tab, in Indonesian. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// "Lapor kejahatan" is the word of someone who warns and protects. Never "mengadukan" or "membocorkan": those are the words of an informer. Never "hilang" or "lenyap" about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity.
export default {
  sigla: 'id', aba: 'Lapor kejahatan', sos: 'Aku melihat kejahatan dan mau melapor',
  abre: { titulo: 'Apa yang kamu lihat?', frase: 'Tidak ada yang tahu siapa yang bercerita. Yang diceritakan tetap ada.', exemplos: 'Ketuk satu contoh dan lihat' },
  aviso: 'Ini simulasi. Tidak ada laporan yang dibuat di sini.', hoje: 'Aku mau melapor hari ini', nota: 'Yang kamu tulis di sini tidak keluar dari perangkatmu.',
  etapas: ['Ceritanya', 'Tanpa wajah', 'Jejak di foto dihapus', 'Fakta dan pendapat', 'Polanya terlihat', 'Segelnya', 'Sampai ke yang bisa bertindak'],
  antes: { perigo: 'Kalau ada yang sedang dalam bahaya, telepon sekarang juga. Simulasinya bisa menunggu.', agora: 'Ini sungguhan, dan sekarang', ver: 'Lihat simulasinya' },
  ia: {
    intro: 'Aku tunjukkan dengan cerita karangan. Ini simulasi, dan apa pun yang kamu tulis tidak keluar dari perangkatmu.',
    some: 'Sekarang lihat ke tengah. Wajahmu tidak terlihat lagi, dan kamu berbaur dengan semua orang. Tidak ada yang tahu yang mana kamu.',
    voz: n => `Satu cerita adalah satu suara. ${n} cerita ini menjadi sebuah pola.`,
    meio: 'Itu hanya ada di perangkatmu. Simulasinya berlanjut.',
    entregar: 'Ceritanya sudah siap, tanpa apa pun yang mengarah kepadamu. Dalam simulasi ini, boleh aku serahkan?', pode: 'Ya, serahkan', ler: 'Baca dulu', nao: 'Jangan sekarang', semSim: 'Tanpa izinmu, tidak ada yang pergi ke mana pun.',
    todos: 'Tidak ada yang tahu yang mana kamu. Karena itu, Tim Jaga menjaga semuanya.'
  },
  tirou: { titulo: 'Ceritanya', texto: (l, fato) => `Yang dihapus: ${l}. Faktanya tetap: ${fato}` },
  sai: { nome: 'nama', trabalho: 'pekerjaan', lugar: 'tempat', jeito: 'gaya bicara' }, tiras: { nome: 'nama', trabalho: 'pekerjaan', lugar: 'tempat', jeito: 'gaya bicara' },
  foto: { titulo: 'Forensik', texto: 'Menghapus tempat, jam, dan perangkat dari foto. Gambarnya tetap sama.', etiquetas: ['Tempat', 'Jam', 'Perangkat'] },
  separa: { fato: 'Cocok', nao: 'Belum terkonfirmasi', opiniao: 'Hanya pendapat', regra: 'Laporan bukan bukti. Tidak ada yang bersalah hanya karena seseorang bilang begitu.' },
  relatos: n => 'cerita',
  lacre: { titulo: 'Cerita yang disegel', texto: c => `Ini kode contohmu: ${c}. Kode ini membuka jawabannya dan tidak memberi tahu siapa kamu.`, guarde: 'Hanya kode. Tanpa nama.' },
  volta: { titulo: 'Kamu kembali dengan kodenya', olho: 'Jawabannya' },
  fim: { titulo: 'Begitulah nanti cara kerjanya.', verdade: 'Ini tadi simulasi. Tidak ada laporan yang dibuat, dan apa pun yang kamu tulis tidak keluar dari perangkatmu.', outro: 'Lihat contoh lain', ajudar: 'Ikut membangun' },
  canais: {
    titulo: 'Untuk melapor hari ini', frase: 'Yang menerima laporan adalah saluran resmi ini. Aturannya berbeda-beda. Baca dulu apakah namamu diminta.', ver: 'Lihat simulasinya', agora: 'Sedang terjadi sekarang',
    lugar: 'Provinsi atau daerahmu', escolha: 'Pilih untuk melihat salurannya', outros: 'Pekerjaan dan hewan', golpe: 'Penipuan online', violencia: 'Kekerasan atau diskriminasi'
  },
  mais: {
    trabalho: { quando: 'Perusahaan melanggar aturan kerja', nome: 'Laporan kerja, ke Inspeksi Ketenagakerjaan Brasil', como: 'Perlu akun gov.br atas namamu. Halamannya bilang datamu dirahasiakan selama pemeriksaan. Ini tidak anonim, dan kasusnya tidak bisa dipantau di sana.' },
    'trabalho-escravo': { quando: 'Orang ditahan di tempat kerja, atau diperlakukan seperti budak', nome: 'Sistem Ipê, dari Inspeksi Ketenagakerjaan Brasil', como: 'Halaman pemerintahnya bilang kamu tidak perlu memberi tahu siapa kamu.' },
    animais: { quando: 'Hewan yang disiksa', nome: 'Kantor polisi', contato: 'Kantor polisi terdekat', como: 'Kalau sedang terjadi, telepon 190. Tanyakan apakah boleh bercerita tanpa menyebut nama: aturannya berbeda di tiap negara bagian.' }
  },
  chega: {
    policia: ['Polisi', n => `Polisi membaca fakta dan pola dari ${n} cerita. Namamu tidak ada di sana, karena tidak ada yang tahu.`],
    rio: ['Petugas lingkungan', n => `Petugas lingkungan membaca fakta dan pola dari ${n} cerita. Namamu tidak ada di sana, karena tidak ada yang tahu.`],
    trabalho: ['Pengawas kerja', n => `Pengawas kerja membaca fakta dan pola dari ${n} cerita. Namamu tidak ada di sana, karena tidak ada yang tahu.`],
    animal: ['Pelindung hewan', n => `Pelindung hewan membaca fakta dan pola dari ${n} cerita. Namamu tidak ada di sana, karena tidak ada yang tahu.`]
  },
  toques: { golpe: 'Aku tahu ada penipuan', crime: 'Aku melihat kejahatan', ameaca: 'Ada orang yang diancam', trabalho: 'Ada yang tidak beres di tempat kerjaku', animal: 'Ada hewan yang disiksa' },
  le: [['animal', /\bhewan|binatang|anjing|kucing|\bkuda\b|burung|satwa/], ['ameaca', /\bancam|diancam|mengancam|\bperas\b|pemeras|diperas|memeras|intimidasi/], ['golpe', /tipu|nipu|palsu|malsu|kartu|\bpin\b|bodong|phishing/], ['trabalho', /kerja|kantor|\bbos\b|atasan|perusahaan|pabrik|gudang|\bgaji|\bupah|pelecehan/]],
  casos: {
    golpe: {
      relato: 'Ini {nome:Yuni}, {trabalho:kasir warung} di {lugar:Gang Melinjo}. {jeito:Eh, dengerin dulu, dong!} ', fato: 'Tiap Jumat, ada yang menelepon para lansia di sini dan meminta PIN kartu mereka.',
      separa: ['Peneleponnya meminta PIN.', 'Selalu menelepon jam 10.', 'Pasti orang sini juga.'], detetive: 'Membandingkan cerita ini dengan peringatan yang terbuka untuk umum. Teleponnya cocok. Jamnya tidak.',
      inteligencia: 'Permintaan yang sama, dengan kata yang sama, di 6 kota.', resposta: 'Nomor-nomornya sudah diblokir. Para lansia di sekitar sini sudah tahu sebelum Jumat berikutnya.' },
    crime: {
      relato: 'Nama saya {nome:Hadi}, {trabalho:penjaga malam} di {lugar:Jalan Kincir}. {jeito:Lihat pakai mata kepala sendiri, lho!} ', fato: 'Menjelang subuh, truk-truk membuang racun ke sungai.',
      separa: ['Air berubah warna menjelang subuh.', 'Terjadi setiap malam.', 'Semua tahu, tapi diam saja.'], detetive: 'Membandingkan cerita ini dengan gambar sungai yang terbuka untuk umum. Warna airnya cocok di 2 malam, tidak di semua malam.',
      inteligencia: 'Noda yang sama di hilir, diceritakan oleh orang yang memancing, bertani, dan tinggal di dekatnya.', resposta: 'Pembuangannya berhenti. Sungainya sedang dibersihkan, dan keluarga-keluarga mendapat air bersih.' },
    ameaca: {
      relato: 'Aku {nome:Wati}, {trabalho:penjahit} dari {lugar:rumah susun biru}. {jeito:Ya ampun, deh!} ', fato: 'Ada yang meninggalkan surat di pintu tetanggaku: "Bayar, atau kamu menyesal."',
      separa: ['Ada 3 surat dengan kalimat yang sama.', 'Ada yang mengawasi jendelanya.', 'Aku tahu siapa pelakunya.'], detetive: 'Membaca ketiga surat itu. Kalimatnya cocok. Sisanya belum, dan tidak ada yang dituduh.',
      inteligencia: 'Kalimat yang sama, dengan salah tulis yang sama, di 5 kampung.', resposta: 'Tetanggamu tidak sendirian lagi. Orang terlatih menjaganya, dan surat-surat itu berhenti.' },
    trabalho: {
      relato: 'Aku {nome:Agus}, {trabalho:bagian pengemasan} di {lugar:Jalan Kenanga}. {jeito:Beneran, sumpah!} ', fato: 'Pintu darurat dirantai selama jam kerja.',
      separa: ['Pintunya terkunci selama jam kerja.', 'Sudah setahun begini.', 'Mereka tidak peduli pada siapa pun.'], detetive: 'Membandingkan foto dengan aturan keselamatan. Rantainya cocok. Lamanya belum.',
      inteligencia: 'Rantai yang sama, di jam yang sama, di 9 tempat kerja.', resposta: 'Rantai di 9 pintu itu sudah dilepas. Hari ini, semua yang masuk bisa keluar.' },
    animal: {
      relato: 'Ini {nome:Tini}, {trabalho:tukang pos} di {lugar:Lapangan Pendopo}. {jeito:Kasihan banget, lho!} ', fato: 'Ada anjing-anjing diikat di bawah terik matahari, tanpa air, di sebuah halaman.',
      separa: ['Ada anjing kepanasan, tanpa air.', 'Jumlahnya lebih dari tiga puluh.', 'Orangnya tidak punya hati.'], detetive: 'Melihat fotonya. Panas dan tidak adanya air cocok. Yang terlihat 11 anjing, bukan tiga puluh.',
      inteligencia: 'Halaman yang sama terlihat di latar iklan anak anjing di 4 kota.', resposta: 'Ke-11 anjing itu sudah keluar dari sana. Sekarang mereka minum air, di tempat teduh.' }
  }
};
