import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Download,
  Loader2,
  Lock,
  Plus,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { CrosswordCanvas, THEME_OPTIONS } from './components/CrosswordCanvas';
import {
  ANIMAL_PACKS,
  clonePackEntries,
  getAnimalPackById,
  type AnimalCategoryId,
  type AnimalWordEntry,
} from './data/animalPacks';
import {
  generateCrosswordLayout,
  normalizeCrosswordWord,
} from './utils/crosswordEngine';
import type {
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'animal-crossword-puzzle-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const MAX_ENTRIES = 12;
const MIN_ENTRIES = 2;

interface CrosswordFormState extends Record<string, unknown> {
  title: string;
  instructions: string;
  categoryId: AnimalCategoryId;
  entries: AnimalWordEntry[];
  layoutSeed: number;
  showClueIcons: boolean;
  showWordBank: boolean;
  showNameDate: boolean;
  includeAnswerKey: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const DEFAULT_PACK = ANIMAL_PACKS[0];

const DEFAULT_FORM_STATE: CrosswordFormState = {
  title: DEFAULT_PACK.defaultTitle,
  instructions: DEFAULT_PACK.defaultInstructions,
  categoryId: DEFAULT_PACK.id,
  entries: clonePackEntries(DEFAULT_PACK),
  layoutSeed: 0,
  showClueIcons: true,
  showWordBank: true,
  showNameDate: true,
  includeAnswerKey: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_CATEGORY_IDS = new Set<AnimalCategoryId>(
  ANIMAL_PACKS.map((pack) => pack.id)
);

function sanitizeEntries(
  raw: unknown,
  fallback: AnimalWordEntry[]
): AnimalWordEntry[] {
  if (!Array.isArray(raw)) {
    return fallback.map((item) => ({ ...item }));
  }

  const sanitized: AnimalWordEntry[] = [];
  for (let i = 0; i < raw.length && sanitized.length < MAX_ENTRIES; i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') {
      continue;
    }
    const obj = item as Record<string, unknown>;
    const id =
      typeof obj.id === 'string' && obj.id.trim().length > 0
        ? obj.id.slice(0, 40)
        : `entry-${i + 1}`;
    const word = typeof obj.word === 'string' ? obj.word.slice(0, 14) : '';
    const clue = typeof obj.clue === 'string' ? obj.clue.slice(0, 90) : '';
    sanitized.push({ id, word, clue });
  }

  return sanitized.length >= MIN_ENTRIES
    ? sanitized
    : fallback.map((item) => ({ ...item }));
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CrosswordFormState
): CrosswordFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 64) : defaults.title;
  const instructions =
    typeof raw.instructions === 'string'
      ? raw.instructions.slice(0, 100)
      : defaults.instructions;
  const categoryId: AnimalCategoryId =
    typeof raw.categoryId === 'string' &&
    VALID_CATEGORY_IDS.has(raw.categoryId as AnimalCategoryId)
      ? (raw.categoryId as AnimalCategoryId)
      : defaults.categoryId;
  const entries = sanitizeEntries(raw.entries, defaults.entries);
  const layoutSeed =
    typeof raw.layoutSeed === 'number' &&
    Number.isInteger(raw.layoutSeed) &&
    raw.layoutSeed >= 0 &&
    raw.layoutSeed <= 10000
      ? raw.layoutSeed
      : defaults.layoutSeed;
  const showClueIcons =
    typeof raw.showClueIcons === 'boolean'
      ? raw.showClueIcons
      : defaults.showClueIcons;
  const showWordBank =
    typeof raw.showWordBank === 'boolean'
      ? raw.showWordBank
      : defaults.showWordBank;
  const showNameDate =
    typeof raw.showNameDate === 'boolean'
      ? raw.showNameDate
      : defaults.showNameDate;
  const includeAnswerKey =
    typeof raw.includeAnswerKey === 'boolean'
      ? raw.includeAnswerKey
      : defaults.includeAnswerKey;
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
    instructions,
    categoryId,
    entries,
    layoutSeed,
    showClueIcons,
    showWordBank,
    showNameDate,
    includeAnswerKey,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    instructions,
    categoryId,
    entries,
    layoutSeed,
    showClueIcons,
    showWordBank,
    showNameDate,
    includeAnswerKey,
    paperSize,
    themeId,
  } = formState;

  const pageCount = includeAnswerKey ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof CrosswordFormState>(field: K, value: CrosswordFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const crosswordLayout = useMemo(
    () => generateCrosswordLayout(entries, layoutSeed),
    [entries, layoutSeed]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);
  const lastAddedInputRef = useRef<HTMLInputElement | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when pageCount toggles between 1 and 2 pages
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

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

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleSelectCategory = useCallback(
    (nextId: AnimalCategoryId) => {
      const pack = getAnimalPackById(nextId);
      setFormState((prev) => ({
        ...prev,
        categoryId: pack.id,
        title: pack.defaultTitle,
        instructions: pack.defaultInstructions,
        entries: clonePackEntries(pack),
        layoutSeed: 0,
      }));
    },
    [setFormState]
  );

  const handleShuffleLayout = useCallback(() => {
    setFormState((prev) => ({
      ...prev,
      layoutSeed: (prev.layoutSeed + 1) % 500,
    }));
  }, [setFormState]);

  const handleUpdateEntry = useCallback(
    (entryId: string, field: 'word' | 'clue', value: string) => {
      const clamped =
        field === 'word'
          ? value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14)
          : value.slice(0, 90);
      setFormState((prev) => ({
        ...prev,
        entries: prev.entries.map((item) =>
          item.id === entryId ? { ...item, [field]: clamped } : item
        ),
      }));
    },
    [setFormState]
  );

  const handleAddEntry = useCallback(() => {
    setFormState((prev) => {
      if (prev.entries.length >= MAX_ENTRIES) {
        return prev;
      }
      const nextId = `custom-${Date.now()}-${prev.entries.length + 1}`;
      return {
        ...prev,
        entries: [...prev.entries, { id: nextId, word: '', clue: '' }],
      };
    });
    window.requestAnimationFrame(() => {
      lastAddedInputRef.current?.focus();
    });
  }, [setFormState]);

  const handleRemoveEntry = useCallback(
    (entryId: string) => {
      setFormState((prev) => {
        if (prev.entries.length <= MIN_ENTRIES) {
          return prev;
        }
        return {
          ...prev,
          entries: prev.entries.filter((item) => item.id !== entryId),
        };
      });
    },
    [setFormState]
  );

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      entries: clonePackEntries(DEFAULT_PACK),
    });
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Safari & Wild animals, US Letter paper, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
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
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const optionItems: Array<{
    key: 'showClueIcons' | 'showWordBank' | 'showNameDate' | 'includeAnswerKey';
    label: string;
    detail: string;
    checked: boolean;
  }> = [
    {
      key: 'showClueIcons',
      label: 'Animal Clue Icons',
      detail: 'Vector icon beside each clue',
      checked: showClueIcons,
    },
    {
      key: 'showWordBank',
      label: 'Word Bank',
      detail: 'Alphabetized animal word list',
      checked: showWordBank,
    },
    {
      key: 'showNameDate',
      label: 'Name & Date Line',
      detail: 'Classroom header strip on Page 1',
      checked: showNameDate,
    },
    {
      key: 'includeAnswerKey',
      label: 'Answer Key Page',
      detail: 'Solved grid & numbered list on Page 2',
      checked: includeAnswerKey,
    },
  ];

  const controls = (
    <>
      {/* 1. Puzzle Header & Animal Pack */}
      <section aria-labelledby="section-pack" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-pack" className="text-xs font-semibold text-slate-900">
            1. Puzzle Header &amp; Animal Pack
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Animal Category Pack
          </span>
          <div
            role="group"
            aria-label="Animal category packs"
            className="grid grid-cols-2 gap-1.5"
          >
            {ANIMAL_PACKS.map((pack) => {
              const active = categoryId === pack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(pack.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {pack.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="puzzle-title" className="text-xs font-medium text-slate-700">
              Puzzle Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/64
            </span>
          </div>
          <input
            id="puzzle-title"
            type="text"
            value={title}
            maxLength={64}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Safari Animal Crossword"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="puzzle-instructions" className="text-xs font-medium text-slate-700">
              Instructions Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instructions.length}/100
            </span>
          </div>
          <input
            id="puzzle-instructions"
            type="text"
            value={instructions}
            maxLength={100}
            onChange={(e) => updateFormField('instructions', e.target.value)}
            placeholder="Use the animal clues below to fill in each word across and down."
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Animal Words & Clues */}
      <section aria-labelledby="section-words" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-words" className="text-xs font-semibold text-slate-900">
            2. Animal Words &amp; Clues
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
              {crosswordLayout.placedWords.length}/{entries.length} placed
            </span>
            <button
              type="button"
              onClick={handleShuffleLayout}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Shuffle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Shuffle Grid</span>
            </button>
          </div>
        </div>

        <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-0.5">
          {entries.map((entry, idx) => {
            const cleanWord = normalizeCrosswordWord(entry.word);
            const isLast = idx === entries.length - 1;
            return (
              <div
                key={entry.id}
                className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-tabular text-slate-400 w-4 shrink-0">
                    {idx + 1}.
                  </span>
                  <input
                    ref={isLast ? lastAddedInputRef : undefined}
                    type="text"
                    value={entry.word}
                    maxLength={14}
                    aria-label={`Animal word ${idx + 1}`}
                    onChange={(e) => handleUpdateEntry(entry.id, 'word', e.target.value)}
                    placeholder="ANIMAL"
                    className="flex-1 min-w-0 min-h-[34px] px-2.5 py-1 text-base lg:text-xs font-semibold uppercase tracking-wide text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 placeholder:font-normal placeholder:normal-case focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                  />
                  <span className="text-[11px] text-slate-400 font-mono font-tabular whitespace-nowrap">
                    {cleanWord.length}L
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveEntry(entry.id)}
                    disabled={entries.length <= MIN_ENTRIES}
                    aria-label={`Remove animal ${entry.word || idx + 1}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <input
                  type="text"
                  value={entry.clue}
                  maxLength={90}
                  aria-label={`Clue for animal ${idx + 1}`}
                  onChange={(e) => handleUpdateEntry(entry.id, 'clue', e.target.value)}
                  placeholder="Write a short kid-friendly clue..."
                  className="w-full min-h-[34px] px-2.5 py-1 text-base lg:text-xs text-slate-700 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleAddEntry}
            disabled={entries.length >= MAX_ENTRIES}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:border-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Add Animal</span>
          </button>
          <span className="text-[11px] text-slate-400 font-tabular whitespace-nowrap">
            {entries.length}/{MAX_ENTRIES} animals max
          </span>
        </div>

        {crosswordLayout.unplacedWords.length > 0 ? (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-[11px] text-amber-900">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">
              Could not interlock:{' '}
              <span className="font-semibold">
                {crosswordLayout.unplacedWords.join(', ')}
              </span>
              . Try clicking Shuffle Grid or choosing words with shared letters.
            </p>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Sheet Options */}
      <section aria-labelledby="section-options" className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-options" className="text-xs font-semibold text-slate-900">
            3. Sheet Options
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {pageCount} {pageCount === 1 ? 'page' : 'pages'}
          </span>
        </div>

        <div className="space-y-1.5">
          {optionItems.map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <span className="text-xs font-medium text-slate-900 block leading-snug">
                  {item.label}
                </span>
                <span className="text-[11px] text-slate-500 block leading-snug">
                  {item.detail}
                </span>
              </div>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => updateFormField(item.key, e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              />
            </label>
          ))}
        </div>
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
          Print &amp; Classroom Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–32 lb (90–120 gsm) bright white paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Choose &ldquo;Actual Size&rdquo; in your PDF viewer so crossword squares stay wide and
          comfortable for kids writing with pencils or crayons.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Print Puzzle &amp; Answer Key Separately
          </strong>
          When Answer Key is enabled, print Page 1 for students and keep Page 2 at your desk—or
          laminate Page 1 for reusable dry-erase practice.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Ink-Friendly Vector Outlines
          </strong>
          Every letter square and animal icon exports as crisp pure vector paths, staying sharp on
          both home inkjets and classroom photocopiers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Animal Crossword Puzzle Maker"
      toolSubtitle="Customize animal packs, words, clues, word bank & answer key"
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
        <CrosswordCanvas
          title={title}
          instructions={instructions}
          layout={crosswordLayout}
          paper={paper}
          themeId={themeId}
          showClueIcons={showClueIcons}
          showWordBank={showWordBank}
          showNameDate={showNameDate}
          includeAnswerKey={includeAnswerKey}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
