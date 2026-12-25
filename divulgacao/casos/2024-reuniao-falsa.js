// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The case of the week. For a new case, copy this file under another name and change text, date and sources; file name is video name.
// Before publishing: at least two good sources, read in full. No name of whoever was attacked, of the company or of anyone not tried in court. Never a case involving a child.
// None of the sources says whether the victim is a man or a woman. The advice to confirm through the usual channels is also from the police there.
export default {
  fontes: ['https://hongkongfp.com/2024/02/05/multinational-loses-hk200-million-to-deepfake-video-conference-scam-hong-kong-police-say/', 'https://globalnews.ca/news/10273167/deepfake-scam-cfo-coworkers-video-call-hong-kong-ai/'],
  cinema: true,
  clipes: {
    sala: { ate: 4, borra: [[[128, 312, 450, 268], [68, 272, 560, 332]]] }, chamada: { janela: [18, 108, 684] }, parados: { janela: [18, 108, 684] }, janelas: { de: .3, ate: 5.2 }, rosto: { janela: [4, 92, 712] }, telefone: { ate: 4 }, some: { janela: [18, 108, 684], solta: true },
    cadeira: { ate: 4.2, qps: 24, borra: [[[0, 498, 158, 66], [0, 502, 172, 66]], [[0, 568, 62, 54], [0, 570, 66, 56]], [[0, 155, 58, 42], [0, 168, 60, 42]], [[578, 232, 62, 84], [556, 234, 70, 80]], [[310, 366, 56, 82], [318, 392, 52, 78]], [[700, 0, 20, 90], [676, 20, 44, 120]], [[222, 690, 70, 40], [228, 700, 72, 40]], [[255, 366, 40, 34], [258, 376, 40, 34]]] }
  },
  textos: {
    pt: {
      quando: 'Hong Kong, 2024', fonte: 'Fonte: polícia de Hong Kong, em Hong Kong Free Press e Global News, fev. 2024',
      gancho: 'Uma pessoa entrou numa reunião por vídeo com o diretor financeiro e os colegas.', virada: 'Todos eram falsos.', fatos: 'Mais de 25 milhões de dólares, em 15 transferências.', como: 'Como? Vozes e rostos copiados por IA.',
      proteja: 'Antes de pagar, desligue e ligue de volta para um número que você já tinha.', sozinha: 'Essa pessoa estava sozinha naquela sala.', revela: 'Você acabou de ver quatro pessoas. Nenhuma delas existe.',
      publicar: 'Hong Kong, 2024. Uma pessoa entrou numa reunião por vídeo com o diretor financeiro e os colegas. Todos eram falsos: vozes e rostos copiados por IA. Foram mais de 25 milhões de dólares, em 15 transferências.\n\nComo se proteger: antes de pagar, desligue e ligue de volta para um número que você já tinha.\n\nNinguém deveria estar sozinho numa hora dessas. Atacou um, atacou todos.'
    },
    en: {
      quando: 'Hong Kong, 2024', fonte: 'Source: Hong Kong police, in Hong Kong Free Press and Global News, Feb. 2024',
      gancho: 'Someone joined a video meeting with the finance chief and colleagues.', virada: 'All of them were fake.', fatos: 'More than 25 million US dollars, in 15 transfers.', como: 'How? Voices and faces copied by AI.',
      proteja: 'Before you pay, hang up and call back on a number you already had.', sozinha: 'That person was alone in that room.', revela: 'You have just seen four people. None of them exists.',
      publicar: 'Hong Kong, 2024. Someone joined a video meeting with the finance chief and colleagues. All of them were fake: voices and faces copied by AI. More than 25 million US dollars were lost, in 15 transfers.\n\nHow to protect yourself: before you pay, hang up and call back on a number you already had.\n\nNo one should be alone at a moment like that. An attack on one is an attack on all.'
    }
  }
};
