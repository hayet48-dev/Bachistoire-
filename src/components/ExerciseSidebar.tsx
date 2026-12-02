import {
  CheckCircle2,
  XCircle,
  MapPin,
  RotateCcw,
  SkipForward,
  HelpCircle,
  Eraser,
} from 'lucide-react';
import {
  getCityMarker,
  getMapCountryCapital,
  getMapCountryDisplayName,
  getMapItemColor,
  getMapsBySubject,
  MapConfig,
  MapId,
} from '../data/mapsConfig';
import { LearningMode } from './InteractiveMapStage';

export interface FeedbackState {
  type: 'correct' | 'wrong' | 'info';
  message: string;
}

interface ExerciseSidebarProps {
  mapConfig: MapConfig;
  onSelectMap: (mapId: MapId) => void;
  activeExerciseId: string;
  onSelectExercise: (exerciseId: string) => void;
  mode: LearningMode;
  requiredIds: string[];
  itemLabels?: Record<string, string>;
  solvedIds: Set<string>;
  activeTargetId: string | null;
  onSelectTarget: (countryId: string) => void;
  onSkipTarget: () => void;
  onRevealTargetHint: () => void;
  attemptsCount: number;
  feedback: FeedbackState | null;
  recallRevealedIds: Set<string>;
  selectedCountryId: string | null;
  showDividingLine?: boolean;
  onToggleDividingLine?: () => void;
  onToggleRecallCountry: (countryId: string) => void;
  onToggleGroupRecall?: (groupIds: string[], reveal: boolean) => void;
  onClearRecallRevealed: () => void;
  onResetExercise: () => void;
}

export function ExerciseSidebar({
  mapConfig,
  onSelectMap,
  activeExerciseId,
  onSelectExercise,
  mode,
  requiredIds,
  itemLabels,
  solvedIds,
  activeTargetId,
  onSelectTarget,
  onSkipTarget,
  onRevealTargetHint,
  attemptsCount,
  feedback,
  recallRevealedIds,
  selectedCountryId,
  showDividingLine = false,
  onToggleDividingLine,
  onToggleRecallCountry,
  onToggleGroupRecall,
  onClearRecallRevealed,
  onResetExercise,
}: ExerciseSidebarProps) {
  const subjectMaps = getMapsBySubject(mapConfig.subject);
  const activeExercise =
    mapConfig.exercises.find((e) => e.id === activeExerciseId) ?? mapConfig.exercises[0];
  const solvedCount = requiredIds.filter((id) => solvedIds.has(id)).length;
  const isCompleted = mode === 'training' && solvedCount === requiredIds.length;

  const selectedMarker = selectedCountryId
    ? getCityMarker(mapConfig, selectedCountryId)
    : undefined;
  const selectedName = selectedMarker
    ? selectedMarker.labelAr
    : selectedCountryId
      ? getMapCountryDisplayName(mapConfig, selectedCountryId)
      : null;
  const selectedCapital = selectedCountryId
    ? getMapCountryCapital(mapConfig, selectedCountryId)
    : undefined;
  const isSelectedRequired = selectedCountryId
    ? requiredIds.includes(selectedCountryId)
    : false;
  const selectedGroupKey = selectedCountryId
    ? mapConfig.itemGroupById?.[selectedCountryId]
    : undefined;
  const selectedGroupLabel = selectedGroupKey
    ? mapConfig.itemGroups?.[selectedGroupKey]?.labelAr
    : undefined;

  const showSelectors = subjectMaps.length > 1 || mapConfig.exercises.length > 1;

  // Build grouped legend entries when itemGroups is defined
  const groupedEntries = (() => {
    if (!mapConfig.itemGroups || !mapConfig.itemGroupById) return null;
    const groups: {
      key: string;
      labelAr: string;
      swatchBg: string;
      ids: string[];
    }[] = [];
    for (const [gKey, gStyle] of Object.entries(mapConfig.itemGroups)) {
      const ids = requiredIds.filter((id) => mapConfig.itemGroupById?.[id] === gKey);
      if (ids.length > 0) {
        groups.push({
          key: gKey,
          labelAr: gStyle.labelAr,
          swatchBg: gStyle.swatchBg,
          ids,
        });
      }
    }
    return groups.length > 0 ? groups : null;
  })();

  return (
    <aside className="flex flex-col gap-4">
      {/* Map & Exercise Selector Card */}
      {showSelectors && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
          {subjectMaps.length > 1 && (
            <div>
              <label
                htmlFor="map-select"
                className="block text-xs font-semibold text-slate-500 mb-1"
              >
                الخريطة
              </label>
              <select
                id="map-select"
                value={mapConfig.id}
                onChange={(e) => onSelectMap(e.target.value as MapId)}
                className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {subjectMaps.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {mapConfig.exercises.length > 1 && (
            <div>
              <label
                htmlFor="exercise-select"
                className="block text-xs font-semibold text-slate-500 mb-1"
              >
                التمرين
              </label>
              <select
                id="exercise-select"
                value={activeExercise.id}
                onChange={(e) => onSelectExercise(e.target.value)}
                className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {mapConfig.exercises.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title} ({ex.requiredIds.length})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* Mode Specific Deck: Recall First, Training Second */}
      {mode === 'recall' ? (
        <div
          id="exercise-deck"
          className="scroll-mt-3 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="font-display text-base font-bold text-slate-900">
              وضع الاستذكار
            </h2>
            {(recallRevealedIds.size > 0 || showDividingLine) && (
              <button
                type="button"
                onClick={onClearRecallRevealed}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                <span>مسح ({recallRevealedIds.size})</span>
              </button>
            )}
          </div>

          {/* Selected Country / City Detail */}
          <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3.5">
            {selectedCountryId && selectedName ? (
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-slate-900">
                    {selectedName}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {isSelectedRequired ? 'مطلوب' : 'دولة مجاورة'}
                  </span>
                </div>
                {selectedGroupLabel && (
                  <div className="text-xs font-semibold text-amber-800">
                    {selectedGroupLabel}
                  </div>
                )}
                {!selectedMarker && itemLabels?.[selectedCountryId] && (
                  <div className="text-xs font-semibold text-amber-800">
                    {itemLabels[selectedCountryId]}
                  </div>
                )}
                {selectedCapital && (
                  <div className="text-xs text-slate-600">
                    {selectedMarker ? `الموقع: ${selectedCapital}` : `العاصمة: ${selectedCapital}`}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                {mapConfig.cityMarkers
                  ? 'اضغط على أي موقع أو دولة في الخريطة لإظهار التسمية.'
                  : 'اضغط على أي دولة في الخريطة لإظهار اسمها.'}
              </div>
            )}
          </div>

          {/* Key / Legend (المفتاح) */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
              <span>المفتاح</span>
              <span className="tabular-nums text-slate-500">
                {requiredIds.filter((id) => recallRevealedIds.has(id)).length} /{' '}
                {requiredIds.length}
              </span>
            </div>

            {/* Dividing line item in legend when configured */}
            {mapConfig.dividingLine && onToggleDividingLine && (
              <button
                type="button"
                onClick={onToggleDividingLine}
                className={`mb-2.5 w-full px-3 py-2.5 flex items-center justify-between gap-2 text-right text-sm rounded-lg border transition-colors ${
                  showDividingLine
                    ? 'bg-red-50/70 border-red-300 text-red-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-5 border-t-2 border-dashed border-red-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{mapConfig.dividingLine.labelAr}</span>
                </span>
                {showDividingLine && (
                  <CheckCircle2
                    className="w-4 h-4 text-red-600 shrink-0"
                    aria-label="ظاهر"
                  />
                )}
              </button>
            )}

            {/* Grouped legend (Classification / OPEC) or Flat legend */}
            {groupedEntries ? (
              <div className="flex flex-col gap-2.5 max-h-[380px] overflow-y-auto pr-0.5">
                {groupedEntries.map((group) => {
                  const allRevealed = group.ids.every((id) => recallRevealedIds.has(id));
                  const revealedCount = group.ids.filter((id) =>
                    recallRevealedIds.has(id)
                  ).length;

                  return (
                    <div
                      key={group.key}
                      className="border border-slate-200 rounded-lg overflow-hidden bg-white"
                    >
                      <div className="px-3 py-2 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 min-w-0 text-xs font-bold text-slate-800">
                          <span
                            className="w-3 h-3 rounded-xs shrink-0 border border-black/10"
                            style={{ backgroundColor: group.swatchBg }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{group.labelAr}</span>
                          <span className="text-slate-500 font-medium tabular-nums shrink-0">
                            ({revealedCount}/{group.ids.length})
                          </span>
                        </span>
                        {onToggleGroupRecall && (
                          <button
                            type="button"
                            onClick={() => onToggleGroupRecall(group.ids, !allRevealed)}
                            className="text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
                          >
                            {allRevealed ? 'إخفاء' : 'إظهار الكل'}
                          </button>
                        )}
                      </div>

                      <ul className="divide-y divide-slate-100">
                        {group.ids.map((id) => {
                          const isRevealed = recallRevealedIds.has(id);
                          const isSelected = selectedCountryId === id;
                          const countryName = getMapCountryDisplayName(mapConfig, id);
                          return (
                            <li key={id}>
                              <button
                                type="button"
                                onClick={() => onToggleRecallCountry(id)}
                                className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-right text-sm transition-colors ${
                                  isSelected
                                    ? 'bg-slate-100 text-slate-900 font-semibold'
                                    : 'bg-white text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                <span className="truncate">{countryName}</span>
                                {isRevealed && (
                                  <CheckCircle2
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: group.swatchBg }}
                                    aria-label="ظاهرة"
                                  />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden max-h-[380px] overflow-y-auto">
                {requiredIds.map((id, idx) => {
                  const isRevealed = recallRevealedIds.has(id);
                  const isSelected = selectedCountryId === id;
                  const marker = getCityMarker(mapConfig, id);
                  const countryName = getMapCountryDisplayName(mapConfig, id);
                  const thematic = itemLabels?.[id];
                  const displayName = marker
                    ? thematic ?? `${marker.labelAr} — ${marker.cityAr}`
                    : thematic
                      ? `${thematic} — ${countryName}`
                      : countryName;
                  const itemColor = getMapItemColor(mapConfig, id, idx);
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => onToggleRecallCountry(id)}
                        className={`w-full px-3 py-2.5 flex items-center justify-between gap-2 text-right text-sm transition-colors ${
                          isSelected
                            ? 'bg-slate-100 text-slate-900 font-semibold'
                            : 'bg-white text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-3 h-3 rounded-xs shrink-0 border border-black/10"
                            style={{ backgroundColor: itemColor.swatchBg }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{displayName}</span>
                        </span>
                        {isRevealed && (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: itemColor.swatchBg }}
                            aria-label="ظاهرة"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {mapConfig.historicalNote && (
            <div className="border border-slate-200 bg-slate-50/70 rounded-lg p-3 text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900">
                {mapConfig.subject === 'history' ? 'ملاحظة تاريخية: ' : 'ملاحظة: '}
              </span>
              <span>{mapConfig.historicalNote}</span>
            </div>
          )}
        </div>
      ) : (
        <div
          id="exercise-deck"
          className="scroll-mt-3 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="font-display text-base font-bold text-slate-900">
              وضع التدريب
            </h2>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              {solvedCount} / {requiredIds.length}
            </span>
          </div>

          {/* Active Target Prompt or Completion State */}
          {!isCompleted && activeTargetId ? (
            <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-4 flex flex-col gap-3">
              <div className="text-xs font-medium text-slate-500">
                المطلوب تعيينه:
              </div>
              <div className="font-display text-xl font-bold text-blue-800">
                {itemLabels?.[activeTargetId] ??
                  getMapCountryDisplayName(mapConfig, activeTargetId)}
              </div>
              {mapConfig.itemGroupById?.[activeTargetId] &&
                mapConfig.itemGroups?.[mapConfig.itemGroupById[activeTargetId]] && (
                  <div className="text-xs font-semibold text-slate-600">
                    التصنيف:{' '}
                    {
                      mapConfig.itemGroups[mapConfig.itemGroupById[activeTargetId]]
                        .labelAr
                    }
                  </div>
                )}
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={onSkipTarget}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>تخطي</span>
                </button>
                <button
                  type="button"
                  onClick={onRevealTargetHint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>كشف الإجابة</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-emerald-800 font-display font-bold text-base">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>أحسنت! اكتمل التمرين</span>
              </div>
              <p className="text-xs text-emerald-700 tabular-nums">
                {requiredIds.length} / {requiredIds.length} خلال {attemptsCount} محاولة
              </p>
              <button
                type="button"
                onClick={onResetExercise}
                className="mt-1 self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 rounded-md hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          )}

          {/* Dual-coded Feedback Banner */}
          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs font-medium ${
                feedback.type === 'correct'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : feedback.type === 'wrong'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-blue-50 border-blue-200 text-blue-800'
              }`}
            >
              {feedback.type === 'correct' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              ) : feedback.type === 'wrong' ? (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {/* Required Exercise Items List */}
          <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden max-h-[360px] overflow-y-auto">
            {requiredIds.map((id, idx) => {
              const isSolved = solvedIds.has(id);
              const isActive = activeTargetId === id && !isCompleted;
              const marker = getCityMarker(mapConfig, id);
              const countryName = getMapCountryDisplayName(mapConfig, id);
              const thematic = itemLabels?.[id];
              const displayName = marker
                ? isSolved
                  ? thematic ?? marker.labelAr
                  : marker.labelAr
                : thematic
                  ? isSolved && thematic !== countryName && !thematic.includes(countryName)
                    ? `${thematic} (${countryName})`
                    : thematic
                  : countryName;
              return (
                <li key={id}>
                  <button
                    type="button"
                    disabled={isSolved}
                    onClick={() => onSelectTarget(id)}
                    className={`w-full px-3 py-2.5 flex items-center justify-between gap-2 text-right text-sm transition-colors ${
                      isActive
                        ? 'bg-blue-50/80 text-blue-900 font-semibold'
                        : isSolved
                          ? 'bg-white text-slate-500'
                          : 'bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="text-xs text-slate-400 tabular-nums w-4 shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="truncate">{displayName}</span>
                    </span>
                    {isSolved && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-label="تم التعيين"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {mapConfig.historicalNote && (
            <div className="border border-slate-200 bg-slate-50/70 rounded-lg p-3 text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900">
                {mapConfig.subject === 'history' ? 'ملاحظة تاريخية: ' : 'ملاحظة: '}
              </span>
              <span>{mapConfig.historicalNote}</span>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
