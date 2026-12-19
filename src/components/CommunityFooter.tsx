import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Globe, Mail, Share2 } from 'lucide-react';
import {
  DIRECTORY_LINKS,
  DirectoryEntry,
  INDONESIA_CHAPTERS,
  MembershipRecord,
  findChapterById,
  formatMemberCount,
  getTotalMembers,
} from '../utils/community';
import { CommunityDispatchForm } from './CommunityDispatchForm';
import { DirectoryModal } from './DirectoryModal';
import { IndonesiaMapSection } from './IndonesiaMapSection';

const HORIZON_SRC = '/src/assets/images/indonesia_horizon_silhouette_1797658569232.jpg';
const STORAGE_KEY = 'ruang_nusantara_membership_v1';

const LEGAL_ENTRIES: Record<string, DirectoryEntry> = {
  privacy: {
    id: 'privacy',
    label: 'Privacy',
    section: 'Community',
    summary: 'Your email stays solely with your chosen local circle.',
    detail:
      'In this demo footer, your dispatch signup is stored locally in your browser via localStorage. No tracking scripts, ad networks, or third-party data brokers are used.',
  },
  terms: {
    id: 'terms',
    label: 'Terms',
    section: 'Community',
    summary: 'Open, respectful participation across every gathering.',
    detail:
      'All community walks, workshops, and printed notes are shared for non-commercial civic learning. Local hosts may update meeting points during heavy rain.',
  },
  accessibility: {
    id: 'accessibility',
    label: 'Accessibility',
    section: 'Community',
    summary: 'Designed for keyboard, screen reader, and mobile comfort.',
    detail:
      'Every map pin, region filter, and directory item supports keyboard navigation, clear focus states, and accessible labels alongside step-free meeting notes for local walks.',
  },
};

const DIRECTORY_SECTIONS: Array<'Community' | 'Nature & Cities' | 'Connect'> = [
  'Community',
  'Nature & Cities',
  'Connect',
];

function loadSavedMembership(): MembershipRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MembershipRecord>;
    if (
      typeof parsed.email === 'string' &&
      typeof parsed.chapterId === 'string' &&
      typeof parsed.joinedAt === 'string'
    ) {
      return {
        email: parsed.email,
        chapterId: parsed.chapterId,
        joinedAt: parsed.joinedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function CommunityFooter() {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('jakarta');
  const [membership, setMembership] = useState<MembershipRecord | null>(null);
  const [activeEntry, setActiveEntry] = useState<DirectoryEntry | null>(null);
  const [horizonError, setHorizonError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const footerTopRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = loadSavedMembership();
    if (saved) {
      setMembership(saved);
      if (findChapterById(INDONESIA_CHAPTERS, saved.chapterId)) {
        setSelectedChapterId(saved.chapterId);
      }
    }
  }, []);

  const selectedChapter =
    findChapterById(INDONESIA_CHAPTERS, selectedChapterId) ?? INDONESIA_CHAPTERS[1];
  const totalMembers = getTotalMembers(INDONESIA_CHAPTERS);

  function handleJoin(record: MembershipRecord) {
    setMembership(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues in restricted browser contexts
    }
  }

  function handleLeave() {
    setMembership(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    window.requestAnimationFrame(() => {
      emailInputRef.current?.focus();
    });
  }

  function handleJoinFromMap(chapterId: string) {
    setSelectedChapterId(chapterId);
    if (membership) {
      const updated: MembershipRecord = {
        ...membership,
        chapterId,
      };
      handleJoin(updated);
      footerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    footerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 300);
  }

  function handleCopyEmail() {
    const address = 'hello@ruangnusantara.org';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(address).catch(() => undefined);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  }

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer
      ref={footerTopRef}
      className="w-full bg-[#F3EFE3] text-[#172D1F]"
      aria-label="Ruang Nusantara community footer"
    >
      {/* Top editorial border rule echoing botanical print framing */}
      <div className="h-1 w-full bg-[#1C3525]" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        {/* Band 1: Brand masthead & Community Dispatch signup */}
        <div className="flex flex-col gap-10 pt-14 pb-12 lg:flex-row lg:items-start lg:justify-between lg:pt-16 lg:pb-14">
          <div className="max-w-lg">
            <div className="flex items-center gap-3">
              <svg
                width="30"
                height="30"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="1" y="1" width="30" height="30" rx="15" stroke="#4B684E" strokeWidth="1.25" />
                <path
                  d="M7 20C10.5 14 14.5 11.5 19.5 11.5C22.2 11.5 24 12.6 25.5 14C22.5 17 18.8 20.5 12.5 20.5C10.5 20.5 8.6 20.3 7 20Z"
                  fill="#8FA68E"
                  fillOpacity="0.45"
                  stroke="#1C3525"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 19.5C13 18 17.5 16 22 13.5"
                  stroke="#1C3525"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <h1 className="font-display text-3xl sm:text-[2.125rem] leading-none tracking-tight text-[#172D1F]">
                Ruang Nusantara
              </h1>
            </div>

            <p className="mt-4 max-w-md font-display text-xl sm:text-2xl leading-snug text-[#27412F] [text-wrap:balance]">
              Where Indonesia’s living landscapes meet everyday city neighborhoods.
            </p>

            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4D5D4F]">
              <span className="tabular-nums">{INDONESIA_CHAPTERS.length} local circles</span>
              <span aria-hidden="true" className="text-[#A8B7A2]">
                ·
              </span>
              <span className="tabular-nums">{formatMemberCount(totalMembers)} members</span>
              <span aria-hidden="true" className="text-[#A8B7A2]">
                ·
              </span>
              <span>Volunteer-led since 2019</span>
            </p>
          </div>

          <div className="lg:pt-1">
            <CommunityDispatchForm
              selectedChapterId={selectedChapterId}
              onChapterChange={(id) => setSelectedChapterId(id)}
              membership={membership}
              onJoin={handleJoin}
              onLeave={handleLeave}
              emailInputRef={emailInputRef}
            />
          </div>
        </div>

        {/* Band 2: Interactive Map of Indonesia (Nature & Cities) */}
        <IndonesiaMapSection
          selectedChapter={selectedChapter}
          onSelectChapter={(id) => setSelectedChapterId(id)}
          onJoinChapter={handleJoinFromMap}
        />

        {/* Band 3: Quiet Editorial Directory Grid */}
        <div className="grid grid-cols-1 gap-10 pt-10 pb-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-6">
          {DIRECTORY_SECTIONS.map((sectionName) => {
            const links = DIRECTORY_LINKS.filter((item) => item.section === sectionName);
            return (
              <div key={sectionName} className="lg:col-span-3">
                <h2 className="text-sm font-semibold tracking-tight text-[#172D1F]">
                  {sectionName}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {links.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveEntry(item)}
                        className="text-left text-sm text-[#4D5D4F] transition-colors duration-150 hover:text-[#172D1F] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Grounded Contact & Social Anchor */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-tight text-[#172D1F]">Stewardship Desk</h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#4D5D4F]">
              Jl. Taman Suropati No. 14
              <br />
              Menteng, Central Jakarta
              <br />
              Indonesia
            </p>

            <div className="mt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1C3525] underline decoration-[#8FA68E] underline-offset-4 transition-colors hover:decoration-[#1C3525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copiedEmail ? 'Email copied to clipboard' : 'hello@ruangnusantara.org'}</span>
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4 text-xs text-[#4D5D4F]">
              <button
                type="button"
                onClick={() => setActiveEntry(DIRECTORY_LINKS[0])}
                aria-label="Explore local circles directory"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#172D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Circles</span>
              </button>
              <span aria-hidden="true" className="text-[#B8C7B0]">
                ·
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy community contact email to share"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#172D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Band 4: Seamless Panoramic Nature-to-City Horizon Silhouette */}
      <div className="relative w-full overflow-hidden bg-[#F3EFE3]">
        {horizonError ? (
          <div className="h-24 w-full bg-gradient-to-b from-[#F3EFE3] via-[#B8C7B0]/45 to-[#1B341F]" />
        ) : (
          <div className="relative -mt-4 h-[230px] w-full sm:-mt-8 sm:h-[340px] md:-mt-10 md:h-[420px] lg:-mt-16 lg:h-[500px]">
            <img
              src={HORIZON_SRC}
              alt="Panoramic silhouette blending Indonesian terraced rice fields, volcanic hills, palm trees, and a banyan canopy into traditional pitched roofs and the Jakarta skyline."
              referrerPolicy="no-referrer"
              onError={() => setHorizonError(true)}
              className="h-full w-full object-cover object-bottom"
            />
            {/* Soft top edge feather into #F3EFE3 sky */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F3EFE3] to-transparent"
            />
            {/* Gentle bottom seam blend directly into deep forest colophon strip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#1B341F] to-transparent"
            />
          </div>
        )}
      </div>

      {/* Band 5: Deep Forest Green Colophon Strip */}
      <div className="w-full bg-[#1B341F] text-[#EDEAE0]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#D6DCCE]">
            <span className="font-medium text-[#F4F2E8]">© 2026 Ruang Nusantara</span>
            <span aria-hidden="true" className="text-[#6F8871]">
              ·
            </span>
            <span>Rooted in nature, gathered in cities</span>
            <span aria-hidden="true" className="text-[#6F8871]">
              ·
            </span>
            <span className="tabular-nums">6.2088° S, 106.8456° E</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D6DCCE]">
            <button
              type="button"
              onClick={() => setActiveEntry(LEGAL_ENTRIES.privacy)}
              className="transition-colors hover:text-[#F4F2E8] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F2E8]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setActiveEntry(LEGAL_ENTRIES.terms)}
              className="transition-colors hover:text-[#F4F2E8] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F2E8]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setActiveEntry(LEGAL_ENTRIES.accessibility)}
              className="transition-colors hover:text-[#F4F2E8] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F2E8]"
            >
              Accessibility
            </button>
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 border border-[#4B684E] px-3 py-1.5 font-medium text-[#F4F2E8] transition-colors hover:border-[#B8C7B0] hover:bg-[#244430] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F2E8]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <DirectoryModal entry={activeEntry} onClose={() => setActiveEntry(null)} />
    </footer>
  );
}
