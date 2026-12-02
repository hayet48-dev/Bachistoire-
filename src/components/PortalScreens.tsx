import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  FileText,
  Folder,
  Globe2,
  Landmark,
  Map as MapIcon,
  ScrollText,
  Users,
} from 'lucide-react';
import { MapConfig, MapId, SubjectId, getMapsBySubject } from '../data/mapsConfig';

export type UnitId = 'unit1' | 'unit2' | 'unit3';
export type HistoryUnitId = UnitId;
export type UnitSectionId = 'lessons' | 'terms' | 'figures' | 'dates' | 'maps';

export interface UnitMeta {
  id: UnitId;
  title: string;
  cardBorder: string;
  iconBox: string;
  titleHover: string;
}

export const HISTORY_UNITS: UnitMeta[] = [
  {
    id: 'unit1',
    title: 'الوحدة الأولى',
    cardBorder: 'border-amber-200/90 hover:border-amber-500',
    iconBox: 'bg-amber-100 border-amber-300 text-amber-700 group-hover:bg-amber-200/80',
    titleHover: 'group-hover:text-amber-800',
  },
  {
    id: 'unit2',
    title: 'الوحدة الثانية',
    cardBorder: 'border-emerald-200/90 hover:border-emerald-500',
    iconBox: 'bg-emerald-100 border-emerald-300 text-emerald-700 group-hover:bg-emerald-200/80',
    titleHover: 'group-hover:text-emerald-800',
  },
  {
    id: 'unit3',
    title: 'الوحدة الثالثة',
    cardBorder: 'border-indigo-200/90 hover:border-indigo-500',
    iconBox: 'bg-indigo-100 border-indigo-300 text-indigo-700 group-hover:bg-indigo-200/80',
    titleHover: 'group-hover:text-indigo-800',
  },
];

export const GEOGRAPHY_UNITS: UnitMeta[] = [
  {
    id: 'unit1',
    title: 'الوحدة الأولى',
    cardBorder: 'border-blue-200/90 hover:border-blue-500',
    iconBox: 'bg-blue-100 border-blue-300 text-blue-700 group-hover:bg-blue-200/80',
    titleHover: 'group-hover:text-blue-800',
  },
  {
    id: 'unit2',
    title: 'الوحدة الثانية',
    cardBorder: 'border-teal-200/90 hover:border-teal-500',
    iconBox: 'bg-teal-100 border-teal-300 text-teal-700 group-hover:bg-teal-200/80',
    titleHover: 'group-hover:text-teal-800',
  },
  {
    id: 'unit3',
    title: 'الوحدة الثالثة',
    cardBorder: 'border-violet-200/90 hover:border-violet-500',
    iconBox: 'bg-violet-100 border-violet-300 text-violet-700 group-hover:bg-violet-200/80',
    titleHover: 'group-hover:text-violet-800',
  },
];

export const HISTORY_UNIT_SECTIONS: { id: UnitSectionId; title: string }[] = [
  { id: 'lessons', title: 'الدروس' },
  { id: 'terms', title: 'المصطلحات' },
  { id: 'figures', title: 'الشخصيات' },
  { id: 'dates', title: 'التواريخ' },
  { id: 'maps', title: 'الخرائط' },
];

export const GEOGRAPHY_UNIT_SECTIONS: { id: UnitSectionId; title: string }[] = [
  { id: 'lessons', title: 'الدروس' },
  { id: 'terms', title: 'المصطلحات' },
  { id: 'maps', title: 'الخرائط' },
];

export function getSubjectUnits(subject: SubjectId): UnitMeta[] {
  return subject === 'history' ? HISTORY_UNITS : GEOGRAPHY_UNITS;
}

export function getSubjectUnitMeta(subject: SubjectId, unitId: UnitId): UnitMeta {
  const units = getSubjectUnits(subject);
  return units.find((u) => u.id === unitId) ?? units[0];
}

export function getSubjectUnitSections(
  subject: SubjectId
): { id: UnitSectionId; title: string }[] {
  return subject === 'history' ? HISTORY_UNIT_SECTIONS : GEOGRAPHY_UNIT_SECTIONS;
}

export function getUnitSectionTitle(sectionId: UnitSectionId): string {
  return (
    HISTORY_UNIT_SECTIONS.find((s) => s.id === sectionId)?.title ??
    GEOGRAPHY_UNIT_SECTIONS.find((s) => s.id === sectionId)?.title ??
    ''
  );
}

function renderSectionIcon(sectionId: UnitSectionId, className: string) {
  switch (sectionId) {
    case 'lessons':
      return <BookOpen className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'terms':
      return <FileText className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'figures':
      return <Users className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'dates':
      return <CalendarDays className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'maps':
      return <MapIcon className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

interface HomeSubjectSelectionProps {
  onSelectSubject: (subject: SubjectId) => void;
}

export function HomeSubjectSelection({ onSelectSubject }: HomeSubjectSelectionProps) {
  return (
    <section
      aria-label="اختيار المادة"
      className="max-w-3xl mx-auto min-h-[calc(100vh-8rem)] flex items-center justify-center py-8"
    >
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {/* أيقونة التاريخ */}
        <button
          type="button"
          onClick={() => onSelectSubject('history')}
          className="group bg-white border border-amber-200/80 rounded-2xl p-10 sm:p-12 flex flex-col items-center justify-center gap-5 hover:border-amber-500 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <div className="w-28 h-28 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 group-hover:bg-amber-200/80 transition-colors">
            <Landmark className="w-14 h-14" strokeWidth={1.7} aria-hidden="true" />
          </div>
          <span className="font-display text-2xl font-bold text-slate-900">
            التاريخ
          </span>
        </button>

        {/* أيقونة الجغرافيا */}
        <button
          type="button"
          onClick={() => onSelectSubject('geography')}
          className="group bg-white border border-blue-200/80 rounded-2xl p-10 sm:p-12 flex flex-col items-center justify-center gap-5 hover:border-blue-500 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <div className="w-28 h-28 rounded-2xl bg-blue-100 border border-blue-300 flex items-center justify-center text-blue-700 group-hover:bg-blue-200/80 transition-colors">
            <Globe2 className="w-14 h-14" strokeWidth={1.7} aria-hidden="true" />
          </div>
          <span className="font-display text-2xl font-bold text-slate-900">
            الجغرافيا
          </span>
        </button>
      </div>
    </section>
  );
}

interface SubjectHubViewProps {
  subject: SubjectId;
  onBackHome: () => void;
  onSelectUnit: (unitId: UnitId) => void;
}

export function SubjectHubView({
  subject,
  onBackHome,
  onSelectUnit,
}: SubjectHubViewProps) {
  const isHistory = subject === 'history';
  const units = getSubjectUnits(subject);

  return (
    <section
      aria-label={isHistory ? 'وحدات التاريخ' : 'وحدات الجغرافيا'}
      className="max-w-4xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col py-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="رجوع"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>رجوع</span>
        </button>
        <span className="text-slate-300" aria-hidden="true">
          |
        </span>
        <span className="font-display text-lg font-bold text-slate-900">
          {isHistory ? 'التاريخ' : 'الجغرافيا'}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
          {units.map((unit) => (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit.id)}
              className={`group bg-white border rounded-2xl p-9 flex flex-col items-center justify-center gap-5 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${unit.cardBorder}`}
            >
              <div
                className={`w-24 h-24 rounded-2xl border flex items-center justify-center transition-colors ${unit.iconBox}`}
              >
                <Folder className="w-12 h-12" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span
                className={`font-display text-xl font-bold text-slate-900 transition-colors ${unit.titleHover}`}
              >
                {unit.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface UnitSectionsViewProps {
  subject: SubjectId;
  unitId: UnitId;
  onBackToUnits: () => void;
  onSelectSection: (sectionId: UnitSectionId) => void;
}

export function UnitSectionsView({
  subject,
  unitId,
  onBackToUnits,
  onSelectSection,
}: UnitSectionsViewProps) {
  const unit = getSubjectUnitMeta(subject, unitId);
  const sections = getSubjectUnitSections(subject);

  return (
    <section
      aria-label={unit.title}
      className="max-w-4xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col py-6"
    >
      <div className="mb-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onBackToUnits}
          aria-label="رجوع"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>رجوع</span>
        </button>
        <span className="text-slate-300" aria-hidden="true">
          |
        </span>
        <span className="font-display text-lg font-bold text-slate-900">
          {subject === 'history' ? 'التاريخ' : 'الجغرافيا'} · {unit.title}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div
          className={`w-full grid gap-5 ${
            sections.length === 3
              ? 'grid-cols-1 sm:grid-cols-3 max-w-3xl'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
          }`}
        >
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onSelectSection(sec.id)}
              className={`group bg-white border rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-center gap-4 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${unit.cardBorder}`}
            >
              <div
                className={`w-16 h-16 rounded-2xl border flex items-center justify-center transition-colors ${unit.iconBox}`}
              >
                {renderSectionIcon(sec.id, 'w-8 h-8')}
              </div>
              <span
                className={`font-display text-base font-bold text-slate-900 transition-colors ${unit.titleHover}`}
              >
                {sec.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface EmptySectionViewProps {
  subject: SubjectId;
  unitId: UnitId;
  sectionId: UnitSectionId;
  onBackToUnit: () => void;
}

export function EmptySectionView({
  subject,
  unitId,
  sectionId,
  onBackToUnit,
}: EmptySectionViewProps) {
  const unit = getSubjectUnitMeta(subject, unitId);
  const sectionTitle = getUnitSectionTitle(sectionId);

  return (
    <section
      aria-label={`${unit.title} — ${sectionTitle}`}
      className="max-w-3xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col py-6"
    >
      <div className="mb-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onBackToUnit}
          aria-label="رجوع"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>رجوع</span>
        </button>
        <span className="text-slate-300" aria-hidden="true">
          |
        </span>
        <span className="font-display text-lg font-bold text-slate-900">
          {subject === 'history' ? 'التاريخ' : 'الجغرافيا'} · {unit.title} · {sectionTitle}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div
          className={`w-full max-w-md bg-white border rounded-2xl p-10 flex flex-col items-center justify-center gap-4 text-center ${unit.cardBorder}`}
        >
          <div
            className={`w-20 h-20 rounded-2xl border flex items-center justify-center ${unit.iconBox}`}
          >
            {renderSectionIcon(sectionId, 'w-10 h-10')}
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {sectionTitle}
          </h2>
          <p className="text-sm text-slate-500">هذا القسم فارغ حالياً</p>
        </div>
      </div>
    </section>
  );
}

interface SubjectMapCatalogProps {
  subject: SubjectId;
  onBackToSubject: () => void;
  onBackHome: () => void;
  onSelectMap: (mapId: MapId) => void;
}

export function SubjectMapCatalog({
  subject,
  onBackToSubject,
  onSelectMap,
}: SubjectMapCatalogProps) {
  const isHistory = subject === 'history';
  const maps: MapConfig[] = getMapsBySubject(subject);

  return (
    <section
      aria-label={isHistory ? 'خرائط التاريخ' : 'خرائط الجغرافيا'}
      className="max-w-5xl mx-auto py-6 sm:py-10"
    >
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackToSubject}
          aria-label="رجوع"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>رجوع</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {maps.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectMap(m.id)}
            className="group bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 text-center hover:border-blue-400 hover:shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <div
              className={`w-16 h-16 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                isHistory
                  ? 'bg-amber-100 border-amber-300 text-amber-700 group-hover:bg-amber-200/80'
                  : 'bg-blue-100 border-blue-300 text-blue-700 group-hover:bg-blue-200/80'
              }`}
            >
              {isHistory ? (
                <ScrollText className="w-8 h-8" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Compass className="w-8 h-8" strokeWidth={1.6} aria-hidden="true" />
              )}
            </div>
            <span className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
              {m.title}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
