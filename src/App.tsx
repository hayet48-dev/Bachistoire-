import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppView, Header } from './components/Header';
import {
  FocusCountryRequest,
  InteractiveMapStage,
  LearningMode,
} from './components/InteractiveMapStage';
import { ExerciseSidebar, FeedbackState } from './components/ExerciseSidebar';
import {
  EmptySectionView,
  HomeSubjectSelection,
  SubjectHubView,
  SubjectMapCatalog,
  UnitId,
  UnitSectionId,
  UnitSectionsView,
} from './components/PortalScreens';
import { Unit1DatesWorkspace } from './components/Unit1DatesWorkspace';
import { Unit1FiguresWorkspace } from './components/Unit1FiguresWorkspace';
import {
  MapId,
  SubjectId,
  getCityMarker,
  getMapConfig,
  getMapCountryDisplayName,
  getMapsBySubject,
} from './data/mapsConfig';
import { playCorrectSound, playWrongSound } from './utils/soundEffects';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeSubject, setActiveSubject] = useState<SubjectId | null>(null);
  const [activeUnitId, setActiveUnitId] = useState<UnitId>('unit1');
  const [activeSectionId, setActiveSectionId] = useState<UnitSectionId>('maps');
  const [activeMapId, setActiveMapId] = useState<MapId>('geo_g7_russia');
  const mapConfig = useMemo(() => getMapConfig(activeMapId), [activeMapId]);

  const [activeExerciseId, setActiveExerciseId] = useState<string>(
    mapConfig.exercises[0].id
  );
  const [mode, setMode] = useState<LearningMode>('recall');

  // Training mode state
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => new Set());
  const [activeTargetId, setActiveTargetId] = useState<string | null>(
    mapConfig.exercises[0].requiredIds[0] ?? null
  );
  const [attemptsCount, setAttemptsCount] = useState<number>(0);
  const [flashWrongId, setFlashWrongId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  // Recall mode & dividing line state
  const [recallRevealedIds, setRecallRevealedIds] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [focusRequest, setFocusRequest] = useState<FocusCountryRequest | null>(null);
  const [showDividingLine, setShowDividingLine] = useState<boolean>(false);

  const activeExercise = useMemo(
    () =>
      mapConfig.exercises.find((e) => e.id === activeExerciseId) ??
      mapConfig.exercises[0],
    [mapConfig, activeExerciseId]
  );

  const requiredIds = activeExercise.requiredIds;
  const itemLabels = activeExercise.itemLabels;

  const resetExerciseState = (nextRequiredIds: string[]) => {
    setSolvedIds(new Set());
    setActiveTargetId(nextRequiredIds[0] ?? null);
    setAttemptsCount(0);
    setFlashWrongId(null);
    setFeedback(null);
    setRecallRevealedIds(new Set());
    setSelectedCountryId(null);
    setFocusRequest(null);
    setShowDividingLine(false);
  };

  const handleGoHome = () => {
    setView('home');
    setActiveSubject(null);
  };

  const handleSelectSubject = (subject: SubjectId) => {
    setActiveSubject(subject);
    setView('subject');
  };

  const handleSelectUnit = (unitId: UnitId) => {
    setActiveUnitId(unitId);
    setView('unit');
  };

  const handleSelectUnitSection = (sectionId: UnitSectionId) => {
    setActiveSectionId(sectionId);
    if (activeUnitId === 'unit1' && sectionId === 'maps') {
      setView('map-list');
    } else if (
      activeSubject === 'history' &&
      activeUnitId === 'unit1' &&
      sectionId === 'dates'
    ) {
      setView('unit1-dates');
    } else if (
      activeSubject === 'history' &&
      activeUnitId === 'unit1' &&
      sectionId === 'figures'
    ) {
      setView('unit1-figures');
    } else {
      setView('section-empty');
    }
  };

  const handleOpenSubjectMaps = (subject: SubjectId) => {
    setActiveSubject(subject);
    setActiveUnitId('unit1');
    setActiveSectionId('maps');
    setView('map-list');
  };

  const handleSelectMap = (nextMapId: MapId) => {
    const nextMap = getMapConfig(nextMapId);
    const firstEx = nextMap.exercises[0];
    setActiveSubject(nextMap.subject);
    setActiveMapId(nextMapId);
    setActiveExerciseId(firstEx.id);
    resetExerciseState(firstEx.requiredIds);
    setView('workspace');
  };

  const handlePrimaryHeaderAction = () => {
    if (view === 'workspace') {
      resetExerciseState(requiredIds);
      return;
    }
    const targetSubject = activeSubject ?? 'geography';
    const firstMap = getMapsBySubject(targetSubject)[0];
    handleSelectMap(firstMap.id);
  };

  const handleSelectExercise = (nextExerciseId: string) => {
    const found =
      mapConfig.exercises.find((e) => e.id === nextExerciseId) ??
      mapConfig.exercises[0];
    setActiveExerciseId(found.id);
    resetExerciseState(found.requiredIds);
  };

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    setFlashWrongId(null);
    setFeedback(null);
  };

  const findNextUnsolved = (
    currentSolved: Set<string>,
    afterId: string | null
  ): string | null => {
    if (requiredIds.length === 0) return null;
    const startIdx = afterId ? requiredIds.indexOf(afterId) : -1;
    for (let offset = 1; offset <= requiredIds.length; offset++) {
      const candidate = requiredIds[(startIdx + offset) % requiredIds.length];
      if (!currentSolved.has(candidate)) {
        return candidate;
      }
    }
    return null;
  };

  const solveTrainingTarget = (targetId: string) => {
    playCorrectSound();
    const nextSolved = new Set(solvedIds);
    nextSolved.add(targetId);
    setSolvedIds(nextSolved);
    setFlashWrongId(null);
    setSelectedCountryId(targetId);

    const marker = getCityMarker(mapConfig, targetId);
    const targetName = marker
      ? marker.labelAr
      : getMapCountryDisplayName(mapConfig, targetId);
    const targetLabel = itemLabels?.[targetId];

    setFeedback({
      type: 'correct',
      message: marker
        ? `إجابة صحيحة: ${targetLabel ?? targetName}`
        : targetLabel && !targetLabel.includes(targetName)
          ? `إجابة صحيحة: ${targetLabel} (${targetName})`
          : `إجابة صحيحة: ${targetLabel ?? targetName}`,
    });
    setActiveTargetId(findNextUnsolved(nextSolved, targetId));
  };

  const handleMarkerClick = (markerId: string) => {
    if (mode === 'recall') {
      setSelectedCountryId(markerId);
      setRecallRevealedIds((prev) => {
        const next = new Set(prev);
        if (next.has(markerId) && selectedCountryId === markerId) {
          next.delete(markerId);
        } else {
          next.add(markerId);
        }
        return next;
      });
      return;
    }

    if (!activeTargetId) return;
    setAttemptsCount((c) => c + 1);

    const clickedMarker = getCityMarker(mapConfig, markerId);
    const activeMarker = getCityMarker(mapConfig, activeTargetId);

    // Match exact marker OR another marker sharing the exact same city & country (e.g., IMF & IBRD in Washington)
    const isSameCity =
      Boolean(clickedMarker && activeMarker) &&
      clickedMarker!.countryId === activeMarker!.countryId &&
      clickedMarker!.cityAr === activeMarker!.cityAr;

    if (markerId === activeTargetId || isSameCity) {
      solveTrainingTarget(activeTargetId);
    } else {
      playWrongSound();
      setFlashWrongId(markerId);
      const clickedLabel = clickedMarker
        ? `${clickedMarker.labelAr} (${clickedMarker.cityAr})`
        : getMapCountryDisplayName(mapConfig, markerId);
      const targetLabel =
        itemLabels?.[activeTargetId] ??
        getMapCountryDisplayName(mapConfig, activeTargetId);
      setFeedback({
        type: 'wrong',
        message: `اخترت «${clickedLabel}» — المطلوب تعيين «${targetLabel}»`,
      });
    }
  };

  const handleCountryClick = (countryId: string) => {
    if (mode === 'recall') {
      setSelectedCountryId(countryId);
      setRecallRevealedIds((prev) => {
        const next = new Set(prev);
        if (next.has(countryId) && selectedCountryId === countryId) {
          next.delete(countryId);
        } else {
          next.add(countryId);
        }
        return next;
      });
      return;
    }

    // Training Mode
    if (!activeTargetId) return;

    // On city-marker maps (stock exchanges / international orgs), allow clicking the host country
    // when that country uniquely identifies the target or guide the user to the specific city pin
    if (mapConfig.cityMarkers && mapConfig.cityMarkers.length > 0) {
      const activeMarker = getCityMarker(mapConfig, activeTargetId);
      if (activeMarker && activeMarker.countryId === countryId) {
        const markersInCountry = mapConfig.cityMarkers.filter(
          (m) => m.countryId === countryId && requiredIds.includes(m.id)
        );
        const uniqueCities = new Set(markersInCountry.map((m) => m.cityAr));
        if (uniqueCities.size <= 1) {
          setAttemptsCount((c) => c + 1);
          solveTrainingTarget(activeTargetId);
          return;
        }
        setFeedback({
          type: 'info',
          message: `تضم «${getMapCountryDisplayName(
            { ...mapConfig, cityMarkers: undefined },
            countryId
          )}» أكثر من مدينة — اضغط على نقطة «${activeMarker.cityAr}» تحديداً`,
        });
        return;
      }
    }

    setAttemptsCount((c) => c + 1);

    const clickedName = getMapCountryDisplayName(mapConfig, countryId);
    const targetName = getMapCountryDisplayName(mapConfig, activeTargetId);
    const targetLabel = itemLabels?.[activeTargetId];

    if (countryId === activeTargetId) {
      solveTrainingTarget(activeTargetId);
    } else {
      playWrongSound();
      setFlashWrongId(countryId);
      setFeedback({
        type: 'wrong',
        message: `اخترت «${clickedName}» — المطلوب تعيين «${targetLabel ?? targetName}»`,
      });
    }
  };

  const handleSkipTarget = () => {
    if (!activeTargetId) return;
    const next = findNextUnsolved(solvedIds, activeTargetId);
    if (next) {
      setActiveTargetId(next);
      setFlashWrongId(null);
      setFeedback({
        type: 'info',
        message: `تم الانتقال إلى تعيين: ${
          itemLabels?.[next] ?? getMapCountryDisplayName(mapConfig, next)
        }`,
      });
    }
  };

  const handleRevealTargetHint = () => {
    if (!activeTargetId) return;
    const nextSolved = new Set(solvedIds);
    nextSolved.add(activeTargetId);
    setSolvedIds(nextSolved);
    setFlashWrongId(null);
    setSelectedCountryId(activeTargetId);
    const marker = getCityMarker(mapConfig, activeTargetId);
    const targetLabel = itemLabels?.[activeTargetId];
    const targetCountryName = getMapCountryDisplayName(mapConfig, activeTargetId);
    setFeedback({
      type: 'info',
      message: marker
        ? `تم كشف موقع «${targetLabel ?? marker.labelAr}»`
        : targetLabel && !targetLabel.includes(targetCountryName)
          ? `تم كشف موقع «${targetLabel}» في «${targetCountryName}»`
          : `تم كشف موقع «${targetCountryName}» على الخريطة`,
    });
    setActiveTargetId(findNextUnsolved(nextSolved, activeTargetId));
  };

  const scrollToMapStage = () => {
    if (typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const el = document.getElementById('map-stage');
    if (!el) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleToggleRecallCountry = (countryId: string) => {
    setSelectedCountryId(countryId);
    setRecallRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(countryId);
      return next;
    });
    setFocusRequest({ countryId, nonce: Date.now() });
    scrollToMapStage();
  };

  const handleToggleGroupRecall = (groupIds: string[], reveal: boolean) => {
    setRecallRevealedIds((prev) => {
      const next = new Set(prev);
      for (const id of groupIds) {
        if (reveal) {
          next.add(id);
        } else {
          next.delete(id);
        }
      }
      return next;
    });
    if (reveal) {
      scrollToMapStage();
    }
  };

  const handleToggleDividingLineFromSidebar = () => {
    setShowDividingLine((prev) => {
      const next = !prev;
      if (next) {
        scrollToMapStage();
      }
      return next;
    });
  };

  const handleClearRecallRevealed = () => {
    setRecallRevealedIds(new Set());
    setSelectedCountryId(null);
    setFocusRequest(null);
    setShowDividingLine(false);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#EEF4FB]">
      <Header
        view={view}
        activeSubject={activeSubject}
        onGoHome={handleGoHome}
        onSelectSubject={handleSelectSubject}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {view === 'home' && (
          <HomeSubjectSelection onSelectSubject={handleSelectSubject} />
        )}

        {view === 'subject' && activeSubject && (
          <SubjectHubView
            subject={activeSubject}
            onBackHome={handleGoHome}
            onSelectUnit={handleSelectUnit}
          />
        )}

        {view === 'unit' && activeSubject && (
          <UnitSectionsView
            subject={activeSubject}
            unitId={activeUnitId}
            onBackToUnits={() => setView('subject')}
            onSelectSection={handleSelectUnitSection}
          />
        )}

        {view === 'unit1-dates' && (
          <Unit1DatesWorkspace onBackToUnit={() => setView('unit')} />
        )}

        {view === 'unit1-figures' && (
          <Unit1FiguresWorkspace onBackToUnit={() => setView('unit')} />
        )}

        {view === 'section-empty' && activeSubject && (
          <EmptySectionView
            subject={activeSubject}
            unitId={activeUnitId}
            sectionId={activeSectionId}
            onBackToUnit={() => setView('unit')}
          />
        )}

        {view === 'map-list' && activeSubject && (
          <SubjectMapCatalog
            subject={activeSubject}
            onBackToSubject={() => setView('unit')}
            onBackHome={handleGoHome}
            onSelectMap={handleSelectMap}
          />
        )}

        {view === 'workspace' && (
          <>
            {/* Compact Workspace Context Strip */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenSubjectMaps(mapConfig.subject)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1 px-2 -mr-2 rounded-lg"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {mapConfig.subject === 'history'
                      ? 'خرائط التاريخ'
                      : 'خرائط الجغرافيا'}
                  </span>
                </button>
                <span className="text-slate-300" aria-hidden="true">|</span>
                <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {mapConfig.title}
                </h1>
              </div>
            </div>

            {/* Two-Zone Sandbox Layout: Interactive Map Stage (68%) + Control Deck (32%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <InteractiveMapStage
                  mapConfig={mapConfig}
                  mode={mode}
                  onModeChange={handleModeChange}
                  requiredIds={requiredIds}
                  solvedIds={solvedIds}
                  recallRevealedIds={recallRevealedIds}
                  selectedCountryId={selectedCountryId}
                  flashWrongId={flashWrongId}
                  focusRequest={focusRequest}
                  showDividingLine={showDividingLine}
                  onToggleDividingLine={() => setShowDividingLine((v) => !v)}
                  onCountryClick={handleCountryClick}
                  onMarkerClick={handleMarkerClick}
                />
              </div>

              <div className="lg:col-span-4">
                <ExerciseSidebar
                  mapConfig={mapConfig}
                  onSelectMap={handleSelectMap}
                  activeExerciseId={activeExercise.id}
                  onSelectExercise={handleSelectExercise}
                  mode={mode}
                  requiredIds={requiredIds}
                  itemLabels={itemLabels}
                  solvedIds={solvedIds}
                  activeTargetId={activeTargetId}
                  onSelectTarget={(id) => {
                    setActiveTargetId(id);
                    setFlashWrongId(null);
                    scrollToMapStage();
                  }}
                  onSkipTarget={handleSkipTarget}
                  onRevealTargetHint={handleRevealTargetHint}
                  attemptsCount={attemptsCount}
                  feedback={feedback}
                  recallRevealedIds={recallRevealedIds}
                  selectedCountryId={selectedCountryId}
                  showDividingLine={showDividingLine}
                  onToggleDividingLine={handleToggleDividingLineFromSidebar}
                  onToggleRecallCountry={handleToggleRecallCountry}
                  onToggleGroupRecall={handleToggleGroupRecall}
                  onClearRecallRevealed={handleClearRecallRevealed}
                  onResetExercise={() => resetExerciseState(requiredIds)}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
