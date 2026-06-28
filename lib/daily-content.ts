export type ContentItem = {
  arabic?: string
  text: string
  source: string
}

export const ayetler: ContentItem[] = [
  {
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    text: "Şüphesiz her güçlükle beraber bir kolaylık vardır.",
    source: "İnşirâh sûresi, 6. âyet",
  },
  {
    arabic: "وَاذْكُرُوا اللَّهَ كَثِيرًا لَعَلَّكُمْ تُفْلِحُونَ",
    text: "Allah'ı çokça zikredin ki kurtuluşa eresiniz.",
    source: "Cum'a sûresi, 10. âyet",
  },
  {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    text: "Öyleyse siz beni anın ki ben de sizi anayım.",
    source: "Bakara sûresi, 152. âyet",
  },
  {
    arabic: "وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ",
    text: "Allah'ın rahmetinden ümit kesmeyin.",
    source: "Yûsuf sûresi, 87. âyet",
  },
  {
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    text: "Şüphesiz Allah sabredenlerle beraberdir.",
    source: "Bakara sûresi, 153. âyet",
  },
  {
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    text: "De ki: Rabbim, benim ilmimi artır.",
    source: "Tâhâ sûresi, 114. âyet",
  },
  {
    arabic: "اَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوبُ",
    text: "Bilesiniz ki kalpler ancak Allah'ı anmakla huzur bulur.",
    source: "Ra'd sûresi, 28. âyet",
  },
]

export const hadisler: ContentItem[] = [
  {
    text: "Ameller niyetlere göredir. Herkese ancak niyet ettiği şey vardır.",
    source: "Buhârî, Bed'ü'l-vahy, 1",
  },
  {
    text: "Müslüman, dilinden ve elinden diğer müslümanların selâmette olduğu kimsedir.",
    source: "Buhârî, Îmân, 4",
  },
  {
    text: "Sizden biriniz, kendisi için istediğini kardeşi için de istemedikçe iman etmiş olmaz.",
    source: "Buhârî, Îmân, 7",
  },
  {
    text: "Kolaylaştırınız, güçleştirmeyiniz; müjdeleyiniz, nefret ettirmeyiniz.",
    source: "Buhârî, İlim, 11",
  },
  {
    text: "Güçlü kişi, güreşte rakibini yenen değil, öfke anında kendine hâkim olandır.",
    source: "Buhârî, Edeb, 76",
  },
  {
    text: "Allah katında amellerin en sevimlisi, az da olsa devamlı olanıdır.",
    source: "Buhârî, Îmân, 32",
  },
  {
    text: "Birbirinize hediye verin ki birbirinizi sevesiniz.",
    source: "Muvattâ, Hüsnü'l-hulk, 16",
  },
]

export const dualar: ContentItem[] = [
  {
    arabic:
      "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    text: "Rabbimiz! Bize dünyada da iyilik ver, âhirette de iyilik ver ve bizi ateş azabından koru.",
    source: "Buhârî, Deavât (Bakara, 201)",
  },
  {
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    text: "Allah'ım! Senden hidayet, takvâ, iffet ve gönül zenginliği isterim.",
    source: "Müslim, Zikir, 72",
  },
  {
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    text: "Allah'ım! Seni anmak, sana şükretmek ve sana güzelce kulluk etmekte bana yardım et.",
    source: "Ebû Dâvûd, Vitr, 26",
  },
  {
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    text: "Rabbim! Gönlüme genişlik ver ve işimi bana kolaylaştır.",
    source: "Tâhâ sûresi, 25-26 (Peygamber duası)",
  },
  {
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
    text: "Allah'ım! Kederden ve üzüntüden sana sığınırım.",
    source: "Buhârî, Deavât, 36",
  },
  {
    arabic: "رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا",
    text: "Rabbimiz! Unutur ya da yanılırsak bizi sorumlu tutma.",
    source: "Bakara sûresi, 286",
  },
  {
    arabic: "اللَّهُمَّ طَهِّرْ قَلْبِي مِنَ النِّفَاقِ",
    text: "Allah'ım! Kalbimi nifaktan temizle.",
    source: "Beyhakî, Deavât",
  },
]

export const sozler: ContentItem[] = [
  {
    text: "İlim öğrenmek, her müslüman için aydınlık bir yoldur. Onunla amel etmeyen ise yorgunluktan başka bir şey kazanmaz.",
    source: "İmâm-ı A'zam Ebû Hanîfe",
  },
  {
    text: "Kalp, marifetullah ile dirilir; gaflet ile ölür.",
    source: "İmâm Gazâlî",
  },
  {
    text: "Edep, aklın sûretidir. Edebi olmayanın aklı da yoktur.",
    source: "İmâm Şâfiî",
  },
  {
    text: "Dünya, bir gölge gibidir; onu kovalarsan seni yorar, sırtını dönersen peşinden gelir.",
    source: "İbnü'l-Kayyim el-Cevziyye",
  },
  {
    text: "Tasavvuf, bütün vakitlerde edebe riayet etmektir.",
    source: "Cüneyd-i Bağdâdî",
  },
  {
    text: "Nefsini bilen Rabbini bilir; nefsini ıslah eden huzura kavuşur.",
    source: "Abdülkâdir Geylânî",
  },
  {
    text: "İnsanların en hayırlısı, insanlara faydalı olandır.",
    source: "İmâm Mâlik",
  },
]

// Yılın gününe göre sabit (günlük) seçim yapar
export function pickDaily<T>(arr: T[], date = new Date()): T {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const dayOfYear = Math.floor(diff / 86_400_000)
  return arr[dayOfYear % arr.length]
}
