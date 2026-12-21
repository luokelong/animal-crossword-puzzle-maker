import React from 'react';
import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';
import type { CrosswordLayout, PlacedCrosswordWord } from '../utils/crosswordEngine';
import { AnimalIcon } from './AnimalIcons';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white monochrome for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'safari-explorer',
    name: 'Safari Explorer',
    description: 'Warm savanna sand with acacia green & ochre accents',
    isPro: true,
    swatchClasses: ['bg-[#FBF7F0]', 'bg-[#2F5233]', 'bg-[#C88A2E]'],
  },
  {
    id: 'ocean-discovery',
    name: 'Ocean Discovery',
    description: 'Sea-mist tint with coastal teal & marine navy accents',
    isPro: true,
    swatchClasses: ['bg-[#F3FAFC]', 'bg-[#154360]', 'bg-[#1F8A9C]'],
  },
  {
    id: 'classic-academy',
    name: 'Classic Academy',
    description: 'Editorial navy double frame & gold serif typography',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
];

interface CrosswordPalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
  innerFrameStroke: string | null;
  headerBandFill: string | null;
  headerTitleFill: string;
  headerSubFill: string;
  accentColor: string;
  softSurfaceFill: string;
  ruleStroke: string;
  cellFill: string;
  answerCellFill: string;
  cellStroke: string;
  numberFill: string;
  letterFill: string;
  clueHeadingFill: string;
  clueTextFill: string;
  mutedTextFill: string;
  titleFont: string;
  bodyFont: string;
  gridFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, CrosswordPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#111111',
    frameWidth: 0.9,
    innerFrameStroke: null,
    headerBandFill: null,
    headerTitleFill: '#111111',
    headerSubFill: '#4B5563',
    accentColor: '#111111',
    softSurfaceFill: '#F8FAFC',
    ruleStroke: '#CBD5E1',
    cellFill: '#FFFFFF',
    answerCellFill: '#FFFFFF',
    cellStroke: '#111111',
    numberFill: '#334155',
    letterFill: '#111111',
    clueHeadingFill: '#111111',
    clueTextFill: '#1E293B',
    mutedTextFill: '#64748B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'safari-explorer': {
    pageFill: '#FBF7F0',
    frameStroke: '#2F5233',
    frameWidth: 1.25,
    innerFrameStroke: null,
    headerBandFill: '#2F5233',
    headerTitleFill: '#FBF7F0',
    headerSubFill: '#DFEAD8',
    accentColor: '#C88A2E',
    softSurfaceFill: '#F3EBDC',
    ruleStroke: '#D8C7A8',
    cellFill: '#FFFFFF',
    answerCellFill: '#F4F8F1',
    cellStroke: '#2F5233',
    numberFill: '#6B5839',
    letterFill: '#1F3A22',
    clueHeadingFill: '#2F5233',
    clueTextFill: '#3B3022',
    mutedTextFill: '#78664E',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'ocean-discovery': {
    pageFill: '#F3FAFC',
    frameStroke: '#154360',
    frameWidth: 1.25,
    innerFrameStroke: null,
    headerBandFill: '#154360',
    headerTitleFill: '#F3FAFC',
    headerSubFill: '#CDE7EF',
    accentColor: '#1F8A9C',
    softSurfaceFill: '#E5F4F8',
    ruleStroke: '#B7DAE4',
    cellFill: '#FFFFFF',
    answerCellFill: '#EBF7FA',
    cellStroke: '#154360',
    numberFill: '#1F6F82',
    letterFill: '#10354C',
    clueHeadingFill: '#154360',
    clueTextFill: '#1E3A4C',
    mutedTextFill: '#527387',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'classic-academy': {
    pageFill: '#FFFFFF',
    frameStroke: '#1B365D',
    frameWidth: 1.4,
    innerFrameStroke: '#A6864B',
    headerBandFill: null,
    headerTitleFill: '#1B365D',
    headerSubFill: '#4B5E7A',
    accentColor: '#A6864B',
    softSurfaceFill: '#F7F8FA',
    ruleStroke: '#CBD5E1',
    cellFill: '#FFFFFF',
    answerCellFill: '#F6F8FB',
    cellStroke: '#1B365D',
    numberFill: '#7A6234',
    letterFill: '#1B365D',
    clueHeadingFill: '#1B365D',
    clueTextFill: '#1E293B',
    mutedTextFill: '#64748B',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function wrapClueLines(
  text: string,
  maxCharsPerLine: number,
  maxLines = 2
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return [''];
  }

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
      continue;
    }
    if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }

  // Handle remaining words on final allowed line
  const consumedCount = lines.reduce(
    (sum, line) => sum + line.split(/\s+/).length,
    0
  );
  const restText = words.slice(consumedCount).join(' ');
  if (restText) {
    lines.push(
      restText.length <= maxCharsPerLine
        ? restText
        : `${restText.slice(0, Math.max(4, maxCharsPerLine - 1)).trimEnd()}…`
    );
  }

  return lines.slice(0, maxLines);
}

interface PreparedClue {
  entry: PlacedCrosswordWord;
  lines: string[];
  height: number;
}

export interface CrosswordCanvasProps {
  title: string;
  instructions: string;
  layout: CrosswordLayout;
  paper: PaperConfig;
  themeId: ThemeId;
  showClueIcons: boolean;
  showWordBank: boolean;
  showNameDate: boolean;
  includeAnswerKey: boolean;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function CrosswordCanvas({
  title,
  instructions,
  layout,
  paper,
  themeId,
  showClueIcons,
  showWordBank,
  showNameDate,
  includeAnswerKey,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CrosswordCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const padX = 20;
  const contentX = innerX + padX;
  const contentW = innerW - padX * 2;
  const centerX = widthPt / 2;
  const footerY = innerY + innerH - 14;

  const displayTitle = clampText(title || 'Animal Crossword Puzzle', 44);
  const displayInstructions = clampText(
    instructions || 'Use the animal clues below to fill in each word across and down.',
    78
  );
  const totalPages = includeAnswerKey ? 2 : 1;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // --- Compute Clue Layout Metrics for Page 1 ---
  const colGap = 18;
  const colW = (contentW - colGap) / 2;
  const maxCluesInColumn = Math.max(layout.across.length, layout.down.length, 1);
  const denseClues = maxCluesInColumn >= 6;
  const clueFontSize = denseClues ? 8.2 : 8.9;
  const clueLineHeight = denseClues ? 10.6 : 11.6;
  const iconSize = showClueIcons ? (denseClues ? 15 : 17) : 0;
  const iconGap = showClueIcons ? 6 : 0;
  const clueTextW = colW - iconSize - iconGap - 4;
  const avgCharW = clueFontSize * 0.52;
  const maxCharsPerLine = Math.max(24, Math.floor(clueTextW / avgCharW));
  const rowSpacing = denseClues ? 5.5 : 7;

  const prepareClues = (list: PlacedCrosswordWord[]): PreparedClue[] =>
    list.map((entry) => {
      const fullText = `${entry.number}. ${entry.clue} (${entry.word.length})`;
      const lines = wrapClueLines(fullText, maxCharsPerLine, 2);
      const textBlockH = lines.length * clueLineHeight;
      const height = Math.max(iconSize, textBlockH) + rowSpacing;
      return { entry, lines, height };
    });

  const acrossPrepared = prepareClues(layout.across);
  const downPrepared = prepareClues(layout.down);

  const acrossColH = acrossPrepared.reduce((sum, c) => sum + c.height, 0);
  const downColH = downPrepared.reduce((sum, c) => sum + c.height, 0);
  const cluesHeaderH = 18;
  const cluesBodyH = Math.max(acrossColH, downColH, 32);
  const cluesTotalH = cluesHeaderH + cluesBodyH;

  // --- Compute Word Bank Height ---
  const wordBankCount = layout.wordBank.length;
  const wordBankCols = wordBankCount <= 5 ? Math.max(1, wordBankCount) : Math.ceil(wordBankCount / 2);
  const wordBankRows = wordBankCount > 5 ? 2 : wordBankCount > 0 ? 1 : 0;
  const wordBankH =
    showWordBank && wordBankCount > 0
      ? 22 + wordBankRows * 14 + 8
      : 0;

  // --- Compute Header & Name/Date Heights ---
  const headerH = palette.headerBandFill ? 64 : themeId === 'classic-academy' ? 62 : 56;
  const nameDateH = showNameDate ? 24 : 0;

  const gridTopY = innerY + headerH + nameDateH + 10;
  const footerClearanceY = footerY - 14;
  const cluesTopY = footerClearanceY - cluesTotalH;
  const wordBankTopY = wordBankH > 0 ? cluesTopY - wordBankH - 10 : cluesTopY;
  const gridBottomY = wordBankTopY - 10;

  const availGridW = contentW - 8;
  const availGridH = Math.max(120, gridBottomY - gridTopY);

  const cellSize =
    layout.rows > 0 && layout.cols > 0
      ? Math.min(
          30,
          Math.max(13, Math.floor(Math.min(availGridW / layout.cols, availGridH / layout.rows)))
        )
      : 22;

  const gridDrawW = layout.cols * cellSize;
  const gridDrawH = layout.rows * cellSize;
  const gridStartX = centerX - gridDrawW / 2;
  const gridStartY = gridTopY + Math.max(0, (availGridH - gridDrawH) / 2);

  // --- Compute Answer Key Page Grid Metrics ---
  const ansHeaderH = palette.headerBandFill ? 58 : 54;
  const ansListRows = Math.max(layout.across.length, layout.down.length, 1);
  const ansListH = 22 + ansListRows * 13 + 8;
  const ansGridTopY = innerY + ansHeaderH + 14;
  const ansListTopY = footerClearanceY - ansListH;
  const ansAvailH = Math.max(160, ansListTopY - ansGridTopY - 12);
  const ansCellSize =
    layout.rows > 0 && layout.cols > 0
      ? Math.min(
          32,
          Math.max(14, Math.floor(Math.min(availGridW / layout.cols, ansAvailH / layout.rows)))
        )
      : 22;
  const ansGridDrawW = layout.cols * ansCellSize;
  const ansGridDrawH = layout.rows * ansCellSize;
  const ansGridStartX = centerX - ansGridDrawW / 2;
  const ansGridStartY = ansGridTopY + Math.max(0, (ansAvailH - ansGridDrawH) / 2);

  const renderPageFrame = (pageNumber: number) => (
    <>
      <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        fill="none"
        stroke={palette.frameStroke}
        strokeWidth={palette.frameWidth}
      />
      {palette.innerFrameStroke ? (
        <rect
          x={innerX + 4.5}
          y={innerY + 4.5}
          width={innerW - 9}
          height={innerH - 9}
          fill="none"
          stroke={palette.innerFrameStroke}
          strokeWidth={0.7}
        />
      ) : null}

      {/* Footer left summary */}
      <text
        x={contentX}
        y={footerY}
        fill={palette.mutedTextFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        dominantBaseline="alphabetic"
      >
        {pageNumber === 1
          ? `${layout.placedWords.length} Animals · ${layout.across.length} Across · ${layout.down.length} Down`
          : `Answer Key · ${paper.shortLabel}`}
      </text>

      {/* Conditional Free-Tier Watermark (Ink Saver Free only; never on Pro themes or Pro tier) */}
      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#94A3B8"
          fontFamily={palette.bodyFont}
          fontSize={7.8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      {/* Footer right page indicator */}
      <text
        x={contentX + contentW}
        y={footerY}
        fill={palette.clueHeadingFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {`Page ${pageNumber} of ${totalPages}`}
      </text>
    </>
  );

  const renderHeader = (isAnswerKey: boolean) => {
    const titleText = isAnswerKey ? `${displayTitle} — Answer Key` : displayTitle;
    const subText = isAnswerKey
      ? 'Completed solution grid and numbered animal answer reference.'
      : displayInstructions;
    const bandH = isAnswerKey ? ansHeaderH : headerH;

    if (palette.headerBandFill) {
      return (
        <g>
          <rect
            x={innerX}
            y={innerY}
            width={innerW}
            height={bandH}
            fill={palette.headerBandFill}
          />
          {/* Minimalist theme accent bar along bottom edge of header band */}
          <rect
            x={innerX}
            y={innerY + bandH - 3.5}
            width={innerW}
            height={3.5}
            fill={palette.accentColor}
          />
          {/* Subtle decorative paw or wave motif on top-right of header band */}
          {themeId === 'safari-explorer' ? (
            <g opacity={0.28}>
              <AnimalIcon
                word="paw"
                x={innerX + innerW - 44}
                y={innerY + 12}
                size={28}
                stroke="#FBF7F0"
                accent="#C88A2E"
                fill="none"
              />
            </g>
          ) : (
            <g opacity={0.35}>
              <path
                d={`M${innerX + innerW - 76} ${innerY + 26} Q${innerX + innerW - 64} ${innerY + 20} ${innerX + innerW - 52} ${innerY + 26} T${innerX + innerW - 28} ${innerY + 26}`}
                fill="none"
                stroke="#F3FAFC"
                strokeWidth={1.6}
                strokeLinecap="round"
              />
              <path
                d={`M${innerX + innerW - 68} ${innerY + 35} Q${innerX + innerW - 56} ${innerY + 29} ${innerX + innerW - 44} ${innerY + 35} T${innerX + innerW - 20} ${innerY + 35}`}
                fill="none"
                stroke="#F3FAFC"
                strokeWidth={1.4}
                strokeLinecap="round"
              />
            </g>
          )}
          <text
            x={contentX}
            y={innerY + (isAnswerKey ? 28 : 30)}
            fill={palette.headerTitleFill}
            fontFamily={palette.titleFont}
            fontSize={isAnswerKey ? 17 : 20}
            fontWeight={700}
            dominantBaseline="alphabetic"
          >
            {titleText}
          </text>
          <text
            x={contentX}
            y={innerY + (isAnswerKey ? 45 : 48)}
            fill={palette.headerSubFill}
            fontFamily={palette.bodyFont}
            fontSize={9.5}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {subText}
          </text>
        </g>
      );
    }

    if (themeId === 'classic-academy') {
      return (
        <g>
          <text
            x={centerX}
            y={innerY + 30}
            fill={palette.headerTitleFill}
            fontFamily={palette.titleFont}
            fontSize={isAnswerKey ? 18 : 21}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {titleText}
          </text>
          <text
            x={centerX}
            y={innerY + 47}
            fill={palette.headerSubFill}
            fontFamily={palette.bodyFont}
            fontSize={9.8}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {subText}
          </text>
          <line
            x1={contentX + 48}
            y1={innerY + bandH - 4}
            x2={contentX + contentW - 48}
            y2={innerY + bandH - 4}
            stroke={palette.accentColor}
            strokeWidth={0.9}
          />
        </g>
      );
    }

    // Ink Saver (Free) clean minimalist header
    return (
      <g>
        <text
          x={contentX}
          y={innerY + 28}
          fill={palette.headerTitleFill}
          fontFamily={palette.titleFont}
          fontSize={isAnswerKey ? 17.5 : 20}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {titleText}
        </text>
        <text
          x={contentX}
          y={innerY + 45}
          fill={palette.headerSubFill}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={400}
          dominantBaseline="alphabetic"
        >
          {subText}
        </text>
        <line
          x1={contentX}
          y1={innerY + bandH - 2}
          x2={contentX + contentW}
          y2={innerY + bandH - 2}
          stroke={palette.ruleStroke}
          strokeWidth={0.8}
        />
      </g>
    );
  };

  const renderCrosswordGrid = (
    startX: number,
    startY: number,
    size: number,
    showLetters: boolean
  ) => {
    if (layout.rows === 0 || layout.cols === 0) {
      return (
        <text
          x={centerX}
          y={startY + 60}
          fill={palette.mutedTextFill}
          fontFamily={palette.bodyFont}
          fontSize={11}
          textAnchor="middle"
        >
          Add at least two animal words with shared letters to generate your crossword grid.
        </text>
      );
    }

    const numFontSize = Math.max(5.5, Math.min(7.5, size * 0.27));
    const letterFontSize = Math.max(8, Math.min(16, size * 0.56));

    return (
      <g>
        {layout.grid.map((rowCells, r) =>
          rowCells.map((cell, c) => {
            if (!cell) {
              return null;
            }
            const x = startX + c * size;
            const y = startY + r * size;

            return (
              <g key={`cell-${r}-${c}`}>
                <rect
                  x={x}
                  y={y}
                  width={size}
                  height={size}
                  fill={showLetters ? palette.answerCellFill : palette.cellFill}
                  stroke={palette.cellStroke}
                  strokeWidth={1.1}
                />
                {cell.number !== null ? (
                  <text
                    x={x + Math.max(2, size * 0.11)}
                    y={y + numFontSize + Math.max(1.2, size * 0.06)}
                    fill={palette.numberFill}
                    fontFamily={palette.gridFont}
                    fontSize={numFontSize}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {cell.number}
                  </text>
                ) : null}
                {showLetters ? (
                  <text
                    x={x + size / 2}
                    y={y + size * 0.69}
                    fill={palette.letterFill}
                    fontFamily={palette.gridFont}
                    fontSize={letterFontSize}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {cell.letter}
                  </text>
                ) : null}
              </g>
            );
          })
        )}
      </g>
    );
  };

  const renderClueColumn = (
    heading: string,
    items: PreparedClue[],
    colX: number,
    topY: number
  ) => {
    let cursorY = topY + cluesHeaderH;

    return (
      <g>
        <text
          x={colX}
          y={topY + 10}
          fill={palette.clueHeadingFill}
          fontFamily={palette.titleFont}
          fontSize={10.2}
          fontWeight={700}
          letterSpacing={0.6}
          dominantBaseline="alphabetic"
        >
          {heading}
        </text>
        <line
          x1={colX}
          y1={topY + 14}
          x2={colX + colW}
          y2={topY + 14}
          stroke={palette.accentColor}
          strokeWidth={0.9}
        />

        {items.length === 0 ? (
          <text
            x={colX}
            y={cursorY + 12}
            fill={palette.mutedTextFill}
            fontFamily={palette.bodyFont}
            fontSize={8.5}
          >
            No clues in this direction
          </text>
        ) : (
          items.map((item) => {
            const rowTopY = cursorY + 3;
            cursorY += item.height;
            const textStartX = colX + iconSize + iconGap;

            return (
              <g key={`${heading}-${item.entry.id}`}>
                {showClueIcons ? (
                  <AnimalIcon
                    word={item.entry.word}
                    x={colX}
                    y={rowTopY - 1}
                    size={iconSize}
                    stroke={palette.cellStroke}
                    accent={palette.accentColor}
                    fill={palette.cellFill}
                  />
                ) : null}

                {item.lines.map((line, lineIdx) => (
                  <text
                    key={lineIdx}
                    x={textStartX}
                    y={rowTopY + 9.5 + lineIdx * clueLineHeight}
                    fill={palette.clueTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={clueFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })
        )}
      </g>
    );
  };

  return (
    <>
      {/* PAGE 1: Printable Crossword Puzzle Sheet */}
      <div
        key={`${paper.id}-puzzle`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(0, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - Puzzle Sheet`}
        >
          {renderPageFrame(1)}
          {renderHeader(false)}

          {/* Optional Student Name & Date Line */}
          {showNameDate ? (
            <g>
              <text
                x={contentX}
                y={innerY + headerH + 17}
                fill={palette.mutedTextFill}
                fontFamily={palette.bodyFont}
                fontSize={9}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                Name:
              </text>
              <line
                x1={contentX + 34}
                y1={innerY + headerH + 18}
                x2={contentX + contentW * 0.62}
                y2={innerY + headerH + 18}
                stroke={palette.ruleStroke}
                strokeWidth={0.85}
              />
              <text
                x={contentX + contentW * 0.67}
                y={innerY + headerH + 17}
                fill={palette.mutedTextFill}
                fontFamily={palette.bodyFont}
                fontSize={9}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                Date:
              </text>
              <line
                x1={contentX + contentW * 0.67 + 28}
                y1={innerY + headerH + 18}
                x2={contentX + contentW}
                y2={innerY + headerH + 18}
                stroke={palette.ruleStroke}
                strokeWidth={0.85}
              />
            </g>
          ) : null}

          {/* Main Interlocking Crossword Grid */}
          {renderCrosswordGrid(gridStartX, gridStartY, cellSize, false)}

          {/* Optional Kid-Friendly Word Bank */}
          {showWordBank && wordBankCount > 0 ? (
            <g>
              <rect
                x={contentX}
                y={wordBankTopY}
                width={contentW}
                height={wordBankH}
                rx={4}
                fill={palette.softSurfaceFill}
                stroke={palette.ruleStroke}
                strokeWidth={0.75}
              />
              <text
                x={contentX + 10}
                y={wordBankTopY + 13}
                fill={palette.clueHeadingFill}
                fontFamily={palette.titleFont}
                fontSize={8}
                fontWeight={700}
                letterSpacing={0.7}
                dominantBaseline="alphabetic"
              >
                WORD BANK
              </text>

              {layout.wordBank.map((word, idx) => {
                const rowIdx = Math.floor(idx / wordBankCols);
                const colIdx = idx % wordBankCols;
                const slotW = (contentW - 20) / wordBankCols;
                const wx = contentX + 10 + colIdx * slotW + slotW / 2;
                const wy = wordBankTopY + 27 + rowIdx * 14;

                return (
                  <text
                    key={`wb-${word}`}
                    x={wx}
                    y={wy}
                    fill={palette.clueTextFill}
                    fontFamily={palette.gridFont}
                    fontSize={8.8}
                    fontWeight={700}
                    letterSpacing={0.5}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {word}
                  </text>
                );
              })}
            </g>
          ) : null}

          {/* Two-Column Across & Down Clues */}
          {renderClueColumn('ACROSS', acrossPrepared, contentX, cluesTopY)}
          {renderClueColumn('DOWN', downPrepared, contentX + colW + colGap, cluesTopY)}
        </svg>
      </div>

      {/* PAGE 2: Optional Answer Key Sheet */}
      {includeAnswerKey ? (
        <div
          key={`${paper.id}-answer-key`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(1, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={`${displayTitle} - Answer Key`}
          >
            {renderPageFrame(2)}
            {renderHeader(true)}

            {/* Solved Crossword Grid */}
            {renderCrosswordGrid(ansGridStartX, ansGridStartY, ansCellSize, true)}

            {/* Compact Numbered Solution Reference */}
            <g>
              <text
                x={contentX}
                y={ansListTopY + 10}
                fill={palette.clueHeadingFill}
                fontFamily={palette.titleFont}
                fontSize={9.5}
                fontWeight={700}
                letterSpacing={0.6}
                dominantBaseline="alphabetic"
              >
                ACROSS ANSWERS
              </text>
              <line
                x1={contentX}
                y1={ansListTopY + 14}
                x2={contentX + colW}
                y2={ansListTopY + 14}
                stroke={palette.accentColor}
                strokeWidth={0.85}
              />
              {layout.across.map((item, idx) => (
                <text
                  key={`ans-a-${item.id}`}
                  x={contentX}
                  y={ansListTopY + 27 + idx * 13}
                  fill={palette.clueTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8.5}
                  dominantBaseline="alphabetic"
                >
                  {`${item.number}. ${item.word} (${item.word.length})`}
                </text>
              ))}

              <text
                x={contentX + colW + colGap}
                y={ansListTopY + 10}
                fill={palette.clueHeadingFill}
                fontFamily={palette.titleFont}
                fontSize={9.5}
                fontWeight={700}
                letterSpacing={0.6}
                dominantBaseline="alphabetic"
              >
                DOWN ANSWERS
              </text>
              <line
                x1={contentX + colW + colGap}
                y1={ansListTopY + 14}
                x2={contentX + contentW}
                y2={ansListTopY + 14}
                stroke={palette.accentColor}
                strokeWidth={0.85}
              />
              {layout.down.map((item, idx) => (
                <text
                  key={`ans-d-${item.id}`}
                  x={contentX + colW + colGap}
                  y={ansListTopY + 27 + idx * 13}
                  fill={palette.clueTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8.5}
                  dominantBaseline="alphabetic"
                >
                  {`${item.number}. ${item.word} (${item.word.length})`}
                </text>
              ))}
            </g>
          </svg>
        </div>
      ) : null}
    </>
  );
}
