import React from 'react';
import type {
  HostTier,
  PaperConfig,
  PlannerDay,
  PlannerLayoutId,
  PlannerWeekInfo,
  SidebarModuleKey,
  SidebarModulesState,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Swiss minimalist black & white with ultra-low ink usage',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#9CA3AF]'],
  },
  {
    id: 'modern-boho',
    name: 'Modern Boho',
    description: 'Warm sand paper with terracotta & sage flat header bars',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#7E9378]'],
  },
  {
    id: 'editorial-serif',
    name: 'Editorial Serif',
    description: 'Classic Times serif typography with refined hairline dividers',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1A222D]', 'bg-[#9A7B4F]'],
  },
  {
    id: 'nordic-slate',
    name: 'Nordic Slate',
    description: 'Calm cool-mist Scandinavian blocks designed for low-distraction focus',
    isPro: true,
    swatchClasses: ['bg-[#F7F9FB]', 'bg-[#253F5B]', 'bg-[#7A9BB8]'],
  },
];

interface ThemeVectorPalette {
  pageFill: string;
  primaryInk: string;
  secondaryInk: string;
  mutedInk: string;
  ruleStrong: string;
  accentRule: string;
  ruleSoft: string;
  ruleFaint: string;
  dotFill: string;
  weekendFill: string | null;
  topBarFill: string | null;
  topBarText: string;
  topBarSubtext: string;
  zoneBarFill: string | null;
  zoneBarText: string;
  zoneBarAltFill: string | null;
  zoneBarAltText: string;
  moduleHeaderFills: Record<SidebarModuleKey, { bg: string; text: string; sub: string } | null>;
  priorityBadgeFill: string;
  priorityBadgeStroke: string;
  priorityBadgeText: string;
  titleFont: string;
  headingFont: string;
  bodyFont: string;
  metaFont: string;
  isEditorial: boolean;
  isBoho: boolean;
  isNordic: boolean;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    primaryInk: '#111111',
    secondaryInk: '#4B5563',
    mutedInk: '#6B7280',
    ruleStrong: '#111111',
    accentRule: '#111111',
    ruleSoft: '#D1D5DB',
    ruleFaint: '#E5E7EB',
    dotFill: '#B8BDC7',
    weekendFill: null,
    topBarFill: null,
    topBarText: '#111111',
    topBarSubtext: '#4B5563',
    zoneBarFill: null,
    zoneBarText: '#111111',
    zoneBarAltFill: null,
    zoneBarAltText: '#111111',
    moduleHeaderFills: {
      habitTracker: null,
      weeklyGoals: null,
      hydration: null,
      notes: null,
    },
    priorityBadgeFill: '#FFFFFF',
    priorityBadgeStroke: '#111111',
    priorityBadgeText: '#111111',
    titleFont: '"Helvetica", Arial, sans-serif',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isEditorial: false,
    isBoho: false,
    isNordic: false,
  },
  'modern-boho': {
    pageFill: '#FAF5EE',
    primaryInk: '#3A2B24',
    secondaryInk: '#6E5648',
    mutedInk: '#8A7365',
    ruleStrong: '#C66B4E',
    accentRule: '#7E9378',
    ruleSoft: '#DDD0C0',
    ruleFaint: '#EAE0D4',
    dotFill: '#C7B8A6',
    weekendFill: '#F2E9DD',
    topBarFill: '#C66B4E',
    topBarText: '#FAF5EE',
    topBarSubtext: '#F5E4D9',
    zoneBarFill: '#7E9378',
    zoneBarText: '#FAF5EE',
    zoneBarAltFill: '#DFD1BE',
    zoneBarAltText: '#3A2B24',
    moduleHeaderFills: {
      habitTracker: { bg: '#7E9378', text: '#FAF5EE', sub: '#E7EFE5' },
      weeklyGoals: { bg: '#C66B4E', text: '#FAF5EE', sub: '#F5E4D9' },
      hydration: { bg: '#DFD1BE', text: '#3A2B24', sub: '#6E5648' },
      notes: { bg: '#9B8B7A', text: '#FAF5EE', sub: '#EFE7DE' },
    },
    priorityBadgeFill: '#C66B4E',
    priorityBadgeStroke: '#C66B4E',
    priorityBadgeText: '#FAF5EE',
    titleFont: '"Helvetica", Arial, sans-serif',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isEditorial: false,
    isBoho: true,
    isNordic: false,
  },
  'editorial-serif': {
    pageFill: '#FFFFFF',
    primaryInk: '#1A222D',
    secondaryInk: '#4A5564',
    mutedInk: '#727D8C',
    ruleStrong: '#1A222D',
    accentRule: '#9A7B4F',
    ruleSoft: '#D5DCE4',
    ruleFaint: '#E7EBF0',
    dotFill: '#BCC4CE',
    weekendFill: '#F7F8FA',
    topBarFill: null,
    topBarText: '#1A222D',
    topBarSubtext: '#4A5564',
    zoneBarFill: null,
    zoneBarText: '#1A222D',
    zoneBarAltFill: null,
    zoneBarAltText: '#1A222D',
    moduleHeaderFills: {
      habitTracker: null,
      weeklyGoals: null,
      hydration: null,
      notes: null,
    },
    priorityBadgeFill: '#1A222D',
    priorityBadgeStroke: '#1A222D',
    priorityBadgeText: '#FFFFFF',
    titleFont: '"Times", Georgia, serif',
    headingFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
    isEditorial: true,
    isBoho: false,
    isNordic: false,
  },
  'nordic-slate': {
    pageFill: '#F8FAFC',
    primaryInk: '#1D354E',
    secondaryInk: '#496480',
    mutedInk: '#6E859C',
    ruleStrong: '#253F5B',
    accentRule: '#6A8DAE',
    ruleSoft: '#CFDCE8',
    ruleFaint: '#E2EBF2',
    dotFill: '#AEBFD1',
    weekendFill: '#EEF3F8',
    topBarFill: '#E3ECF4',
    topBarText: '#1D354E',
    topBarSubtext: '#496480',
    zoneBarFill: '#E3ECF4',
    zoneBarText: '#1D354E',
    zoneBarAltFill: '#E1ECEA',
    zoneBarAltText: '#1D354E',
    moduleHeaderFills: {
      habitTracker: { bg: '#E3ECF4', text: '#1D354E', sub: '#496480' },
      weeklyGoals: { bg: '#E1ECEA', text: '#1D354E', sub: '#496480' },
      hydration: { bg: '#E6EEF5', text: '#1D354E', sub: '#496480' },
      notes: { bg: '#E9EEF3', text: '#1D354E', sub: '#496480' },
    },
    priorityBadgeFill: '#253F5B',
    priorityBadgeStroke: '#253F5B',
    priorityBadgeText: '#F8FAFC',
    titleFont: '"Helvetica", Arial, sans-serif',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    isEditorial: false,
    isBoho: false,
    isNordic: true,
  },
};

const SIDEBAR_MODULE_ORDER: SidebarModuleKey[] = [
  'habitTracker',
  'weeklyGoals',
  'hydration',
  'notes',
];

const SIDEBAR_MODULE_WEIGHTS: Record<SidebarModuleKey, number> = {
  habitTracker: 1.38,
  weeklyGoals: 1.05,
  hydration: 0.82,
  notes: 1.15,
};

const LAYOUT_SHORT_LABELS: Record<PlannerLayoutId, string> = {
  classic: 'Classic 7-Day',
  hourly: 'Hourly Time-Block (6 AM–10 PM)',
  adhd: 'ADHD Focus Sheet',
};

const HOURLY_SLOTS = Array.from({ length: 17 }, (_, i) => i + 6); // 6..22 (6 AM – 10 PM)

function formatHourLabel(hour24: number, compact: boolean): string {
  const isPm = hour24 >= 12;
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  if (compact) {
    return `${hour12}${isPm ? 'p' : 'a'}`;
  }
  return `${hour12} ${isPm ? 'PM' : 'AM'}`;
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function formatDayMonthCue(day: PlannerDay, index: number): string | null {
  if (!day.isMonthBoundary) {
    return null;
  }
  if (index > 0 && day.month === 1 && day.day === 1) {
    return `${day.monthShort.toUpperCase()} ${day.year}`;
  }
  return day.monthShort.toUpperCase();
}

interface ModuleBox {
  key: SidebarModuleKey;
  x: number;
  y: number;
  w: number;
  h: number;
}

function computeSidebarBoxes(
  activeKeys: SidebarModuleKey[],
  x: number,
  y: number,
  w: number,
  totalH: number,
  gap: number
): ModuleBox[] {
  if (activeKeys.length === 0) {
    return [];
  }

  const totalGap = Math.max(0, activeKeys.length - 1) * gap;
  const usableH = Math.max(60, totalH - totalGap);
  const weightSum = activeKeys.reduce((sum, key) => sum + SIDEBAR_MODULE_WEIGHTS[key], 0);

  let cursorY = y;
  return activeKeys.map((key, idx) => {
    const isLast = idx === activeKeys.length - 1;
    const allocatedH = isLast
      ? Math.max(40, y + totalH - cursorY)
      : (SIDEBAR_MODULE_WEIGHTS[key] / weightSum) * usableH;

    const box: ModuleBox = {
      key,
      x,
      y: cursorY,
      w,
      h: allocatedH,
    };
    cursorY += allocatedH + gap;
    return box;
  });
}

function renderSectionHeader(params: {
  x: number;
  y: number;
  w: number;
  title: string;
  subtitle?: string;
  palette: ThemeVectorPalette;
  barStyle?: { bg: string; text: string; sub: string } | null;
}): { element: React.ReactNode; contentY: number } {
  const { x, y, w, title, subtitle, palette, barStyle } = params;

  if (barStyle) {
    const barH = 19;
    return {
      contentY: y + barH + 6,
      element: (
        <g>
          <rect x={x} y={y} width={w} height={barH} rx={palette.isNordic ? 2 : 2.5} fill={barStyle.bg} />
          {palette.isNordic ? (
            <rect x={x} y={y} width={2.5} height={barH} rx={1} fill={palette.ruleStrong} />
          ) : null}
          <text
            x={x + (palette.isNordic ? 9 : 8)}
            y={y + 12.8}
            fill={barStyle.text}
            fontFamily={palette.headingFont}
            fontSize={8.2}
            fontWeight={700}
            letterSpacing={0.7}
            dominantBaseline="alphabetic"
          >
            {title.toUpperCase()}
          </text>
          {subtitle ? (
            <text
              x={x + w - 8}
              y={y + 12.5}
              fill={barStyle.sub}
              fontFamily={palette.bodyFont}
              fontSize={7.2}
              fontWeight={400}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {subtitle}
            </text>
          ) : null}
        </g>
      ),
    };
  }

  const headerH = palette.isEditorial ? 17 : 16;
  return {
    contentY: y + headerH + 6,
    element: (
      <g>
        <text
          x={x}
          y={y + 11}
          fill={palette.primaryInk}
          fontFamily={palette.headingFont}
          fontSize={palette.isEditorial ? 10 : 8.4}
          fontWeight={700}
          letterSpacing={palette.isEditorial ? 0.35 : 0.75}
          dominantBaseline="alphabetic"
        >
          {palette.isEditorial ? title : title.toUpperCase()}
        </text>
        {subtitle ? (
          <text
            x={x + w}
            y={y + 10.8}
            fill={palette.mutedInk}
            fontFamily={palette.bodyFont}
            fontSize={7.2}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {subtitle}
          </text>
        ) : null}
        <line
          x1={x}
          y1={y + headerH}
          x2={x + w}
          y2={y + headerH}
          stroke={palette.isEditorial ? palette.accentRule : palette.ruleStrong}
          strokeWidth={palette.isEditorial ? 0.85 : 0.9}
        />
      </g>
    ),
  };
}

export interface PlannerCanvasProps {
  title: string;
  week: PlannerWeekInfo;
  layout: PlannerLayoutId;
  sidebarModules: SidebarModulesState;
  habitLabels: string[];
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function PlannerCanvas({
  title,
  week,
  layout,
  sidebarModules,
  habitLabels,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PlannerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const displayTitle = clampText(title || 'Weekly Planner', 42);
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Vertical bands: Top header, Main/Sidebar body, Bottom footer
  const headerH = palette.isBoho || palette.isNordic ? 52 : palette.isEditorial ? 48 : 46;
  const bodyY = innerY + headerH + 12;
  const footerY = innerY + innerH - 3;
  const bodyBottomY = footerY - 13;
  const bodyH = bodyBottomY - bodyY;

  // Dynamic horizontal split: full-bleed grid when 0 sidebar modules active
  const activeSidebarKeys = SIDEBAR_MODULE_ORDER.filter((key) => sidebarModules[key]);
  const hasSidebar = activeSidebarKeys.length > 0;
  const gutter = hasSidebar ? (layout === 'hourly' ? 12 : 14) : 0;
  const sidebarRatio = layout === 'hourly' ? 0.255 : 0.305;
  const sidebarW = hasSidebar ? Math.round(innerW * sidebarRatio) : 0;
  const mainX = innerX;
  const mainW = innerW - sidebarW - gutter;
  const sidebarX = mainX + mainW + gutter;

  // Dynamic vertical distribution for enabled sidebar modules
  const sidebarBoxes = computeSidebarBoxes(
    activeSidebarKeys,
    sidebarX,
    bodyY,
    sidebarW,
    bodyH,
    12
  );

  // --- LAYOUT 1: CLASSIC 7-DAY ---
  const renderClassicMain = () => {
    const rowH = bodyH / 7;
    const isWide = !hasSidebar;
    const dateColW = isWide ? 64 : 54;
    const writeStartX = mainX + dateColW + 10;
    const writeTotalW = mainW - dateColW - 14;
    const splitColGap = 14;
    const tasksW = isWide ? Math.round((writeTotalW - splitColGap) * 0.54) : writeTotalW;
    const notesStartX = writeStartX + tasksW + splitColGap;
    const notesW = isWide ? writeTotalW - tasksW - splitColGap : 0;
    const lineCount = 4;

    return (
      <g>
        {/* Top subtle column guide rule */}
        <line
          x1={mainX}
          y1={bodyY}
          x2={mainX + mainW}
          y2={bodyY}
          stroke={palette.ruleStrong}
          strokeWidth={palette.isBoho ? 1.1 : 0.9}
        />

        {week.days.map((day, i) => {
          const rowY = bodyY + i * rowH;
          const monthCue = formatDayMonthCue(day, i);
          const padTop = 14;
          const padBottom = 10;
          const usableLineH = rowH - padTop - padBottom;
          const lineStep = usableLineH / lineCount;

          return (
            <g key={day.iso}>
              {/* Subtle weekend tint for Pro themes */}
              {day.isWeekend && palette.weekendFill ? (
                <rect
                  x={mainX}
                  y={rowY + 0.5}
                  width={mainW}
                  height={rowH - 1}
                  fill={palette.weekendFill}
                />
              ) : null}

              {/* Modern Boho subtle left day accent bar */}
              {palette.isBoho ? (
                <rect
                  x={mainX}
                  y={rowY + 7}
                  width={3}
                  height={rowH - 14}
                  rx={1.5}
                  fill={day.isWeekend ? '#7E9378' : '#C66B4E'}
                />
              ) : null}

              {/* Date Column */}
              <text
                x={mainX + (palette.isBoho ? 10 : 4)}
                y={rowY + 18}
                fill={palette.secondaryInk}
                fontFamily={palette.bodyFont}
                fontSize={7.5}
                fontWeight={700}
                letterSpacing={0.9}
                dominantBaseline="alphabetic"
              >
                {day.weekdayShort.toUpperCase()}
              </text>

              <text
                x={mainX + (palette.isBoho ? 10 : 4)}
                y={rowY + 42}
                fill={palette.primaryInk}
                fontFamily={palette.headingFont}
                fontSize={20}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {day.day}
              </text>

              {monthCue ? (
                <text
                  x={mainX + (palette.isBoho ? 10 : 4)}
                  y={rowY + 54}
                  fill={palette.isEditorial ? palette.accentRule : palette.mutedInk}
                  fontFamily={palette.metaFont}
                  fontSize={6.8}
                  fontWeight={700}
                  letterSpacing={0.4}
                  dominantBaseline="alphabetic"
                >
                  {monthCue}
                </text>
              ) : null}

              {/* Vertical hairline separating date column from writing rows */}
              <line
                x1={mainX + dateColW}
                y1={rowY + 8}
                x2={mainX + dateColW}
                y2={rowY + rowH - 8}
                stroke={palette.ruleSoft}
                strokeWidth={0.6}
              />

              {/* Subtle column micro-headers on first day when full-width */}
              {isWide && i === 0 ? (
                <g>
                  <text
                    x={writeStartX}
                    y={rowY + 10.5}
                    fill={palette.mutedInk}
                    fontFamily={palette.bodyFont}
                    fontSize={6.5}
                    fontWeight={700}
                    letterSpacing={0.7}
                    dominantBaseline="alphabetic"
                  >
                    TASKS &amp; FOCUS
                  </text>
                  <text
                    x={notesStartX}
                    y={rowY + 10.5}
                    fill={palette.mutedInk}
                    fontFamily={palette.bodyFont}
                    fontSize={6.5}
                    fontWeight={700}
                    letterSpacing={0.7}
                    dominantBaseline="alphabetic"
                  >
                    SCHEDULE &amp; NOTES
                  </text>
                </g>
              ) : null}

              {/* Writing lines (Tasks / Focus) */}
              {Array.from({ length: lineCount }, (_, lineIdx) => {
                const ly = rowY + padTop + (lineIdx + 1) * lineStep;
                const hasCheckbox = isWide ? lineIdx < 3 : lineIdx < 3;
                const boxSize = 6;
                const lineLeft = hasCheckbox ? writeStartX + boxSize + 5 : writeStartX;

                return (
                  <g key={lineIdx}>
                    {hasCheckbox ? (
                      <rect
                        x={writeStartX}
                        y={ly - boxSize - 0.5}
                        width={boxSize}
                        height={boxSize}
                        rx={1}
                        fill="none"
                        stroke={palette.mutedInk}
                        strokeWidth={0.65}
                      />
                    ) : null}
                    <line
                      x1={lineLeft}
                      y1={ly}
                      x2={writeStartX + tasksW}
                      y2={ly}
                      stroke={palette.ruleFaint}
                      strokeWidth={0.6}
                    />
                    {isWide ? (
                      <line
                        x1={notesStartX}
                        y1={ly}
                        x2={notesStartX + notesW}
                        y2={ly}
                        stroke={palette.ruleFaint}
                        strokeWidth={0.6}
                      />
                    ) : null}
                  </g>
                );
              })}

              {/* Vertical sub-divider when full-width */}
              {isWide ? (
                <line
                  x1={writeStartX + tasksW + splitColGap / 2}
                  y1={rowY + 10}
                  x2={writeStartX + tasksW + splitColGap / 2}
                  y2={rowY + rowH - 8}
                  stroke={palette.ruleFaint}
                  strokeWidth={0.55}
                />
              ) : null}

              {/* Horizontal separator below each day */}
              <line
                x1={mainX}
                y1={rowY + rowH}
                x2={mainX + mainW}
                y2={rowY + rowH}
                stroke={i === 6 ? palette.ruleStrong : palette.ruleSoft}
                strokeWidth={i === 6 ? 0.9 : 0.65}
              />
            </g>
          );
        })}
      </g>
    );
  };

  // --- LAYOUT 2: HOURLY TIME-BLOCK (6 AM – 10 PM) ---
  const renderHourlyMain = () => {
    const headerRowH = 30;
    const compactTime = hasSidebar;
    const timeAxisW = compactTime ? 28 : 38;
    const gridX = mainX + timeAxisW;
    const gridW = mainW - timeAxisW;
    const colW = gridW / 7;
    const gridY = bodyY + headerRowH;
    const gridH = bodyH - headerRowH;
    const hourH = gridH / HOURLY_SLOTS.length;

    return (
      <g>
        {/* Header Bar background for Modern Boho or Nordic Slate */}
        {palette.isBoho || palette.isNordic ? (
          <g>
            <rect
              x={mainX}
              y={bodyY}
              width={mainW}
              height={headerRowH}
              rx={palette.isNordic ? 2 : 2.5}
              fill={palette.zoneBarFill ?? '#7E9378'}
            />
            {palette.isNordic ? (
              <line
                x1={mainX}
                y1={gridY}
                x2={mainX + mainW}
                y2={gridY}
                stroke={palette.ruleStrong}
                strokeWidth={0.85}
              />
            ) : null}
          </g>
        ) : (
          <g>
            <line
              x1={mainX}
              y1={bodyY}
              x2={mainX + mainW}
              y2={bodyY}
              stroke={palette.ruleStrong}
              strokeWidth={0.9}
            />
            <line
              x1={mainX}
              y1={gridY}
              x2={mainX + mainW}
              y2={gridY}
              stroke={palette.isEditorial ? palette.accentRule : palette.ruleStrong}
              strokeWidth={0.9}
            />
          </g>
        )}

        {/* Time column caption */}
        <text
          x={mainX + timeAxisW - 5}
          y={bodyY + 18}
          fill={palette.isBoho ? '#E7EFE5' : palette.mutedInk}
          fontFamily={palette.bodyFont}
          fontSize={6.5}
          fontWeight={700}
          letterSpacing={0.5}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          TIME
        </text>

        {/* Day Column Headers & Weekend Backdrops */}
        {week.days.map((day, i) => {
          const colX = gridX + i * colW;
          const colCenterX = colX + colW / 2;
          const monthCue = formatDayMonthCue(day, i);

          return (
            <g key={day.iso}>
              {/* Subtle weekend column tint */}
              {day.isWeekend && palette.weekendFill ? (
                <rect
                  x={colX}
                  y={gridY}
                  width={colW}
                  height={gridH}
                  fill={palette.weekendFill}
                />
              ) : null}

              {/* Header Text */}
              <text
                x={colCenterX}
                y={bodyY + 11.5}
                fill={palette.isBoho ? '#E7EFE5' : palette.secondaryInk}
                fontFamily={palette.bodyFont}
                fontSize={7}
                fontWeight={700}
                letterSpacing={0.6}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {monthCue && colW >= 46
                  ? `${day.weekdayShort.toUpperCase()} · ${day.monthShort.toUpperCase()}`
                  : day.weekdayShort.toUpperCase()}
              </text>
              <text
                x={colCenterX}
                y={bodyY + 24.5}
                fill={palette.isBoho ? '#FAF5EE' : palette.primaryInk}
                fontFamily={palette.headingFont}
                fontSize={12}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {monthCue && colW < 46 ? `${day.monthShort} ${day.day}` : day.day}
              </text>

              {/* Vertical Column Hairline */}
              <line
                x1={colX}
                y1={palette.isBoho || palette.isNordic ? gridY : bodyY}
                x2={colX}
                y2={gridY + gridH}
                stroke={palette.ruleSoft}
                strokeWidth={0.55}
              />
            </g>
          );
        })}

        {/* Right outer grid hairline */}
        <line
          x1={gridX + gridW}
          y1={palette.isBoho || palette.isNordic ? gridY : bodyY}
          x2={gridX + gridW}
          y2={gridY + gridH}
          stroke={palette.ruleSoft}
          strokeWidth={0.55}
        />

        {/* 17 Hourly Rows (6 AM – 10 PM) + Half-Hour Midlines */}
        {HOURLY_SLOTS.map((hour24, idx) => {
          const rowY = gridY + idx * hourH;
          const halfY = rowY + hourH / 2;
          const isNoon = hour24 === 12;

          return (
            <g key={hour24}>
              {/* Hour tick label */}
              <text
                x={gridX - 5}
                y={rowY + 9.5}
                fill={isNoon ? palette.primaryInk : palette.secondaryInk}
                fontFamily={palette.metaFont}
                fontSize={compactTime ? 6.8 : 7.3}
                fontWeight={isNoon ? 700 : 400}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {formatHourLabel(hour24, compactTime)}
              </text>

              {/* Hour boundary rule */}
              {idx > 0 ? (
                <line
                  x1={gridX}
                  y1={rowY}
                  x2={gridX + gridW}
                  y2={rowY}
                  stroke={isNoon ? palette.ruleStrong : palette.ruleSoft}
                  strokeWidth={isNoon ? 0.85 : 0.55}
                />
              ) : null}

              {/* Subtle 30-minute dashed guide line */}
              <line
                x1={gridX}
                y1={halfY}
                x2={gridX + gridW}
                y2={halfY}
                stroke={palette.ruleFaint}
                strokeWidth={0.45}
                strokeDasharray="1.5,2.5"
              />
            </g>
          );
        })}

        {/* Bottom closure line */}
        <line
          x1={mainX}
          y1={gridY + gridH}
          x2={mainX + mainW}
          y2={gridY + gridH}
          stroke={palette.ruleStrong}
          strokeWidth={0.85}
        />
      </g>
    );
  };

  // --- LAYOUT 3: ADHD FOCUS (TOP 3 PRIORITIES + 7-DAY ANCHORS + BRAIN DUMP) ---
  const renderAdhdMain = () => {
    const zoneGap = 12;
    const prioritiesH = Math.round((bodyH - zoneGap * 2) * 0.275);
    const weekStripH = Math.round((bodyH - zoneGap * 2) * 0.375);
    const brainDumpH = bodyH - prioritiesH - weekStripH - zoneGap * 2;

    const prioritiesY = bodyY;
    const weekStripY = prioritiesY + prioritiesH + zoneGap;
    const brainDumpY = weekStripY + weekStripH + zoneGap;

    // Zone A: Top 3 Priorities
    const prioHeader = renderSectionHeader({
      x: mainX,
      y: prioritiesY,
      w: mainW,
      title: 'Top 3 Priorities',
      subtitle: 'Pick 3 non-negotiable wins for this week',
      palette,
      barStyle: palette.isBoho
        ? { bg: '#C66B4E', text: '#FAF5EE', sub: '#F5E4D9' }
        : palette.isNordic
          ? { bg: '#E3ECF4', text: '#1D354E', sub: '#496480' }
          : null,
    });
    const prioBodyH = prioritiesY + prioritiesH - prioHeader.contentY;
    const prioRowH = prioBodyH / 3;

    // Zone B: 7-Day Anchor Strip
    const stripHeader = renderSectionHeader({
      x: mainX,
      y: weekStripY,
      w: mainW,
      title: '7-Day Anchor Overview',
      subtitle: 'Appointments, routines & hard deadlines',
      palette,
      barStyle: palette.isBoho
        ? { bg: '#7E9378', text: '#FAF5EE', sub: '#E7EFE5' }
        : palette.isNordic
          ? { bg: '#E1ECEA', text: '#1D354E', sub: '#496480' }
          : null,
    });
    const stripBodyY = stripHeader.contentY;
    const stripBodyH = weekStripY + weekStripH - stripBodyY;
    const dayColW = mainW / 7;
    const dayHeadH = 24;
    const dayLinesAreaH = stripBodyH - dayHeadH - 4;
    const dayLineCount = Math.max(5, Math.min(9, Math.floor(dayLinesAreaH / 20)));
    const dayLineStep = dayLinesAreaH / dayLineCount;

    // Zone C: Brain Dump Dot Grid
    const dumpHeader = renderSectionHeader({
      x: mainX,
      y: brainDumpY,
      w: mainW,
      title: 'Brain Dump',
      subtitle: 'Park stray thoughts, reminders & ideas here',
      palette,
      barStyle: palette.isBoho
        ? { bg: '#DFD1BE', text: '#3A2B24', sub: '#6E5648' }
        : palette.isNordic
          ? { bg: '#E9EEF3', text: '#1D354E', sub: '#496480' }
          : null,
    });
    const dumpBodyY = dumpHeader.contentY;
    const dumpBodyH = brainDumpY + brainDumpH - dumpBodyY;
    const dotStep = 14;
    const dotPadX = 10;
    const dotPadY = 10;
    const dotCols = Math.max(2, Math.floor((mainW - dotPadX * 2) / dotStep) + 1);
    const dotRows = Math.max(2, Math.floor((dumpBodyH - dotPadY * 2) / dotStep) + 1);
    const actualGridW = (dotCols - 1) * dotStep;
    const actualGridH = (dotRows - 1) * dotStep;
    const dotStartX = mainX + (mainW - actualGridW) / 2;
    const dotStartY = dumpBodyY + (dumpBodyH - actualGridH) / 2;

    return (
      <g>
        {/* ZONE A: TOP 3 PRIORITIES */}
        {prioHeader.element}
        {[1, 2, 3].map((num, idx) => {
          const ry = prioHeader.contentY + idx * prioRowH;
          const badgeR = 8.5;
          const badgeCx = mainX + badgeR + 2;
          const badgeCy = ry + prioRowH * 0.42;
          const checkSize = 7.5;
          const checkX = badgeCx + badgeR + 8;
          const mainLineY = ry + prioRowH * 0.47;
          const subLineY = ry + prioRowH * 0.84;
          const lineStartX = checkX + checkSize + 7;

          return (
            <g key={num}>
              <circle
                cx={badgeCx}
                cy={badgeCy}
                r={badgeR}
                fill={palette.priorityBadgeFill}
                stroke={palette.priorityBadgeStroke}
                strokeWidth={1}
              />
              <text
                x={badgeCx}
                y={badgeCy + 3.2}
                fill={palette.priorityBadgeText}
                fontFamily={palette.headingFont}
                fontSize={9.5}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {num}
              </text>

              <rect
                x={checkX}
                y={mainLineY - checkSize - 0.5}
                width={checkSize}
                height={checkSize}
                rx={1.2}
                fill="none"
                stroke={palette.primaryInk}
                strokeWidth={0.8}
              />

              {/* Primary priority line */}
              <line
                x1={lineStartX}
                y1={mainLineY}
                x2={mainX + mainW}
                y2={mainLineY}
                stroke={palette.ruleSoft}
                strokeWidth={0.75}
              />

              {/* Micro-step initiation prompt */}
              <text
                x={checkX}
                y={subLineY - 1}
                fill={palette.mutedInk}
                fontFamily={palette.bodyFont}
                fontSize={6.8}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                First tiny step:
              </text>
              <line
                x1={checkX + 52}
                y1={subLineY}
                x2={mainX + mainW}
                y2={subLineY}
                stroke={palette.ruleFaint}
                strokeWidth={0.6}
                strokeDasharray="2,2"
              />
            </g>
          );
        })}

        {/* ZONE B: 7-DAY ANCHOR OVERVIEW */}
        {stripHeader.element}
        <g>
          {week.days.map((day, i) => {
            const colX = mainX + i * dayColW;
            const colCenterX = colX + dayColW / 2;
            const monthCue = formatDayMonthCue(day, i);

            return (
              <g key={day.iso}>
                {day.isWeekend && palette.weekendFill ? (
                  <rect
                    x={colX}
                    y={stripBodyY}
                    width={dayColW}
                    height={stripBodyH}
                    fill={palette.weekendFill}
                  />
                ) : null}

                <text
                  x={colCenterX}
                  y={stripBodyY + 9.5}
                  fill={palette.secondaryInk}
                  fontFamily={palette.bodyFont}
                  fontSize={6.8}
                  fontWeight={700}
                  letterSpacing={0.5}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {monthCue && dayColW >= 54
                    ? `${day.weekdayShort.toUpperCase()} · ${day.monthShort.toUpperCase()}`
                    : day.weekdayShort.toUpperCase()}
                </text>
                <text
                  x={colCenterX}
                  y={stripBodyY + 21}
                  fill={palette.primaryInk}
                  fontFamily={palette.headingFont}
                  fontSize={11}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {monthCue && dayColW < 54 ? `${day.monthShort} ${day.day}` : day.day}
                </text>

                {/* Subtle header underline inside day column */}
                <line
                  x1={colX + 3}
                  y1={stripBodyY + dayHeadH}
                  x2={colX + dayColW - 3}
                  y2={stripBodyY + dayHeadH}
                  stroke={palette.ruleSoft}
                  strokeWidth={0.65}
                />

                {/* Daily anchor writing lines */}
                {Array.from({ length: dayLineCount }, (_, lIdx) => {
                  const ly = stripBodyY + dayHeadH + (lIdx + 1) * dayLineStep;
                  return (
                    <line
                      key={lIdx}
                      x1={colX + 4}
                      y1={ly}
                      x2={colX + dayColW - 4}
                      y2={ly}
                      stroke={palette.ruleFaint}
                      strokeWidth={0.55}
                    />
                  );
                })}

                {/* Column divider */}
                {i > 0 ? (
                  <line
                    x1={colX}
                    y1={stripBodyY}
                    x2={colX}
                    y2={stripBodyY + stripBodyH}
                    stroke={palette.ruleSoft}
                    strokeWidth={0.55}
                  />
                ) : null}
              </g>
            );
          })}
          {/* Clean bottom closure line for 7-day strip */}
          <line
            x1={mainX}
            y1={stripBodyY + stripBodyH}
            x2={mainX + mainW}
            y2={stripBodyY + stripBodyH}
            stroke={palette.ruleSoft}
            strokeWidth={0.7}
          />
        </g>

        {/* ZONE C: BRAIN DUMP DOT GRID */}
        {dumpHeader.element}
        <g>
          <rect
            x={mainX}
            y={dumpBodyY}
            width={mainW}
            height={dumpBodyH}
            rx={palette.isBoho ? 3 : 0}
            fill="none"
            stroke={palette.ruleSoft}
            strokeWidth={0.65}
          />
          {Array.from({ length: dotRows }, (_, r) =>
            Array.from({ length: dotCols }, (_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={dotStartX + c * dotStep}
                cy={dotStartY + r * dotStep}
                r={0.7}
                fill={palette.dotFill}
              />
            ))
          )}
        </g>
      </g>
    );
  };

  // --- DYNAMIC SIDEBAR MODULES ---
  const renderSidebarModule = (box: ModuleBox) => {
    const { key, x, y, w, h } = box;
    const barStyle = palette.moduleHeaderFills[key];

    if (key === 'habitTracker') {
      const header = renderSectionHeader({
        x,
        y,
        w,
        title: 'Habit Tracker',
        palette,
        barStyle,
      });
      const contentY = header.contentY;
      const contentH = Math.max(40, y + h - contentY);

      const dayRowH = 12;
      const circleGridW = Math.min(w * 0.56, 86);
      const labelW = Math.max(36, w - circleGridW - 6);
      const circleStep = circleGridW / 7;
      const circleStartX = x + labelW + 6 + circleStep / 2;
      const circleR = Math.min(3.5, Math.max(2.6, circleStep * 0.31));

      const rowsAreaH = Math.max(40, contentH - dayRowH - 2);
      const rowCount = Math.max(5, Math.min(8, Math.floor(rowsAreaH / 26)));
      const rowH = rowsAreaH / rowCount;
      const maxLabelChars = Math.max(8, Math.floor(labelW / 4.8));

      return (
        <g key={key}>
          {header.element}

          {/* 7 Weekday initials synced to weekStart */}
          {week.days.map((day, dIdx) => (
            <text
              key={day.iso}
              x={circleStartX + dIdx * circleStep}
              y={contentY + 8}
              fill={palette.mutedInk}
              fontFamily={palette.bodyFont}
              fontSize={6.5}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {day.weekdayInitial}
            </text>
          ))}

          {/* Habit Rows */}
          {Array.from({ length: rowCount }, (_, rIdx) => {
            const ry = contentY + dayRowH + rIdx * rowH;
            const baselineY = ry + rowH * 0.68;
            const circleCy = baselineY - 2.6;
            const rawLabel = (habitLabels[rIdx] ?? '').trim();
            const displayLabel = rawLabel ? clampText(rawLabel, maxLabelChars) : '';

            return (
              <g key={rIdx}>
                {displayLabel ? (
                  <text
                    x={x}
                    y={baselineY - 0.5}
                    fill={palette.primaryInk}
                    fontFamily={palette.bodyFont}
                    fontSize={7.6}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {displayLabel}
                  </text>
                ) : null}
                <line
                  x1={x}
                  y1={baselineY + (displayLabel ? 2.5 : 0)}
                  x2={x + labelW}
                  y2={baselineY + (displayLabel ? 2.5 : 0)}
                  stroke={palette.ruleSoft}
                  strokeWidth={0.55}
                />
                {week.days.map((day, dIdx) => (
                  <circle
                    key={day.iso}
                    cx={circleStartX + dIdx * circleStep}
                    cy={circleCy}
                    r={circleR}
                    fill="none"
                    stroke={palette.secondaryInk}
                    strokeWidth={0.65}
                  />
                ))}
              </g>
            );
          })}
        </g>
      );
    }

    if (key === 'weeklyGoals') {
      const header = renderSectionHeader({
        x,
        y,
        w,
        title: 'Weekly Goals',
        palette,
        barStyle,
      });
      const contentY = header.contentY;
      const contentH = Math.max(36, y + h - contentY);
      const goalCount = Math.max(3, Math.min(20, Math.floor(contentH / 22)));
      const rowH = contentH / goalCount;
      const boxSize = 6.5;

      return (
        <g key={key}>
          {header.element}
          {Array.from({ length: goalCount }, (_, idx) => {
            const ly = contentY + (idx + 1) * rowH - 3;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={ly - boxSize - 0.5}
                  width={boxSize}
                  height={boxSize}
                  rx={1}
                  fill="none"
                  stroke={palette.secondaryInk}
                  strokeWidth={0.7}
                />
                <line
                  x1={x + boxSize + 6}
                  y1={ly}
                  x2={x + w}
                  y2={ly}
                  stroke={palette.ruleSoft}
                  strokeWidth={0.6}
                />
              </g>
            );
          })}
        </g>
      );
    }

    if (key === 'hydration') {
      const header = renderSectionHeader({
        x,
        y,
        w,
        title: 'Hydration',
        subtitle: '8 cups / day',
        palette,
        barStyle,
      });
      const contentY = header.contentY;
      const contentH = Math.max(56, y + h - contentY);
      const rowH = contentH / 7;
      const labelW = 24;
      const cups = 8;
      const cupsAreaW = Math.max(64, w - labelW - 4);
      const cupStep = cupsAreaW / cups;
      const cupStartX = x + labelW + 4 + cupStep / 2;
      const cupR = Math.min(4.2, Math.max(2.7, Math.min(cupStep * 0.34, rowH * 0.32)));

      return (
        <g key={key}>
          {header.element}
          {week.days.map((day, idx) => {
            const cy = contentY + (idx + 0.5) * rowH;
            return (
              <g key={day.iso}>
                <text
                  x={x}
                  y={cy + 2.6}
                  fill={palette.secondaryInk}
                  fontFamily={palette.bodyFont}
                  fontSize={7.2}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  {day.weekdayShort}
                </text>
                {Array.from({ length: cups }, (_, cupIdx) => (
                  <circle
                    key={cupIdx}
                    cx={cupStartX + cupIdx * cupStep}
                    cy={cy}
                    r={cupR}
                    fill="none"
                    stroke={palette.isBoho ? '#7E9378' : palette.secondaryInk}
                    strokeWidth={0.7}
                  />
                ))}
              </g>
            );
          })}
        </g>
      );
    }

    // Notes module
    const header = renderSectionHeader({
      x,
      y,
      w,
      title: 'Notes',
      palette,
      barStyle,
    });
    const contentY = header.contentY;
    const contentH = Math.max(36, y + h - contentY);
    const lineCount = Math.max(3, Math.min(28, Math.floor(contentH / 19)));
    const lineStep = contentH / lineCount;

    return (
      <g key={key}>
        {header.element}
        {Array.from({ length: lineCount }, (_, idx) => {
          const ly = contentY + (idx + 1) * lineStep - 2;
          return (
            <line
              key={idx}
              x1={x}
              y1={ly}
              x2={x + w}
              y2={ly}
              stroke={palette.ruleSoft}
              strokeWidth={0.6}
            />
          );
        })}
      </g>
    );
  };

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full max-w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} (${week.rangeLabel})`}
      >
        {/* Full-bleed flat paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* TOP HEADER ZONE */}
        {(palette.isBoho || palette.isNordic) && palette.topBarFill ? (
          <g>
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={headerH}
              rx={palette.isNordic ? 2 : 3}
              fill={palette.topBarFill}
            />
            {palette.isNordic ? (
              <rect
                x={innerX}
                y={innerY}
                width={4}
                height={headerH}
                rx={1.5}
                fill={palette.ruleStrong}
              />
            ) : null}
            <text
              x={innerX + (palette.isNordic ? 16 : 14)}
              y={innerY + 25}
              fill={palette.topBarText}
              fontFamily={palette.titleFont}
              fontSize={18.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={innerX + (palette.isNordic ? 16 : 14)}
              y={innerY + 41}
              fill={palette.topBarSubtext}
              fontFamily={palette.bodyFont}
              fontSize={9}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {week.monthYearLabel}
            </text>
            <text
              x={innerX + innerW - 14}
              y={innerY + 24}
              fill={palette.topBarText}
              fontFamily={palette.headingFont}
              fontSize={10.5}
              fontWeight={700}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {week.rangeLabel}
            </text>
            <text
              x={innerX + innerW - 14}
              y={innerY + 40}
              fill={palette.topBarSubtext}
              fontFamily={palette.metaFont}
              fontSize={8}
              fontWeight={400}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`WEEK ${String(week.weekNumber).padStart(2, '0')}`}
            </text>
          </g>
        ) : palette.isEditorial ? (
          <g>
            <text
              x={innerX}
              y={innerY + 23}
              fill={palette.primaryInk}
              fontFamily={palette.titleFont}
              fontSize={22}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={innerX}
              y={innerY + 38}
              fill={palette.mutedInk}
              fontFamily={palette.bodyFont}
              fontSize={8.2}
              fontWeight={400}
              letterSpacing={0.6}
              dominantBaseline="alphabetic"
            >
              {week.monthYearLabel.toUpperCase()}
            </text>
            <text
              x={innerX + innerW}
              y={innerY + 21}
              fill={palette.primaryInk}
              fontFamily={palette.titleFont}
              fontSize={12}
              fontWeight={700}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {week.rangeLabel}
            </text>
            <text
              x={innerX + innerW}
              y={innerY + 36}
              fill={palette.accentRule}
              fontFamily={palette.bodyFont}
              fontSize={7.8}
              fontWeight={700}
              letterSpacing={0.9}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`WEEK ${String(week.weekNumber).padStart(2, '0')}`}
            </text>
            {/* Editorial double hairline divider */}
            <line
              x1={innerX}
              y1={innerY + headerH - 3}
              x2={innerX + innerW}
              y2={innerY + headerH - 3}
              stroke={palette.ruleStrong}
              strokeWidth={1}
            />
            <line
              x1={innerX}
              y1={innerY + headerH}
              x2={innerX + innerW}
              y2={innerY + headerH}
              stroke={palette.accentRule}
              strokeWidth={0.55}
            />
          </g>
        ) : (
          /* Swiss Minimalist Ink Saver Header */
          <g>
            <text
              x={innerX}
              y={innerY + 21}
              fill={palette.primaryInk}
              fontFamily={palette.titleFont}
              fontSize={19.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {displayTitle}
            </text>
            <text
              x={innerX}
              y={innerY + 36}
              fill={palette.secondaryInk}
              fontFamily={palette.metaFont}
              fontSize={8.2}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {week.monthYearLabel}
            </text>
            <text
              x={innerX + innerW}
              y={innerY + 20}
              fill={palette.primaryInk}
              fontFamily={palette.titleFont}
              fontSize={10.5}
              fontWeight={700}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {week.rangeLabel}
            </text>
            <text
              x={innerX + innerW}
              y={innerY + 35}
              fill={palette.mutedInk}
              fontFamily={palette.metaFont}
              fontSize={8}
              fontWeight={400}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`WEEK ${String(week.weekNumber).padStart(2, '0')}`}
            </text>
            <line
              x1={innerX}
              y1={innerY + headerH}
              x2={innerX + innerW}
              y2={innerY + headerH}
              stroke={palette.ruleStrong}
              strokeWidth={1.2}
            />
          </g>
        )}

        {/* MAIN PLANNER ZONE */}
        {layout === 'classic'
          ? renderClassicMain()
          : layout === 'hourly'
            ? renderHourlyMain()
            : renderAdhdMain()}

        {/* OPTIONAL DYNAMIC SIDEBAR */}
        {hasSidebar ? (
          <g>
            {/* Clean vertical gutter rule separating main planner & sidebar */}
            {!palette.isBoho ? (
              <line
                x1={mainX + mainW + gutter / 2}
                y1={bodyY}
                x2={mainX + mainW + gutter / 2}
                y2={bodyY + bodyH}
                stroke={palette.ruleFaint}
                strokeWidth={0.6}
              />
            ) : null}
            {sidebarBoxes.map((box) => renderSidebarModule(box))}
          </g>
        ) : null}

        {/* FOOTER METADATA & CONDITIONAL FREE WATERMARK */}
        <text
          x={innerX}
          y={footerY}
          fill={palette.mutedInk}
          fontFamily={palette.metaFont}
          fontSize={7.4}
          dominantBaseline="alphabetic"
        >
          {LAYOUT_SHORT_LABELS[layout]}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#999999"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={innerX + innerW}
          y={footerY}
          fill={palette.mutedInk}
          fontFamily={palette.metaFont}
          fontSize={7.4}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {`${paper.shortLabel}  ·  ${week.rangeLabel}`}
        </text>
      </svg>
    </div>
  );
}
