import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Ban,
  BookOpenCheck,
  BrickWall,
  CheckCircle2,
  Coins,
  Compass,
  Crosshair,
  Eye,
  Flag,
  Flame,
  Globe,
  Hammer,
  Handshake,
  Landmark,
  MapPin,
  Megaphone,
  PhoneCall,
  Plane,
  Radiation,
  Radio,
  RefreshCw,
  Rocket,
  RotateCcw,
  Satellite,
  Scale,
  Scroll,
  Search,
  Shield,
  ShieldCheck,
  Shuffle,
  Skull,
  Sparkles,
  Split,
  Swords,
  TrendingDown,
  Trophy,
  Unplug,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import {
  COLD_WAR_DATE_CARDS,
  COLD_WAR_ERAS,
  ColdWarDateCard,
  ColdWarEraId,
  getColdWarEra,
} from '../data/coldWarDates';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';

type DatesTab = 'cards' | 'timeline' | 'quiz';
type CardDirection = 'event-to-date' | 'date-to-event';
type MasteryStatus = 'mastered' | 'review';
type QuizMode = 'mixed' | 'date_from_event' | 'event_from_date' | 'consequence';
type QuestionKind = 'date_from_event' | 'event_from_date' | 'consequence';

interface QuizQuestion {
  id: string;
  card: ColdWarDateCard;
  kind: QuestionKind;
  promptLabel: string;
  promptMain: string;
  options: string[];
  correctIndex: number;
}

const STORAGE_KEY = 'bac_unit1_coldwar_mastery_v1';

const CARD_ICONS: Record<string, LucideIcon> = {
  scale: Scale,
  scroll: Scroll,
  landmark: Landmark,
  atom: Atom,
  globe: Globe,
  megaphone: Megaphone,
  compass: Compass,
  coins: Coins,
  split: Split,
  radio: Radio,
  handshake: Handshake,
  plane: Plane,
  factory: Landmark,
  shield: Shield,
  flag: Flag,
  radiation: Radiation,
  flame: Flame,
  brickWall: BrickWall,
  swords: Swords,
  skull: Skull,
  mapPin: MapPin,
  crosshair: Crosshair,
  shieldCheck: ShieldCheck,
  ban: Ban,
  satellite: Satellite,
  phoneCall: PhoneCall,
  sparkles: Sparkles,
  refreshCw: RefreshCw,
  rocket: Rocket,
  trendingDown: TrendingDown,
  hammer: Hammer,
  unplug: Unplug,
};

function getCardIcon(name: string): LucideIcon {
  return CARD_ICONS[name] ?? Globe;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizQuestions(mode: QuizMode, count = 12): QuizQuestion[] {
  const pool = shuffleArray(COLD_WAR_DATE_CARDS).slice(0, count);

  return pool.map((card, idx) => {
    const kind: QuestionKind =
      mode === 'mixed'
        ? (['date_from_event', 'event_from_date', 'consequence'][idx % 3] as QuestionKind)
        : mode;

    const sameEraDistractors = shuffleArray(
      COLD_WAR_DATE_CARDS.filter((c) => c.id !== card.id && c.eraId === card.eraId)
    );
    const otherDistractors = shuffleArray(
      COLD_WAR_DATE_CARDS.filter((c) => c.id !== card.id && c.eraId !== card.eraId)
    );
    const distractorPool = [...sameEraDistractors, ...otherDistractors];

    if (kind === 'date_from_event') {
      const correct = card.date;
      const distractors: string[] = [];
      for (const candidate of distractorPool) {
        if (candidate.date !== correct && !distractors.includes(candidate.date)) {
          distractors.push(candidate.date);
          if (distractors.length === 3) break;
        }
      }
      const options = shuffleArray([correct, ...distractors]);
      return {
        id: `q-${idx}-${card.id}`,
        card,
        kind,
        promptLabel: 'ما تاريخ هذا الحدث؟',
        promptMain: card.event,
        options,
        correctIndex: options.indexOf(correct),
      };
    }

    if (kind === 'event_from_date') {
      const correct = card.event;
      const distractors: string[] = [];
      for (const candidate of distractorPool) {
        if (candidate.event !== correct && !distractors.includes(candidate.event)) {
          distractors.push(candidate.event);
          if (distractors.length === 3) break;
        }
      }
      const options = shuffleArray([correct, ...distractors]);
      return {
        id: `q-${idx}-${card.id}`,
        card,
        kind,
        promptLabel: 'ما الحدث المرتبط بهذا التاريخ؟',
        promptMain: card.date,
        options,
        correctIndex: options.indexOf(correct),
      };
    }

    // consequence
    const correct = card.consequences[0];
    const distractors: string[] = [];
    for (const candidate of distractorPool) {
      const text = candidate.consequences[0];
      if (
        text &&
        text !== correct &&
        !card.consequences.includes(text) &&
        !distractors.includes(text)
      ) {
        distractors.push(text);
        if (distractors.length === 3) break;
      }
    }
    const options = shuffleArray([correct, ...distractors]);
    return {
      id: `q-${idx}-${card.id}`,
      card,
      kind,
      promptLabel: 'اختر الانعكاس الصحيح لهذا الحدث',
      promptMain: `${card.event} (${card.date})`,
      options,
      correctIndex: options.indexOf(correct),
    };
  });
}

function loadMasteryMap(): Record<string, MasteryStatus> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

interface Unit1DatesWorkspaceProps {
  onBackToUnit: () => void;
}

export function Unit1DatesWorkspace({ onBackToUnit }: Unit1DatesWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<DatesTab>('cards');
  const [mastery, setMastery] = useState<Record<string, MasteryStatus>>(() =>
    loadMasteryMap()
  );
  const [confirmReset, setConfirmReset] = useState(false);

  // Flashcards state
  const [selectedEra, setSelectedEra] = useState<ColdWarEraId | 'all'>('all');
  const [onlyNeedsReview, setOnlyNeedsReview] = useState(false);
  const [direction, setDirection] = useState<CardDirection>('event-to-date');
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[]>(() =>
    COLD_WAR_DATE_CARDS.map((c) => c.id)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Timeline state
  const [timelineEra, setTimelineEra] = useState<ColdWarEraId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>('mixed');
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizQuestions('mixed', 12)
  );
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mastery));
    } catch {
      // Ignore storage quota errors
    }
  }, [mastery]);

  const masteredCount = useMemo(
    () => Object.values(mastery).filter((v) => v === 'mastered').length,
    [mastery]
  );

  const reviewCount = useMemo(
    () => Object.values(mastery).filter((v) => v === 'review').length,
    [mastery]
  );

  const deckCards = useMemo(() => {
    const baseMap = new Map(COLD_WAR_DATE_CARDS.map((c) => [c.id, c]));
    const ordered = isShuffled
      ? shuffledOrder
          .map((id) => baseMap.get(id))
          .filter((c): c is ColdWarDateCard => Boolean(c))
      : COLD_WAR_DATE_CARDS;

    return ordered.filter((card) => {
      if (selectedEra !== 'all' && card.eraId !== selectedEra) return false;
      if (onlyNeedsReview && mastery[card.id] === 'mastered') return false;
      return true;
    });
  }, [isShuffled, shuffledOrder, selectedEra, onlyNeedsReview, mastery]);

  const safeIndex = deckCards.length > 0 ? Math.min(currentIndex, deckCards.length - 1) : 0;
  const currentCard = deckCards[safeIndex] ?? null;

  const handleSelectEra = (eraId: ColdWarEraId | 'all') => {
    setSelectedEra(eraId);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleToggleShuffle = () => {
    if (!isShuffled) {
      setShuffledOrder(shuffleArray(COLD_WAR_DATE_CARDS.map((c) => c.id)));
      setIsShuffled(true);
    } else {
      setIsShuffled(false);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handlePrevCard = () => {
    if (deckCards.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + deckCards.length) % deckCards.length);
    setIsFlipped(false);
  };

  const handleNextCard = () => {
    if (deckCards.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % deckCards.length);
    setIsFlipped(false);
  };

  const handleMarkCard = (status: MasteryStatus) => {
    if (!currentCard) return;
    setMastery((prev) => ({
      ...prev,
      [currentCard.id]: status,
    }));
    setIsFlipped(false);
    if (deckCards.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % deckCards.length);
    }
  };

  const handleResetProgress = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setMastery({});
    setOnlyNeedsReview(false);
    setConfirmReset(false);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleOpenCardInDeck = (card: ColdWarDateCard) => {
    setIsShuffled(false);
    setOnlyNeedsReview(false);
    setSelectedEra('all');
    const idx = COLD_WAR_DATE_CARDS.findIndex((c) => c.id === card.id);
    setCurrentIndex(idx >= 0 ? idx : 0);
    setIsFlipped(false);
    setActiveTab('cards');
  };

  // Timeline filtered cards
  const timelineGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLD_WAR_ERAS.filter(
      (era) => timelineEra === 'all' || era.id === timelineEra
    )
      .map((era) => {
        const cards = COLD_WAR_DATE_CARDS.filter((c) => {
          if (c.eraId !== era.id) return false;
          if (!q) return true;
          return (
            c.event.toLowerCase().includes(q) ||
            c.date.toLowerCase().includes(q) ||
            c.consequences.some((con) => con.toLowerCase().includes(q))
          );
        });
        return { era, cards };
      })
      .filter((group) => group.cards.length > 0);
  }, [timelineEra, searchQuery]);

  // Quiz handlers
  const handleStartQuiz = (nextMode: QuizMode) => {
    setQuizMode(nextMode);
    setQuestions(buildQuizQuestions(nextMode, 12));
    setQuizIndex(0);
    setSelectedAnswers({});
    setQuizFinished(false);
  };

  const currentQuestion = questions[quizIndex] ?? null;
  const currentAnswer = currentQuestion ? selectedAnswers[currentQuestion.id] : undefined;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || currentAnswer !== undefined) return;
    if (optionIndex === currentQuestion.correctIndex) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleAdvanceQuiz = () => {
    if (quizIndex + 1 >= questions.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((prev) => prev + 1);
    }
  };

  const quizScore = useMemo(() => {
    let score = 0;
    for (const q of questions) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    }
    return score;
  }, [questions, selectedAnswers]);

  const CurrentIcon = currentCard ? getCardIcon(currentCard.icon) : Globe;
  const currentEra = currentCard ? getColdWarEra(currentCard.eraId) : null;
  const currentMastery = currentCard ? mastery[currentCard.id] : undefined;

  return (
    <section aria-label="تواريخ الوحدة الأولى" className="max-w-5xl mx-auto">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToUnit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 -mr-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>الوحدة الأولى</span>
          </button>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            تواريخ الحرب الباردة (1945 – 1991)
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
          <span>
            الإتقان: <strong className="text-emerald-700">{masteredCount}</strong> / 50
          </span>
          {reviewCount > 0 && (
            <>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-amber-700">للمراجعة: {reviewCount}</span>
            </>
          )}
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl p-1.5 inline-flex flex-wrap items-center gap-1">
        {(
          [
            { id: 'cards', label: 'البطاقات (50)' },
            { id: 'timeline', label: 'الخط الزمني' },
            { id: 'quiz', label: 'التحدي' },
          ] as { id: DatesTab; label: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                active
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: FLASHCARDS */}
      {activeTab === 'cards' && (
        <div className="flex flex-col gap-5">
          {/* Era Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleSelectEra('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedEra === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              الكل (50)
            </button>
            {COLD_WAR_ERAS.map((era) => {
              const count = COLD_WAR_DATE_CARDS.filter((c) => c.eraId === era.id).length;
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => handleSelectEra(era.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-amber-300'
                  }`}
                >
                  {era.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          {/* Study Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setDirection((d) =>
                    d === 'event-to-date' ? 'date-to-event' : 'event-to-date'
                  );
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {direction === 'event-to-date' ? 'الحدث ← التاريخ' : 'التاريخ ← الحدث'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleToggleShuffle}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  isShuffled
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ترتيب عشوائي</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOnlyNeedsReview((v) => !v);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  onlyNeedsReview
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>غير المتقنة فقط</span>
              </button>
            </div>

            {masteredCount + reviewCount > 0 && (
              <div className="flex items-center gap-2">
                {confirmReset ? (
                  <>
                    <button
                      type="button"
                      onClick={handleResetProgress}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      تأكيد المسح
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      إلغاء
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:text-rose-700 hover:border-rose-200 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>تصفير التقدم</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Flashcard Canvas */}
          {currentCard && currentEra ? (
            <div className="max-w-3xl w-full mx-auto flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="w-full text-right bg-white border border-slate-200 hover:border-amber-400 rounded-2xl p-6 sm:p-8 shadow-sm transition-all min-h-[310px] flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {/* Card Metadata Line (zero pills) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${currentEra.accentBgSoft} ${currentEra.accentBorder} ${currentEra.accentText}`}
                    >
                      <CurrentIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                      <span className="font-bold text-slate-900 tabular-nums">
                        #{String(currentCard.number).padStart(2, '0')}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className={`font-semibold ${currentEra.accentText}`}>
                        {currentEra.title}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-500 tabular-nums">{currentEra.years}</span>
                    </div>
                  </div>

                  {currentMastery && (
                    <span
                      className={`text-xs font-semibold ${
                        currentMastery === 'mastered'
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {currentMastery === 'mastered' ? 'تم إتقانها' : 'تحتاج مراجعة'}
                    </span>
                  )}
                </div>

                {/* Card Center Content */}
                {!isFlipped ? (
                  <div className="py-6 text-center flex flex-col items-center justify-center gap-4">
                    <span className="text-xs font-semibold text-slate-500">
                      {direction === 'event-to-date'
                        ? 'ما هو تاريخ هذا الحدث؟'
                        : 'ما هو الحدث الموافق لهذا التاريخ؟'}
                    </span>
                    <p
                      className={`font-display font-bold text-slate-900 leading-relaxed ${
                        direction === 'event-to-date'
                          ? 'text-xl sm:text-2xl'
                          : 'text-2xl sm:text-3xl tabular-nums text-amber-800'
                      }`}
                    >
                      {direction === 'event-to-date'
                        ? currentCard.event
                        : currentCard.date}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5 text-right">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-slate-500">
                        {direction === 'event-to-date' ? 'التاريخ' : 'الحدث'}
                      </span>
                      <p className="font-display text-xl sm:text-2xl font-bold text-amber-800 tabular-nums">
                        {direction === 'event-to-date'
                          ? currentCard.date
                          : currentCard.event}
                      </p>
                      <p className="text-sm font-medium text-slate-600">
                        {direction === 'event-to-date'
                          ? currentCard.event
                          : currentCard.date}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <h3 className="text-xs font-bold text-slate-700 mb-2">
                        الانعكاسات والنتائج
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {currentCard.consequences.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Card Bottom Prompt */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isFlipped ? 'اضغط لإخفاء الإجابة' : 'اضغط على البطاقة لكشف الإجابة'}
                  </span>
                </div>
              </button>

              {/* Card Navigation & Mastery Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    disabled={deckCards.length <= 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    <span>السابق</span>
                  </button>

                  <span className="px-3 text-xs sm:text-sm font-semibold text-slate-700 tabular-nums">
                    {safeIndex + 1} من {deckCards.length}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    disabled={deckCards.length <= 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <span>التالي</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMarkCard('review')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>تحتاج مراجعة</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMarkCard('mastered')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>تم إتقانها</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center flex flex-col items-center gap-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                لا توجد بطاقات متبقية في هذا التصفية
              </h2>
              <p className="text-sm text-slate-600">
                أتممت إتقان جميع البطاقات في هذه المرحلة، أو يمكنك إلغاء تفعيل خيار
                «غير المتقنة فقط» لاستعراض الكل.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyNeedsReview(false);
                  setSelectedEra('all');
                }}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors cursor-pointer"
              >
                عرض جميع البطاقات
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="flex flex-col gap-5">
          {/* Search + Era Filter */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن سنة أو تاريخ أو حدث أو انعكاس..."
                className="w-full pr-9 pl-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setTimelineEra('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  timelineEra === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                جميع المراحل (50)
              </button>
              {COLD_WAR_ERAS.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setTimelineEra(era.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    timelineEra === era.id
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-amber-300'
                  }`}
                >
                  {era.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Grouped Timeline Cards */}
          {timelineGroups.length > 0 ? (
            <div className="flex flex-col gap-6">
              {timelineGroups.map(({ era, cards }) => (
                <div
                  key={era.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <div
                    className={`px-5 py-4 border-b border-slate-200 ${era.accentBgSoft}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        <span className={`tabular-nums ml-2 ${era.accentText}`}>
                          {era.order}
                        </span>
                        {era.title}
                      </h2>
                      <span
                        className={`text-xs sm:text-sm font-semibold tabular-nums ${era.accentText}`}
                      >
                        {era.years} · {cards.length} تواريخ
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {era.description}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {cards.map((card) => {
                      const CardIcon = getCardIcon(card.icon);
                      const status = mastery[card.id];
                      return (
                        <div
                          key={card.id}
                          className="p-4 sm:p-5 flex flex-col gap-3 hover:bg-slate-50/70 transition-colors"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${era.accentBgSoft} ${era.accentBorder} ${era.accentText}`}
                              >
                                <CardIcon className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                                  <span className="font-bold text-slate-500 tabular-nums">
                                    #{String(card.number).padStart(2, '0')}
                                  </span>
                                  <span className="text-slate-300" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="font-bold text-amber-800 tabular-nums">
                                    {card.date}
                                  </span>
                                  {status && (
                                    <>
                                      <span className="text-slate-300" aria-hidden="true">
                                        ·
                                      </span>
                                      <span
                                        className={`font-semibold ${
                                          status === 'mastered'
                                            ? 'text-emerald-700'
                                            : 'text-amber-700'
                                        }`}
                                      >
                                        {status === 'mastered'
                                          ? 'تم إتقانها'
                                          : 'تحتاج مراجعة'}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mt-1">
                                  {card.event}
                                </h3>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenCardInDeck(card)}
                              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              دراسة في البطاقات
                            </button>
                          </div>

                          <div className="pr-12 flex flex-col gap-2">
                            <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                              {card.consequences.map((con, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-slate-400" aria-hidden="true">
                                    —
                                  </span>
                                  <span>{con}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
              لم يتم العثور على نتائج مطابقة للبحث «{searchQuery}».
            </div>
          )}
        </div>
      )}

      {/* TAB 3: QUIZ */}
      {activeTab === 'quiz' && (
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          {/* Quiz Mode Bar */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-xl overflow-x-auto border border-slate-200">
            {(
              [
                { id: 'mixed', label: 'تحدي شامل (12 سؤالاً)' },
                { id: 'date_from_event', label: 'تخمين التاريخ' },
                { id: 'event_from_date', label: 'تخمين الحدث' },
                { id: 'consequence', label: 'تخمين الانعكاس' },
              ] as { id: QuizMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleStartQuiz(m.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  quizMode === m.id
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {quizFinished ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
              <div className="text-center pb-6 border-b border-slate-100">
                <Trophy
                  className="w-10 h-10 text-amber-600 mx-auto mb-3"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  نتيجة التحدي
                </h2>
                <p className="text-3xl font-bold text-amber-700 tabular-nums mt-3">
                  {quizScore} / {questions.length}
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  {quizScore === questions.length
                    ? 'إتقان كامل! يمكنك بدء جولة جديدة بأسئلة متجددة.'
                    : 'راجع التفاصيل أسفله ثم جرّب جولة جديدة لتثبيت التواريخ.'}
                </p>
                <button
                  type="button"
                  onClick={() => handleStartQuiz(quizMode)}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>جولة جديدة</span>
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {questions.map((q, idx) => {
                  const chosen = selectedAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 tabular-nums">
                          السؤال {idx + 1} · {q.promptLabel}
                        </p>
                        <p className="font-display font-bold text-sm sm:text-base text-slate-900 mt-0.5">
                          {q.promptMain}
                        </p>
                        <p className="text-xs sm:text-sm text-emerald-700 mt-1">
                          الإجابة الصحيحة: {q.options[q.correctIndex]}
                        </p>
                        {!isCorrect && chosen !== undefined && (
                          <p className="text-xs text-rose-700 mt-0.5">
                            إجابتك: {q.options[chosen]}
                          </p>
                        )}
                      </div>
                      {isCorrect ? (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-600 shrink-0 mt-1"
                          aria-label="صحيحة"
                        />
                      ) : (
                        <XCircle
                          className="w-5 h-5 text-rose-600 shrink-0 mt-1"
                          aria-label="خاطئة"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
                  <span>
                    السؤال {quizIndex + 1} من {questions.length}
                  </span>
                  <span>النتيجة الحالية: {quizScore}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-amber-700">
                    {currentQuestion.promptLabel}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
                    {currentQuestion.promptMain}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const answered = currentAnswer !== undefined;
                    const isSelected = currentAnswer === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let optionStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-amber-400 hover:bg-amber-50/40';
                    if (answered) {
                      if (isCorrect) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isSelected) {
                        optionStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                      } else {
                        optionStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-right px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {answered && isCorrect && (
                          <CheckCircle2
                            className="w-5 h-5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        {answered && isSelected && !isCorrect && (
                          <XCircle
                            className="w-5 h-5 text-rose-600 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {currentAnswer !== undefined && (
                  <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col gap-1.5">
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        {currentQuestion.card.event} ·{' '}
                        <span className="text-amber-800 tabular-nums">
                          {currentQuestion.card.date}
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {currentQuestion.card.consequences.join(' — ')}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleAdvanceQuiz}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors cursor-pointer"
                      >
                        <span>
                          {quizIndex + 1 >= questions.length
                            ? 'عرض النتيجة'
                            : 'السؤال التالي'}
                        </span>
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}
