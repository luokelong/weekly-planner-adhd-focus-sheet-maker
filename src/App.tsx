import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Download, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PlannerCanvas, THEME_OPTIONS } from './components/PlannerCanvas';
import type {
  HostContext,
  HostTier,
  PaperSize,
  PlannerLayoutId,
  SidebarModuleKey,
  SidebarModulesState,
  ThemeId,
  ToastNotice,
  WeekStart,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';
import {
  addDaysIso,
  computePlannerWeek,
  getTodayIsoDate,
  isValidIsoDate,
} from './utils/weekCalendar';

const TOOL_SLUG = 'weekly-planner-adhd-focus-sheet-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const HABIT_SLOT_COUNT = 5;

interface PlannerFormState extends Record<string, unknown> {
  title: string;
  startDate: string;
  weekStart: WeekStart;
  layout: PlannerLayoutId;
  sidebarModules: SidebarModulesState;
  habitLabels: string[];
  paperSize: PaperSize;
  themeId: ThemeId;
}

const DEFAULT_SIDEBAR_MODULES: SidebarModulesState = {
  habitTracker: true,
  weeklyGoals: true,
  hydration: false,
  notes: false,
};

const DEFAULT_HABIT_LABELS = ['', '', '', '', ''];

function createDefaultFormState(): PlannerFormState {
  return {
    title: 'Weekly Planner',
    startDate: getTodayIsoDate(),
    weekStart: 'monday',
    layout: 'classic',
    sidebarModules: { ...DEFAULT_SIDEBAR_MODULES },
    habitLabels: [...DEFAULT_HABIT_LABELS],
    paperSize: 'letter',
    themeId: 'ink-saver',
  };
}

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_LAYOUT_IDS = new Set<PlannerLayoutId>(['classic', 'hourly', 'adhd']);

const LAYOUT_OPTIONS: {
  id: PlannerLayoutId;
  name: string;
  description: string;
}[] = [
  {
    id: 'classic',
    name: 'Classic 7-Day',
    description: 'Balanced daily rows with task checkboxes and open writing lines',
  },
  {
    id: 'hourly',
    name: 'Hourly Time-Block (6 AM–10 PM)',
    description: '17-hour vertical timeline across 7 days with half-hour guides',
  },
  {
    id: 'adhd',
    name: 'ADHD Focus: Top 3 + Brain Dump',
    description: 'Top 3 Priorities, 7-day anchor strip, and dot-grid Brain Dump',
  },
];

const SIDEBAR_MODULE_OPTIONS: {
  key: SidebarModuleKey;
  label: string;
  caption: string;
}[] = [
  { key: 'habitTracker', label: 'Habit Tracker', caption: '7-day check circles' },
  { key: 'weeklyGoals', label: 'Weekly Goals', caption: 'Priority checklist' },
  { key: 'hydration', label: 'Hydration', caption: '8 daily water cups' },
  { key: 'notes', label: 'Notes', caption: 'Ruled scratchpad' },
];

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: PlannerFormState
): PlannerFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 64) : defaults.title;

  const startDate =
    typeof raw.startDate === 'string' && isValidIsoDate(raw.startDate)
      ? raw.startDate
      : defaults.startDate;

  const weekStart: WeekStart =
    raw.weekStart === 'monday' || raw.weekStart === 'sunday'
      ? raw.weekStart
      : defaults.weekStart;

  const layout: PlannerLayoutId =
    typeof raw.layout === 'string' && VALID_LAYOUT_IDS.has(raw.layout as PlannerLayoutId)
      ? (raw.layout as PlannerLayoutId)
      : defaults.layout;

  const rawModules =
    raw.sidebarModules && typeof raw.sidebarModules === 'object' && !Array.isArray(raw.sidebarModules)
      ? (raw.sidebarModules as Record<string, unknown>)
      : null;

  const sidebarModules: SidebarModulesState = {
    habitTracker:
      typeof rawModules?.habitTracker === 'boolean'
        ? rawModules.habitTracker
        : defaults.sidebarModules.habitTracker,
    weeklyGoals:
      typeof rawModules?.weeklyGoals === 'boolean'
        ? rawModules.weeklyGoals
        : defaults.sidebarModules.weeklyGoals,
    hydration:
      typeof rawModules?.hydration === 'boolean'
        ? rawModules.hydration
        : defaults.sidebarModules.hydration,
    notes:
      typeof rawModules?.notes === 'boolean'
        ? rawModules.notes
        : defaults.sidebarModules.notes,
  };

  const rawHabits = Array.isArray(raw.habitLabels) ? raw.habitLabels : [];
  const habitLabels = Array.from({ length: HABIT_SLOT_COUNT }, (_, idx) =>
    typeof rawHabits[idx] === 'string' ? rawHabits[idx].slice(0, 28) : ''
  );

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title,
    startDate,
    weekStart,
    layout,
    sidebarModules,
    habitLabels,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string, snappedStartIso: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  if (!slug) {
    return `${TOOL_SLUG}.pdf`;
  }
  return `${slug}-${snappedStartIso}.pdf`;
}

export default function App() {
  const defaultState = useMemo(() => createDefaultFormState(), []);
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    defaultState,
    sanitizeFormState
  );
  const {
    title,
    startDate,
    weekStart,
    layout,
    sidebarModules,
    habitLabels,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof PlannerFormState>(field: K, value: PlannerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const toggleSidebarModule = useCallback(
    (moduleKey: SidebarModuleKey) => {
      setFormState((prev) => ({
        ...prev,
        sidebarModules: {
          ...prev.sidebarModules,
          [moduleKey]: !prev.sidebarModules[moduleKey],
        },
      }));
    },
    [setFormState]
  );

  const updateHabitLabel = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        const next = [...prev.habitLabels];
        next[index] = value.slice(0, 28);
        return { ...prev, habitLabels: next };
      });
    },
    [setFormState]
  );

  const clearHabitLabels = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      habitLabels: [...DEFAULT_HABIT_LABELS],
    }));
  }, [setFormState]);

  const week = useMemo(
    () => computePlannerWeek(startDate, weekStart),
    [startDate, weekStart]
  );

  const handleShiftWeek = useCallback(
    (deltaWeeks: number) => {
      setFormState((prev) => {
        const currentSnapped = computePlannerWeek(
          prev.startDate,
          prev.weekStart
        ).snappedStartIso;
        return {
          ...prev,
          startDate: addDaysIso(currentSnapped, deltaWeeks * 7),
        };
      });
    },
    [setFormState]
  );

  const handleJumpToday = useCallback(() => {
    updateFormField('startDate', getTodayIsoDate());
  }, [updateFormField]);

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(createDefaultFormState());
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored current week, Classic 7-Day layout, default sidebar modules, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const activeModuleCount = SIDEBAR_MODULE_OPTIONS.filter(
    (item) => sidebarModules[item.key]
  ).length;
  const hasAnyHabitText = habitLabels.some((label) => label.trim().length > 0);

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: toSafeFilename(title, week.snappedStartIso),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${week.rangeLabel} · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${week.rangeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${week.rangeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${week.rangeLabel} · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full lg:w-auto min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">Download Vector PDF</span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Week & Heading */}
      <section aria-labelledby="section-week" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-week" className="text-xs font-semibold text-slate-900">
            1. Week &amp; Heading
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Sheet Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Sheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/64
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={64}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Weekly Planner"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Start Date Picker + Quick Week Navigation */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="start-date" className="text-xs font-medium text-slate-700 shrink-0">
              Start Date
            </label>
            <span className="text-[11px] text-slate-500 font-tabular truncate min-w-0">
              {week.rangeLabel} · Wk {String(week.weekNumber).padStart(2, '0')}
            </span>
          </div>

          <div className="space-y-2">
            <div className="relative w-full max-w-full min-w-0">
              <input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => {
                  if (isValidIsoDate(e.target.value)) {
                    updateFormField('startDate', e.target.value);
                  }
                }}
                className="date-input-field h-[42px] lg:h-[40px] pl-3 pr-10 text-base lg:text-sm text-slate-900 font-tabular bg-slate-50/70 border border-slate-300 rounded-xl hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
              <Calendar
                className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>

            <div
              role="group"
              aria-label="Shift week"
              className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80"
            >
              <button
                type="button"
                onClick={() => handleShiftWeek(-1)}
                aria-label="Previous week"
                className="min-h-[32px] px-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleJumpToday}
                className="min-h-[32px] px-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => handleShiftWeek(1)}
                aria-label="Next week"
                className="min-h-[32px] px-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 leading-snug">
            Automatically snaps to {weekStart === 'monday' ? 'Monday' : 'Sunday'} and computes all 7 exact dates across month and year boundaries.
          </p>
        </div>

        {/* Week Start Segmented Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Week Start</span>
          <div
            role="group"
            aria-label="Week start day"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { value: 'monday', label: 'Monday' },
                { value: 'sunday', label: 'Sunday' },
              ] as const
            ).map((option) => {
              const isSelected = weekStart === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('weekStart', option.value)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Planner Layout */}
      <section aria-labelledby="section-layout" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            2. Planner Layout
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            3 formats
          </span>
        </div>

        <div role="radiogroup" aria-label="Planner layout" className="space-y-2">
          {LAYOUT_OPTIONS.map((option) => {
            const isSelected = layout === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('layout', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900 leading-snug">
                    {option.name}
                  </span>
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : null}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 leading-snug">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Sidebar Modules */}
      <section aria-labelledby="section-sidebar" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-sidebar" className="text-xs font-semibold text-slate-900">
            3. Sidebar Modules
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {activeModuleCount === 0
              ? 'Full-width grid'
              : `${activeModuleCount} of 4 active`}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {SIDEBAR_MODULE_OPTIONS.map((mod) => {
            const checked = sidebarModules[mod.key];
            return (
              <button
                key={mod.key}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleSidebarModule(mod.key)}
                className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  checked
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.05)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900 truncate">
                    {mod.label}
                  </span>
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-colors ${
                      checked
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                    aria-hidden="true"
                  >
                    {checked ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : null}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500 truncate">{mod.caption}</p>
              </button>
            );
          })}
        </div>

        {/* Optional Custom Habit Labels (visible when Habit Tracker is enabled) */}
        {sidebarModules.habitTracker ? (
          <div className="pt-2 space-y-2 border-t border-slate-100">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700">
                Habit Labels <span className="text-slate-400 font-normal">(optional)</span>
              </span>
              {hasAnyHabitText ? (
                <button
                  type="button"
                  onClick={clearHabitLabels}
                  className="text-[11px] font-medium text-slate-400 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
                >
                  Clear labels
                </button>
              ) : (
                <span className="text-[11px] text-slate-400">Blank prints write-in lines</span>
              )}
            </div>
            <div className="space-y-1.5">
              {habitLabels.map((label, idx) => (
                <input
                  key={idx}
                  type="text"
                  aria-label={`Habit ${idx + 1} label`}
                  value={label}
                  maxLength={28}
                  onChange={(e) => updateHabitLabel(idx, e.target.value)}
                  placeholder={`Habit ${idx + 1} (leave blank for write-in)`}
                  className="w-full min-h-[36px] px-3 py-1.5 text-base lg:text-xs text-slate-900 bg-slate-50/70 border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–32 lb (90–120 gsm) smooth planner paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Turn off &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so hourly rows, dot
          grids, and habit circles keep crisp, consistent spacing.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Binder-Friendly 36 pt Margins
          </strong>
          Every sheet preserves a 0.5 in (12.7 mm) safe margin on all four edges to prevent printer
          clipping and leave clean room for clipboards or hole-punching.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Pen &amp; Highlighter Ready
          </strong>
          Use 28–32 lb (105–120 gsm) bright paper if you time-block with gel pens or mildliners so
          ink never ghosts through the page.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Weekly Planner & ADHD Focus Sheet Maker"
      toolSubtitle="Auto-dated 7-day schedules, time-blocking & ADHD focus layouts"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PlannerCanvas
          title={title}
          week={week}
          layout={layout}
          sidebarModules={sidebarModules}
          habitLabels={habitLabels}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
