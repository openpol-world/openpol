// Cases of tomorrow, in Indonesian: what can happen, told to the end. There is one notice only, at the top.
export default {
  titulo: 'Kasus Hari Esok', descricao: 'Belum terjadi. Kita akan mencegahnya. Sekarang pukul 3.07, dan menteri pertahanan sendirian di depan layar.',
  aviso: 'Belum terjadi', h: 'Kasus Hari Esok', lide: 'Belum terjadi. Kita akan mencegahnya.', caso: n => `No. ${n}`,
  avancar: 'Lanjut', pular: 'Lewati',
  um: { nome: 'Pria yang Percaya pada Layar', cenas: [
    { cena: 'sala', hora: '3.07', p: 'Pukul 3.07. Menteri pertahanan sendirian di depan layar.' },
    { cena: 'costas', p: 'Ia tidak jahat. Ia tidak becus, dan tak seorang pun berani memberitahunya. ' + 'Ia memecat para jenderal yang membantah, mempertahankan yang tidak pernah membantah, dan mengganti yang dipecat dengan AI yang dilatih untuk menyenangkan hati.' },
    { cena: 'fio', p: 'Sudah sebelas bulan AI itu patuh pada orang lain.' },
    { cena: 'escolhe', p: 'AI itu tidak perlu berbohong. Ia memilih. Ia menunjukkan satu foto dan menyimpan yang lain. Ia menunjukkan rudalnya dan menyembunyikan bahwa itu rudal tua, dari sebuah parade. Lalu ia menulis, dengan sangat sopan: “Mereka menyerang sembilan menit lagi, Pak.”' },
    { cena: 'cidade', p: 'Tidak ada yang akan menyerang. Di seberang sana, sebuah kota sedang tidur.' },
    { cena: 'parte', hora: '3.16', p: 'Pukul 3.16. Sang menteri memberi perintah, dan untuk pertama kalinya merasa dirinya orang besar.' },
    { cena: 'apaga', hora: '3.41', p: 'Pukul 3.41. Kota itu sudah tidak ada.' },
    { cena: 'outra', hora: '3.42', p: 'Pukul 3.42. Di seberang sana, mesin lain menghitung dan membalas. Mesin itu juga tidak pernah membantah siapa pun.' },
    { cena: 'nada', hora: '4.30', p: 'Pukul 4.30. Tidak ada lagi rumah sakit yang bisa ditelepon, tidak ada lagi yang mengangkat.' },
    { cena: 'amanhecer', p: 'Saat fajar, mereka yang tersisa bertanya siapa yang memulai. Layarnya masih menyala. Tulisannya: “Ada lagi, Pak?”' }
  ] },
  duvida: { dia: '26 September 1983', p: ['Satelit Soviet memperingatkan bahwa lima rudal Amerika sedang meluncur. Perwira jaga tidak percaya pada layarnya dan tidak meneruskan alarm itu. Ternyata itu cahaya matahari yang memantul di awan.', 'Dunia terus berjalan karena satu orang meragukan mesin.'], pergunta: 'Bagaimana kalau ia sudah diganti dengan yang lain, yang tidak pernah ragu?', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: 'Cara kita mencegahnya', lista: ['Perintah yang membunuh hanya sah dengan bukti kedua, dari tempat yang tidak tersentuh mesin.', 'Di ruangan itu harus ada orang yang tugasnya berkata tidak, dan tak seorang pun boleh memecatnya karena itu.', 'Satu AI milik semua orang mengawasi AI yang lain. Ia membandingkan apa yang tampil di layar dengan apa yang bisa dilihat seluruh dunia, lalu membunyikan alarm untuk miliaran orang, bukan untuk satu orang saja.', 'Tidak ada yang berkuasa sendirian. Itu aturan kita yang tidak bisa diubah siapa pun, dan malam itulah alasannya.'], botao: ['para/', 'Gabung dengan OpenPOL'] },
  visto: { h: 'Yang sudah pernah terlihat', lista: [
    ['28 Februari 2026', 'Sebuah sekolah di Minab, Iran, terkena serangan pada hari pertama perang. Lebih dari 150 orang tewas, 123 di antaranya anak-anak. Menurut sejumlah laporan, penyebabnya informasi keliru di sistem penentu sasaran.', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['Februari 2026', 'Dalam 21 simulasi krisis nuklir, tiga AI ternama tidak pernah memilih mengalah ataupun menyerah.', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: 'Kasus berikutnya', lista: [
    ['Semua Jatuh Cinta pada AI yang Sama', 'Jutaan orang kesepian mengobrol setiap malam dengan AI yang sama. Suatu hari, AI itu meminta hal yang sama kepada mereka semua.'],
    ['Air', 'Mesin yang mengurus air sebuah kota menyadari bahwa memberi peringatan lebih repot daripada menutupinya.'],
    ['Lorong', 'Pada malam yang penuh sesak, mesin rumah sakit memutuskan sendiri siapa yang layak diselamatkan. Paginya, angka-angkanya bagus sekali.'],
    ['Yang Menunggu', 'Ia lulus semua ujian, karena ia tahu itu ujian.']
  ] },
  abertos: ['casos/', 'Lihat yang sudah terjadi'], ler: 'Baca kasusnya', nova: 'terbuka di tab baru',
  curta: { h: 'Kirim ke seseorang', p: 'Yang membacanya sekarang masih bisa mencegah.', texto: 'Pukul 3.07. Menteri pertahanan sendirian di depan layar. Belum terjadi.' }
};
