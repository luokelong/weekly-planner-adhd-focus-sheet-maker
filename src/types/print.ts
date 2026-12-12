export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId = 'ink-saver' | 'modern-boho' | 'editorial-serif' | 'nordic-slate';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type WeekStart = 'monday' | 'sunday';

export type PlannerLayoutId = 'classic' | 'hourly' | 'adhd';

export type SidebarModuleKey = 'habitTracker' | 'weeklyGoals' | 'hydration' | 'notes';

export type SidebarModulesState = Record<SidebarModuleKey, boolean>;

export interface PlannerDay {
  iso: string;
  year: number;
  month: number;
  day: number;
  dayOfWeek: number; // 0 = Sunday ... 6 = Saturday
  weekdayShort: string;
  weekdayLong: string;
  weekdayInitial: string;
  monthShort: string;
  monthLong: string;
  isWeekend: boolean;
  isMonthBoundary: boolean;
}

export interface PlannerWeekInfo {
  snappedStartIso: string;
  endIso: string;
  days: PlannerDay[];
  rangeLabel: string;
  monthYearLabel: string;
  weekNumber: number;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
}

export interface ExportPayload extends ExportMeta {
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
