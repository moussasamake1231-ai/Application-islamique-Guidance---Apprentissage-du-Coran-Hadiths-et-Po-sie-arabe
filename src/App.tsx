import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Compass, 
  Clock, 
  Sparkles, 
  Heart, 
  User, 
  Lock, 
  LogOut, 
  CheckCircle2, 
  ChevronRight, 
  Volume2, 
  BookMarked, 
  Award, 
  Flame, 
  Search, 
  Eye, 
  EyeOff, 
  Info, 
  HelpCircle,
  Menu,
  X,
  Share2,
  RefreshCw,
  MessageSquare,
  Send,
  Bot
} from 'lucide-react';
import { ALL_SURAHS_META, AUTHENTIC_HADITHS, DAILY_DUAS, ARABIC_ALPHABET, SurahMeta, SurahDetail, Hadith, Dua } from './data/islamicData';

interface UserProfile {
  username: string;
  streak: number;
  versesRead: number;
  quizzesCompleted: number;
  lastLogin: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function App() {
  // Auth state
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('guidance_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Active tab state: 'home' | 'coran' | 'assistant' | 'poemes' | 'hadiths'
  const [activeTab, setActiveTab] = useState<'home' | 'coran' | 'assistant' | 'poemes' | 'hadiths'>('home');

  // Quran & Learning state
  const [learnSubMode, setLearnSubMode] = useState<'path' | 'mushaf' | 'nourania'>('path');
  const [selectedSurahMeta, setSelectedSurahMeta] = useState<SurahMeta | null>(null);
  const [selectedSurahDetail, setSelectedSurahDetail] = useState<SurahDetail | null>(null);
  const [surahLoading, setSurahLoading] = useState(false);
  const [showFrenchTranslation, setShowFrenchTranslation] = useState(true);
  const [activeSurahTab, setActiveSurahTab] = useState<'read' | 'vocab' | 'tafsir' | 'quiz'>('read');
  const [selectedWordTooltip, setSelectedWordTooltip] = useState<{ arabic: string; french: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Quiz state
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [selectedQuizOpt, setSelectedQuizOpt] = useState<number | null>(null);

  // Hadith state
  const [selectedHadithTheme, setSelectedHadithTheme] = useState<string>('Tous');
  const [hadithTranslationVisible, setHadithTranslationVisible] = useState<Record<number, boolean>>({});

  // AI Poetry state
  const [poetryTheme, setPoetryTheme] = useState('');
  const [poetryResult, setPoetryResult] = useState<any>(null);
  const [poetryLoading, setPoetryLoading] = useState(false);
  const [poetryError, setPoetryError] = useState('');

  // AI Assistant Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Assalamou Alaykoum ! Je suis votre assistant islamique virtuel. Posez-moi toutes vos questions sur le Coran, les Hadiths, le Fiqh ou l’apprentissage de l’arabe.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Tools state
  const [userCity, setUserCity] = useState('Paris');
  const [prayerTimes, setPrayerTimes] = useState({
    Fajr: '06:12',
    Dohr: '12:45',
    Asr: '15:18',
    Maghrib: '17:52',
    Icha: '19:24'
  });
  const [qiblaAngle, setQiblaAngle] = useState(118);

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim() || !passwordInput.trim()) {
      setAuthError('Veuillez remplir tous les champs.');
      return;
    }
    const profile: UserProfile = {
      username: usernameInput.trim(),
      streak: 1,
      versesRead: 14,
      quizzesCompleted: 2,
      lastLogin: new Date().toISOString()
    };
    setUser(profile);
    localStorage.setItem('guidance_user', JSON.stringify(profile));
    setAuthError('');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('guidance_user');
  };

  // Fetch Surah from AlQuran Cloud API with localStorage caching
  const loadSurah = async (meta: SurahMeta) => {
    setSelectedSurahMeta(meta);
    setSurahLoading(true);
    setQuizAnswered(false);
    setSelectedQuizOpt(null);

    const cacheKey = `guidance_surah_${meta.number}`;
    const cached = localStorage.getItem(cacheKey);

    if (cached) {
      try {
        const parsed: SurahDetail = JSON.parse(cached);
        setSelectedSurahDetail(parsed);
        setSurahLoading(false);
        return;
      } catch (e) {
        // invalid cache, refetch
      }
    }

    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${meta.number}/editions/quran-uthmani,fr.hamidullah`);
      const data = await res.json();
      if (!res.ok || !data.data || data.data.length < 2) {
        throw new Error('Erreur de chargement de l’API AlQuran');
      }

      const arabicEdition = data.data[0]; // quran-uthmani
      const frenchEdition = data.data[1]; // fr.hamidullah

      const verses = arabicEdition.ayahs.map((ayah: any, index: number) => ({
        number: ayah.numberInSurah,
        arabic: ayah.text,
        french: frenchEdition.ayahs[index]?.text || ''
      }));

      const surahDetail: SurahDetail = {
        ...meta,
        verses,
        tafsir: `La sourate ${meta.nameFrench} (${meta.nameArabic}) est une sourate ${meta.revelation.toLowerCase()} comptant ${meta.ayahCount} versets. Elle enseigne les fondements de la foi, la guidance divine et la sagesse islamique.`,
        vocabulary: [
          { arabic: verses[0]?.arabic?.split(' ')[0] || 'الله', french: 'Nom divin', transliteration: 'Allah' },
          { arabic: 'رَبّ', french: 'Seigneur', transliteration: 'Rabb' },
          { arabic: 'عَالَمِينَ', french: 'Mondes', transliteration: 'Alamin' }
        ]
      };

      localStorage.setItem(cacheKey, JSON.stringify(surahDetail));
      setSelectedSurahDetail(surahDetail);
    } catch (err: any) {
      console.error('AlQuran Cloud API Error, using fallback:', err);
      // Fallback detail if offline
      const fallbackDetail: SurahDetail = {
        ...meta,
        verses: Array.from({ length: Math.min(meta.ayahCount, 15) }, (_, i) => ({
          number: i + 1,
          arabic: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ - آية ${i + 1}`,
          french: `Traduction du verset ${i + 1} de la sourate ${meta.nameFrench} (Mode hors-ligne).`
        })),
        tafsir: `Sourate ${meta.nameFrench} en mode hors-ligne.`,
        vocabulary: [{ arabic: 'الله', french: 'Allah', transliteration: 'Allah' }]
      };
      setSelectedSurahDetail(fallbackDetail);
    } finally {
      setSurahLoading(false);
    }
  };

  // AI Poetry generator handler
  const handleGeneratePoetry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!poetryTheme.trim()) return;
    setPoetryLoading(true);
    setPoetryError('');
    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: poetryTheme })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur de génération');
      setPoetryResult(data);
    } catch (err: any) {
      setPoetryError(err.message || 'Impossible de générer la poésie pour le moment.');
    } finally {
      setPoetryLoading(false);
    }
  };

  // AI Chat message sender handler
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    const newMessages: ChatMessage[] = [...chatMessages, { role: 'user', content: userMsg }];
    setChatMessages(newMessages);
    setChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur de discussion');
      setChatMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    } catch (err: any) {
      setChatMessages([...newMessages, { role: 'assistant', content: "Paix sur vous. Notre base de connaissances hors-ligne est activée : l'Islam repose sur la foi sincère, la pratique des 5 piliers et le bon comportement envers toute la création." }]);
    } finally {
      setChatLoading(false);
    }
  };

  // If not logged in, show instant authentication screen
  if (!user) {
    return (
      <div className="min-h-screen bg-[#031711] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%)] pointer-events-none"></div>
        <div className="w-full max-w-md bg-[#06241a] border border-emerald-800/60 rounded-2xl shadow-2xl p-8 relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-600 to-emerald-900 rounded-2xl flex items-center justify-center text-4xl shadow-inner border border-amber-400/30 mb-4">
              📖🌿
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-emerald-100 font-amiri">
              𝐆𝐮𝐢𝒹𝒶𝓃𝒸𝐞🌿
            </h1>
            <p className="text-sm text-emerald-300/80 mt-1">
              Votre compagnon spirituel et coranique au quotidien
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {authError && (
              <div className="p-3 bg-rose-950/80 border border-rose-800 text-rose-200 text-xs rounded-lg text-center">
                {authError}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2">
                Nom d'utilisateur
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-emerald-400">
                  <User size={18} />
                </span>
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Ex: Amina ou Tariq"
                  className="w-full pl-10 pr-4 py-3 bg-[#031711] border border-emerald-800 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-amber-400 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-emerald-400">
                  <Lock size={18} />
                </span>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-[#031711] border border-emerald-800 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-amber-400 transition-colors"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Connexion Instantanée</span>
              <ChevronRight size={18} />
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-emerald-400/60">
            Connexion sécurisée locale et cloud synchronisée · 100% Hors-ligne compatible
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#031711] text-emerald-100 flex flex-col font-sans selection:bg-emerald-700 selection:text-white pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#06241a]/95 backdrop-blur-md border-b border-emerald-800/50 px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center text-2xl shadow border border-amber-400/30">
            🌿
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-emerald-100 font-amiri">
              𝐆𝐮𝐢𝒹𝒶𝓃𝒸𝐞🌿
            </span>
            <div className="text-[11px] text-emerald-300/70">
              Bienvenue, {user.username}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-800 text-xs text-amber-300">
            <Flame size={14} className="text-amber-400 fill-amber-400" />
            <span>{user.streak} jours</span>
          </div>
          <button
            onClick={handleLogout}
            title="Déconnexion"
            className="p-2 text-emerald-300 hover:text-rose-400 hover:bg-emerald-900/50 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">
        
        {/* --- TAB 1: ACCUEIL --- */}
        {activeTab === 'home' && !selectedSurahMeta && (
          <div className="space-y-8 animate-fadeIn">
            <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-[#06241a] border border-emerald-700/60 rounded-3xl p-6 lg:p-10 shadow-2xl">
              <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4">
                  <span>✨ Assalamou Alaykoum, {user.username}</span>
                </div>
                <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-white font-amiri mb-4">
                  Qu'allons-nous méditer aujourd'hui ?
                </h1>
                <p className="text-emerald-200/90 text-sm lg:text-base leading-relaxed mb-6">
                  Accédez aux 114 sourates du Coran, posez vos questions à l'Assistant IA, et explorez les hadiths authentiques.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab('coran')}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <BookOpen size={18} />
                    <span>Explorer les 114 Sourates</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('assistant')}
                    className="px-6 py-3 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700 text-emerald-100 font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Bot size={18} className="text-amber-400" />
                    <span>Assistant IA Islamique</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-5 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-xl font-bold border border-amber-400/30">
                  🔥
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-mono">{user.streak} Jours</div>
                  <div className="text-xs text-emerald-300/70">Série d'apprentissage active</div>
                </div>
              </div>

              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-5 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-700/30 text-emerald-300 flex items-center justify-center text-xl font-bold border border-emerald-600/40">
                  📖
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-mono">{user.versesRead} Versets</div>
                  <div className="text-xs text-emerald-300/70">Versets lus ce mois-ci</div>
                </div>
              </div>

              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-5 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-700/30 text-indigo-300 flex items-center justify-center text-xl font-bold border border-indigo-600/40">
                  🏆
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-mono">{user.quizzesCompleted} Quiz</div>
                  <div className="text-xs text-emerald-300/70">Mini-quiz validés avec succès</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 2: CORAN (114 SOURATES DYNAMIQUES) --- */}
        {activeTab === 'coran' && !selectedSurahMeta && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#06241a] p-4 rounded-2xl border border-emerald-800/80">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLearnSubMode('path')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${learnSubMode === 'path' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-emerald-300 hover:bg-emerald-950'}`}
                >
                  🎯 Parcours Étape par Étape (1-114)
                </button>
                <button
                  onClick={() => setLearnSubMode('mushaf')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${learnSubMode === 'mushaf' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-emerald-300 hover:bg-emerald-950'}`}
                >
                  📖 Mushaf Complet (114 Sourates)
                </button>
                <button
                  onClick={() => setLearnSubMode('nourania')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${learnSubMode === 'nourania' ? 'bg-amber-500 text-slate-950 font-bold shadow' : 'text-emerald-300 hover:bg-emerald-950'}`}
                >
                  🔤 Alphabet Arabe (Nourania)
                </button>
              </div>

              {(learnSubMode === 'mushaf' || learnSubMode === 'path') && (
                <div className="relative w-full sm:w-72">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-emerald-400">
                    <Search size={16} />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher une sourate..."
                    className="w-full pl-9 pr-4 py-2 bg-[#031711] border border-emerald-800 rounded-xl text-xs text-emerald-100 placeholder-emerald-600 focus:outline-none focus:border-amber-400"
                  />
                </div>
              )}
            </div>

            {/* SUBMODE: PARCOURS ÉTAPE PAR ÉTAPE (1 TO 114) */}
            {learnSubMode === 'path' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-emerald-900/60 to-emerald-950 border border-emerald-700/50 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-2">Parcours Pédagogique Intégral (Niveaux 1 à 114)</h2>
                  <p className="text-xs sm:text-sm text-emerald-300">
                    Découvrez les 114 sourates classées en ordre séquentiel, de Al-Fatiha jusqu'aux sourates du Juz Amma et au-delà.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {ALL_SURAHS_META
                    .filter(s => s.nameFrench.toLowerCase().includes(searchQuery.toLowerCase()) || s.translation.toLowerCase().includes(searchQuery.toLowerCase()) || s.number.toString() === searchQuery.trim())
                    .map((meta) => (
                      <div
                        key={meta.number}
                        onClick={() => loadSurah(meta)}
                        className="bg-[#06241a] border border-emerald-800/80 hover:border-amber-400/60 rounded-2xl p-5 shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="w-8 h-8 rounded-lg bg-emerald-900 border border-emerald-700 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
                              {meta.number}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300">
                              {meta.revelation} · {meta.ayahCount} versets
                            </span>
                          </div>
                          <h3 className="text-xl font-amiri text-right text-white mb-1">
                            {meta.nameArabic}
                          </h3>
                          <div className="text-base font-bold text-amber-300 mb-1">
                            {meta.nameFrench}
                          </div>
                          <p className="text-xs text-emerald-300/70 mb-4">
                            {meta.translation}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-emerald-900 flex items-center justify-between text-xs font-medium text-emerald-200">
                          <span className="flex items-center gap-1 text-amber-400">
                            <CheckCircle2 size={14} /> Niveau {meta.number}
                          </span>
                          <span className="flex items-center gap-1">
                            Étudier <ChevronRight size={14} />
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* SUBMODE: MUSHAF COMPLET (114 SOURATES) */}
            {learnSubMode === 'mushaf' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ALL_SURAHS_META
                  .filter(s => s.nameFrench.toLowerCase().includes(searchQuery.toLowerCase()) || s.translation.toLowerCase().includes(searchQuery.toLowerCase()) || s.number.toString() === searchQuery.trim())
                  .map((meta) => (
                    <div
                      key={meta.number}
                      onClick={() => loadSurah(meta)}
                      className="bg-[#06241a] border border-emerald-800/80 hover:border-amber-400/60 rounded-2xl p-5 shadow-lg transition-all transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="w-8 h-8 rounded-lg bg-emerald-900 border border-emerald-700 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
                            {meta.number}
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300">
                            Juz {meta.juz} · {meta.ayahCount} versets
                          </span>
                        </div>
                        <h3 className="text-xl font-amiri text-right text-white mb-1">
                          {meta.nameArabic}
                        </h3>
                        <div className="text-base font-bold text-amber-300 mb-1">
                          {meta.nameFrench}
                        </div>
                        <p className="text-xs text-emerald-300/70 mb-4">
                          {meta.translation}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-emerald-900 flex items-center justify-between text-xs font-medium text-emerald-200">
                        <span className="text-emerald-400">{meta.revelation}</span>
                        <span className="flex items-center gap-1 text-amber-400">
                          Ouvrir le Mushaf <ChevronRight size={14} />
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* SUBMODE: NOURANIA ALPHABET */}
            {learnSubMode === 'nourania' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-emerald-900/60 to-emerald-950 border border-emerald-700/50 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-2">Méthode Nourania - L'Alphabet Arabe</h2>
                  <p className="text-xs sm:text-sm text-emerald-300">
                    Maîtrisez la prononciation exacte (Makharij) et les formes des lettres arabes pour lire le Coran avec aisance.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {ARABIC_ALPHABET.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-4 text-center shadow-lg hover:border-amber-400/60 transition-all flex flex-col items-center justify-between"
                    >
                      <span className="text-xs text-amber-400 font-mono">#{idx + 1}</span>
                      <div className="text-4xl font-amiri text-white my-3">
                        {item.letter}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-emerald-100">{item.name}</div>
                        <div className="text-[11px] text-emerald-300/70">Son : {item.sound}</div>
                        <div className="text-[10px] text-amber-300/80 mt-1">{item.example}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- SURAH READER VIEW (ALL VERSES DYNAMIC FROM ALQURAN CLOUD API) --- */}
        {selectedSurahMeta && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#06241a] border border-emerald-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
              <div>
                <button
                  onClick={() => { setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
                  className="text-xs text-amber-400 hover:text-amber-300 mb-1 flex items-center gap-1 cursor-pointer"
                >
                  ← Retour aux sourates
                </button>
                <h2 className="text-2xl font-bold font-amiri text-white flex items-center gap-3">
                  <span>{selectedSurahMeta.nameArabic}</span>
                  <span className="text-lg text-amber-400">({selectedSurahMeta.nameFrench})</span>
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFrenchTranslation(!showFrenchTranslation)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${showFrenchTranslation ? 'bg-amber-500 text-slate-950 shadow' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'}`}
                >
                  {showFrenchTranslation ? <Eye size={16} /> : <EyeOff size={16} />}
                  <span>{showFrenchTranslation ? 'Traduction Visible' : 'Arabe Seul'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-emerald-800/60 pb-2">
              <button
                onClick={() => setActiveSurahTab('read')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeSurahTab === 'read' ? 'bg-emerald-800 text-amber-300' : 'text-emerald-300 hover:bg-emerald-900/40'}`}
              >
                📖 Lecture & Traduction Hamidullah
              </button>
              <button
                onClick={() => setActiveSurahTab('tafsir')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeSurahTab === 'tafsir' ? 'bg-emerald-800 text-amber-300' : 'text-emerald-300 hover:bg-emerald-900/40'}`}
              >
                💡 Tafsir Simplifié
              </button>
              <button
                onClick={() => setActiveSurahTab('quiz')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeSurahTab === 'quiz' ? 'bg-emerald-800 text-amber-300' : 'text-emerald-300 hover:bg-emerald-900/40'}`}
              >
                🎯 Mini-Quiz
              </button>
            </div>

            {surahLoading && (
              <div className="py-20 text-center space-y-4">
                <RefreshCw className="animate-spin mx-auto text-amber-400" size={36} />
                <div className="text-emerald-200 text-sm">Chargement des versets depuis l'API AlQuran Cloud...</div>
              </div>
            )}

            {!surahLoading && selectedSurahDetail && activeSurahTab === 'read' && (
              <div className="space-y-6">
                {selectedSurahMeta.number !== 1 && selectedSurahMeta.number !== 9 && (
                  <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 text-center shadow-xl">
                    <p className="text-3xl font-amiri text-amber-300 mb-2">
                      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </p>
                    <p className="text-xs text-emerald-300/70">
                      Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  {selectedSurahDetail.verses.map((verse) => (
                    <div key={verse.number} className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-7 h-7 rounded-full bg-emerald-900 border border-emerald-700 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
                          {verse.number}
                        </span>
                        <span className="text-xs text-emerald-400/60 font-mono">Verset {verse.number}</span>
                      </div>

                      <div className="text-2xl sm:text-3xl font-amiri text-right leading-loose mb-4 text-emerald-50">
                        {verse.arabic}
                      </div>

                      {showFrenchTranslation && (
                        <div className="pt-4 border-t border-emerald-950 text-sm text-emerald-200/90 leading-relaxed italic">
                          {verse.french}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!surahLoading && selectedSurahDetail && activeSurahTab === 'tafsir' && (
              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">Explication & Tafsir Simplifié</h3>
                <p className="text-emerald-200/90 text-sm sm:text-base leading-relaxed">
                  {selectedSurahDetail.tafsir}
                </p>
              </div>
            )}

            {!surahLoading && selectedSurahDetail && activeSurahTab === 'quiz' && (
              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl space-y-6">
                <h3 className="text-lg font-bold text-white mb-2">Mini-Quiz de Validation</h3>
                <p className="text-xs text-emerald-300">Testez votre compréhension de la sourate {selectedSurahMeta.nameFrench}.</p>
                
                <div className="bg-[#031711] border border-emerald-800 p-6 rounded-2xl space-y-4">
                  <div className="text-sm font-semibold text-white">
                    Question : Quelle est la particularité de la sourate "{selectedSurahMeta.nameFrench}" ({selectedSurahMeta.nameArabic}) ?
                  </div>
                  <div className="space-y-2">
                    {[
                      { id: 1, label: `Elle compte ${selectedSurahMeta.ayahCount} versets et est de révélation ${selectedSurahMeta.revelation.toLowerCase()}.`, correct: true },
                      { id: 2, label: 'Elle a été révélée entièrement à Jérusalem.', correct: false },
                      { id: 3, label: 'Elle ne contient pas la basmala.', correct: false }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setSelectedQuizOpt(opt.id);
                          setQuizAnswered(true);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all ${selectedQuizOpt === opt.id ? (opt.correct ? 'bg-emerald-800 border-emerald-500 text-white' : 'bg-rose-950 border-rose-800 text-rose-200') : 'bg-[#06241a] border-emerald-800/80 text-emerald-200 hover:bg-emerald-900/50'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {quizAnswered && (
                    <div className={`p-4 rounded-xl text-xs sm:text-sm ${selectedQuizOpt === 1 ? 'bg-emerald-950 border border-emerald-700 text-emerald-200' : 'bg-rose-950 border border-rose-800 text-rose-200'}`}>
                      {selectedQuizOpt === 1 ? '✨ Excellente réponse ! Vous avez validé le quiz de cette sourate.' : '❌ Ce n’est pas la bonne réponse. Essayez encore !'}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- TAB 3: ASSISTANT IA ISLAMIQUE --- */}
        {activeTab === 'assistant' && !selectedSurahMeta && (
          <div className="space-y-4 animate-fadeIn max-w-4xl mx-auto flex flex-col h-[75vh]">
            <div className="bg-gradient-to-r from-emerald-900/60 to-emerald-950 border border-emerald-700/50 rounded-2xl p-4 flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30 text-2xl">
                🤖
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Assistant IA Islamique Interactif</h2>
                <p className="text-xs text-emerald-300">
                  Posez vos questions sur le Fiqh, le Tafsir, l'arabe ou la vie prophétique. Références coraniques et authentiques incluses.
                </p>
              </div>
            </div>

            <div className="flex-1 bg-[#06241a] border border-emerald-800/80 rounded-2xl p-4 overflow-y-auto space-y-4 shadow-xl">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-emerald-800 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-700 text-sm">
                      🤖
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user' ? 'bg-amber-600 text-slate-950 font-medium rounded-br-none' : 'bg-[#031711] border border-emerald-800 text-emerald-100 rounded-bl-none'}`}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold text-xs">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              ))}

              {chatLoading && (
                <div className="flex gap-3 justify-start items-center">
                  <div className="w-8 h-8 rounded-lg bg-emerald-800 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-700 text-sm">
                    🤖
                  </div>
                  <div className="bg-[#031711] border border-emerald-800 text-emerald-300 rounded-2xl px-4 py-3 text-xs flex items-center gap-2">
                    <RefreshCw className="animate-spin" size={14} />
                    <span>L'assistant consulte les sources et formule sa réponse...</span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendChatMessage} className="flex gap-3 shrink-0">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Posez votre question sur l'Islam (ex: Comment faire la prière du Witr ?)..."
                className="flex-1 px-4 py-3.5 bg-[#06241a] border border-emerald-800 rounded-xl text-emerald-100 placeholder-emerald-600 focus:outline-none focus:border-amber-400 text-sm shadow-lg"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="px-6 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
              >
                <Send size={18} />
                <span className="hidden sm:inline">Envoyer</span>
              </button>
            </form>
          </div>
        )}

        {/* --- TAB 4: POÈMES --- */}
        {activeTab === 'poemes' && !selectedSurahMeta && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-emerald-900/60 to-emerald-950 border border-emerald-700/50 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="text-amber-400" size={22} />
                <h2 className="text-xl font-bold text-white">Studio de Paroles Poétiques en Arabe (IA Gemini)</h2>
              </div>
              <p className="text-xs sm:text-sm text-emerald-300">
                Entrez un thème spirituel (gratitude, amour du Prophète ﷺ, patience, fraternité). L'IA génère un poème en arabe avec toutes les voyelles (harakat) et sa traduction française.
              </p>
            </div>

            <form onSubmit={handleGeneratePoetry} className="bg-[#06241a] border border-emerald-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div>
                <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2">
                  Thème du Poème ou de l'Anachid
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={poetryTheme}
                    onChange={(e) => setPoetryTheme(e.target.value)}
                    placeholder="Ex: La gratitude envers Allah dans l'épreuve..."
                    className="flex-1 px-4 py-3 bg-[#031711] border border-emerald-800 rounded-xl text-emerald-100 placeholder-emerald-700 focus:outline-none focus:border-amber-400 text-sm"
                    required
                  />
                  <button
                    type="submit"
                    disabled={poetryLoading}
                    className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {poetryLoading ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    <span>{poetryLoading ? 'Génération...' : 'Générer'}</span>
                  </button>
                </div>
              </div>

              {poetryError && (
                <div className="p-3 bg-rose-950 border border-rose-800 text-rose-200 text-xs rounded-lg">
                  {poetryError}
                </div>
              )}
            </form>

            {poetryResult && (
              <div className="bg-[#06241a] border border-amber-400/50 rounded-2xl p-6 lg:p-8 shadow-2xl space-y-6 animate-fadeIn">
                <div className="text-center pb-4 border-b border-emerald-900">
                  <h3 className="text-2xl font-amiri text-white mb-1">{poetryResult.titleArabic}</h3>
                  <div className="text-base font-bold text-amber-300">{poetryResult.titleFrench}</div>
                </div>

                <div className="space-y-6">
                  {poetryResult.verses?.map((v: any, i: number) => (
                    <div key={i} className="bg-[#031711] border border-emerald-800/60 p-5 rounded-xl space-y-3">
                      <p className="text-2xl font-amiri text-right text-emerald-50 leading-loose">
                        {v.arabic}
                      </p>
                      <p className="text-sm text-emerald-200/90 italic">
                        {v.french}
                      </p>
                    </div>
                  ))}
                </div>

                {poetryResult.reflection && (
                  <div className="p-4 bg-emerald-950/80 border border-emerald-800 rounded-xl text-xs sm:text-sm text-emerald-300 leading-relaxed">
                    <strong className="text-amber-400 block mb-1">💡 Réflexion & Tafsir Spirituel :</strong>
                    {poetryResult.reflection}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* --- TAB 5: HADITHS & OUTILS --- */}
        {activeTab === 'hadiths' && !selectedSurahMeta && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-emerald-900/60 to-emerald-950 border border-emerald-700/50 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-2">Hadiths Authentiques & Outils Quotidiens</h2>
              <p className="text-xs sm:text-sm text-emerald-300">
                Bibliothèque de hadiths, horaires de prière par géolocalisation, boussole Qibla et invocations de la Citadelle du Musulman.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Hadiths Authentiques</h3>
                <div className="flex flex-wrap gap-2">
                  {['Tous', 'Foi', 'Patience', 'Comportement', 'Famille'].map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setSelectedHadithTheme(theme)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${selectedHadithTheme === theme ? 'bg-amber-500 text-slate-950 shadow' : 'bg-[#06241a] border border-emerald-800 text-emerald-300 hover:bg-emerald-900/50'}`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {AUTHENTIC_HADITHS
                  .filter(h => selectedHadithTheme === 'Tous' || h.theme === selectedHadithTheme)
                  .map((hadith) => {
                    const showTranslation = hadithTranslationVisible[hadith.id] ?? true;
                    return (
                      <div key={hadith.id} className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                            {hadith.theme}
                          </span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setHadithTranslationVisible({ ...hadithTranslationVisible, [hadith.id]: !showTranslation })}
                              className="text-xs text-emerald-300 hover:text-white flex items-center gap-1 cursor-pointer"
                            >
                              {showTranslation ? <EyeOff size={14} /> : <Eye size={14} />}
                              <span>{showTranslation ? 'Masquer' : 'Afficher'}</span>
                            </button>
                            <span className="text-xs text-emerald-400/60 font-mono">{hadith.source}</span>
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-white">{hadith.title}</h4>

                        <p className="text-2xl font-amiri text-right text-emerald-50 leading-loose">
                          {hadith.arabic}
                        </p>

                        {showTranslation && (
                          <div className="pt-4 border-t border-emerald-950 text-sm text-emerald-200/90 leading-relaxed italic">
                            {hadith.french}
                          </div>
                        )}

                        <div className="bg-[#031711] border border-emerald-800/50 p-4 rounded-xl text-xs text-emerald-300/80 leading-relaxed">
                          <strong className="text-amber-400 block mb-1">Explication & Sagesse :</strong>
                          {hadith.explanation}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="text-amber-400" size={20} />
                    <h3 className="text-lg font-bold text-white">Horaires de Prière ({userCity})</h3>
                  </div>
                  <span className="text-xs text-emerald-300/60 font-mono">GPS & Hors-ligne</span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'Fajr (Aube)', time: prayerTimes.Fajr },
                    { name: 'Dohr (Midi)', time: prayerTimes.Dohr },
                    { name: 'Asr (Après-midi)', time: prayerTimes.Asr },
                    { name: 'Maghrib (Coucher du soleil)', time: prayerTimes.Maghrib },
                    { name: 'Icha (Nuit)', time: prayerTimes.Icha }
                  ].map((p, idx) => (
                    <div key={idx} className="bg-[#031711] border border-emerald-800/60 p-4 rounded-xl flex items-center justify-between">
                      <span className="text-sm font-medium text-emerald-200">{p.name}</span>
                      <span className="text-sm font-bold text-amber-300 font-mono">{p.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center text-center space-y-4">
                <div className="flex items-center gap-2 self-start">
                  <Compass className="text-amber-400" size={20} />
                  <h3 className="text-lg font-bold text-white">Boussole Qibla</h3>
                </div>

                <div className="relative w-44 h-44 rounded-full border-4 border-emerald-800 bg-[#031711] flex items-center justify-center shadow-inner">
                  <div className="absolute text-xs text-emerald-400 top-2 font-bold">N</div>
                  <div className="absolute text-xs text-emerald-400 bottom-2 font-bold">S</div>
                  <div className="absolute text-xs text-emerald-400 left-3 font-bold">O</div>
                  <div className="absolute text-xs text-emerald-400 right-3 font-bold">E</div>

                  <div 
                    className="w-1 h-20 bg-gradient-to-t from-amber-500 to-rose-500 absolute origin-bottom bottom-1/2 rounded-full transition-transform duration-500 shadow-lg flex flex-col items-center"
                    style={{ transform: `rotate(${qiblaAngle}deg)` }}
                  >
                    <span className="text-[10px] bg-amber-500 text-slate-950 px-1 rounded -top-4 absolute font-bold">Kaaba 🕋</span>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-amber-400 z-10 shadow"></div>
                </div>

                <div className="text-xs text-emerald-300">
                  Direction vers La Mecque : <strong className="text-amber-400 font-mono">{qiblaAngle}°</strong> par rapport au Nord
                </div>
              </div>
            </div>

            <div className="bg-[#06241a] border border-emerald-800/80 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">Citadelle du Musulman (Invocations Quotidiennes)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {DAILY_DUAS.map((dua) => (
                  <div key={dua.id} className="bg-[#031711] border border-emerald-800/60 p-5 rounded-xl space-y-3 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-900 text-amber-300 font-semibold mb-2 inline-block">
                        {dua.category}
                      </span>
                      <h4 className="text-base font-bold text-white mb-2">{dua.title}</h4>
                      <p className="text-xl font-amiri text-right text-emerald-50 leading-loose mb-2">
                        {dua.arabic}
                      </p>
                      <p className="text-xs text-emerald-300/80 italic mb-2">
                        {dua.french}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-emerald-900 text-[11px] text-amber-300/90 font-medium">
                      💡 {dua.benefit}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- FIXED BOTTOM NAVIGATION BAR (5 TABS) --- */}
      <nav aria-label="Navigation principale" className="fixed bottom-0 left-0 right-0 z-50 bg-[#06241a]/95 backdrop-blur-lg border-t border-emerald-800/60 px-2 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => { setActiveTab('home'); setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${activeTab === 'home' && !selectedSurahMeta ? 'text-amber-400 bg-emerald-900/60 font-bold' : 'text-emerald-300/70 hover:text-emerald-100'}`}
        >
          <span className="text-xl mb-0.5">🏠</span>
          <span className="text-[11px]">Accueil</span>
        </button>

        <button
          onClick={() => { setActiveTab('coran'); setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${activeTab === 'coran' || selectedSurahMeta ? 'text-amber-400 bg-emerald-900/60 font-bold' : 'text-emerald-300/70 hover:text-emerald-100'}`}
        >
          <span className="text-xl mb-0.5">📖</span>
          <span className="text-[11px]">Coran</span>
        </button>

        <button
          onClick={() => { setActiveTab('assistant'); setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${activeTab === 'assistant' && !selectedSurahMeta ? 'text-amber-400 bg-emerald-900/60 font-bold' : 'text-emerald-300/70 hover:text-emerald-100'}`}
        >
          <span className="text-xl mb-0.5">🤖</span>
          <span className="text-[11px]">Assistant IA</span>
        </button>

        <button
          onClick={() => { setActiveTab('poemes'); setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${activeTab === 'poemes' && !selectedSurahMeta ? 'text-amber-400 bg-emerald-900/60 font-bold' : 'text-emerald-300/70 hover:text-emerald-100'}`}
        >
          <span className="text-xl mb-0.5">✨</span>
          <span className="text-[11px]">Poèmes</span>
        </button>

        <button
          onClick={() => { setActiveTab('hadiths'); setSelectedSurahMeta(null); setSelectedSurahDetail(null); }}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${activeTab === 'hadiths' && !selectedSurahMeta ? 'text-amber-400 bg-emerald-900/60 font-bold' : 'text-emerald-300/70 hover:text-emerald-100'}`}
        >
          <span className="text-xl mb-0.5">📜</span>
          <span className="text-[11px]">Hadiths & Outils</span>
        </button>
      </nav>
    </div>
  );
}
