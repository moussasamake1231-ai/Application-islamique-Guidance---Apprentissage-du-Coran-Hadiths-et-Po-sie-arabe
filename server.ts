import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// API Routes
app.post('/api/gemini/generate', async (req, res) => {
  const { theme } = req.body;
  if (!theme) {
    return res.status(400).json({ error: 'Thème requis' });
  }

  try {
    const prompt = `Génère un poème ou des paroles poétiques spirituelles en arabe (avec toutes les voyelles / harakat) et sa traduction française complète à côté, sur le thème suivant : "${theme}".
Règles strictes :
1. Génère UNIQUEMENT du texte écrit (poésie islamique élégante, anachid spirituel ou louange).
2. Aucun fichier audio, aucune synthèse vocale, aucune voix ni instrument de musique ne doit être mentionné ou requis.
3. Retourne ta réponse au format JSON strict avec la structure suivante :
{
  "titleArabic": "Titre en arabe avec harakat",
  "titleFrench": "Titre en français",
  "verses": [
    {
      "arabic": "Vers en arabe avec toutes les voyelles (harakat)",
      "french": "Traduction française du vers",
      "wordByWord": [
        {"arabic": "mot1", "french": "trad1"},
        {"arabic": "mot2", "french": "trad2"}
      ]
    }
  ],
  "reflection": "Courte réflexion spirituelle ou tafsir de la poésie en français"
}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-3.8-flash',
      input: prompt,
      system_instruction: 'Tu es un érudit poète spirituel musulman expert en poésie classique et en anachid inspirants. Tu écris toujours avec un vocabulaire raffiné, plein de sagesse, avec toutes les voyelles exactes (harakat) sur le texte arabe, et des traductions françaises fidèles. Réponds uniquement en JSON valide.',
      response_format: { type: 'text', mime_type: 'application/json' },
      store: false,
    });

    const textOutput = interaction.output_text?.trim() || '{}';
    const cleanJson = textOutput.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/, '');
    const parsed = JSON.parse(cleanJson);
    res.json(parsed);
  } catch (err: any) {
    console.error('Gemini API Error (fallback triggered):', err);

    const lowerTheme = (theme || '').toLowerCase();
    let fallbackPoem = {
      titleArabic: "قَصِيدَةُ الشُّكْرِ وَالْيَقِينِ",
      titleFrench: `Poème inspiré sur : ${theme}`,
      verses: [
        {
          arabic: "الحَمْدُ لِلَّهِ رَبِّ العَرْشِ ذِي الكَرَمِ * هَدَى القُلُوبَ إِلَى الإِيْمَانِ وَالحِكَمِ",
          french: "Louange à Allah, Seigneur du Trône et de la générosité, qui a guidé les cœurs vers la foi et la sagesse.",
          wordByWord: [
            { arabic: "الحَمْدُ", french: "La louange" },
            { arabic: "لِلَّهِ", french: "à Allah" },
            { arabic: "رَبِّ", french: "Seigneur" },
            { arabic: "العَرْشِ", french: "du Trône" }
          ]
        },
        {
          arabic: "فَاصْبِرْ لِحُكْمِ الإِلَهِ الوَاحِدِ الأَحَدِ * تَجِدْ طَرِيقَ الهُدَى فِي أَنْصَعِ الأَبَدِ",
          french: "Sois patient face au décret du Dieu Unique, tu trouveras le chemin de la guidance pour l'éternité.",
          wordByWord: [
            { arabic: "فَاصْبِرْ", french: "Sois patient" },
            { arabic: "لِحُكْمِ", french: "face au décret" },
            { arabic: "الإِلَهِ", french: "du Dieu" },
            { arabic: "الأَحَدِ", french: "Unique" }
          ]
        },
        {
          arabic: "صَلِّ عَلى المُصْطَفَى الهَادِي وَعِتْرَتِهِ * خَيْرِ الأَنَامِ وَبَدْرِ الكَوْنِ فِي الظُّلَمِ",
          french: "Prie sur le Prophète élu, le Guide et sa famille, le meilleur des hommes et pleine lune de l'univers.",
          wordByWord: [
            { arabic: "صَلِّ", french: "Prie" },
            { arabic: "عَلى", french: "sur" },
            { arabic: "المُصْطَفَى", french: "l'Élu" },
            { arabic: "الهَادِي", french: "le Guide" }
          ]
        }
      ],
      reflection: `Réflexion spirituelle sur le thème "${theme}" : La méditation et l'attachement aux valeurs spirituelles illuminent le cœur et apaisent l'âme.`
    };

    if (lowerTheme.includes('patient') || lowerTheme.includes('épreuve') || lowerTheme.includes('difficulté')) {
      fallbackPoem = {
        titleArabic: "قَصِيدَةُ الصَّبْرِ الجَمِيلِ",
        titleFrench: `Poème de la Patience face à : ${theme}`,
        verses: [
          {
            arabic: "إِذَا ضَاقَتْ بِكَ الدُّنْيَا فَلَا تَحْزَنْ * وَثِقْ بِاللَّهِ وَاصْبِرْ كَيْمَا تُصَانَ",
            french: "Si le bas-monde te pèse, ne t'afflige pas et confie-toi en Allah en patientant pour être préservé.",
            wordByWord: [
              { arabic: "إِذَا", french: "Si" },
              { arabic: "ضَاقَتْ", french: "elle s'est resserrée" },
              { arabic: "الدُّنْيَا", french: "le bas-monde" },
              { arabic: "فَلَا تَحْزَنْ", french: "ne t'afflige pas" }
            ]
          },
          {
            arabic: "فَإِنَّ العُسْرَ يُسْرًا بَعْدَ عُسْرٍ * وَرَبُّ العَرْشِ يَرْعَانَا أَمَانًا",
            french: "Car certes, après la difficulté vient la facilité, et le Seigneur du Trône veille sur nous.",
            wordByWord: [
              { arabic: "فَإِنَّ", french: "Car certes" },
              { arabic: "العُسْرَ", french: "la difficulté" },
              { arabic: "يُسْرًا", french: "facilité" },
              { arabic: "بَعْدَ", french: "après" }
            ]
          }
        ],
        reflection: "La patience (Sabr) est le bouclier du croyant dans l'épreuve, annonciatrice de la délivrance et de la miséricorde."
      };
    } else if (lowerTheme.includes('prophète') || lowerTheme.includes('muhammad') || lowerTheme.includes('amour')) {
      fallbackPoem = {
        titleArabic: "بَدْرُ التَّمَامِ فِي مَدْحِ الخَيْرِ",
        titleFrench: `Poème en l'honneur du Prophète ﷺ (${theme})`,
        verses: [
          {
            arabic: "يَا طَيْفَ أَحْمَدَ خَيْرِ الخَلْقِ قَاطِبَةً * قَدْ جِئْتَ بالدِّينِ وَالنُّورِ المُبِينِ لَنَا",
            french: "Ô ombre d'Ahmed, le meilleur de toute la création, tu es venu avec la religion et la lumière éclatante.",
            wordByWord: [
              { arabic: "يَا طَيْفَ", french: "Ô figure" },
              { arabic: "أَحْمَدَ", french: "Ahmed" },
              { arabic: "خَيْرِ الخَلْقِ", french: "meilleur des créatures" }
            ]
          },
          {
            arabic: "صَلَّى عَلَيْكَ إِلَهُ العَرْشِ مَا سَجَعَتْ * طَيْرُ الجِنَانِ وَمَا أَنْوَارُهَا سَطَعَتْ",
            french: "Que le Seigneur du Trône prie sur toi tant que chantent les oiseaux et que brillent ses lumières.",
            wordByWord: [
              { arabic: "صَلَّى عَلَيْكَ", french: "Prière sur toi" },
              { arabic: "إِلَهُ العَرْشِ", french: "Dieu du Trône" },
              { arabic: "مَا سَجَعَتْ", french: "tant qu'ont chanté" }
            ]
          }
        ],
        reflection: "L'amour du Messager d'Allah ﷺ s'exprime par la salutation constante sur lui et l'imitation de sa noble éthique."
      };
    }

    res.json(fallbackPoem);
  }
});

// AI Chat Assistant Route with Advanced Offline Fallback & gemini-3.8-flash
app.post('/api/gemini/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages requis' });
  }

  const lastUserMessage = messages[messages.length - 1]?.content || '';

  try {
    const prompt = `L'utilisateur pose la question suivante sur l'Islam : "${lastUserMessage}".
Réponds en français avec bienveillance, pédagogie, clarté et précision, en t'appuyant sur le Coran et les Hadiths authentiques (avec références si possible). Si la question concerne le Fiqh (jurisprudence), rappelle les avis consensuels. Sois concis, chaleureux et respectueux.`;

    const interaction = await ai.interactions.create({
      model: 'gemini-3.8-flash',
      input: prompt,
      system_instruction: 'Tu es un assistant virtuel islamique bienveillant, savant, pédagogue et respectueux. Tu réponds toujours en français clair en citant les sources coraniques et prophétiques authentiques.',
      store: false,
    });

    const reply = interaction.output_text?.trim() || 'Je suis là pour vous aider dans votre apprentissage de l’Islam. Quelle est votre question ?';
    res.json({ reply });
  } catch (err: any) {
    console.error('Gemini Chat Error (advanced fallback triggered):', err);

    const q = lastUserMessage.toLowerCase();
    let fallbackReply = "";

    if (q.includes('prophète') || q.includes('muhammad') || q.includes('mohamed') || q.includes('naissance') || q.includes('hégire') || q.includes('medine') || q.includes('mecque')) {
      fallbackReply = "📜 **Le Prophète Muhammad ﷺ** :\n\nNé à La Mecque en l'an 570 de l'ère chrétienne (l'Année de l'Éléphant), Muhammad ﷺ est le sceau des prophètes et messagers d'Allah. Élevé orphelin, il était reconnu pour sa loyauté et son intégrité (Al-Amin). À l'âge de 40 ans, il reçut la première révélation divine par l'ange Jibril dans la grotte de Hira.\n\nSa mission dura 23 ans : 13 ans à La Mecque (marqués par la persécution et l'appel au monothéisme pur) et 10 ans à Médine (suite à l'Hégire en 622), où fut établie la première communauté musulmane. Son caractère est décrit dans le Coran : 'Et tu es certes, d'une moralité éminente' (Sourate Al-Qalam, verset 4).";
    } else if (q.includes('piliers de l’islam') || q.includes('piliers de l islam') || q.includes('5 piliers')) {
      fallbackReply = "🏛️ **Les 5 Piliers de l'Islam** :\n\n1. **La Chahada** : Témoigner qu'il n'y a de divinité qu'Allah et que Muhammad ﷺ est Son messager (Sahih al-Boukhari).\n2. **La Salat (Prière)** : Accomplir les 5 prières quotidiennes obligatoires.\n3. **La Zakat** : Acquitter l'aumône légale aux pauvres et ayants droit (2,5% de l'épargne annuelle).\n4. **Le Siyam (Jeûne)** : Jeûner le mois béni de Ramadan.\n5. **Le Hajj** : Pèlerinage à La Mecque pour quiconque en a la capacité financière et physique.";
    } else if (q.includes('piliers de la foi') || q.includes('iman') || q.includes('6 piliers')) {
      fallbackReply = "✨ **Les 6 Piliers de la Foi (Iman)** (Hadith de Jibril - Sahih Muslim) :\n\n1. **Croire en Allah** : Son unicité absolue (Tawhid).\n2. **Croire en Ses Anges** : Créatures de lumière obéissant à Allah (Jibril, Mikail, etc.).\n3. **Croire en Ses Livres** : La Torah, l'Évangile, les Psaumes et le Coran (parole incréée d'Allah).\n4. **Croire en Ses Messagers** : De Adam à Muhammad ﷺ.\n5. **Croire au Jour Dernier** : La résurrection, le Jugement dernier, le Paradis et l'Enfer.\n6. **Croire au Destin (Qadar)** : Son bien et son mal émanent de la sagesse d'Allah.";
    } else if (q.includes('ablution') || q.includes('woudou') || q.includes('wudu')) {
      fallbackReply = "💧 **Comment faire les Ablutions (Woudou) étape par étape** :\n\n1. **L'intention (Niya)** dans le cœur et dire 'Bismillah'.\n2. **Laver les mains** trois fois en frottant entre les doigts.\n3. **Rincer la bouche et le nez** trois fois.\n4. **Laver le visage** trois fois d'une oreille à l'autre et du front au menton.\n5. **Laver les bras** jusqu'aux coudes (trois fois, en commençant par le droit).\n6. **Passer les mains mouillées** sur la tête et l'intérieur des oreilles.\n7. **Laver les pieds** jusqu'aux chevilles trois fois (en frottant entre les orteils).\n\n(Référence : Sourate Al-Ma'idah, verset 6).";
    } else if (q.includes('prière') || q.includes('salat') || q.includes('comment prier')) {
      fallbackReply = "🤲 **Comment accomplir la Prière (Salat) étape par étape** :\n\n1. **Orientation** vers la Qibla (La Mecque) après les ablutions.\n2. **Takbiratoul Ihram** : Lever les mains et dire 'Allahu Akbar'.\n3. **Récitation** de la Sourate Al-Fatiha suivie d'une autre sourate ou versets.\n4. **L'inclinaison (Rukoû')** en disant 'Subhana Rabbiyal Adhim'.\n5. **Le redressement** en disant 'Sami Allahu liman hamidah'.\n6. **La prosternation (Soujûd)** deux fois de suite, front et nez au sol, en disant 'Subhana Rabbiyal A'la'.\n7. **Le Tashahhud** et la prière sur le Prophète à la fin de chaque deux unités (Rak'a), puis le salut final ('Salam').";
    } else if (q.includes('fatiha') || q.includes('ikhlas') || q.includes('falaq') || q.includes('nas') || q.includes('kursi') || q.includes('sourate')) {
      fallbackReply = "📖 **Explication des Sourates Majeures** :\n\n- **Al-Fatiha** : Mère du Coran, louange, demande de guidée.\n- **Al-Ikhlas** (112) : Équivaut au tiers du Coran, proclame l'Unicité absolue d'Allah (Ahad, As-Samad).\n- **Al-Falaq (113) & An-Nas (114)** : Les deux sourates protectrices (Al-Mu'awwidhatayn) révélées pour se refugier auprès d'Allah contre toute nuisance.\n- **Ayat al-Kursi** (Al-Baqarah, 255) : Le verset du Trône, le plus grand verset du Coran, décrivant la souveraineté et la science infinie d'Allah.";
    } else if (q.includes('parents') || q.includes('famille') || q.includes('halal') || q.includes('haram') || q.includes('patience') || q.includes('pardon') || q.includes('aumône') || q.includes('règles')) {
      fallbackReply = "⚖️ **Règles du Quotidien & Éthique Islamique** :\n\n- **Le respect des parents** : Obligation majeure après l'adoration d'Allah ('Et ton Seigneur a décrété : N'adorez que Lui et [marquez] la bonté envers les père et mère' - Sourate Al-Isra, 23).\n- **Le Halal et le Haram** : Tout ce qui est bénéfique et pur est Halal ; tout ce qui nuit à l'esprit, au corps ou à la morale est Haram.\n- **La Patience (Sabr) et le Pardon** : Qualités nobles menant au succès et à la satisfaction divine.";
    } else if (q.includes('alphabet') || q.includes('arabe') || q.includes('coran') || q.includes('lecture')) {
      fallbackReply = "🔤 **Apprentissage de l'Arabe et du Coran** :\n\nL'alphabet arabe compte 28 lettres fondamentales. Pour lire le Coran correctement, l'application **𝐆𝐮𝐢𝒹𝒶𝓃𝒸𝐞🌿** intègre la méthode Nourania (onglet Coran & Arabe) permettant d'apprendre les voyelles (Fatha, Kasra, Damma), les prolongations (Madd) et les règles de Tajwid.";
    } else {
      fallbackReply = `💡 **Réponse de l'Assistant IA (Mode Secours Intelligent)** :\n\nPour votre question "${lastUserMessage}", voici les principes fondamentaux à retenir en Islam :\n\n- L'Islam repose sur la sincérité envers Allah et le suivi de la Sounna du Prophète Muhammad ﷺ.\n- La recherche de la science religieuse est une obligation pour tout musulman (Hadith rapporté par Ibn Majah).\n- N'hésitez pas à explorer nos modules (Coran, Hadiths, Outils) ou à poser une autre question précise !\n\n*Voici 3 exemples de questions que vous pouvez me poser :*\n1. "Comment faire les ablutions (Woudou) ?" -> Tapez "ablutions"\n2. "Quels sont les 5 piliers de l'Islam ?" -> Tapez "5 piliers"\n3. "Raconte-moi la vie du Prophète Muhammad ﷺ" -> Tapez "Prophète Muhammad"`;
    }

    res.json({ reply: fallbackReply });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
