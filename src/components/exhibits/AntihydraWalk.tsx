import { useMemo, useState } from 'react';

interface StepPoint {
  k: number;
  n: bigint;
  b: number;
  parity: 'even' | 'odd' | 'start';
  halted: boolean;
}

const PHI_INV = (Math.sqrt(5) - 1) / 2;
const LOG10_PHI_INV = Math.log10(PHI_INV);

const computeTrace = (n0: bigint, maxSteps: number): StepPoint[] => {
  const trace: StepPoint[] = [
    { k: 0, n: n0, b: 0, parity: 'start', halted: false },
  ];
  let n = n0;
  let b = 0;

  for (let k = 1; k <= maxSteps; k += 1) {
    const isEven = (n & 1n) === 0n;
    if (isEven) {
      n = (3n * n) / 2n;
      b += 2;
      trace.push({ k, n, b, parity: 'even', halted: false });
    } else {
      n = (3n * n - 1n) / 2n;
      b -= 1;
      const halted = b < 0;
      trace.push({ k, n, b, parity: 'odd', halted });
      if (halted) {
        break;
      }
    }
  }
  return trace;
};

const formatBigIntShort = (val: bigint): string => {
  const str = val.toString();
  if (str.length <= 16) {
    return str;
  }
  return `${str.slice(0, 6)}…${str.slice(-4)} (${str.length} 位)`;
};

const formatRuinProb = (b: number, halted: boolean): string => {
  if (halted) {
    return '已停机 (b = -1)';
  }
  const exp = (b + 1) * LOG10_PHI_INV;
  if (exp > -3) {
    return `${(PHI_INV ** (b + 1) * 100).toFixed(2)}%`;
  }
  const expInt = Math.floor(exp);
  const mantissa = 10 ** (exp - expInt);
  return `${mantissa.toFixed(2)} × 10^${expInt}`;
};

type Mode = 'antihydra' | 'halting10';

export const AntihydraWalk = () => {
  const [mode, setMode] = useState<Mode>('antihydra');
  const [horizon, setHorizon] = useState<number>(30);

  const trace = useMemo(() => {
    if (mode === 'halting10') {
      return computeTrace(10n, 12);
    }
    return computeTrace(8n, horizon);
  }, [mode, horizon]);

  const last = trace[trace.length - 1];
  const evens = trace.filter((p) => p.parity === 'even').length;
  const odds = trace.filter((p) => p.parity === 'odd').length;

  const width = 600;
  const height = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxK = Math.max(1, trace[trace.length - 1].k);
  const bVals = trace.map((p) => p.b);
  const minB = Math.min(-1, ...bVals);
  const maxB = Math.max(6, Math.ceil(maxK * 0.55), ...bVals);

  const xOf = (k: number) => padL + (k / maxK) * plotW;
  const yOf = (b: number) =>
    padT + ((maxB - b) / Math.max(1, maxB - minB)) * plotH;

  const pathD = trace
    .map(
      (p, idx) =>
        `${idx === 0 ? 'M' : 'L'}${xOf(p.k).toFixed(1)} ${yOf(p.b).toFixed(1)}`,
    )
    .join(' ');

  const zeroY = yOf(0);
  const haltY = yOf(-1);
  const driftYEnd = yOf(0.5 * maxK);

  return (
    <figure className="my-9 border-y border-line py-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-2.5">
        <div
          className="flex flex-wrap gap-x-5 gap-y-2"
          role="tablist"
          aria-label="Antihydra 起点切换"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'antihydra'}
            onClick={() => setMode('antihydra')}
            className={`-mb-[11px] cursor-pointer border-0 border-b-2 bg-transparent px-0 pb-2 text-xs transition-colors ${
              mode === 'antihydra'
                ? 'border-accent font-medium text-ink'
                : 'border-transparent text-faint hover:text-ink'
            }`}
          >
            真实空带 n₀ = 8（未决）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'halting10'}
            onClick={() => setMode('halting10')}
            className={`-mb-[11px] cursor-pointer border-0 border-b-2 bg-transparent px-0 pb-2 text-xs transition-colors ${
              mode === 'halting10'
                ? 'border-accent font-medium text-ink'
                : 'border-transparent text-faint hover:text-ink'
            }`}
          >
            对照组 n₀ = 10（第 7 宏步停机）
          </button>
        </div>

        {mode === 'antihydra' && (
          <div className="flex items-center gap-3 text-xs text-faint">
            {[15, 30, 80, 200].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setHorizon(step)}
                className={`cursor-pointer border-0 bg-transparent p-0 font-mono text-xs transition-colors ${
                  horizon === step
                    ? 'font-semibold text-ink underline underline-offset-4'
                    : 'text-faint hover:text-ink'
                }`}
              >
                k={step}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[460px]"
          role="img"
          aria-label="Antihydra 宏观参数 b_k 随步数变化的折线轨迹"
        >
          <line
            x1={padL}
            y1={zeroY}
            x2={width - padR}
            y2={zeroY}
            stroke="var(--c-line)"
            strokeWidth="1"
          />
          <line
            x1={padL}
            y1={haltY}
            x2={width - padR}
            y2={haltY}
            stroke="var(--c-accent)"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.7"
          />
          <text
            x={padL - 6}
            y={zeroY + 3}
            textAnchor="end"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fill="var(--c-faint)"
          >
            0
          </text>
          <text
            x={padL - 6}
            y={padT + 6}
            textAnchor="end"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fill="var(--c-faint)"
          >
            {maxB}
          </text>
          <text
            x={width - padR}
            y={haltY - 4}
            textAnchor="end"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fill="var(--c-accent)"
          >
            b = -1 停机悬崖 (F, 0)
          </text>

          {mode === 'antihydra' && (
            <line
              x1={xOf(0)}
              y1={yOf(0)}
              x2={xOf(maxK)}
              y2={driftYEnd}
              stroke="var(--c-faint)"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.65"
            />
          )}

          <path
            d={pathD}
            fill="none"
            stroke={
              mode === 'antihydra' ? 'var(--c-cobalt)' : 'var(--c-accent)'
            }
            strokeWidth="2"
          />

          <circle
            cx={xOf(last.k)}
            cy={yOf(last.b)}
            r="3.5"
            fill={last.halted ? 'var(--c-accent)' : 'var(--c-cobalt)'}
          />

          <text
            x={padL}
            y={height - 8}
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fill="var(--c-faint)"
          >
            k = 0
          </text>
          <text
            x={width - padR}
            y={height - 8}
            textAnchor="end"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fill="var(--c-faint)"
          >
            {mode === 'antihydra'
              ? `k = ${last.k}（虚线：理论平均漂移 +0.5k）`
              : 'k = 7（真实图灵机第 15,521 步停机）'}
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-3 text-xs sm:grid-cols-4">
        <div>
          <span className="block text-faint">当前终点</span>
          <span className="font-mono text-ink">
            k={last.k}, b={last.b}
          </span>
        </div>
        <div>
          <span className="block text-faint">偶(+2) / 奇(-1)</span>
          <span className="font-mono text-ink">
            {evens} / {odds}
          </span>
        </div>
        <div>
          <span className="block text-faint">n_k 数值</span>
          <span className="font-mono text-ink">
            {formatBigIntShort(last.n)}
          </span>
        </div>
        <div>
          <span className="block text-faint">启发式停机概率 φ⁻⁽ᵇ⁺¹⁾</span>
          <span className="font-mono text-ink">
            {formatRuinProb(last.b, last.halted)}
          </span>
        </div>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-faint">
        浏览器内以精确 BigInt 实时计算：每步按 n 奇偶决定 b 跳 +2 还是 -1。从 n₀
        = 10 出发虽一度爬上 b = 3，随后连续撞上四个奇数（33 → 49 → 73 → 109 →
        163）直接跌穿 0；而真实空带对应的 n₀ = 8 开局三连偶直冲 b =
        6，此后沿着斜率 +0.5 一路远离悬崖。
      </figcaption>
    </figure>
  );
};
