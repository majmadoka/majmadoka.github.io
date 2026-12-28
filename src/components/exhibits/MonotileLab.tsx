import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { PANEL_TRANSITION, TAB_SPRING } from '@/lib/motion';

type Pt = readonly [number, number];
type Mat = readonly [number, number, number, number, number, number];
type MetaKind = 'H' | 'T' | 'P' | 'F';
type TileLabel = 'H1' | 'H' | 'T' | 'P' | 'F';

interface LeafNode {
  readonly kind: 'leaf';
  readonly label: TileLabel;
}

interface MetaNode {
  readonly kind: 'meta';
  readonly shape: Pt[];
  readonly children: Array<{ readonly T: Mat; readonly geom: TreeNode }>;
}

type TreeNode = LeafNode | MetaNode;

const SQRT3 = Math.sqrt(3);
const HR3 = SQRT3 / 2;
const PHI4 = ((1 + Math.sqrt(5)) / 2) ** 4;
const IDENT: Mat = [1, 0, 0, 0, 1, 0];

const pt = (x: number, y: number): Pt => [x, y];
const hexPt = (x: number, y: number): Pt => [x + 0.5 * y, HR3 * y];
const padd = (p: Pt, q: Pt): Pt => [p[0] + q[0], p[1] + q[1]];
const psub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]];

const mul = (A: Mat, B: Mat): Mat => [
  A[0] * B[0] + A[1] * B[3],
  A[0] * B[1] + A[1] * B[4],
  A[0] * B[2] + A[1] * B[5] + A[2],
  A[3] * B[0] + A[4] * B[3],
  A[3] * B[1] + A[4] * B[4],
  A[3] * B[2] + A[4] * B[5] + A[5],
];

const inv = (T: Mat): Mat => {
  const det = T[0] * T[4] - T[1] * T[3];
  return [
    T[4] / det,
    -T[1] / det,
    (T[1] * T[5] - T[2] * T[4]) / det,
    -T[3] / det,
    T[0] / det,
    (T[2] * T[3] - T[0] * T[5]) / det,
  ];
};

const trans = (M: Mat, p: Pt): Pt => [
  M[0] * p[0] + M[1] * p[1] + M[2],
  M[3] * p[0] + M[4] * p[1] + M[5],
];

const trot = (ang: number): Mat => {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  return [c, -s, 0, s, c, 0];
};

const ttrans = (tx: number, ty: number): Mat => [1, 0, tx, 0, 1, ty];

const rotAbout = (p: Pt, ang: number): Mat =>
  mul(ttrans(p[0], p[1]), mul(trot(ang), ttrans(-p[0], -p[1])));

const matchSeg = (p: Pt, q: Pt): Mat => [
  q[0] - p[0],
  p[1] - q[1],
  p[0],
  q[1] - p[1],
  q[0] - p[0],
  p[1],
];

const matchTwo = (p1: Pt, q1: Pt, p2: Pt, q2: Pt): Mat =>
  mul(matchSeg(p2, q2), inv(matchSeg(p1, q1)));

const intersect = (p1: Pt, q1: Pt, p2: Pt, q2: Pt): Pt => {
  const d =
    (q2[1] - p2[1]) * (q1[0] - p1[0]) - (q2[0] - p2[0]) * (q1[1] - p1[1]);
  const uA =
    ((q2[0] - p2[0]) * (p1[1] - p2[1]) - (q2[1] - p2[1]) * (p1[0] - p2[0])) / d;
  return [p1[0] + uA * (q1[0] - p1[0]), p1[1] + uA * (q1[1] - p1[1])];
};

// Exact 13-vertex Hat outline on the hex lattice (Craig S. Kaplan, hatviz, BSD-3-Clause)
const HAT_OUTLINE: readonly Pt[] = [
  hexPt(0, 0),
  hexPt(-1, -1),
  hexPt(0, -2),
  hexPt(2, -2),
  hexPt(2, -1),
  hexPt(4, -2),
  hexPt(5, -1),
  hexPt(4, 0),
  hexPt(3, 0),
  hexPt(2, 2),
  hexPt(0, 3),
  hexPt(0, 2),
  hexPt(-1, 2),
];

const makeMeta = (shape: Pt[]): MetaNode => ({
  kind: 'meta',
  shape: [...shape],
  children: [],
});

const evalChild = (node: MetaNode, idx: number, vIdx: number): Pt => {
  const ch = node.children[idx];
  if (ch?.geom.kind !== 'meta') return [0, 0];
  return trans(ch.T, ch.geom.shape[vIdx] ?? [0, 0]);
};

const recentre = (node: MetaNode): MetaNode => {
  let cx = 0;
  let cy = 0;
  for (const p of node.shape) {
    cx += p[0];
    cy += p[1];
  }
  cx /= node.shape.length;
  cy /= node.shape.length;
  const M = ttrans(-cx, -cy);
  return {
    kind: 'meta',
    shape: node.shape.map((p) => [p[0] - cx, p[1] - cy] as Pt),
    children: node.children.map((ch) => ({ T: mul(M, ch.T), geom: ch.geom })),
  };
};

const createInitialMetatiles = (): Record<MetaKind, MetaNode> => {
  const H1: LeafNode = { kind: 'leaf', label: 'H1' };
  const Hhat: LeafNode = { kind: 'leaf', label: 'H' };
  const That: LeafNode = { kind: 'leaf', label: 'T' };
  const Phat: LeafNode = { kind: 'leaf', label: 'P' };
  const Fhat: LeafNode = { kind: 'leaf', label: 'F' };

  const Hshape: Pt[] = [
    pt(0, 0),
    pt(4, 0),
    pt(4.5, HR3),
    pt(2.5, 5 * HR3),
    pt(1.5, 5 * HR3),
    pt(-0.5, HR3),
  ];
  const H0 = makeMeta(Hshape);
  H0.children.push(
    {
      T: matchTwo(HAT_OUTLINE[5], HAT_OUTLINE[7], Hshape[5], Hshape[0]),
      geom: Hhat,
    },
    {
      T: matchTwo(HAT_OUTLINE[9], HAT_OUTLINE[11], Hshape[1], Hshape[2]),
      geom: Hhat,
    },
    {
      T: matchTwo(HAT_OUTLINE[5], HAT_OUTLINE[7], Hshape[3], Hshape[4]),
      geom: Hhat,
    },
    {
      T: mul(
        ttrans(2.5, HR3),
        mul([-0.5, -HR3, 0, HR3, -0.5, 0], [0.5, 0, 0, 0, -0.5, 0]),
      ),
      geom: H1,
    },
  );

  const T0 = makeMeta([pt(0, 0), pt(3, 0), pt(1.5, 3 * HR3)]);
  T0.children.push({ T: [0.5, 0, 0.5, 0, 0.5, HR3], geom: That });

  const P0 = makeMeta([pt(0, 0), pt(4, 0), pt(3, 2 * HR3), pt(-1, 2 * HR3)]);
  P0.children.push(
    { T: [0.5, 0, 1.5, 0, 0.5, HR3], geom: Phat },
    {
      T: mul(
        ttrans(0, 2 * HR3),
        mul([0.5, HR3, 0, -HR3, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0]),
      ),
      geom: Phat,
    },
  );

  const F0 = makeMeta([
    pt(0, 0),
    pt(3, 0),
    pt(3.5, HR3),
    pt(3, 2 * HR3),
    pt(-1, 2 * HR3),
  ]);
  F0.children.push(
    { T: [0.5, 0, 1.5, 0, 0.5, HR3], geom: Fhat },
    {
      T: mul(
        ttrans(0, 2 * HR3),
        mul([0.5, HR3, 0, -HR3, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0]),
      ),
      geom: Fhat,
    },
  );

  return {
    H: recentre(H0),
    T: recentre(T0),
    P: recentre(P0),
    F: recentre(F0),
  };
};

type PatchRule =
  | readonly [MetaKind]
  | readonly [number, number, MetaKind, number]
  | readonly [number, number, number, number, MetaKind, number];

const PATCH_RULES: readonly PatchRule[] = [
  ['H'],
  [0, 0, 'P', 2],
  [1, 0, 'H', 2],
  [2, 0, 'P', 2],
  [3, 0, 'H', 2],
  [4, 4, 'P', 2],
  [0, 4, 'F', 3],
  [2, 4, 'F', 3],
  [4, 1, 3, 2, 'F', 0],
  [8, 3, 'H', 0],
  [9, 2, 'P', 0],
  [10, 2, 'H', 0],
  [11, 4, 'P', 2],
  [12, 0, 'H', 2],
  [13, 0, 'F', 3],
  [14, 2, 'F', 1],
  [15, 3, 'H', 4],
  [8, 2, 'F', 1],
  [17, 3, 'H', 0],
  [18, 2, 'P', 0],
  [19, 2, 'H', 2],
  [20, 4, 'F', 3],
  [20, 0, 'P', 2],
  [22, 0, 'H', 2],
  [23, 4, 'F', 3],
  [23, 0, 'F', 3],
  [16, 0, 'P', 2],
  [9, 4, 0, 2, 'T', 2],
  [4, 0, 'F', 3],
];

const stepMetatiles = (
  prev: Record<MetaKind, MetaNode>,
): Record<MetaKind, MetaNode> => {
  const patch = makeMeta([]);
  for (const r of PATCH_RULES) {
    if (r.length === 1) {
      patch.children.push({ T: IDENT, geom: prev[r[0]] });
    } else if (r.length === 4) {
      const ch = patch.children[r[0]];
      const poly = (ch.geom as MetaNode).shape;
      const Ppt = trans(ch.T, poly[(r[1] + 1) % poly.length]);
      const Qpt = trans(ch.T, poly[r[1]]);
      const nshp = prev[r[2]];
      const npoly = nshp.shape;
      patch.children.push({
        T: matchTwo(npoly[r[3]], npoly[(r[3] + 1) % npoly.length], Ppt, Qpt),
        geom: nshp,
      });
    } else {
      const chP = patch.children[r[0]];
      const chQ = patch.children[r[2]];
      const Ppt = trans(chQ.T, (chQ.geom as MetaNode).shape[r[3]]);
      const Qpt = trans(chP.T, (chP.geom as MetaNode).shape[r[1]]);
      const nshp = prev[r[4]];
      const npoly = nshp.shape;
      patch.children.push({
        T: matchTwo(npoly[r[5]], npoly[(r[5] + 1) % npoly.length], Ppt, Qpt),
        geom: nshp,
      });
    }
  }

  const bps1 = evalChild(patch, 8, 2);
  const bps2 = evalChild(patch, 21, 2);
  const rbps = trans(rotAbout(bps1, (-2 * Math.PI) / 3), bps2);
  const p72 = evalChild(patch, 7, 2);
  const p252 = evalChild(patch, 25, 2);
  const p62 = evalChild(patch, 6, 2);
  const llc = intersect(bps1, rbps, p62, p72);

  let w = psub(p62, llc);
  const newHShape: Pt[] = [llc, bps1];
  w = trans(trot(-Math.PI / 3), w);
  newHShape.push(padd(newHShape[1], w));
  newHShape.push(evalChild(patch, 14, 2));
  w = trans(trot(-Math.PI / 3), w);
  newHShape.push(psub(newHShape[3], w));
  newHShape.push(p62);

  const newH = makeMeta(newHShape);
  for (const idx of [0, 9, 16, 27, 26, 6, 1, 8, 10, 15]) {
    newH.children.push(patch.children[idx]);
  }

  const newP = makeMeta([p72, padd(p72, psub(bps1, llc)), bps1, llc]);
  for (const idx of [7, 2, 3, 4, 28]) {
    newP.children.push(patch.children[idx]);
  }

  const newF = makeMeta([
    bps2,
    evalChild(patch, 24, 2),
    evalChild(patch, 25, 0),
    p252,
    padd(p252, psub(llc, bps1)),
  ]);
  for (const idx of [21, 20, 22, 23, 24, 25]) {
    newF.children.push(patch.children[idx]);
  }

  const AAA = newHShape[2];
  const BBB = padd(newHShape[1], psub(newHShape[4], newHShape[5]));
  const CCC = trans(rotAbout(BBB, -Math.PI / 3), AAA);
  const newT = makeMeta([BBB, CCC, AAA]);
  newT.children.push(patch.children[11]);

  return {
    H: recentre(newH),
    T: recentre(newT),
    P: recentre(newP),
    F: recentre(newF),
  };
};

interface BuiltLevel {
  readonly level: number;
  readonly tiles: Array<{
    readonly id: string;
    readonly pts: string;
    readonly reflected: boolean;
  }>;
  readonly metaOutlines: Array<{ readonly id: string; readonly pts: string }>;
  readonly viewBox: string;
  readonly total: number;
  readonly unref: number;
  readonly ref: number;
  readonly fibRoot: number;
}

const buildPatchLevel = (targetLevel: number): BuiltLevel => {
  let current = createInitialMetatiles();
  for (let i = 0; i < targetLevel; i++) {
    current = stepMetatiles(current);
  }
  const root = current.H;

  const tilesRaw: Array<{ readonly poly: Pt[]; readonly reflected: boolean }> =
    [];
  const metasRaw: Pt[][] = [];

  const collect = (node: TreeNode, M: Mat, depth: number) => {
    if (node.kind === 'leaf') {
      const det = M[0] * M[4] - M[1] * M[3];
      tilesRaw.push({
        poly: HAT_OUTLINE.map((p) => trans(M, p)),
        reflected: det < 0,
      });
      return;
    }
    if (depth === 1 || (targetLevel === 0 && depth === 0)) {
      metasRaw.push(node.shape.map((p) => trans(M, p)));
    }
    for (const ch of node.children) {
      collect(ch.geom, mul(M, ch.T), depth + 1);
    }
  };

  collect(root, IDENT, 0);

  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  for (const t of tilesRaw) {
    for (const [x, y] of t.poly) {
      const sy = -y;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
  }

  const pad = (maxX - minX) * 0.06;
  const viewBox = `${(minX - pad).toFixed(2)} ${(minY - pad).toFixed(2)} ${(maxX - minX + pad * 2).toFixed(2)} ${(maxY - minY + pad * 2).toFixed(2)}`;

  const toPoints = (poly: Pt[]) =>
    poly.map(([x, y]) => `${x.toFixed(2)},${(-y).toFixed(2)}`).join(' ');

  let ref = 0;
  const tiles = tilesRaw.map((t, idx) => {
    if (t.reflected) ref++;
    return {
      id: `tile-${targetLevel}-${idx}`,
      pts: toPoints(t.poly),
      reflected: t.reflected,
    };
  });

  const total = tiles.length;
  return {
    level: targetLevel,
    tiles,
    metaOutlines: metasRaw.map((poly, idx) => ({
      id: `meta-${targetLevel}-${idx}`,
      pts: toPoints(poly),
    })),
    viewBox,
    total,
    unref: total - ref,
    ref,
    fibRoot: Math.round(Math.sqrt(total)),
  };
};

// 14-edge continuous family Tile(a, b)
const WALK_14: ReadonlyArray<readonly ['a' | 'b', number]> = [
  ['b', 210],
  ['a', 300],
  ['a', 0],
  ['a', 0],
  ['a', 60],
  ['b', 330],
  ['b', 30],
  ['a', 120],
  ['a', 180],
  ['b', 90],
  ['b', 150],
  ['a', 240],
  ['a', 180],
  ['b', 270],
];

interface FamilyPreset {
  readonly id: string;
  readonly label: string;
  readonly t: number;
  readonly status: string;
  readonly note: string;
}

const FAMILY_PRESETS: readonly FamilyPreset[] = [
  {
    id: 'chevron',
    label: '折带 (0, 1)',
    t: 0,
    status: '可以平移重复（退化端点）',
    note: '所有 a 边缩为零，退化成普通折带，可以像寻常地砖一样重复平移。',
  },
  {
    id: 'hat',
    label: 'Hat 帽子',
    t: 1 / 3,
    status: '永不重复 · 需要翻面（约 12.7%）',
    note: '八只风筝拼成的经典十三边形，铺满平面时正反砖比例锁死在无理数 φ⁴。',
  },
  {
    id: 'spectre',
    label: '等边 / Spectre',
    t: 0.5,
    status: '全边等长 · 改成曲边后彻底不用翻面',
    note: '十四条边完全一样长。把直边轻轻弯成带方向的曲线，就能物理上堵死翻面拼法，得到永远不用翻面的 Spectre。',
  },
  {
    id: 'turtle',
    label: 'Turtle 海龟',
    t: 2 / 3,
    status: '永不重复 · Hat 的姐妹形状',
    note: '把 Hat 里的长短边比例对调后得到的形状，同样永远不重复，正反比也是 φ⁴。',
  },
  {
    id: 'comet',
    label: '彗星 (1, 0)',
    t: 1,
    status: '可以平移重复（退化端点）',
    note: '所有 b 边缩为零，再次退回可以平移重复的普通瓷砖。',
  },
];

const buildTilePath = (a: number, b: number, curvedSpectre: boolean) => {
  let x = 0;
  let y = 0;
  const pts: Pt[] = [[0, 0]];
  for (const [kind, deg] of WALK_14) {
    const len = kind === 'a' ? a : b;
    const rad = (deg * Math.PI) / 180;
    x += len * Math.cos(rad);
    y += len * Math.sin(rad);
    pts.push([x, y]);
  }
  // Remove closing duplicate vertex
  const verts = pts.slice(0, 14);
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const [vx, vy] of verts) {
    const sy = -vy;
    if (vx < minX) minX = vx;
    if (vx > maxX) maxX = vx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const scale = 190 / span;

  const screenPts = verts.map(
    ([vx, vy]): Pt => [210 + (vx - cx) * scale, 125 + (-vy - cy) * scale],
  );
  const vertItems = screenPts.map(([vx, vy], idx) => ({
    id: `edge-v-${idx}`,
    x: vx,
    y: vy,
  }));

  if (!curvedSpectre) {
    const d = `${screenPts
      .map(
        ([sx, sy], i) =>
          `${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`,
      )
      .join(' ')} Z`;
    return { d, verts: vertItems };
  }

  // Chiral S-curve on every edge (same handedness on all 14 edges breaks mirror matching)
  const segs: string[] = [];
  for (let i = 0; i < screenPts.length; i++) {
    const p0 = screenPts[i];
    const p1 = screenPts[(i + 1) % screenPts.length];
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const nx = -dy;
    const ny = dx;
    const sign = i % 2 === 0 ? 1 : -1;
    const c1x = p0[0] + dx * 0.32 + nx * 0.17 * sign;
    const c1y = p0[1] + dy * 0.32 + ny * 0.17 * sign;
    const c2x = p0[0] + dx * 0.68 - nx * 0.17 * sign;
    const c2y = p0[1] + dy * 0.68 - ny * 0.17 * sign;
    if (i === 0) segs.push(`M ${p0[0].toFixed(2)} ${p0[1].toFixed(2)}`);
    segs.push(
      `C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`,
    );
  }
  segs.push('Z');
  return { d: segs.join(' '), verts: vertItems };
};

export const MonotileLab = () => {
  const [tab, setTab] = useState<'tiling' | 'family'>('tiling');
  const [level, setLevel] = useState<0 | 1 | 2>(1);
  const [showMeta, setShowMeta] = useState(true);
  const [tParam, setTParam] = useState(1 / 3);
  const [curved, setCurved] = useState(false);

  const patch = useMemo(() => buildPatchLevel(level), [level]);

  const aVal = Math.sin((Math.PI / 2) * tParam) * 2;
  const bVal = Math.cos((Math.PI / 2) * tParam) * 2;
  const areaVal =
    2 * SQRT3 * aVal * aVal + 3 * aVal * bVal + SQRT3 * bVal * bVal;
  const isNearEquilateral = Math.abs(tParam - 0.5) < 0.03;

  const activePreset = useMemo(() => {
    let best = FAMILY_PRESETS[1];
    let bestDist = Number.POSITIVE_INFINITY;
    for (const p of FAMILY_PRESETS) {
      const dist = Math.abs(p.t - tParam);
      if (dist < bestDist) {
        bestDist = dist;
        best = p;
      }
    }
    return bestDist < 0.04 ? best : null;
  }, [tParam]);

  const shape = useMemo(
    () => buildTilePath(aVal, bVal, curved && isNearEquilateral),
    [aVal, bVal, curved, isNearEquilateral],
  );

  const ratio = patch.unref / patch.ref;
  const err = Math.abs(ratio - PHI4);

  return (
    <figure className="my-8 border-y border-line py-5 not-prose">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-[0.84rem]">
          <button
            type="button"
            onClick={() => setTab('tiling')}
            className={`relative cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
              tab === 'tiling'
                ? 'font-medium text-ink'
                : 'text-muted hover:text-ink'
            }`}
          >
            拼出 Hat 铺砖
            {tab === 'tiling' ? (
              <motion.span
                layoutId="monotile-tab-underline"
                transition={TAB_SPRING}
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
              />
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => setTab('family')}
            className={`relative cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
              tab === 'family'
                ? 'font-medium text-ink'
                : 'text-muted hover:text-ink'
            }`}
          >
            把瓷砖慢慢变形
            {tab === 'family' ? (
              <motion.span
                layoutId="monotile-tab-underline"
                transition={TAB_SPRING}
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
              />
            ) : null}
          </button>
        </div>

        {tab === 'tiling' ? (
          <div className="flex flex-wrap items-center gap-3 font-mono text-[0.76rem]">
            {([0, 1, 2] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`relative cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
                  level === lv
                    ? 'font-semibold text-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                第 {lv} 层 ({lv === 0 ? '4' : lv === 1 ? '25' : '169'} 块)
                {level === lv ? (
                  <motion.span
                    layoutId="monotile-level-underline"
                    transition={TAB_SPRING}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
                  />
                ) : null}
              </button>
            ))}
            <span className="text-line">|</span>
            <button
              type="button"
              onClick={() => setShowMeta((v) => !v)}
              className="cursor-pointer border-0 bg-transparent px-0 pb-1 text-muted transition-colors hover:text-ink"
            >
              {showMeta ? '隐藏分组框' : '显示分组框'}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 font-mono text-[0.76rem]">
            {isNearEquilateral && (
              <button
                type="button"
                onClick={() => setCurved((v) => !v)}
                className={`cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
                  curved
                    ? 'font-semibold text-ink underline underline-offset-4'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {curved ? '切回直边' : '弯成 Spectre'}
              </button>
            )}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === 'tiling' ? (
          <motion.div
            key="tiling"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={PANEL_TRANSITION}
            className="mt-4"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`level-${level}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={PANEL_TRANSITION}
                className="flex justify-center"
              >
                <svg
                  viewBox={patch.viewBox}
                  className="h-[290px] w-full max-w-[540px]"
                  role="img"
                  aria-label={`Hat 非周期单瓷砖第 ${level} 级替换铺砖，共 ${patch.total} 块`}
                >
                  {patch.tiles.map((t) => (
                    <polygon
                      key={t.id}
                      points={t.pts}
                      className={
                        t.reflected
                          ? 'fill-ink stroke-bg'
                          : 'fill-transparent stroke-ink/55'
                      }
                      strokeWidth={
                        level === 2 ? 0.14 : level === 1 ? 0.09 : 0.05
                      }
                      strokeLinejoin="round"
                    />
                  ))}
                  <motion.g
                    initial={false}
                    animate={{ opacity: showMeta ? 1 : 0 }}
                    transition={PANEL_TRANSITION}
                  >
                    {patch.metaOutlines.map((m) => (
                      <polygon
                        key={m.id}
                        points={m.pts}
                        fill="none"
                        className="stroke-ink"
                        strokeWidth={
                          level === 2 ? 0.34 : level === 1 ? 0.2 : 0.11
                        }
                        strokeDasharray={
                          level === 2
                            ? '1.1 0.8'
                            : level === 1
                              ? '0.6 0.45'
                              : '0.35 0.25'
                        }
                      />
                    ))}
                  </motion.g>
                </svg>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 border-t border-line/70 pt-3 font-mono text-[0.76rem] text-muted">
              <div>
                一共{' '}
                <span className="text-ink">
                  {patch.total} = {patch.fibRoot}²
                </span>{' '}
                块（正面 {patch.unref} / 实心翻面 {patch.ref}）
              </div>
              <div>
                实测正反比 <span className="text-ink">{ratio.toFixed(4)}</span>{' '}
                · 理论极限 φ⁴ ≈ {PHI4.toFixed(4)}（差 {err.toFixed(4)}）
              </div>
            </div>

            <figcaption className="mt-2 text-[0.8rem] leading-[1.6] text-muted">
              纯黑实心的那几块，是全图里唯一被翻过面的反手砖——它们从不挨在一起，总是孤零零陷在每块六边形分组正中央，被三块正面砖围住。每放大一层，总砖数刚好踩在平方数
              2²、5²、13² 上，而且下一层的翻面砖数正好等于上一层的正面砖数（1 →
              3 → 22）。几何拼接规则据 Craig S. Kaplan 开源 hatviz 移植。
            </figcaption>
          </motion.div>
        ) : (
          <motion.div
            key="family"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={PANEL_TRANSITION}
            className="mt-4"
          >
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[0.74rem]">
              {FAMILY_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setTParam(p.t);
                    if (p.id !== 'spectre') setCurved(false);
                  }}
                  className={`relative cursor-pointer border-0 bg-transparent px-0 pb-1 transition-colors ${
                    activePreset?.id === p.id
                      ? 'font-semibold text-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {p.label}
                  {activePreset?.id === p.id ? (
                    <motion.span
                      layoutId="monotile-preset-underline"
                      transition={TAB_SPRING}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
                    />
                  ) : null}
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 font-mono text-[0.75rem] text-muted">
              <span>a=0</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.005}
                value={tParam}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setTParam(next);
                  if (Math.abs(next - 0.5) >= 0.03) setCurved(false);
                }}
                aria-label="调节 Tile(a, b) 的边长比例"
                className="h-1 flex-1 cursor-pointer accent-ink"
              />
              <span>b=0</span>
            </div>

            <div className="mt-2 flex justify-center">
              <svg
                viewBox="0 0 420 250"
                className="h-[235px] w-full max-w-[420px]"
                role="img"
                aria-label="Tile(a, b) 连续单瓷砖家族形态预览"
              >
                <path
                  d={shape.d}
                  className="fill-ink/[0.04] stroke-ink"
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                {!curved &&
                  shape.verts.map((v) => (
                    <circle
                      key={v.id}
                      cx={v.x}
                      cy={v.y}
                      r={2.1}
                      className="fill-ink"
                    />
                  ))}
              </svg>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line/70 pt-3 font-mono text-[0.76rem] text-muted">
              <div>
                边长 a = <span className="text-ink">{aVal.toFixed(3)}</span> · b
                = <span className="text-ink">{bVal.toFixed(3)}</span> · 面积 ={' '}
                <span className="text-ink">{areaVal.toFixed(3)}</span>
              </div>
              <div className="text-ink">
                {activePreset
                  ? activePreset.status
                  : '一般非周期成员 · 需要翻面（正反比 φ⁴）'}
              </div>
            </div>

            <figcaption className="mt-2 text-[0.8rem] leading-[1.6] text-muted">
              {activePreset
                ? activePreset.note
                : '除了最左、最右两个退化端点和正中间的等边点之外，滑块上随便停在哪里，得到的都是一块永远不会平移重复的单瓷砖。'}
            </figcaption>
          </motion.div>
        )}
      </AnimatePresence>
    </figure>
  );
};
