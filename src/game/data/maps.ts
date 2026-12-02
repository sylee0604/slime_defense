import type { WaveSet } from './waves';

export type Theme = 'meadow' | 'desert' | 'snow' | 'volcano' | 'swamp' | 'ruins' | 'crystal' | 'castle' | 'beach' | 'graveyard' | 'sky' | 'factory' | 'void';

export interface MapDef {
  id: string;
  name: string;
  difficulty: string;
  tier: number; // 0 쉬움 ~ 6 극한
  desc: string;
  theme: Theme;
  lives: number;
  money: number;
  waves: number;
  waveSet: WaveSet; // 적이 강해지는 패턴
  hpMul: number; // 체력이 여러 칸인 적(바위·갑옷·보스)의 체력 배수
  speedMul: number;
  crowd: number; // 일반 슬라임 수 배수
  bountyMul?: number; // 처치 수입 배수 (기본 1)
  paths: [number, number][][]; // XZ 웨이포인트, 여러 갈래 가능
  ponds: { x: number; z: number; r: number }[]; // 배치 불가 장애물(물·용암·유적 등)
  propCount: number;
  seed: number;
}

// 맵 영역: x -20..20, z -12.5..12.5
export const MAPS: MapDef[] = [
  {
    id: 'meadow', name: '초록 들판', difficulty: '쉬움', tier: 0, theme: 'meadow',
    desc: '길고 구불구불한 시골길. 처음 하기 좋은 맵',
    lives: 150, money: 650, waves: 30, waveSet: 'classic', hpMul: 1, speedMul: 1, crowd: 1,
    paths: [[[-22, -8], [-12, -8], [-12, 6], [-4, 6], [-4, -9], [5, -9], [5, 8], [13, 8], [13, -4], [22, -4]]],
    ponds: [{ x: 16.5, z: 4, r: 1.8 }],
    propCount: 26, seed: 11,
  },
  {
    id: 'desert', name: '모래 협곡', difficulty: '쉬움', tier: 0, theme: 'desert',
    desc: '오아시스를 끼고 도는 협곡. 배치 공간이 좁다',
    lives: 100, money: 650, waves: 30, waveSet: 'classic', hpMul: 1.1, speedMul: 1.05, crowd: 1.15,
    paths: [[[-22, 0], [-13, 0], [-13, -9], [-3, -9], [-3, 8], [7, 8], [7, -6], [14, -6], [14, 14]]],
    ponds: [{ x: 2, z: -1.5, r: 2.4 }, { x: -17, z: 7.5, r: 1.6 }],
    propCount: 30, seed: 27,
  },
  {
    id: 'snow', name: '눈꽃 마을', difficulty: '보통', tier: 1, theme: 'snow',
    desc: '짧은 길, 한가운데 얼어붙은 호수',
    lives: 80, money: 650, waves: 30, waveSet: 'classic', hpMul: 1.3, speedMul: 1.1, crowd: 1.3,
    paths: [[[-22, 6], [-8, 6], [-8, -6], [8, -6], [8, 6], [22, 6]]],
    ponds: [{ x: 0, z: 0.5, r: 3.0 }],
    propCount: 30, seed: 53,
  },
  {
    id: 'volcano', name: '용암 화산', difficulty: '어려움', tier: 2, theme: 'volcano',
    desc: '용암 웅덩이가 명당을 막는다. 짧은 길에 적이 많고 빠르다',
    lives: 70, money: 650, waves: 40, waveSet: 'classic', hpMul: 1.35, speedMul: 1.15, crowd: 1.3,
    paths: [[[-22, -9], [-8, -9], [-8, 7], [8, 7], [8, -9], [22, -9]]],
    ponds: [{ x: 0, z: -2, r: 2.6 }, { x: 0, z: -10, r: 1.6 }, { x: -15, z: 1, r: 2.1 }, { x: 15, z: 0, r: 2.1 }, { x: -13, z: 10.5, r: 1.6 }],
    propCount: 26, seed: 71,
  },
  {
    id: 'swamp', name: '갈림길 늪', difficulty: '매우 어려움', tier: 3, theme: 'swamp',
    desc: '두 갈래 길이 중간에서 합쳐진다. 양쪽을 모두 지켜야 한다',
    lives: 60, money: 700, waves: 40, waveSet: 'classic', hpMul: 1.35, speedMul: 1.12, crowd: 1.25,
    paths: [
      [[-22, -8], [-8, -8], [-8, 1], [6, 1], [6, -7], [22, -7]],
      [[-16, 14], [-16, 6], [0, 6], [0, 1], [6, 1], [6, -7], [22, -7]],
    ],
    ponds: [{ x: 12, z: 4.5, r: 2.3 }, { x: -13.5, z: -2.5, r: 1.8 }, { x: 0, z: -4.5, r: 2.0 }],
    propCount: 30, seed: 89,
  },
  {
    id: 'ruins', name: '정글 유적', difficulty: '매우 어려움', tier: 3, theme: 'ruins',
    desc: '무너진 석상들 사이로 짧게 꺾이는 길. 적이 빠르다',
    lives: 50, money: 700, waves: 40, waveSet: 'classic', hpMul: 1.35, speedMul: 1.2, crowd: 1.1,
    paths: [[[-10, -14], [-10, 6], [0, 6], [0, -6], [10, -6], [10, 14]]],
    ponds: [{ x: 5, z: 0, r: 2.0 }, { x: -5, z: 0, r: 2.0 }, { x: -15.5, z: -5, r: 2.0 }, { x: 15.5, z: 5, r: 2.0 }],
    propCount: 30, seed: 97,
  },
  {
    id: 'crystal', name: '수정 동굴', difficulty: '지옥', tier: 4, theme: 'crystal',
    desc: '서로 교차하는 두 길, 각자 다른 출구로 빠져나간다',
    lives: 50, money: 900, waves: 40, waveSet: 'classic', hpMul: 1.3, speedMul: 1.12, crowd: 1,
    paths: [
      [[-22, -9], [-4, -9], [-4, 9], [22, 9]],
      [[-22, 4], [9, 4], [9, -9], [22, -9]],
    ],
    ponds: [{ x: 3, z: -3, r: 2.2 }, { x: -13, z: -2.5, r: 2.0 }, { x: 15.5, z: 0, r: 2.0 }],
    propCount: 26, seed: 113,
  },
  {
    id: 'castle', name: '마왕성', difficulty: '지옥', tier: 4, theme: 'castle',
    desc: '위아래에서 몰려와 성문 앞에서 합류. 길이 아주 짧다',
    lives: 40, money: 950, waves: 40, waveSet: 'classic', hpMul: 1.4, speedMul: 1.15, crowd: 1,
    paths: [
      [[-12, -14], [-12, -6], [4, -6], [4, 0], [15, 0]],
      [[-12, 14], [-12, 6], [4, 6], [4, 0], [15, 0]],
    ],
    ponds: [{ x: -4, z: 0, r: 2.6 }, { x: -18, z: 0, r: 1.8 }],
    propCount: 26, seed: 131,
  },
  {
    id: 'graveyard', name: '유령 묘지', difficulty: '매우 어려움', tier: 3, theme: 'graveyard', waveSet: 'chaos',
    desc: '혼돈의 면역: 웨이브마다 통하지 않는 공격이 바뀐다. 두 갈래 길',
    lives: 50, money: 900, waves: 40, hpMul: 1.8, speedMul: 1.1, crowd: 1,
    paths: [
      [[-22, -7], [-10, -7], [-10, 0], [2, 0], [2, -9], [22, -9]],
      [[-22, 8], [-3, 8], [-3, 0], [2, 0], [2, -9], [22, -9]],
    ],
    ponds: [{ x: 10, z: -3, r: 2.0 }, { x: -16, z: 0.5, r: 1.8 }, { x: 10, z: 7, r: 2.2 }],
    propCount: 30, seed: 167,
  },
  {
    id: 'beach', name: '해적 해안', difficulty: '지옥', tier: 4, theme: 'beach', waveSet: 'rush',
    desc: '물량 러시: 빠른 적이 수백 마리씩 쏟아지고, 처치 수입이 적다',
    lives: 60, money: 900, waves: 40, hpMul: 1.8, speedMul: 1.15, crowd: 1.1, bountyMul: 0.9,
    paths: [[[-22, 10], [-14, 10], [-14, -8], [-4, -8], [-4, 4], [6, 4], [6, -8], [16, -8], [16, 14]]],
    ponds: [{ x: -9, z: -1.5, r: 2.0 }, { x: 11, z: -1.5, r: 2.0 }, { x: 1, z: 9.5, r: 2.2 }],
    propCount: 28, seed: 151,
  },
  {
    id: 'sky', name: '공중 정원', difficulty: '지옥', tier: 4, theme: 'sky', waveSet: 'boss',
    desc: '보스 러시: 12웨이브부터 보스가 자주 오고, 후반 보스 체력이 2배가 넘는다',
    lives: 50, money: 800, waves: 40, hpMul: 2.2, speedMul: 1.1, crowd: 1,
    paths: [[[-22, 0], [-14, 0], [-14, -9], [14, -9], [14, 9], [-6, 9], [-6, 3], [22, 3]]],
    ponds: [{ x: 0, z: -3, r: 2.6 }, { x: -17, z: 7, r: 2.0 }, { x: 18, z: -4, r: 1.6 }],
    propCount: 24, seed: 181,
  },
  {
    id: 'factory', name: '독성 공장', difficulty: '악몽', tier: 5, theme: 'factory', waveSet: 'fortress',
    desc: '철벽 요새: 강철·갑옷 투성이. 세 갈래 길이 출구 앞에서 합류',
    lives: 60, money: 1500, waves: 40, hpMul: 1.8, speedMul: 1.1, crowd: 1,
    paths: [
      [[-22, -8], [-8, -8], [-8, 0], [22, 0]],
      [[-22, 8], [-8, 8], [-8, 0], [22, 0]],
      [[6, -14], [6, 0], [22, 0]],
    ],
    ponds: [{ x: -15, z: 0, r: 2.0 }, { x: 0, z: -6, r: 2.0 }, { x: 0, z: 6, r: 2.0 }, { x: 14, z: 7, r: 2.0 }],
    propCount: 26, seed: 197,
  },
  {
    id: 'spiral', name: '모래 나선 미궁', difficulty: '악몽', tier: 5, theme: 'desert', waveSet: 'boss',
    desc: '바깥에서 한가운데 신전까지 감겨 들어가는 나선. 길은 길지만 보스가 매우 단단하다',
    lives: 40, money: 900, waves: 40, hpMul: 2.4, speedMul: 1.3, crowd: 1.2,
    paths: [[[-22, -10], [17, -10], [17, 10], [-17, 10], [-17, -5], [12, -5], [12, 5], [-11, 5], [-11, 0], [3, 0]]],
    ponds: [],
    propCount: 14, seed: 223,
  },
  {
    id: 'eight', name: '얼음 8자 회랑', difficulty: '악몽', tier: 5, theme: 'snow', waveSet: 'rush',
    desc: '8자로 두 번 교차하는 길. 한가운데가 명당이지만 물량이 끝없이 몰려온다',
    lives: 30, money: 800, waves: 40, hpMul: 2.0, speedMul: 1.4, crowd: 1.5, bountyMul: 0.7,
    paths: [eightPath(12, 7, 0.5, -14, 40)],
    ponds: [{ x: -7.5, z: 0.5, r: 2.2 }, { x: 7.5, z: 0.5, r: 2.2 }],
    propCount: 24, seed: 229,
  },
  {
    id: 'zigzag', name: '번개 협곡', difficulty: '악몽', tier: 5, theme: 'volcano', waveSet: 'fortress',
    desc: '번개 모양으로 꺾이는 협곡. 강철·갑옷 부대가 쉬지 않고 밀려온다',
    lives: 50, money: 1500, waves: 40, hpMul: 2.0, speedMul: 1.15, crowd: 1.15,
    paths: [[[-22, -10], [-17, -10], [-12, 10], [-8, 10], [-3, -10], [1, -10], [6, 10], [10, 10], [15, -10], [22, -10]]],
    ponds: [{ x: -12.5, z: -6, r: 2.0 }, { x: 6.5, z: -6, r: 2.0 }, { x: -2.5, z: 6.5, r: 2.0 }, { x: 15, z: 6, r: 2.0 }],
    propCount: 22, seed: 233,
  },
  {
    id: 'void', name: '차원의 고리', difficulty: '극한', tier: 6, theme: 'void', waveSet: 'final',
    desc: '입구 바로 옆이 출구. 블랙홀을 한 바퀴 돌아 나간다. 혼돈 + 보스가 겹쳐 오는 최종 맵',
    lives: 30, money: 1000, waves: 40, hpMul: 2.0, speedMul: 1.2, crowd: 1.2, bountyMul: 0.85,
    paths: [ringPath(0, 0.5, 9, 3, -14, 28)],
    ponds: [{ x: 0, z: 0.5, r: 4.2 }, { x: -15.5, z: 7.5, r: 2.2 }, { x: 15.5, z: 7.5, r: 2.2 }],
    propCount: 26, seed: 211,
  },
];

/** 위쪽에서 들어와 8자를 그리며 두 번 교차하고 오른쪽으로 나가는 경로 */
function eightPath(a: number, b: number, cz: number, edgeZ: number, steps: number): [number, number][] {
  const t0 = (Math.PI * 3) / 4;
  const t1 = (Math.PI * 5) / 2;
  const pts: [number, number][] = [[+(a * Math.sin(t0)).toFixed(3), edgeZ]];
  for (let i = 0; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps;
    pts.push([+(a * Math.sin(t)).toFixed(3), +(cz + b * Math.sin(2 * t)).toFixed(3)]);
  }
  pts.push([22, cz]);
  return pts;
}

/** 위쪽 가장자리에서 들어와 원을 한 바퀴 돌고 바로 옆으로 나가는 경로 */
function ringPath(cx: number, cz: number, r: number, gap: number, edgeZ: number, steps: number): [number, number][] {
  const a0 = Math.asin(gap / r);
  const pts: [number, number][] = [[-gap, edgeZ]];
  for (let i = 0; i <= steps; i++) {
    const t = -a0 - ((Math.PI * 2 - 2 * a0) * i) / steps;
    pts.push([+(cx + r * Math.sin(t)).toFixed(3), +(cz - r * Math.cos(t)).toFixed(3)]);
  }
  pts.push([gap, edgeZ]);
  return pts;
}

export const FIELD = { minX: -20, maxX: 20, minZ: -12.5, maxZ: 12.5 };
export const PATH_HALF_WIDTH = 1.15;
