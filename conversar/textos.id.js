// AI conversation sentences, in Indonesian. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: 'Bicara sekarang', frase: 'Sebuah AI mendengarkanmu dan menunjukkan siapa yang bisa membantu. AI bukan manusia, dan percakapannya keluar dari perangkat ini.' },
  faixa: 'Kamu berbicara dengan AI. OpenPOL belum menangani kasus.',
  falar: 'Bicara', escrever: 'Tulis', perigo: 'Ada bahaya sekarang', voltar: 'Kembali', delegacia: 'Buka Kantor Polisi OpenPOL',
  abrindo: 'Sedang memeriksa apakah percakapan dibuka. Kalau ada bahaya, langsung telepon.',
  aceite: {
    titulo: 'Kamu akan berbicara dengan AI, bukan dengan manusia.',
    itens: [
      'OpenPOL baru mulai dibangun dan belum menangani kasus.',
      {
        frase: 'Yang kamu katakan dikirim ke Anthropic, perusahaan yang membuat AI Claude. Perusahaan itu menyimpannya sampai 30 hari, dan selama bertahun-tahun dalam beberapa kasus. Perusahaan itu tidak memakainya untuk melatih AI.',
        ver: 'Lihat lama penyimpanan',
        prazos: ['Kalau sistem keamanan Anthropic menandai percakapan ini, percakapannya disimpan sampai 2 tahun, dan skor keamanannya, tanpa isi percakapan, sampai 7 tahun.', 'Perusahaan itu bisa menyimpannya lebih lama kalau diwajibkan hukum atau untuk melawan penyalahgunaan.'],
        pagina: 'Baca di halaman Anthropic, dalam bahasa Inggris'
      },
      'Kalau kamu memakai suara, suaramu bisa melewati perusahaan pembuat perambanmu.',
      'Jangan sebut nama, nomor identitas, atau kata sandi.'
    ],
    idade: 'Ini untuk orang berusia 18 tahun ke atas.', menor: 'Kalau usiamu di bawah itu, ketuk di sini',
    aceita: 'Dengan mengetuk Bicara atau Tulis, kamu menyetujui ini.', semVoz: 'Peramban ini tidak bisa mendengar. Kamu bisa menulis.'
  },
  oi: 'Halo. Aku AI. Ceritakan apa yang terjadi, dengan caramu sendiri.',
  estados: { ouvindo: 'Aku mendengarkanmu', pensando: 'Aku sedang berpikir', falando: 'Aku sedang bicara', respondendo: 'Aku sedang menjawab', escrita: 'Kamu bisa menulis', mudo: 'Mikrofon mati. Aku tidak mendengarmu.', fim: 'Percakapan sudah selesai' },
  voce: 'Kamu', ia: 'AI', antes: 'Yang sudah dibicarakan',
  demora: 'Ini agak lama. Kalau ada bahaya, jangan menungguku.',
  controles: 'Tombol percakapan', calar: 'Hentikan suara', parar: 'Hentikan jawaban', mudo: 'Matikan mikrofon', ouvir: 'Mulai mendengar lagi', apagar: 'Keluar dan hapus',
  caixa: 'Ceritakan apa yang terjadi', enviar: 'Kirim', vazio: 'Tulis satu kalimat dulu.',
  cartao: { passo: 'Lakukan ini sekarang', passos: 'Yang perlu dilakukan, urut dari atas', contatos: 'Siapa yang bisa membantu', leia: 'Ada di layarmu:', site: 'buka situsnya lewat tombol' },
  urgente: 'Kalau ada bahaya sekarang, telepon',
  vozDesligada: 'Suara kumatikan, supaya tidak menarik perhatian.', discreta: 'Kalau ada yang datang, ketuk Keluar cepat.',
  semFala: 'Perangkat ini tidak punya suara untuk bahasamu. Jawabannya tetap tertulis di sini.',
  voz: { 'sem-ouvido': 'Peramban ini tidak bisa mendengar. Kamu bisa menulis.', 'sem-licenca': 'Suara tidak dinyalakan. Kamu bisa menulis.', microfone: 'Mikrofon ditutup untuk halaman ini. Kamu bisa menulis.', lingua: 'Perangkat ini tidak bisa mengenali bahasamu lewat suara. Kamu bisa menulis.', rede: 'Suaramu tidak terdengar, sambungannya putus. Kamu bisa menulis.', silencio: 'Sudah beberapa saat tidak ada suara. Ketuk Mulai mendengar lagi, atau tulis.' },
  falhas: { fechada: 'Percakapan dengan AI sedang ditutup. Nanti akan dibuka lagi.', demora: 'Jawabannya terlalu lama.', rede: 'Sambungannya putus.', cortada: 'Jawabannya berhenti di tengah.', recusa: 'AI tidak bisa menjawab ini.', longa: 'Terlalu panjang. Ceritakan dengan lebih sedikit kata.', ritmo: 'Sedang banyak orang yang berbicara. Tunggu satu menit.', cheia: 'Sedang banyak orang yang berbicara. Tunggu satu menit.', limite: 'Percakapan sudah mencapai panjang maksimal.', encerrada: 'Percakapan ini sudah selesai.', outra: 'AI tidak menjawab.' },
  rede: 'Kontak-kontak ini tetap bisa dihubungi:', tentar: 'Coba lagi', recomecar: 'Mulai percakapan lain',
  crianca: 'Percakapan dengan AI berakhir di sini, dengan rasa sayang. Sekarang yang membantu adalah manusia sungguhan:',
  menor: 'Bagus sekali kamu datang', menorFrase: 'AI ini hanya untuk orang dewasa, tapi ada manusia sungguhan yang bisa mendengarkanmu. Kamu tidak melakukan kesalahan apa pun.',
  ligue: 'Telepon sekarang', ligueFrase: 'Yang menjawab adalah orang dari luar OpenPOL.',
  saiu: { titulo: 'Sudah dihapus dari layar ini', frase: 'Percakapan sudah tidak ada di layar ini, dan OpenPOL tidak menyimpan apa pun. Yang sudah terkirim bisa tetap ada di Anthropic sampai 30 hari, dan selama bertahun-tahun dalam beberapa kasus. Peramban masih ingat bahwa kamu membuka halaman ini.' }
};
