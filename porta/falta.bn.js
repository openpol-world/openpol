// The "country still missing" sentence in Bengali; only odd browser country names are listed here.
const NOMES = { US: 'যুক্তরাষ্ট্র', MM: 'মিয়ানমার', CD: 'কঙ্গো গণতান্ত্রিক প্রজাতন্ত্র', CG: 'কঙ্গো প্রজাতন্ত্র', HK: 'হংকং', MO: 'ম্যাকাও', PS: 'ফিলিস্তিন' };
export default {
  lang: 'bn',
  geral: 'আপনার দেশের নম্বর এখনো বাকি। সঠিক নম্বরগুলো খুঁজে পেতে সাহায্য করুন।',
  frase: (sigla, nome) => `এখনো বাকি: ${NOMES[sigla] ?? nome}। সঠিক নম্বরগুলো খুঁজে পেতে সাহায্য করুন।`
};
