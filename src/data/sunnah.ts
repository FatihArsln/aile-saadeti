// Inhalte aus der Live-Version übernommen (Stand 10.12.2026).
// Hadithe nur aus sunnitischen Quellen, mit Nummer (Zählung wie auf sunnah.com).
// Türkische Texte vor Veröffentlichung von einem Hoca gegenlesen lassen.
import type { Sunnah } from "./types"

export const sunnahs: Record<"de" | "tr", Sunnah[]> = {
  "de": [
    {
      "id": "sunnah-1",
      "title": "Bismillah sagen vor dem Essen",
      "description": "Vor jeder Mahlzeit sagen wir \"Bismillah\" (Im Namen Allahs), um Allah zu danken und seinen Segen zu erbitten.",
      "arabicDua": "بِسْمِ اللَّهِ",
      "transliteration": "Bismillah",
      "translation": "Im Namen Allahs",
      "howTo": "Sage \"Bismillah\" bevor du mit dem Essen beginnst. Wenn du es vergessen hast, kannst du auch während des Essens noch sagen: \"Bismillah awwalihi wa akhirihi\" (Im Namen Allahs, am Anfang und am Ende).",
      "source": "Sahih al-Bukhari 5376; Sunan Abu Dawud 3767",
      "category": "eating"
    },
    {
      "id": "sunnah-2",
      "title": "Mit der rechten Hand essen",
      "description": "Der Prophet ﷺ‎ aß und trank immer mit seiner rechten Hand und lehrte uns, dasselbe zu tun.",
      "howTo": "Benutze deine rechte Hand zum Essen und Trinken. Wenn deine rechte Hand verletzt oder beschäftigt ist, darfst du die linke Hand benutzen.",
      "source": "Sahih Muslim 2020; Sahih al-Bukhari 5376",
      "category": "eating"
    },
    {
      "id": "sunnah-3",
      "title": "Alhamdulillah sagen nach dem Essen",
      "description": "Nach dem Essen danken wir Allah für die Nahrung, die er uns gegeben hat.",
      "arabicDua": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
      "transliteration": "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimin",
      "translation": "Alles Lob gebührt Allah, der uns zu essen und zu trinken gab und uns zu Muslimen machte",
      "howTo": "Sage dieses Dua, nachdem du mit dem Essen fertig bist. Du kannst auch einfach \"Alhamdulillah\" (Lob sei Allah) sagen.",
      "source": "Sunan Abu Dawud 3850; Sunan at-Tirmidhi 3458",
      "category": "eating"
    },
    {
      "id": "sunnah-4",
      "title": "As-salamu alaikum sagen",
      "description": "Der islamische Gruß \"As-salamu alaikum\" (Der Friede sei mit euch) verbreitet Frieden und Liebe.",
      "arabicDua": "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
      "transliteration": "As-salamu alaikum wa rahmatullahi wa barakatuh",
      "translation": "Der Friede, die Barmherzigkeit und der Segen Allahs seien mit euch",
      "howTo": "Grüße andere Muslime mit \"As-salamu alaikum\". Die Antwort ist \"Wa alaikum as-salam\" (Und Friede sei auch mit dir). Du kannst auch die längere Version mit \"wa rahmatullahi wa barakatuh\" benutzen.",
      "source": "Sunan Abu Dawud 5195; Sahih al-Bukhari 6236",
      "category": "manners"
    },
    {
      "id": "sunnah-5",
      "title": "Lächeln ist Sadaqa",
      "description": "Der Prophet ﷺ‎ sagte, dass ein Lächeln im Gesicht deines Bruders eine Sadaqa (gute Tat) ist.",
      "howTo": "Lächle Menschen an, wenn du sie triffst. Ein freundliches Gesicht zu zeigen ist eine einfache Ibada (Gottesdienst) und macht andere glücklich.",
      "source": "Sunan at-Tirmidhi 1956; Riyad as-Salihin 697",
      "category": "manners"
    },
    {
      "id": "sunnah-6",
      "title": "Auf der rechten Seite schlafen",
      "description": "Der Prophet ﷺ‎ schlief auf seiner rechten Seite mit seiner Hand unter seiner Wange.",
      "arabicDua": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
      "transliteration": "Bismika Allahumma amutu wa ahya",
      "translation": "In Deinem Namen, O Allah, sterbe ich und lebe ich",
      "howTo": "Lege dich auf deine rechte Seite, wenn du schlafen gehst. Lege deine rechte Hand unter deine Wange und sprich das Dua vor dem Schlafen.",
      "source": "Sahih al-Bukhari 6314; Riyad as-Salihin 821",
      "category": "sleeping"
    },
    {
      "id": "sunnah-7",
      "title": "Dua vor dem Schlafen",
      "description": "Vor dem Schlafen rezitieren wir Ayat al-Kursi und die letzten drei Suren des Qurans für Schutz.",
      "howTo": "Lies Ayat al-Kursi (Quran 2:255), Surah Al-Ikhlas (112), Surah Al-Falaq (113) und Surah An-Nas (114) dreimal. Puste in deine Hände und streiche über deinen Körper.",
      "source": "Sahih al-Bukhari 5017; Sunan Abu Dawud 5082",
      "category": "sleeping"
    },
    {
      "id": "sunnah-8",
      "title": "Mit dem rechten Fuß eintreten",
      "description": "Der Prophet ﷺ‎ betrat die Moschee und sein Haus mit dem rechten Fuß zuerst.",
      "arabicDua": "بِسْمِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      "transliteration": "Bismillah, Allahumma iftah li abwaba rahmatika",
      "translation": "Im Namen Allahs, O Allah, öffne mir die Tore Deiner Barmherzigkeit",
      "howTo": "Betritt die Moschee mit dem rechten Fuß zuerst und sage das Dua. Beim Verlassen der Moschee benutze den linken Fuß zuerst.",
      "source": "Sahih Muslim 713; Sunan Ibn Majah 773",
      "category": "daily"
    },
    {
      "id": "sunnah-9",
      "title": "Miswak oder Zahnbürste benutzen",
      "description": "Der Prophet ﷺ‎ benutzte den Miswak (Zahnholz) regelmäßig, um seine Zähne zu reinigen.",
      "howTo": "Putze deine Zähne morgens, vor dem Gebet, vor dem Schlafen und wenn dein Mund trocken ist. Der Prophet ﷺ‎ sagte, dass der Miswak den Mund reinigt und Allah zufriedenstellt.",
      "source": "Sahih al-Bukhari 887; Sahih Muslim 252",
      "category": "hygiene"
    },
    {
      "id": "sunnah-10",
      "title": "Dua beim Aufwachen",
      "description": "Wenn wir aufwachen, danken wir Allah dafür, dass er uns wieder zum Leben erweckt hat.",
      "arabicDua": "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
      "transliteration": "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilaihin-nushur",
      "translation": "Alles Lob gebührt Allah, der uns wieder zum Leben erweckt hat, nachdem Er uns sterben ließ, und zu Ihm ist die Auferstehung",
      "howTo": "Sage dieses Dua sofort nach dem Aufwachen, noch bevor du aus dem Bett aufstehst.",
      "source": "Sahih al-Bukhari 6312; Hisn al-Muslim",
      "category": "daily"
    },
    {
      "id": "sunnah-11",
      "title": "Dua beim Verlassen des Hauses",
      "description": "Bevor wir das Haus verlassen, bitten wir Allah um Schutz und Führung.",
      "arabicDua": "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "transliteration": "Bismillah, tawakkaltu 'alallah, la hawla wa la quwwata illa billah",
      "translation": "Im Namen Allahs, ich vertraue auf Allah, es gibt keine Macht und keine Kraft außer durch Allah",
      "howTo": "Sage dieses Dua, wenn du aus der Tür gehst. Der Prophet ﷺ‎ sagte, dass derjenige, der dies sagt, geführt, beschützt und bewahrt wird.",
      "source": "Sunan Abu Dawud 5095; Sunan at-Tirmidhi 3426",
      "category": "daily"
    },
    {
      "id": "sunnah-12",
      "title": "Mit \"Bismillah\" die Toilette betreten",
      "description": "Vor dem Betreten der Toilette sagen wir ein Dua für Schutz vor Schaytan.",
      "arabicDua": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
      "transliteration": "Allahumma inni a'udhu bika minal-khubthi wal-khaba'ith",
      "translation": "O Allah, ich suche Schutz bei Dir vor den männlichen und weiblichen Teufeln",
      "howTo": "Sage dieses Dua, bevor du die Toilette betrittst. Betrete mit dem linken Fuß. Beim Verlassen benutze den rechten Fuß und sage: \"Ghufranaka\" (Deine Vergebung).",
      "source": "Sahih al-Bukhari 142; Sahih Muslim 375",
      "category": "hygiene"
    },
    {
      "id": "sunnah-13",
      "title": "Kleine Bissen beim Essen",
      "description": "Der Prophet ﷺ‎ aß in kleinen Bissen und kaute sein Essen gut.",
      "howTo": "Nimm kleine Bissen, kaue dein Essen langsam und gut. Iss nicht zu schnell und fülle deinen Mund nicht zu voll. Dies ist gesünder und respektvoller.",
      "source": "Jami' at-Tirmidhi 2380; Riyad as-Salihin",
      "category": "eating"
    },
    {
      "id": "sunnah-14",
      "title": "Den Eltern Respekt zeigen",
      "description": "Der Prophet ﷺ‎ lehrte uns, unsere Eltern zu ehren, freundlich zu ihnen zu sprechen und ihnen zu gehorchen.",
      "howTo": "Sprich sanft mit deinen Eltern. Hilf ihnen im Haushalt. Sage niemals \"Uff\" (eine respektlose Interjektion) zu ihnen. Mache Dua für sie. Gehorche ihnen, solange sie nichts Haram verlangen.",
      "source": "Quran 17:23-24; Sahih al-Bukhari 5971; Sahih Muslim 2548",
      "category": "manners"
    },
    {
      "id": "sunnah-15",
      "title": "Das Gebet pünktlich verrichten",
      "description": "Das Gebet ist die wichtigste Säule des Islam nach dem Glaubensbekenntnis.",
      "howTo": "Bete die fünf täglichen Gebete zu ihren festgesetzten Zeiten. Wenn du alt genug bist (ab ca. 7 Jahren), lerne die Gebete von deinen Eltern. Das Gebet ist das erste, wonach wir am Tag des Gerichts gefragt werden.",
      "source": "Sahih al-Bukhari 527; Sahih Muslim 85",
      "category": "daily"
    }
  ],
  "tr": [
    {
      "id": "sunnah-1",
      "title": "Yemekten önce Bismillah demek",
      "description": "Her öğünden önce \"Bismillah\" (Allah’ın adıyla) deriz. Böylece Allah’a şükreder, bereketini isteriz.",
      "arabicDua": "بِسْمِ اللَّهِ",
      "transliteration": "Bismillah",
      "translation": "Allah’ın adıyla",
      "howTo": "Yemeğe başlamadan \"Bismillah\" de. Unuttuysan yerken de diyebilirsin: \"Bismillâhi evvelihî ve âhirihî\" (Allah’ın adıyla, başında ve sonunda).",
      "source": "Sahih al-Bukhari 5376; Sunan Abu Dawud 3767",
      "category": "eating"
    },
    {
      "id": "sunnah-2",
      "title": "Sağ elle yemek",
      "description": "Peygamber Efendimiz ﷺ‎ hep sağ eliyle yer, sağ eliyle içerdi ve bize de bunu öğretti.",
      "howTo": "Yerken ve içerken sağ elini kullan. Sağ elin yaralı ya da meşgulse sol elini kullanabilirsin.",
      "source": "Sahih Muslim 2020; Sahih al-Bukhari 5376",
      "category": "eating"
    },
    {
      "id": "sunnah-3",
      "title": "Yemekten sonra Elhamdülillah demek",
      "description": "Yemekten sonra Allah’ın bize verdiği nimete şükrederiz.",
      "arabicDua": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
      "transliteration": "Elhamdülillâhillezî at‘amenâ ve sekânâ ve cealenâ müslimîn",
      "translation": "Bizi yediren, içiren ve Müslüman kılan Allah’a hamd olsun",
      "howTo": "Yemeği bitirince bu duayı söyle. Kısa olarak \"Elhamdülillah\" (Hamd Allah’adır) demen de yeter.",
      "source": "Sunan Abu Dawud 3850; Sunan at-Tirmidhi 3458",
      "category": "eating"
    },
    {
      "id": "sunnah-4",
      "title": "Esselamü aleyküm demek",
      "description": "\"Esselamü aleyküm\" (Selam üzerinize olsun) selamı, eve ve kalbe huzur taşır.",
      "arabicDua": "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
      "transliteration": "Esselamü aleyküm ve rahmetullahi ve berekâtüh",
      "translation": "Allah’ın selamı, rahmeti ve bereketi üzerinize olsun",
      "howTo": "Müslümanlara \"Esselamü aleyküm\" diye selam ver. Karşılığı \"Ve aleyküm selam\"dır. İstersen \"ve rahmetullahi ve berekâtüh\" diye uzatabilirsin.",
      "source": "Sunan Abu Dawud 5195; Sahih al-Bukhari 6236",
      "category": "manners"
    },
    {
      "id": "sunnah-5",
      "title": "Tebessüm sadakadır",
      "description": "Peygamber Efendimiz ﷺ‎, kardeşinin yüzüne tebessüm etmenin bir sadaka olduğunu buyurdu.",
      "howTo": "Birini görünce gülümse. Yumuşak bir yüz, kolay bir ibadettir ve karşındakini sevindirir.",
      "source": "Sunan at-Tirmidhi 1956; Riyad as-Salihin 697",
      "category": "manners"
    },
    {
      "id": "sunnah-6",
      "title": "Sağ yanına yatmak",
      "description": "Peygamber Efendimiz ﷺ‎ sağ yanına yatar, elini yanağının altına koyardı.",
      "arabicDua": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
      "transliteration": "Bismike Allahümme emûtü ve ahya",
      "translation": "Allah’ım, Senin adınla ölür ve dirilirim",
      "howTo": "Uyumadan sağ yanına yat. Sağ elini yanağının altına koy ve duayı söyle.",
      "source": "Sahih al-Bukhari 6314; Riyad as-Salihin 821",
      "category": "sleeping"
    },
    {
      "id": "sunnah-7",
      "title": "Uyumadan önce dua",
      "description": "Uyumadan önce korunmak için Ayetel Kürsi’yi ve Kur’an’ın son üç suresini okuruz.",
      "howTo": "Ayetel Kürsi’yi (Bakara 255), İhlas, Felak ve Nas surelerini oku. Son üçünü üçer kez oku. Ellerine üfle ve vücuduna sıvazla.",
      "source": "Sahih al-Bukhari 5017; Sunan Abu Dawud 5082",
      "category": "sleeping"
    },
    {
      "id": "sunnah-8",
      "title": "Sağ ayakla girmek",
      "description": "Peygamber Efendimiz ﷺ‎ mescide ve evine önce sağ ayağıyla girerdi.",
      "arabicDua": "بِسْمِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      "transliteration": "Bismillâh, Allahümmeftah lî ebvâbe rahmetik",
      "translation": "Allah’ın adıyla. Allah’ım, bana rahmetinin kapılarını aç",
      "howTo": "Mescide önce sağ ayakla gir ve duayı söyle. Çıkarken önce sol ayağını at.",
      "source": "Sahih Muslim 713; Sunan Ibn Majah 773",
      "category": "daily"
    },
    {
      "id": "sunnah-9",
      "title": "Misvak ya da diş fırçası kullanmak",
      "description": "Peygamber Efendimiz ﷺ‎ dişlerini temizlemek için misvağı düzenli kullanırdı.",
      "howTo": "Sabah, namazdan önce, yatmadan önce ve ağzın kuruyunca dişlerini fırçala. Peygamber Efendimiz ﷺ‎ misvakın ağzı temizlediğini ve Allah’ı razı ettiğini buyurdu.",
      "source": "Sahih al-Bukhari 887; Sahih Muslim 252",
      "category": "hygiene"
    },
    {
      "id": "sunnah-10",
      "title": "Uyanınca dua",
      "description": "Uyandığımızda Allah’ın bizi yeniden hayata döndürmesine şükrederiz.",
      "arabicDua": "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
      "transliteration": "Elhamdülillâhillezî ahyânâ ba‘de mâ emâtenâ ve ileyhin-nüşûr",
      "translation": "Bizi öldürdükten sonra dirilten Allah’a hamd olsun. Dönüş O’nadır",
      "howTo": "Bu duayı uyanır uyanmaz, yataktan kalkmadan söyle.",
      "source": "Sahih al-Bukhari 6312; Hisn al-Muslim",
      "category": "daily"
    },
    {
      "id": "sunnah-11",
      "title": "Evden çıkarken dua",
      "description": "Evden çıkmadan önce Allah’tan koruma ve doğruluk isteriz.",
      "arabicDua": "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      "transliteration": "Bismillâh, tevekkeltü alellah, lâ havle ve lâ kuvvete illâ billâh",
      "translation": "Allah’ın adıyla. Allah’a tevekkül ettim. Güç ve kuvvet yalnız Allah’tandır",
      "howTo": "Kapıdan çıkarken bu duayı söyle. Peygamber Efendimiz ﷺ‎, bunu söyleyenin doğru yola iletileceğini, korunacağını ve gözetileceğini buyurdu.",
      "source": "Sunan Abu Dawud 5095; Sunan at-Tirmidhi 3426",
      "category": "daily"
    },
    {
      "id": "sunnah-12",
      "title": "Tuvalete Bismillah ile girmek",
      "description": "Tuvalete girmeden önce şeytandan korunmak için dua ederiz.",
      "arabicDua": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
      "transliteration": "Allahümme innî eûzü bike minel hubüsi vel habâis",
      "translation": "Allah’ım, erkek ve dişi şeytanlardan Sana sığınırım",
      "howTo": "Tuvalete girmeden bu duayı söyle. Sol ayakla gir. Çıkarken sağ ayakla çık ve \"Gufrâneke\" (Bağışlamanı dilerim) de.",
      "source": "Sahih al-Bukhari 142; Sahih Muslim 375",
      "category": "hygiene"
    },
    {
      "id": "sunnah-13",
      "title": "Küçük lokmalar almak",
      "description": "Peygamber Efendimiz ﷺ‎ küçük lokmalar alır, yemeğini iyice çiğnerdi.",
      "howTo": "Küçük lokma al, yavaş ve güzel çiğne. Acele etme, ağzını tıka basa doldurma. Bu hem sağlıklıdır hem edeptir.",
      "source": "Jami' at-Tirmidhi 2380; Riyad as-Salihin",
      "category": "eating"
    },
    {
      "id": "sunnah-14",
      "title": "Anne babaya saygı",
      "description": "Peygamber Efendimiz ﷺ‎ bize anne babamızı gözetmeyi, onlarla yumuşak konuşmayı ve onlara itaat etmeyi öğretti.",
      "howTo": "Anne babana yumuşak konuş. Ev işinde yardım et. Onlara \"Öf\" bile deme. Onlara dua et. Haram olmayan şeylerde sözlerini dinle.",
      "source": "Quran 17:23-24; Sahih al-Bukhari 5971; Sahih Muslim 2548",
      "category": "manners"
    },
    {
      "id": "sunnah-15",
      "title": "Namazı vaktinde kılmak",
      "description": "Namaz, kelime-i şahadetten sonra İslam’ın en önemli direğidir.",
      "howTo": "Beş vakit namazı vaktinde kıl. Yaşın geldiyse (yaklaşık yedi yaşından itibaren) namazı anne babandan öğren. Kıyamet günü ilk sorulacak şey namazdır.",
      "source": "Sahih al-Bukhari 527; Sahih Muslim 85",
      "category": "daily"
    }
  ]
}
