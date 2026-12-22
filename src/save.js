// Progress, ranking and achievements kept in this browser.
const KEY = 'mate-o-muerte';
const TOP = 10;

export const ACHIEVEMENTS = {
  first: ['첫 모금', '첫 보스 처치'],
  untouched: ['상처 하나 없이', '피해 없이 스테이지 클리어'],
  combo: ['불붙었다', '25콤보 달성'],
  arsenal: ['완전 무장', '무기 6종 모두 사용'],
  gold: ['반짝반짝', '황금 마테 잔 발견'],
  quincho: ['바비큐장 열쇠', '황금 마테 잔 5개 수집'],
  chori: ['치미추리 소스를 곁들여', '최강의 초리판 처치'],
  fast: ['쉬지 않고', '90초 안에 스테이지 클리어'],
  duo: ['함께 마시는 마테', '2인 협동으로 스테이지 클리어'],
  breaker: ['모조리 부숴라', '상자 60개 파괴'],
  konami: ['사촌이 알려 준 비밀', '↑ ↑ ↓ ↓ ← → ← → B A'],
  win: ['되찾은 마테', '예르마-9000 처치'],
};
export const GOLD_NEEDED = 5;

const defaults = () => ({ scores: [], reached: 0, gold: [], done: [], mateo: false, muted: false, music: 0.6, sfx: 0.8, crates: 0, weapons: [], seenStory: false });

export const save = defaults();
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { /* private mode or damaged data: start clean */ }

export function store() {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* storage unavailable: play without saving */ }
}

export const qualifies = score => score > 0 && (save.scores.length < TOP || score > save.scores.at(-1).score);

export function addScore(entry) {
  save.scores = [...save.scores, entry].sort((a, b) => b.score - a.score).slice(0, TOP);
  store();
  return save.scores.indexOf(entry);
}

/** Returns the achievement the first time it is earned. */
export function earn(id) {
  if (save.done.includes(id)) return null;
  save.done.push(id);
  store();
  return ACHIEVEMENTS[id];
}

export const secretOpen = () => save.gold.length >= GOLD_NEEDED;
