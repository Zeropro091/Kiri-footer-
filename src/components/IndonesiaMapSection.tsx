import { useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import {
  ArchipelagoRegion,
  CommunityChapter,
  INDONESIA_CHAPTERS,
  REGION_OPTIONS,
  filterChaptersByRegion,
  formatMemberCount,
} from '../utils/community';

const INDONESIA_MAP_SRC = '/src/assets/images/indonesia_nature_city_map_1797658568312.jpg';

interface IndonesiaMapSectionProps {
  selectedChapter: CommunityChapter;
  onSelectChapter: (chapterId: string) => void;
  onJoinChapter: (chapterId: string) => void;
}

export function IndonesiaMapSection({
  selectedChapter,
  onSelectChapter,
  onJoinChapter,
}: IndonesiaMapSectionProps) {
  const [activeRegion, setActiveRegion] = useState<ArchipelagoRegion>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const visibleChapters = filterChaptersByRegion(INDONESIA_CHAPTERS, activeRegion);
  const visibleIds = new Set(visibleChapters.map((c) => c.id));

  function handleRegionChange(region: ArchipelagoRegion) {
    setActiveRegion(region);
    const matching = filterChaptersByRegion(INDONESIA_CHAPTERS, region);
    if (matching.length > 0 && !matching.some((c) => c.id === selectedChapter.id)) {
      onSelectChapter(matching[0].id);
    }
  }

  return (
    <section
      aria-labelledby="archipelago-map-heading"
      className="border-t border-[#D4DAC7] pt-12 pb-10 sm:pt-14 sm:pb-12"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="archipelago-map-heading"
            className="font-display text-2xl sm:text-3xl tracking-tight text-[#172D1F] [text-wrap:balance]"
          >
            Across the archipelago
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#4D5D4F]">
            From Sumatran rainforests to Jakarta civic streets and Papua reefs, select a pin to
            explore each circle where nature and city life meet.
          </p>
        </div>

        <div
          className="inline-flex w-fit items-center gap-1 bg-[#E7ECE1] p-1"
          role="group"
          aria-label="Filter Indonesia map chapters by region"
        >
          {REGION_OPTIONS.map((option) => {
            const isActive = activeRegion === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleRegionChange(option.id)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1C3525] ${
                  isActive
                    ? 'bg-[#1C3525] text-[#F4F2E8]'
                    : 'text-[#39503D] hover:bg-[#DCE4D5] hover:text-[#172D1F]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Illustrated Map of Indonesia */}
      <div className="relative mt-4 w-full select-none sm:mt-5">
        {imageError ? (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center border border-[#D2D8C5] bg-[#EAEFE4] px-6 text-center text-[#39503D]">
            <Compass className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-[#172D1F]">Map of Indonesia</p>
            <p className="mt-1 max-w-sm text-sm">
              Use the chapter index below to explore all eight nature and city circles.
            </p>
          </div>
        ) : (
          <div
            className="relative aspect-[1376/768] w-full overflow-hidden"
            data-testid="indonesia-map-surface"
          >
            <img
              src={INDONESIA_MAP_SRC}
              alt="Illustrated map of Indonesia in sage and forest green combining tropical rainforests, volcanoes, rice terraces, Sumatran tigers, Kalimantan canopy, Jakarta skyline, Balinese temples, a Phinisi sailboat, and Papua birds of paradise."
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-contain transition-opacity duration-300"
            />

            {/* Accessible interactive pins positioned across the archipelago */}
            {INDONESIA_CHAPTERS.map((chapter) => {
              const isSelected = selectedChapter.id === chapter.id;
              const isHovered = hoveredId === chapter.id;
              const isInRegion = visibleIds.has(chapter.id);
              const showLabel = isSelected || isHovered;
              const placement =
                chapter.tooltipPlacement ?? (chapter.pinX > 76 ? 'left' : 'right');
              const placementClass =
                placement === 'bottom'
                  ? 'top-full left-1/2 mt-1.5 -translate-x-1/2'
                  : placement === 'top'
                    ? 'bottom-full left-1/2 mb-1.5 -translate-x-1/2'
                    : placement === 'left'
                      ? 'right-full top-1/2 mr-1.5 -translate-y-1/2'
                      : 'left-full top-1/2 ml-1.5 -translate-y-1/2';

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  onMouseEnter={() => setHoveredId(chapter.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(chapter.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`Inspect ${chapter.city} circle in ${chapter.island}`}
                  aria-pressed={isSelected}
                  style={{ left: `${chapter.pinX}%`, top: `${chapter.pinY}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2 cursor-pointer transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] ${
                    isSelected ? 'z-30' : isHovered ? 'z-20' : 'z-10'
                  } ${isInRegion ? 'opacity-100' : 'opacity-30 hover:opacity-80'}`}
                >
                  <span
                    className={`flex items-center justify-center rounded-full border-2 border-[#F3EFE3] transition-transform duration-150 ${
                      isSelected
                        ? 'h-4 w-4 bg-[#1C3525] scale-110 ring-2 ring-[#4B684E]/45'
                        : 'h-3 w-3 bg-[#4B684E] group-hover:scale-125 group-hover:bg-[#1C3525]'
                    }`}
                  />

                  {showLabel && (
                    <span
                      className={`pointer-events-none absolute bg-[#1C3525] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F3EFE3] whitespace-nowrap shadow-sm ${placementClass}`}
                    >
                      {chapter.city}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick-select typographic index for effortless touch & keyboard browsing */}
      <nav
        aria-label="Community chapters across Indonesia"
        className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#4D5D4F]"
      >
        <span className="font-medium text-[#172D1F] shrink-0">Circles:</span>
        {visibleChapters.map((chapter, index) => {
          const isSelected = selectedChapter.id === chapter.id;
          return (
            <span key={chapter.id} className="inline-flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-[#B8C7B0]">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className={`transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] ${
                  isSelected
                    ? 'font-semibold text-[#172D1F] underline decoration-[#4B684E] underline-offset-4'
                    : 'hover:text-[#172D1F]'
                }`}
              >
                {chapter.city}
              </button>
            </span>
          );
        })}
      </nav>

      {/* Unboxed editorial spotlight for the selected circle */}
      <div
        className="mt-7 grid grid-cols-1 gap-6 border-t border-b border-[#D4DAC7] py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
        aria-live="polite"
        data-testid="selected-chapter-panel"
      >
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#4B684E]">
            <span>{selectedChapter.island}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#9CAE97]">
              ·
            </span>
            <span className="capitalize">{selectedChapter.region} Indonesia</span>
            <span aria-hidden="true" className="mx-1.5 text-[#9CAE97]">
              ·
            </span>
            <span className="tabular-nums">{selectedChapter.coordinates}</span>
          </p>
          <h3 className="mt-1.5 font-display text-2xl leading-tight text-[#172D1F]">
            {selectedChapter.city}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4D5D4F]">{selectedChapter.summary}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:gap-6">
          <div>
            <p className="text-xs font-medium text-[#5A6B5C]">Nature &amp; city pairing</p>
            <p className="mt-1 text-sm leading-snug text-[#172D1F]">
              {selectedChapter.natureMotif}
            </p>
            <p className="mt-0.5 text-xs text-[#4D5D4F]">{selectedChapter.cityFocus}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6B5C]">Next gathering</p>
            <p className="mt-1 text-sm leading-snug text-[#172D1F]">
              {selectedChapter.nextGathering}
            </p>
            <p className="mt-0.5 text-xs text-[#4D5D4F] tabular-nums">
              {selectedChapter.gatheringSchedule}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2.5 lg:col-span-3 lg:items-end lg:text-right">
          <div className="flex items-center gap-1.5 text-sm text-[#39503D]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4B684E]" aria-hidden="true" />
            <span className="tabular-nums font-medium text-[#172D1F]">
              {formatMemberCount(selectedChapter.members)}
            </span>
            <span>members</span>
          </div>

          <button
            type="button"
            onClick={() => onJoinChapter(selectedChapter.id)}
            className="inline-flex items-center gap-1.5 border border-[#1C3525] px-4 py-2 text-xs font-medium text-[#1C3525] transition-colors duration-150 hover:bg-[#1C3525] hover:text-[#F4F2E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Join {selectedChapter.city} circle</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
