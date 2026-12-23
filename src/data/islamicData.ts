export interface SurahMeta {
  number: number;
  nameArabic: string;
  nameFrench: string;
  translation: string;
  revelation: 'Mecquoise' | 'Médinoise';
  ayahCount: number;
  juz: number;
}

export interface SurahDetail extends SurahMeta {
  verses: {
    number: number;
    arabic: string;
    french: string;
    wordByWord?: { arabic: string; french: string }[];
  }[];
  tafsir: string;
  vocabulary: { arabic: string; french: string; transliteration: string }[];
}

export interface Hadith {
  id: number;
  title: string;
  theme: 'Patience' | 'Foi' | 'Comportement' | 'Famille' | 'Prière';
  arabic: string;
  french: string;
  source: string;
  explanation: string;
}

export interface Dua {
  id: number;
  title: string;
  category: 'Matin & Soir' | 'Prière' | 'Protection' | 'Pardon';
  arabic: string;
  transliteration: string;
  french: string;
  benefit: string;
}

export const ARABIC_ALPHABET = [
  { letter: 'ا', name: 'Alif', sound: 'a / â', example: 'أَسَد (Asad - Lion)' },
  { letter: 'ب', name: 'Bā', sound: 'b', example: 'بَاب (Bāb - Porte)' },
  { letter: 'ت', name: 'Tā', sound: 't', example: 'تُفَّاح (Tuffāh - Pomme)' },
  { letter: 'ث', name: 'Thā', sound: 'th (anglais think)', example: 'ثَلْج (Thalj - Neige)' },
  { letter: 'ج', name: 'Jīm', sound: 'j', example: 'جَمَل (Jamal - Chameau)' },
  { letter: 'ح', name: 'Hā', sound: 'h (pharyngal)', example: 'مِصْبَاح (Misbāh - Lampe)' },
  { letter: 'خ', name: 'Khā', sound: 'kh (jota espagnole)', example: 'خُبْز (Khubz - Pain)' },
  { letter: 'د', name: 'Dāl', sound: 'd', example: 'دَار (Dār - Maison)' },
  { letter: 'ذ', name: 'Dhāl', sound: 'dh (anglais this)', example: 'ذَهَب (Dhahab - Or)' },
  { letter: 'ر', name: 'Rā', sound: 'r (rououlé)', example: 'رَجُل (Rajul - Homme)' },
  { letter: 'ز', name: 'Zay', sound: 'z', example: 'زَهْرَة (Zahrah - Fleur)' },
  { letter: 'س', name: 'Sīn', sound: 's', example: 'سَمَاء (Samā\' - Ciel)' },
  { letter: 'ش', name: 'Shīn', sound: 'sh', example: 'شَمْس (Shams - Soleil)' },
  { letter: 'ص', name: 'Sād', sound: 's (emphatique)', example: 'صَبْر (Sabr - Patience)' },
  { letter: 'ض', name: 'Dād', sound: 'd (emphatique)', example: 'ضَوْء (Daw\' - Lumière)' },
  { letter: 'ط', name: 'Tā', sound: 't (emphatique)', example: 'طَيْر (Tayr - Oiseau)' },
  { letter: 'ظ', name: 'Zā', sound: 'z (emphatique)', example: 'ظِلّ (Zill - Ombre)' },
  { letter: 'ع', name: 'ʿAyn', sound: 'ʿ (pharyngal voisé)', example: 'عِلْم (ʿIlm - Science)' },
  { letter: 'غ', name: 'Ghayn', sound: 'gh (r française grasse)', example: 'غَيْم (Ghaym - Nuage)' },
  { letter: 'ف', name: 'Fā', sound: 'f', example: 'فَم (Fam - Bouche)' },
  { letter: 'ق', name: 'Qāf', sound: 'q (gouttière)', example: 'قَمَر (Qamar - Lune)' },
  { letter: 'ك', name: 'Kāf', sound: 'k', example: 'كِتَاب (Kitāb - Livre)' },
  { letter: 'ل', name: 'Lām', sound: 'l', example: 'لَبَن (Laban - Lait)' },
  { letter: 'م', name: 'Mīm', sound: 'm', example: 'مَاء (Mā\' - Eau)' },
  { letter: 'ن', name: 'Nūn', sound: 'n', example: 'نَهْر (Nahr - Rivière)' },
  { letter: 'ه', name: 'Hā', sound: 'h (aspiré)', example: 'هِلاَل (Hilāl - Croissant)' },
  { letter: 'و', name: 'Wāw', sound: 'w / ou', example: 'وَرْد (Ward - Rose)' },
  { letter: 'ي', name: 'Yā', sound: 'y / ii', example: 'يَد (Yad - Main)' }
];

export const ALL_SURAHS_META: SurahMeta[] = [
  { number: 1, nameArabic: "الفاتحة", nameFrench: "Al-Fatiha", translation: "L'Ouverture", revelation: "Mecquoise", ayahCount: 7, juz: 1 },
  { number: 2, nameArabic: "البقرة", nameFrench: "Al-Baqarah", translation: "La Vache", revelation: "Médinoise", ayahCount: 286, juz: 1 },
  { number: 3, nameArabic: "آل عمران", nameFrench: "Aal-e-Imran", translation: "La Famille d'Imran", revelation: "Médinoise", ayahCount: 200, juz: 3 },
  { number: 4, nameArabic: "النساء", nameFrench: "An-Nisa", translation: "Les Femmes", revelation: "Médinoise", ayahCount: 176, juz: 4 },
  { number: 5, nameArabic: "المائدة", nameFrench: "Al-Ma'idah", translation: "La Table Servie", revelation: "Médinoise", ayahCount: 120, juz: 6 },
  { number: 6, nameArabic: "الأنعام", nameFrench: "Al-An'am", translation: "Les Bestiaux", revelation: "Mecquoise", ayahCount: 165, juz: 7 },
  { number: 7, nameArabic: "الأعراف", nameFrench: "Al-A'raf", translation: "Grandes Muragnes", revelation: "Mecquoise", ayahCount: 206, juz: 8 },
  { number: 8, nameArabic: "الأنفال", nameFrench: "Al-Anfal", translation: "Le Butin", revelation: "Médinoise", ayahCount: 75, juz: 9 },
  { number: 9, nameArabic: "التوبة", nameFrench: "At-Tawbah", translation: "Le Repentir", revelation: "Médinoise", ayahCount: 129, juz: 10 },
  { number: 10, nameArabic: "يونس", nameFrench: "Yunus", translation: "Jonas", revelation: "Mecquoise", ayahCount: 109, juz: 11 },
  { number: 11, nameArabic: "هود", nameFrench: "Hud", translation: "Hud", revelation: "Mecquoise", ayahCount: 123, juz: 11 },
  { number: 12, nameArabic: "يوسف", nameFrench: "Yusuf", translation: "Joseph", revelation: "Mecquoise", ayahCount: 111, juz: 12 },
  { number: 13, nameArabic: "الرعد", nameFrench: "Ar-Ra'd", translation: "Le Tonnerre", revelation: "Médinoise", ayahCount: 43, juz: 13 },
  { number: 14, nameArabic: "إبراهيم", nameFrench: "Ibrahim", translation: "Abraham", revelation: "Mecquoise", ayahCount: 52, juz: 13 },
  { number: 15, nameArabic: "الحجر", nameFrench: "Al-Hijr", translation: "Al-Hijr", revelation: "Mecquoise", ayahCount: 99, juz: 14 },
  { number: 16, nameArabic: "النحل", nameFrench: "An-Nahl", translation: "Les Abeilles", revelation: "Mecquoise", ayahCount: 128, juz: 14 },
  { number: 17, nameArabic: "الإسراء", nameFrench: "Al-Isra", translation: "Le Voyage Nocturne", revelation: "Mecquoise", ayahCount: 111, juz: 15 },
  { number: 18, nameArabic: "الكهف", nameFrench: "Al-Kahf", translation: "La Caverne", revelation: "Mecquoise", ayahCount: 110, juz: 15 },
  { number: 19, nameArabic: "مريم", nameFrench: "Maryam", translation: "Marie", revelation: "Mecquoise", ayahCount: 98, juz: 16 },
  { number: 20, nameArabic: "طه", nameFrench: "Ta-Ha", translation: "Ta-Ha", revelation: "Mecquoise", ayahCount: 135, juz: 16 },
  { number: 21, nameArabic: "الأنبياء", nameFrench: "Al-Anbiya", translation: "Les Prophètes", revelation: "Mecquoise", ayahCount: 112, juz: 17 },
  { number: 22, nameArabic: "الحج", nameFrench: "Al-Hajj", translation: "Le Pèlerinage", revelation: "Médinoise", ayahCount: 78, juz: 17 },
  { number: 23, nameArabic: "المؤمنون", nameFrench: "Al-Mu'minun", translation: "Les Croyants", revelation: "Mecquoise", ayahCount: 118, juz: 18 },
  { number: 24, nameArabic: "النور", nameFrench: "An-Nur", translation: "La Lumière", revelation: "Médinoise", ayahCount: 64, juz: 18 },
  { number: 25, nameArabic: "الفرقان", nameFrench: "Al-Furqan", translation: "Le Discernement", revelation: "Mecquoise", ayahCount: 77, juz: 18 },
  { number: 26, nameArabic: "الشعراء", nameFrench: "Ash-Shu'ara", translation: "Les Poètes", revelation: "Mecquoise", ayahCount: 227, juz: 19 },
  { number: 27, nameArabic: "النمل", nameFrench: "An-Naml", translation: "Les Fourmis", revelation: "Mecquoise", ayahCount: 93, juz: 19 },
  { number: 28, nameArabic: "القصص", nameFrench: "Al-Qasas", translation: "Le Récit", revelation: "Mecquoise", ayahCount: 88, juz: 20 },
  { number: 29, nameArabic: "العنكبوت", nameFrench: "Al-Ankabut", translation: "L'Araignée", revelation: "Mecquoise", ayahCount: 69, juz: 20 },
  { number: 30, nameArabic: "الروم", nameFrench: "Ar-Rum", translation: "Les Romains", revelation: "Mecquoise", ayahCount: 60, juz: 21 },
  { number: 31, nameArabic: "لقمان", nameFrench: "Luqman", translation: "Luqman", revelation: "Mecquoise", ayahCount: 34, juz: 21 },
  { number: 32, nameArabic: "السجدة", nameFrench: "As-Sajdah", translation: "La Prosternation", revelation: "Mecquoise", ayahCount: 30, juz: 21 },
  { number: 33, nameArabic: "الأحزاب", nameFrench: "Al-Ahzab", translation: "Les Coalisés", revelation: "Médinoise", ayahCount: 73, juz: 21 },
  { number: 34, nameArabic: "سبأ", nameFrench: "Saba", translation: "Saba", revelation: "Mecquoise", ayahCount: 54, juz: 22 },
  { number: 35, nameArabic: "فاطر", nameFrench: "Fatir", translation: "Le Créateur", revelation: "Mecquoise", ayahCount: 45, juz: 22 },
  { number: 36, nameArabic: "يس", nameFrench: "Ya-Sin", translation: "Ya-Sin", revelation: "Mecquoise", ayahCount: 83, juz: 22 },
  { number: 37, nameArabic: "الصافات", nameFrench: "As-Saffat", translation: "Les Rangés", revelation: "Mecquoise", ayahCount: 182, juz: 23 },
  { number: 38, nameArabic: "ص", nameFrench: "Sad", translation: "Sad", revelation: "Mecquoise", ayahCount: 88, juz: 23 },
  { number: 39, nameArabic: "الزمر", nameFrench: "Az-Zumar", translation: "Les Groupes", revelation: "Mecquoise", ayahCount: 75, juz: 23 },
  { number: 40, nameArabic: "غافر", nameFrench: "Ghafir", translation: "Le Pardonneur", revelation: "Mecquoise", ayahCount: 85, juz: 24 },
  { number: 41, nameArabic: "فصلت", nameFrench: "Fussilat", translation: "Les Versets Détaillés", revelation: "Mecquoise", ayahCount: 54, juz: 24 },
  { number: 42, nameArabic: "الشورى", nameFrench: "Ash-Shura", translation: "La Consultation", revelation: "Mecquoise", ayahCount: 53, juz: 25 },
  { number: 43, nameArabic: "الزخرف", nameFrench: "Az-Zukhruf", translation: "L'Ornement", revelation: "Mecquoise", ayahCount: 89, juz: 25 },
  { number: 44, nameArabic: "الدخان", nameFrench: "Ad-Dukhan", translation: "La Fumée", revelation: "Mecquoise", ayahCount: 59, juz: 25 },
  { number: 45, nameArabic: "الجاثية", nameFrench: "Al-Jathiyah", translation: "L'Genouillée", revelation: "Mecquoise", ayahCount: 37, juz: 25 },
  { number: 46, nameArabic: "الأحقاف", nameFrench: "Al-Ahqaf", translation: "Les Dunes", revelation: "Mecquoise", ayahCount: 35, juz: 26 },
  { number: 47, nameArabic: "محمد", nameFrench: "Muhammad", translation: "Muhammad", revelation: "Médinoise", ayahCount: 38, juz: 26 },
  { number: 48, nameArabic: "الفتح", nameFrench: "Al-Fath", translation: "La Victoire Éclatante", revelation: "Médinoise", ayahCount: 29, juz: 26 },
  { number: 49, nameArabic: "الحجرات", nameFrench: "Al-Hujurat", translation: "Les Appartements", revelation: "Médinoise", ayahCount: 18, juz: 26 },
  { number: 50, nameArabic: "ق", nameFrench: "Qaf", translation: "Qaf", revelation: "Mecquoise", ayahCount: 45, juz: 26 },
  { number: 51, nameArabic: "الذاريات", nameFrench: "Adh-Dhariyat", translation: "Qui Éparpillent", revelation: "Mecquoise", ayahCount: 60, juz: 26 },
  { number: 52, nameArabic: "الطور", nameFrench: "At-Tur", translation: "At-Tur", revelation: "Mecquoise", ayahCount: 49, juz: 27 },
  { number: 53, nameArabic: "النجم", nameFrench: "An-Najm", translation: "L'Étoile", revelation: "Mecquoise", ayahCount: 62, juz: 27 },
  { number: 54, nameArabic: "القمر", nameFrench: "Al-Qamar", translation: "La Lune", revelation: "Mecquoise", ayahCount: 55, juz: 27 },
  { number: 55, nameArabic: "الرحمن", nameFrench: "Ar-Rahman", translation: "Le Tout Miséricordieux", revelation: "Médinoise", ayahCount: 78, juz: 27 },
  { number: 56, nameArabic: "الواقعة", nameFrench: "Al-Waqi'ah", translation: "L'Événement", revelation: "Mecquoise", ayahCount: 96, juz: 27 },
  { number: 57, nameArabic: "الحديد", nameFrench: "Al-Hadid", translation: "Le Fer", revelation: "Médinoise", ayahCount: 29, juz: 27 },
  { number: 58, nameArabic: "المجادلة", nameFrench: "Al-Mujadila", translation: "La Discussion", revelation: "Médinoise", ayahCount: 22, juz: 28 },
  { number: 59, nameArabic: "الحشر", nameFrench: "Al-Hashr", translation: "L'Exode", revelation: "Médinoise", ayahCount: 24, juz: 28 },
  { number: 60, nameArabic: "الممتحنة", nameFrench: "Al-Mumtahanah", translation: "L'Éprouvée", revelation: "Médinoise", ayahCount: 13, juz: 28 },
  { number: 61, nameArabic: "الصف", nameFrench: "As-Saff", translation: "Le Rang", revelation: "Médinoise", ayahCount: 14, juz: 28 },
  { number: 62, nameArabic: "الجمعة", nameFrench: "Al-Jumu'ah", translation: "Le Vendredi", revelation: "Médinoise", ayahCount: 11, juz: 28 },
  { number: 63, nameArabic: "المنافقون", nameFrench: "Al-Munafiqun", translation: "Les Hypocrites", revelation: "Médinoise", ayahCount: 11, juz: 28 },
  { number: 64, nameArabic: "التغابن", nameFrench: "At-Taghabun", translation: "La Grand Duperie", revelation: "Médinoise", ayahCount: 18, juz: 28 },
  { number: 65, nameArabic: "الطلاق", nameFrench: "At-Talaq", translation: "Le Divorce", revelation: "Médinoise", ayahCount: 12, juz: 28 },
  { number: 66, nameArabic: "التحريم", nameFrench: "At-Tahrim", translation: "L'Interdiction", revelation: "Médinoise", ayahCount: 12, juz: 28 },
  { number: 67, nameArabic: "الملك", nameFrench: "Al-Mulk", translation: "La Royauté", revelation: "Mecquoise", ayahCount: 30, juz: 29 },
  { number: 68, nameArabic: "القلم", nameFrench: "Al-Qalam", translation: "La Plume", revelation: "Mecquoise", ayahCount: 52, juz: 29 },
  { number: 69, nameArabic: "الحاقة", nameFrench: "Al-Haqqah", translation: "Celle qui montre la vérité", revelation: "Mecquoise", ayahCount: 52, juz: 29 },
  { number: 70, nameArabic: "المعارج", nameFrench: "Al-Ma'arij", translation: "Les Voies d'Ascension", revelation: "Mecquoise", ayahCount: 44, juz: 29 },
  { number: 71, nameArabic: "نوح", nameFrench: "Nuh", translation: "Noé", revelation: "Mecquoise", ayahCount: 28, juz: 29 },
  { number: 72, nameArabic: "الجن", nameFrench: "Al-Jinn", translation: "Les Djinns", revelation: "Mecquoise", ayahCount: 28, juz: 29 },
  { number: 73, nameArabic: "المزمل", nameFrench: "Al-Muzzammil", translation: " L'Enveloppé", revelation: "Mecquoise", ayahCount: 20, juz: 29 },
  { number: 74, nameArabic: "المدثر", nameFrench: "Al-Muddaththir", translation: "Le Revêtu d'un Manteau", revelation: "Mecquoise", ayahCount: 56, juz: 29 },
  { number: 75, nameArabic: "القيامة", nameFrench: "Al-Qiyamah", translation: "La Résurrection", revelation: "Mecquoise", ayahCount: 40, juz: 29 },
  { number: 76, nameArabic: "الإنسان", nameFrench: "Al-Insan", translation: "L'Homme", revelation: "Médinoise", ayahCount: 31, juz: 29 },
  { number: 77, nameArabic: "المرسلات", nameFrench: "Al-Mursalat", translation: "Les Envoyés", revelation: "Mecquoise", ayahCount: 50, juz: 29 },
  { number: 78, nameArabic: "النبأ", nameFrench: "An-Naba", translation: "La Nouvelle", revelation: "Mecquoise", ayahCount: 40, juz: 30 },
  { number: 79, nameArabic: "النازعات", nameFrench: "An-Nazi'at", translation: "Les Anges arrachant", revelation: "Mecquoise", ayahCount: 46, juz: 30 },
  { number: 80, nameArabic: "عبس", nameFrench: "Abasa", translation: "Il s'est renfrogné", revelation: "Mecquoise", ayahCount: 42, juz: 30 },
  { number: 81, nameArabic: "التكوير", nameFrench: "At-Takwir", translation: "L'Obscurcissement", revelation: "Mecquoise", ayahCount: 29, juz: 30 },
  { number: 82, nameArabic: "الانفطار", nameFrench: "Al-Infitar", translation: "La Rupture", revelation: "Mecquoise", ayahCount: 19, juz: 30 },
  { number: 83, nameArabic: "المطففين", nameFrench: "Al-Mutaffifin", translation: "Les Fraudeurs", revelation: "Mecquoise", ayahCount: 36, juz: 30 },
  { number: 84, nameArabic: "الانشقاق", nameFrench: "Al-Inshiqaq", translation: "La Déchirure", revelation: "Mecquoise", ayahCount: 25, juz: 30 },
  { number: 85, nameArabic: "البروج", nameFrench: "Al-Buruj", translation: "Les Constellations", revelation: "Mecquoise", ayahCount: 22, juz: 30 },
  { number: 86, nameArabic: "الطارق", nameFrench: "At-Tariq", translation: "L'Astre Nocturne", revelation: "Mecquoise", ayahCount: 17, juz: 30 },
  { number: 87, nameArabic: "الأعلى", nameFrench: "Al-A'la", translation: "Le Très-Haut", revelation: "Mecquoise", ayahCount: 19, juz: 30 },
  { number: 88, nameArabic: "الغاشية", nameFrench: "Al-Ghashiyah", translation: "L'Enveloppante", revelation: "Mecquoise", ayahCount: 26, juz: 30 },
  { number: 89, nameArabic: "الفجر", nameFrench: "Al-Fajr", translation: "L'Aube", revelation: "Mecquoise", ayahCount: 30, juz: 30 },
  { number: 90, nameArabic: "البلد", nameFrench: "Al-Balad", translation: "La Cité", revelation: "Mecquoise", ayahCount: 20, juz: 30 },
  { number: 91, nameArabic: "الشمس", nameFrench: "Ash-Shams", translation: "Le Soleil", revelation: "Mecquoise", ayahCount: 15, juz: 30 },
  { number: 92, nameArabic: "الليل", nameFrench: "Al-Layl", translation: "La Nuit", revelation: "Mecquoise", ayahCount: 21, juz: 30 },
  { number: 93, nameArabic: "الضحى", nameFrench: "Ad-Duha", translation: "Le Jour Montant", revelation: "Mecquoise", ayahCount: 11, juz: 30 },
  { number: 94, nameArabic: "الشرح", nameFrench: "Ash-Sharh", translation: "L'Ouverture (de la poitrine)", revelation: "Mecquoise", ayahCount: 8, juz: 30 },
  { number: 95, nameArabic: "التين", nameFrench: "At-Tin", translation: "Le Figuier", revelation: "Mecquoise", ayahCount: 8, juz: 30 },
  { number: 96, nameArabic: "العلق", nameFrench: "Al-Alaq", translation: "L'Adhérence", revelation: "Mecquoise", ayahCount: 19, juz: 30 },
  { number: 97, nameArabic: "القدر", nameFrench: "Al-Qadr", translation: "La Destinée", revelation: "Mecquoise", ayahCount: 5, juz: 30 },
  { number: 98, nameArabic: "البينة", nameFrench: "Al-Bayyinah", translation: "La Preuve Évidente", revelation: "Médinoise", ayahCount: 8, juz: 30 },
  { number: 99, nameArabic: "الزلزلة", nameFrench: "Az-Zalzalah", translation: "La Secousse", revelation: "Médinoise", ayahCount: 8, juz: 30 },
  { number: 100, nameArabic: "العاديات", nameFrench: "Al-Adiyat", translation: "Les Coursiers", revelation: "Mecquoise", ayahCount: 11, juz: 30 },
  { number: 101, nameArabic: "القارعة", nameFrench: "Al-Qari'ah", translation: "Le Fracas", revelation: "Mecquoise", ayahCount: 11, juz: 30 },
  { number: 102, nameArabic: "التكاثر", nameFrench: "At-Takathur", translation: "La Course aux Richesses", revelation: "Mecquoise", ayahCount: 8, juz: 30 },
  { number: 103, nameArabic: "العصر", nameFrench: "Al-Asr", translation: "Le Temps", revelation: "Mecquoise", ayahCount: 3, juz: 30 },
  { number: 104, nameArabic: "الهمزة", nameFrench: "Al-Humazah", translation: "Le Calomniateur", revelation: "Mecquoise", ayahCount: 9, juz: 30 },
  { number: 105, nameArabic: "الفيل", nameFrench: "Al-Fil", translation: "L'Éléphant", revelation: "Mecquoise", ayahCount: 5, juz: 30 },
  { number: 106, nameArabic: "قريش", nameFrench: "Quraysh", translation: "Quraysh", revelation: "Mecquoise", ayahCount: 4, juz: 30 },
  { number: 107, nameArabic: "الماعون", nameFrench: "Al-Ma'un", translation: "L'Ustensile", revelation: "Mecquoise", ayahCount: 7, juz: 30 },
  { number: 108, nameArabic: "الكوثر", nameFrench: "Al-Kawthar", translation: "L'Abondance", revelation: "Mecquoise", ayahCount: 3, juz: 30 },
  { number: 109, nameArabic: "الكافرون", nameFrench: "Al-Kafirun", translation: "Les Infidèles", revelation: "Mecquoise", ayahCount: 6, juz: 30 },
  { number: 110, nameArabic: "النصر", nameFrench: "An-Nasr", translation: "Le Secours", revelation: "Médinoise", ayahCount: 3, juz: 30 },
  { number: 111, nameArabic: "المسد", nameFrench: "Al-Masad", translation: "Les Fibres", revelation: "Mecquoise", ayahCount: 5, juz: 30 },
  { number: 112, nameArabic: "الإخلاص", nameFrench: "Al-Ikhlas", translation: "Le Monothéisme Pur", revelation: "Mecquoise", ayahCount: 4, juz: 30 },
  { number: 113, nameArabic: "الفلق", nameFrench: "Al-Falaq", translation: "L'Aube Naissante", revelation: "Mecquoise", ayahCount: 5, juz: 30 },
  { number: 114, nameArabic: "الناس", nameFrench: "An-Nas", translation: "Les Hommes", revelation: "Mecquoise", ayahCount: 6, juz: 30 }
];

export const AUTHENTIC_HADITHS: Hadith[] = [
  {
    id: 1,
    title: 'Les actes ne valent que par les intentions',
    theme: 'Foi',
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    french: 'Les actions ne valent que par leurs intentions, et chaque homme n’aura pour lui que ce qu’il a intentionné.',
    source: 'Sahih al-Boukhari & Sahih Muslim',
    explanation: 'Ce hadith est l’un des piliers fondamentaux de l’éthique musulmane. Toute action spirituelle ou mondaine tire sa valeur morale et son agrément divin de l’intention pure (Ikhlas) qui l’anime.'
  },
  {
    id: 2,
    title: 'La religion c’est la bienveillance (An-Nasīha)',
    theme: 'Comportement',
    arabic: 'الدِّينُ النَّصِيحَةُ قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ',
    french: 'La religion, c’est la bienveillance. Nous dîmes : "Envers qui ?" Il répondit : "Envers Allah, Son Livre, Son Messie, les dirigeants des musulmans et l’ensemble du peuple."',
    source: 'Sahih Muslim',
    explanation: 'L’islam repose sur la sincérité, le bon conseil, l’entraide et le respect mutuel à tous les niveaux de la société.'
  },
  {
    id: 3,
    title: 'La patience est une lumière',
    theme: 'Patience',
    arabic: 'وَالصَّبْرُ ضِيَاءٌ',
    french: 'Et la patience est une lumière éclatante.',
    source: 'Sahih Muslim',
    explanation: 'Dans les épreuves de la vie, la patience (Sabr) guide le croyant avec clairvoyance et sérénité sans céder au désespoir.'
  },
  {
    id: 4,
    title: 'La douceur dans toute chose',
    theme: 'Comportement',
    arabic: 'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ',
    french: 'La douceur n’est jamais dans une chose sans l’embellir, et elle n’est jamais retirée d’une chose sans l’enlaidir.',
    source: 'Sahih Muslim',
    explanation: 'Le Prophète ﷺ insistait sur l’importance de la gentillesse, de l’empathie et de la douceur dans le comportement quotidien.'
  },
  {
    id: 5,
    title: 'L’entraide fraternelle',
    theme: 'Famille',
    arabic: 'مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ إِذَا اشتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى',
    french: 'Les croyants dans leur affection mutuelle, leur miséricorde et leur sympathie sont comparables à un seul corps : lorsqu’un membre souffre, tout le corps l’appelle avec insomnie et fièvre.',
    source: 'Sahih al-Boukhari & Sahih Muslim',
    explanation: 'Ce hadith exprime la solidarité universelle et fraternelle au sein de la communauté.'
  }
];

export const DAILY_DUAS: Dua[] = [
  {
    id: 1,
    title: 'Invocation du matin',
    category: 'Matin & Soir',
    arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ',
    transliteration: 'Asbahna wa asbahal mulku lillah, walhamdu lillah',
    french: 'Nous voici au matin et le royaume appartient à Allah. Louange à Allah.',
    benefit: 'Permet de commencer sa journée sous la protection et la bénédiction d’Allah.'
  },
  {
    id: 2,
    title: 'Demande de pardon (Sayyid al-Istighfar)',
    category: 'Pardon',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لا إِلَهَ إِلا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ',
    transliteration: 'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana abduka',
    french: 'Ô Allah, Tu es mon Seigneur, point de divinité à part Toi. Tu m’as créé et je suis Ton serviteur...',
    benefit: 'Quiconque le dit avec conviction le matin ou le soir et décède entrera au Paradis.'
  },
  {
    id: 3,
    title: 'Protection contre tout mal',
    category: 'Protection',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillhil-ladhi la yadurru maasmihi shay-un fil-ardi wala fis-sama-i wahuwas-samiul-alim',
    french: 'Au nom d’Allah, avec Dont le nom rien ne peut nuire sur terre ni au ciel, et Il est l’Audient, l’Omniscient.',
    benefit: 'Rien ne touchera celui qui le récite 3 fois matin et soir.'
  }
];
