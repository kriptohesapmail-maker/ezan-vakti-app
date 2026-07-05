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
  {
    arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",
    text: "Kim Allah'a karşı gelmekten sakınırsa, Allah ona bir çıkış yolu yollar.",
    source: "Talaq sûresi, 2. âyet",
  },
  {
    arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ",
    text: "Şüphesiz Allah, bir toplum kendi durumlarını değiştirmedikçe, onların durumunu değiştirmez.",
    source: "Ra'd sûresi, 11. âyet",
  },
  {
    arabic: "وَأَحْسِنُوا ۛإِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",
    text: "İyilik yapın, çünkü Allah iyilik yapanları sever.",
    source: "Bakara sûresi, 195. âyet",
  },
  {
    arabic: "وَمَا عَلَيْكُمْ أَلَّا تَأْكُلُوا مِنْهُ إِذَا سُمِّيتَ",
    text: "Üzerinde Allah'ın adı zikredildiği zaman ondan yemenizde size bir sakınca yoktur.",
    source: "En'âm sûresi, 118. âyet",
  },
  {
    arabic: "وَقُولُوا لِلنَّاسِ حُسْنًا",
    text: "İnsanlara güzel söz söyleyin.",
    source: "Bakara sûresi, 83. âyet",
  },
  {
    arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ",
    text: "İyilik ve kötülük bir olmaz.",
    source: "Fussilet sûresi, 34. âyet",
  },
  {
    arabic: "إِنَّمَا يَتَقَبَّلُ اللَّهُ مِنَ الْمُتَّقِينَ",
    text: "Allah, ancak takva sahiplerinden amelleri kabul eder.",
    source: "Maide sûresi, 27. âyet",
  },
  {
    arabic: "وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ",
    text: "Sabret, çünkü Allah iyilik yapanların mükafatını zayi etmez.",
    source: "Yûsuf sûresi, 90. âyet",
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
  {
    text: "Kim iman edip de salih amel işlerse, Allah onun kötülüklerini örter.",
    source: "Müslim, İmân, 16",
  },
  {
    text: "Hiçbiriniz, kardeşi için sevmediği bir şeyi arzu etmesin.",
    source: "Tirmizi, Kıyamet, 55",
  },
  {
    text: "Mümin, müminin aynasıdır.",
    source: "Ebu Davud, Edeb, 49",
  },
  {
    text: "Allah'a en çok sevgili kimseler, en çok insanlara faydalı olanlardır.",
    source: "Taberani, Mu'cemü'l-Evsat, 6/78",
  },
  {
    text: "Cennet, kapılarından birinden girip, cehennemden birinden çıkmak isteyen kimse, cehenneme düşmesin.",
    source: "Buhârî, Rikak, 24",
  },
  {
    text: "Allah, sizin yüzlerinizi ve durumlarınızı değiştirmesin.",
    source: "Müslim, Zekat, 84",
  },
  {
    text: "Dünya, müminin hapishanesi ve kafirin cennetidir.",
    source: "Müslim, Zühd, 41",
  },
  {
    text: "İlim öğrenmek, her müslüman için farzdır.",
    source: "İbn Mace, Mukaddime, 17",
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
  {
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ",
    text: "Allah'ım! Mezar azabından sana sığınırım.",
    source: "Müslim, Mesacid, 96",
  },
  {
    arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ",
    text: "Allah'ım! Günahlarımı hepsini bağışla.",
    source: "Müslim, Zikir, 98",
  },
  {
    arabic: "رَبَّنَا وَسِّعْ لَنَا فِي الدُّنْيَا",
    text: "Rabbimiz! Bize dünyada genişlik ver.",
    source: "Taha sûresi, 131",
  },
  {
    arabic: "اللَّهُمَّ لَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    text: "Allah'ım! Beni göz açıp kapayana kadar kendi kendime bırakma.",
    source: "Tirmizi, Deavât, 110",
  },
  {
    arabic: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
    text: "Rabbimiz! Bizden kabul et, şüphesiz Sen işiten ve bilensin.",
    source: "Bakara sûresi, 127",
  },
  {
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ",
    text: "Allah'ım! Senden cennet isterim.",
    source: "Nesai, İsti'aze, 55",
  },
  {
    arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ",
    text: "Allah'ım! Beni cehennemden koru.",
    source: "Buhârî, Deavât, 39",
  },
  {
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
    text: "Rabbimiz! Eşlerimizden ve çocuklarımızdan bize göz aydınlığı olanlar ihsan et.",
    source: "Furkan sûresi, 74",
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
  {
    text: "Sabır, imanın yarısıdır.",
    source: "İmâm Ahmed bin Hanbel",
  },
  {
    text: "Dünya, bir tarladır; ondan ne ekersen onu biçersin.",
    source: "İmam Rabbani",
  },
  {
    text: "İlim, ilim sahibiyle amel ederse süperdir, amel etmezse zararlıdır.",
    source: "İmam Nevevi",
  },
  {
    text: "Kalbin sahibi, Allah'tan başkasına kulluk etmez.",
    source: "İmam Kurtubi",
  },
  {
    text: "İman, kalp ile tasdik, dil ile ikrar ve amel ile iştirak etmektir.",
    source: "İbn Kesir",
  },
  {
    text: "İnsan, nefsini ıslah etmeden başkasını ıslah edemez.",
    source: "İbn Hacer el-Askalani",
  },
  {
    text: "Dünya, bir köprü gibidir; ondan geç, üzerinde konma.",
    source: "Mevlana Celaleddin Rumi",
  },
  {
    text: "Allah'ı unutan, kendini unutur.",
    source: "Yunus Emre",
  },
]

// Yılın gününe göre sabit (günlük) seçim yapar
export function pickDaily<T>(arr: T[], date = new Date()): T {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const dayOfYear = Math.floor(diff / 86_400_000)
  return arr[dayOfYear % arr.length]
}
