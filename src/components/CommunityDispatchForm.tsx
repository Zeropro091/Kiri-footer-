import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  INDONESIA_CHAPTERS,
  MembershipRecord,
  findChapterById,
  validateCommunityEmail,
} from '../utils/community';

interface CommunityDispatchFormProps {
  selectedChapterId: string;
  onChapterChange: (chapterId: string) => void;
  membership: MembershipRecord | null;
  onJoin: (record: MembershipRecord) => void;
  onLeave: () => void;
  emailInputRef: React.RefObject<HTMLInputElement | null>;
}

export function CommunityDispatchForm({
  selectedChapterId,
  onChapterChange,
  membership,
  onJoin,
  onLeave,
  emailInputRef,
}: CommunityDispatchFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const joinedChapter = membership
    ? findChapterById(INDONESIA_CHAPTERS, membership.chapterId)
    : undefined;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateCommunityEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Please enter a valid email address.');
      emailInputRef.current?.focus();
      return;
    }
    setError(null);
    onJoin({
      email: result.normalized,
      chapterId: selectedChapterId,
      joinedAt: new Date().toISOString(),
    });
    setEmail('');
  }

  if (membership) {
    return (
      <div
        className="w-full max-w-md border border-[#C6D0BA] bg-[#FAF8F2] p-5"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1C3525] text-[#F4F2E8]"
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-lg leading-snug text-[#172D1F]">
              Welcome to the circle
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#4D5D4F]">
              We saved <span className="font-medium text-[#172D1F]">{membership.email}</span> for
              the{' '}
              <span className="font-medium text-[#172D1F]">
                {joinedChapter ? `${joinedChapter.city} circle` : 'archipelago dispatch'}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail(membership.email);
                onLeave();
              }}
              className="mt-3 text-xs font-medium text-[#3C5840] underline underline-offset-4 transition-colors hover:text-[#172D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap shrink-0"
            >
              Change email or chapter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md"
      aria-label="Join the community dispatch"
    >
      <p className="font-display text-lg leading-snug text-[#172D1F]">
        Monthly archipelago dispatch
      </p>
      <p className="mt-1 text-sm leading-relaxed text-[#4D5D4F]">
        Quiet notes on upcoming city walks, garden days, and coastal stewardship.
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1 min-w-0">
          <label htmlFor="community-email" className="sr-only">
            Email address
          </label>
          <input
            ref={emailInputRef}
            id="community-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            placeholder="you@example.com"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'community-email-error' : undefined}
            className={`w-full border bg-[#FAF8F2] px-4 py-2.5 text-sm text-[#172D1F] placeholder:text-[#6B7A6C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#1C3525] ${
              error ? 'border-[#8C3B2B]' : 'border-[#C4CEB8] hover:border-[#7A9478]'
            }`}
          />
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#1C3525] px-5 py-2.5 text-sm font-medium text-[#F4F2E8] transition-colors duration-150 hover:bg-[#14261A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] whitespace-nowrap cursor-pointer"
        >
          <span>Join community</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D5D4F]">
        <div className="flex items-center gap-2 min-w-0">
          <label htmlFor="community-chapter-select" className="shrink-0">
            Local circle:
          </label>
          <select
            id="community-chapter-select"
            value={selectedChapterId}
            onChange={(event) => onChapterChange(event.target.value)}
            className="border-b border-[#B8C7B0] bg-transparent pb-0.5 font-medium text-[#172D1F] transition-colors hover:border-[#4B684E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3525] cursor-pointer"
          >
            {INDONESIA_CHAPTERS.map((chapter) => (
              <option key={chapter.id} value={chapter.id} className="bg-[#FAF8F2] text-[#172D1F]">
                {chapter.city} ({chapter.island})
              </option>
            ))}
          </select>
        </div>
        <span className="whitespace-nowrap">No spam · Once a month</span>
      </div>

      {error && (
        <p
          id="community-email-error"
          role="alert"
          className="mt-2.5 text-xs font-medium text-[#8C3B2B]"
        >
          {error}
        </p>
      )}
    </form>
  );
}
