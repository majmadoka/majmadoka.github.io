import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PANEL_TRANSITION, TAB_SPRING } from '@/lib/motion';

interface TuningPreset {
  id: string;
  label: string;
  kind: 'triad' | 'fifth';
  ratios: number[];
  fifthErrCents: number;
  thirdErrCents: number | null;
  beatNote: string;
  caption: string;
}

const C4 = 261.625565;
const centsToRatio = (cents: number) => 2 ** (cents / 1200);
const PURE_FIFTH_CENTS = Math.log2(1.5) * 1200; // 701.9550
const PURE_THIRD_CENTS = Math.log2(1.25) * 1200; // 386.3137
const WOLF_MT_CENTS = 7 * 1200 - 11 * ((Math.log2(5) / 4) * 1200); // 737.6373

const PRESETS: TuningPreset[] = [
  {
    id: 'just',
    label: '纯律 (4:5:6)',
    kind: 'triad',
    ratios: [1, 5 / 4, 3 / 2],
    fifthErrCents: 0,
    thirdErrCents: 0,
    beatNote: '0 次/秒 · 完全静止',
    caption:
      '三个音的频率严格按 4:5:6 震动，高音泛音严丝合缝，听起来像一块纹丝不动的玻璃水面。',
  },
  {
    id: '12edo',
    label: '现代钢琴',
    kind: 'triad',
    ratios: [1, 2 ** (4 / 12), 2 ** (7 / 12)],
    fifthErrCents: 700 - PURE_FIFTH_CENTS,
    thirdErrCents: 400 - PURE_THIRD_CENTS,
    beatNote: '约 10.4 次/秒 · 细微颤动',
    caption:
      '把八度硬切成十二等份。五度几乎准得听不出来，但大三度偏高了一点，两个音的泛音每秒互相撞出十来次微颤。',
  },
  {
    id: 'pyth',
    label: '毕达哥拉斯律',
    kind: 'triad',
    ratios: [1, 81 / 64, 3 / 2],
    fifthErrCents: 0,
    thirdErrCents: Math.log2(81 / 64) * 1200 - PURE_THIRD_CENTS,
    beatNote: '约 16.4 次/秒 · 紧绷发毛',
    caption:
      '全靠纯五度一路推出来的大三度偏高太多，声音听起来发紧发毛，这也是中世纪把三度当成不协和音程的原因。',
  },
  {
    id: 'wolf',
    label: '狼五度',
    kind: 'fifth',
    ratios: [1.25, 1.25 * centsToRatio(WOLF_MT_CENTS)],
    fifthErrCents: WOLF_MT_CENTS - PURE_FIFTH_CENTS,
    thirdErrCents: null,
    beatNote: '约 20.4 次/秒 · 剧烈发抖',
    caption:
      '文艺复兴时期的中庸全音律为了保住常用调好听，把全部误差扫进最后一个冷门五度，按下去像一头狼在琴箱里发抖嚎叫。',
  },
  {
    id: '53edo',
    label: '五十三律',
    kind: 'triad',
    ratios: [1, 2 ** (17 / 53), 2 ** (31 / 53)],
    fifthErrCents: (31 / 53) * 1200 - PURE_FIFTH_CENTS,
    thirdErrCents: (17 / 53) * 1200 - PURE_THIRD_CENTS,
    beatNote: '约 1.1 次/秒 · 几乎平顺',
    caption:
      '把八度切成 53 等份后，五度与大三度同时精准到人耳几乎听不出偏差——这是西汉京房与十七世纪墨卡托各自撞上的巧合。',
  },
];

const EDO_ROWS = [
  { name: '12 等份', fifth: -1.955, third: 13.686, note: '现代钢琴' },
  { name: '19 等份', fifth: -7.218, third: -7.366, note: '均衡折中' },
  { name: '31 等份', fifth: -5.181, third: 0.783, note: '惠更斯推崇' },
  { name: '53 等份', fifth: -0.068, third: -1.408, note: '京房 / 墨卡托' },
];

const HARMONICS: ReadonlyArray<readonly [number, number]> = [
  [1, 1.0],
  [2, 0.55],
  [3, 0.35],
  [4, 0.25],
  [5, 0.2],
  [6, 0.12],
];

const formatCents = (v: number | null) => {
  if (v === null) {
    return '—';
  }
  if (Math.abs(v) < 0.005) {
    return '0.00¢';
  }
  return `${v > 0 ? '+' : ''}${v.toFixed(2)}¢`;
};

export const TuningLab = () => {
  const [activeId, setActiveId] = useState<string>('12edo');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const activeGainRef = useRef<GainNode | null>(null);

  const stopSound = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const ctx = ctxRef.current;
    const g = activeGainRef.current;
    if (ctx && g) {
      try {
        const now = ctx.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      } catch {
        // Ignore teardown race
      }
    }
    activeGainRef.current = null;
    setPlayingId(null);
  }, []);

  useEffect(() => {
    return () => {
      stopSound();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [stopSound]);

  const playPreset = useCallback(
    (preset: TuningPreset) => {
      stopSound();
      setActiveId(preset.id);

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        return;
      }
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const dur = 2.8;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.24, now + 0.08);
      master.gain.setValueAtTime(0.24, now + dur - 0.28);
      master.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      master.connect(ctx.destination);
      activeGainRef.current = master;

      const weightSum = HARMONICS.reduce((acc, [, w]) => acc + w, 0);
      const voiceScale = 1 / (preset.ratios.length * weightSum);

      for (const ratio of preset.ratios) {
        const baseFreq = C4 * ratio;
        for (const [k, w] of HARMONICS) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq * k, now);
          gain.gain.setValueAtTime(w * voiceScale, now);
          osc.connect(gain);
          gain.connect(master);
          osc.start(now);
          osc.stop(now + dur + 0.04);
        }
      }

      setPlayingId(preset.id);
      timerRef.current = window.setTimeout(() => {
        setPlayingId(null);
        activeGainRef.current = null;
        timerRef.current = null;
      }, dur * 1000);
    },
    [stopSound],
  );

  const active = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0];

  // SVG error bar chart for 12 / 19 / 31 / 53-EDO (-16c to +16c)
  const svgW = 560;
  const svgH = 128;
  const leftX = 76;
  const rightX = 438;
  const midX = (leftX + rightX) / 2;
  const maxCents = 16;
  const xForErr = (c: number) =>
    midX +
    (Math.max(-maxCents, Math.min(maxCents, c)) / maxCents) *
      ((rightX - leftX) / 2);

  return (
    <figure className="my-9 border-y border-line py-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-2.5">
        <div
          className="flex flex-wrap gap-x-4 gap-y-2"
          role="tablist"
          aria-label="律制试听切换"
        >
          {PRESETS.map((p) => {
            const isSelected = p.id === active.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => playPreset(p)}
                className={`relative -mb-[11px] cursor-pointer border-0 bg-transparent px-0 pb-2 text-xs transition-colors ${
                  isSelected
                    ? 'font-medium text-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {p.label}
                {isSelected ? (
                  <motion.span
                    layoutId="tuning-tab-underline"
                    transition={TAB_SPRING}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => (playingId ? stopSound() : playPreset(active))}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-line bg-transparent px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-ink"
        >
          {playingId ? (
            <motion.span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY }}
            />
          ) : null}
          <span>{playingId ? '停止发声' : '试听 2.8s'}</span>
        </motion.button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={PANEL_TRANSITION}
        >
          <div className="mb-4 grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-3">
            <div>
              <span className="text-muted">五度偏差 </span>
              <span className="text-ink">
                {formatCents(active.fifthErrCents)}
              </span>
            </div>
            <div>
              <span className="text-muted">大三度偏差 </span>
              <span className="text-ink">
                {formatCents(active.thirdErrCents)}
              </span>
            </div>
            <div>
              <span className="text-muted">声音晃动 </span>
              <span className="text-ink">{active.beatNote}</span>
            </div>
          </div>

          <p className="mb-5 text-sm leading-relaxed text-muted">
            {active.caption}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="border-t border-line pt-4">
        <div className="mb-2 flex items-baseline justify-between font-mono text-[11px] text-muted">
          <span>
            几种等分方案的音准偏差（实心点 = 五度，空心点 =
            大三度，越近中间越准）
          </span>
          <span>单位：音分</span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="block h-auto w-full"
          role="img"
          aria-label="12-EDO、19-EDO、31-EDO 与 53-EDO 纯五度与纯大三度误差分布图"
        >
          <line
            x1={midX}
            y1={10}
            x2={midX}
            y2={svgH - 22}
            stroke="var(--c-line)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {[-15, -10, -5, 0, 5, 10, 15].map((tick) => {
            const tx = xForErr(tick);
            return (
              <g key={tick}>
                <line
                  x1={tx}
                  y1={svgH - 22}
                  x2={tx}
                  y2={svgH - 18}
                  stroke="var(--c-line)"
                  strokeWidth="1"
                />
                <text
                  x={tx}
                  y={svgH - 6}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--c-muted)"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {tick === 0 ? '0¢' : `${tick > 0 ? '+' : ''}${tick}`}
                </text>
              </g>
            );
          })}

          {EDO_ROWS.map((row, idx) => {
            const y = 22 + idx * 24;
            const x5 = xForErr(row.fifth);
            const x3 = xForErr(row.third);
            return (
              <g key={row.name}>
                <text
                  x={leftX - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="11"
                  fill="var(--c-ink)"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {row.name}
                </text>
                <line
                  x1={leftX}
                  y1={y}
                  x2={rightX}
                  y2={y}
                  stroke="var(--c-line)"
                  strokeWidth="1"
                />
                <line
                  x1={midX}
                  y1={y}
                  x2={x3}
                  y2={y}
                  stroke="var(--c-muted)"
                  strokeWidth="1.2"
                  opacity="0.45"
                />
                <circle
                  cx={x3}
                  cy={y}
                  r="4"
                  fill="var(--c-bg)"
                  stroke="var(--c-ink)"
                  strokeWidth="1.5"
                />
                <circle cx={x5} cy={y} r="3.8" fill="var(--c-ink)" />
                <text
                  x={rightX + 12}
                  y={y + 3.5}
                  textAnchor="start"
                  fontSize="10.5"
                  fill="var(--c-muted)"
                >
                  {row.note}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-muted">
        点上面的按钮可以直接在浏览器里合成并播放和弦（带 1 到 6
        倍泛音，模仿真实乐器音色）。建议戴耳机在「纯律」和「现代钢琴」之间来回切，很容易听见现代钢琴大三和弦里那种细微的晃动。
      </figcaption>
    </figure>
  );
};
