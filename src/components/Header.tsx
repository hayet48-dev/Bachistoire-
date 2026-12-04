import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SubjectId } from '../data/mapsConfig';
import { isSoundEnabled, setSoundEnabledPref } from '../utils/soundEffects';

export type AppView =
  | 'home'
  | 'subject'
  | 'unit'
  | 'unit1-dates'
  | 'unit1-figures'
  | 'section-empty'
  | 'map-list'
  | 'workspace';

interface HeaderProps {
  view: AppView;
  activeSubject: SubjectId | null;
  onGoHome: () => void;
  onSelectSubject: (subject: SubjectId) => void;
  onPrimaryAction: () => void;
}

export function Header({
  view,
  activeSubject,
  onGoHome,
  onSelectSubject,
  onPrimaryAction,
}: HeaderProps) {
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabledPref(next);
  };

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          دروس التاريخ والجغرافيا
        </a>

        {/* Zone 2: Minimal single-line text navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={onGoHome}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              view === 'home'
                ? 'text-blue-700 border-blue-700 font-semibold'
                : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={() => onSelectSubject('history')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeSubject === 'history'
                ? 'text-blue-700 border-blue-700 font-semibold'
                : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            التاريخ
          </button>

          <button
            type="button"
            onClick={() => onSelectSubject('geography')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeSubject === 'geography'
                ? 'text-blue-700 border-blue-700 font-semibold'
                : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            الجغرافيا
          </button>
        </nav>

        {/* Zone 3: Sound toggle + primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'كتم الأصوات' : 'تفعيل الأصوات'}
            title={soundOn ? 'الأصوات مفعّلة' : 'الأصوات مكتومة'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4 text-blue-700" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
            )}
          </button>

          {view === 'workspace' && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-4 py-1.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              إعادة التمرين
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
