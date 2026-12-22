// Tunable game data shared by the simulation, the renderer and the menus.
export const VIEW = { w: 960, h: 540 };
export const START_LIVES = 3;
export const TWO_SLOTS = 2;

export const HEROES = {
  alan: {
    name: '알란', title: '신사', color: '#4fe3ff', hp: 3, speed: 3.8, jump: 12.4, rate: 0.82, jumps: 1,
    special: 'refactor', specialName: '리팩터', specialText: '적 탄환을 지우고 화면 전체를 공격',
    trait: '빠른 연사', bio: '개발자이자 스트리머. 콧수염이 멋지다.',
  },
  malena: {
    name: '말레나', title: '전압의 댄서', color: '#ff4fc3', hp: 2, speed: 4.7, jump: 11.8, rate: 1, jumps: 2,
    special: 'tango', specialName: '2X4', specialText: '온 세상이 느린 박자로 춤춘다',
    trait: '이단 점프', bio: '펑크 탱고 댄서. 박자를 놓치지 않는다.',
  },
  tano: {
    name: '엘 타노', title: '모루', color: '#ffd23f', hp: 5, speed: 3.5, jump: 12.4, rate: 1.1, jumps: 1, heavy: true, power: 1.25,
    special: 'parrilla', specialName: '파리야', specialText: '탄환을 튕겨내는 방패',
    trait: '강한 공격, 밀리지 않음', bio: '사이보그 그릴 장인. 고기는 딱 알맞게.',
  },
  facon: {
    name: '파콘', title: '가우초', color: '#ff8c32', hp: 3, speed: 4, jump: 13.6, rate: 1, jumps: 1, meter: 1.5,
    special: 'boleadoras', specialName: '볼레아도라', specialText: '적을 추적하는 볼레아도라 열 개',
    trait: '높은 점프, 빠른 필살기 충전', bio: '말을 길들였다. 이제는 우주선 차례다.',
  },
  mateo: {
    name: '마테오', title: '살아 움직이는 마테 잔', color: '#7dff5a', hp: 4, speed: 4.3, jump: 12.6, rate: 0.9, jumps: 2, secret: true,
    special: 'cebado', specialName: '제대로 우린 마테', specialText: '체력 회복 및 초고속 발사',
    trait: '이단 점프와 봄비야 빨대', bio: '마지막 마테. 아직 뜨겁다.',
  },
};

// rate: frames between shots. dmg: damage per projectile.
export const WEAPONS = {
  plasma: { name: '플라스마', letter: 'P', icon: 0, rate: 9, dmg: 1, speed: 13, life: 70, color: '#ffe66b' },
  spread: { name: '확산탄', letter: 'A', icon: 1, rate: 17, dmg: 0.8, speed: 11, life: 48, color: '#ff9d3b' },
  laser: { name: '레이저', letter: 'L', icon: 2, rate: 19, dmg: 2.6, speed: 21, life: 50, pierce: true, color: '#58f0ff' },
  flame: { name: '화염방사기', letter: 'F', icon: 3, rate: 4, dmg: 0.62, speed: 8.5, life: 25, pierce: true, color: '#ff5a2b' },
  rocket: { name: '로켓 발사기', letter: 'C', icon: 4, rate: 34, dmg: 4, speed: 5, life: 90, splash: 78, color: '#6dff6d' },
  homing: { name: '유도탄', letter: 'T', icon: 5, rate: 14, dmg: 1.05, speed: 9, life: 90, home: true, color: '#c77dff' },
};
export const MAX_WEAPON_LEVEL = 3;

// icon: cell of the pickups sheet.
export const PICKUPS = {
  ...Object.fromEntries(Object.entries(WEAPONS).map(([k, v]) => [k, { icon: v.icon, name: v.name, weapon: k }])),
  speed: { icon: 6, name: '속도 강화' },
  shield: { icon: 7, name: '보호막' },
  life: { icon: 8, name: '추가 목숨' },
  bomb: { icon: 9, name: '폭탄' },
  star: { icon: 10, name: '메달' },
  heart: { icon: 11, name: '체력 회복' },
  gold: { icon: 8, name: '황금 마테 잔' },
};

export const ENEMIES = {
  trooper: { hp: 2, w: 30, h: 66, score: 100 },
  sniper: { hp: 3, w: 28, h: 72, score: 200 },
  drone: { hp: 2, w: 40, h: 34, score: 150, fly: true },
  bat: { hp: 2, w: 44, h: 32, score: 150, fly: true },
  turret: { hp: 8, w: 50, h: 50, score: 300, fixed: true },
  shield: { hp: 6, w: 36, h: 72, score: 350 },
  buggy: { hp: 16, w: 120, h: 66, score: 600 },
  yeti: { hp: 9, w: 54, h: 76, score: 400 },
  worker: { hp: 6, w: 44, h: 74, score: 300 },
  mutant: { hp: 9, w: 52, h: 76, score: 400 },
  jelly: { hp: 5, w: 44, h: 50, score: 300, fly: true },
  elite: { hp: 9, w: 34, h: 74, score: 500, fly: true },
  mine: { hp: 1, w: 34, h: 28, score: 100 },
};

export const BOSSES = {
  b1: { name: '야과레테-테크', hp: 135, w: 170, h: 100 },
  b2: { name: '666번 버스', hp: 175, w: 210, h: 120 },
  b3: { name: '사악한 빛', hp: 170, w: 90, h: 150, fly: true },
  b4: { name: '불도저 하사', hp: 190, w: 190, h: 150 },
  b5: { name: '존다 돌풍', hp: 170, w: 90, h: 180 },
  b6: { name: '아콩카과의 설인', hp: 250, w: 130, h: 160 },
  b7: { name: '프레스 3000', hp: 270, w: 160, h: 190 },
  b8: { name: '과리초', hp: 210, w: 150, h: 130 },
  b9: { name: '메두사 여왕', hp: 200, w: 110, h: 150, fly: true },
  b10a: { name: 'YERMA-9000', hp: 150, w: 150, h: 170, fly: true, next: 'b10b' },
  b10b: { name: 'YERMA-9000: 폭주', hp: 160, w: 60, h: 130, next: 'b10c' },
  b10c: { name: 'YERMA-9000: 코어', hp: 220, w: 170, h: 170, fly: true },
  b11: { name: '최강의 초리판', hp: 230, w: 130, h: 140 },
};
