import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INDONESIA_CHAPTERS,
  filterChaptersByRegion,
  findChapterById,
  formatMemberCount,
  getTotalMembers,
  validateCommunityEmail,
} from './community';

test('filterChaptersByRegion returns all chapters when region is all', () => {
  const result = filterChaptersByRegion(INDONESIA_CHAPTERS, 'all');
  assert.equal(result.length, INDONESIA_CHAPTERS.length);
});

test('filterChaptersByRegion isolates west, central, and east chapters', () => {
  const west = filterChaptersByRegion(INDONESIA_CHAPTERS, 'west');
  const central = filterChaptersByRegion(INDONESIA_CHAPTERS, 'central');
  const east = filterChaptersByRegion(INDONESIA_CHAPTERS, 'east');

  assert.equal(west.length, 2);
  assert.equal(central.length, 4);
  assert.equal(east.length, 2);
  assert.equal(west.length + central.length + east.length, INDONESIA_CHAPTERS.length);
  assert.ok(west.every((c) => c.region === 'west'));
  assert.ok(east.every((c) => c.region === 'east'));
});

test('getTotalMembers sums every chapter count accurately', () => {
  assert.equal(getTotalMembers(INDONESIA_CHAPTERS), 4820);
  assert.equal(getTotalMembers([]), 0);
});

test('formatMemberCount adds thousands separators', () => {
  assert.equal(formatMemberCount(4820), '4,820');
  assert.equal(formatMemberCount(362), '362');
});

test('validateCommunityEmail rejects empty and malformed emails', () => {
  const empty = validateCommunityEmail('   ');
  assert.equal(empty.valid, false);
  assert.ok(empty.error);

  const malformed = validateCommunityEmail('not-an-email');
  assert.equal(malformed.valid, false);
  assert.ok(malformed.error);

  const missingTld = validateCommunityEmail('user@domain');
  assert.equal(missingTld.valid, false);
});

test('validateCommunityEmail trims, lowercases, and accepts valid emails', () => {
  const valid = validateCommunityEmail('  Rina@Nusantara.ID  ');
  assert.equal(valid.valid, true);
  assert.equal(valid.normalized, 'rina@nusantara.id');
  assert.equal(valid.error, undefined);
});

test('findChapterById resolves known chapters and returns undefined otherwise', () => {
  assert.equal(findChapterById(INDONESIA_CHAPTERS, 'jakarta')?.city, 'Jakarta');
  assert.equal(findChapterById(INDONESIA_CHAPTERS, 'bali')?.island, 'Bali');
  assert.equal(findChapterById(INDONESIA_CHAPTERS, 'unknown'), undefined);
});
