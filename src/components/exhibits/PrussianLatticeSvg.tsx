export const PrussianLatticeSvg = () => (
  <section
    aria-label="普鲁士蓝晶格捕获铯-137示意图"
    className="my-8 rounded-lg border border-rule bg-surface p-5"
  >
    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 font-sans text-xs font-semibold tracking-wider text-prussian">
      <span>结构示意：立方配位晶格中的离子交换牢笼</span>
      <span className="font-mono text-[11px] font-normal text-faint">
        Fe₄[Fe(CN)₆]₃ · Cs⁺ TRAP
      </span>
    </div>

    <div className="w-full overflow-x-auto rounded-md border border-rule bg-paper p-3">
      <svg
        viewBox="0 0 600 250"
        className="w-full min-w-[460px]"
        role="img"
        aria-label="普鲁士蓝多孔立方晶格捕获放射性铯-137阳离子示意图"
      >
        <defs>
          <radialGradient id="csGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e894aa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#c56b82" stopOpacity="0.18" />
          </radialGradient>
        </defs>
        <g
          stroke="var(--c-faint)"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          fill="none"
        >
          <rect x="195" y="45" width="130" height="130" />
          <line x1="150" y1="85" x2="195" y2="45" />
          <line x1="280" y1="85" x2="325" y2="45" />
          <line x1="150" y1="215" x2="195" y2="175" />
          <line x1="280" y1="215" x2="325" y2="175" />
        </g>
        <rect
          x="150"
          y="85"
          width="130"
          height="130"
          stroke="var(--c-prussian)"
          strokeWidth="2.4"
          fill="var(--c-prussian-soft)"
        />
        <circle cx="236" cy="130" r="34" fill="url(#csGlow)" />
        <circle cx="236" cy="130" r="19" fill="var(--c-sakura)" />
        <text
          x="236"
          y="135"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="ui-monospace, monospace"
          fontSize="13"
          fontWeight="700"
        >
          Cs⁺
        </text>
        <text
          x="215"
          y="78"
          textAnchor="middle"
          fill="var(--c-muted)"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
        >
          — C≡N —
        </text>
        <text
          x="215"
          y="232"
          textAnchor="middle"
          fill="var(--c-muted)"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
        >
          — C≡N —
        </text>
        <g
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fill="#ffffff"
          textAnchor="middle"
        >
          <circle cx="150" cy="85" r="13" fill="#1b3b5a" />
          <text x="150" y="89">
            Fe²⁺
          </text>
          <circle cx="280" cy="85" r="13" fill="#2e5e8a" />
          <text x="280" y="89">
            Fe³⁺
          </text>
          <circle cx="150" cy="215" r="13" fill="#2e5e8a" />
          <text x="150" y="219">
            Fe³⁺
          </text>
          <circle cx="280" cy="215" r="13" fill="#1b3b5a" />
          <text x="280" y="219">
            Fe²⁺
          </text>
          <circle cx="195" cy="45" r="9" fill="#6f8fae" />
          <circle cx="325" cy="45" r="9" fill="#466c92" />
          <circle cx="195" cy="175" r="9" fill="#466c92" />
          <circle cx="325" cy="175" r="9" fill="#6f8fae" />
        </g>
        <g fontFamily="-apple-system, PingFang SC, sans-serif">
          <text
            x="370"
            y="72"
            fontSize="13"
            fontWeight="600"
            fill="var(--c-prussian)"
          >
            1. 精准尺寸空腔
          </text>
          <text x="370" y="92" fontSize="12" fill="var(--c-muted)">
            立方框架空隙恰好契合放射性
          </text>
          <text x="370" y="110" fontSize="12" fill="var(--c-muted)">
            铯-137 (Cs⁺) 与铊 (Tl⁺) 离子半径
          </text>

          <text
            x="370"
            y="148"
            fontSize="13"
            fontWeight="600"
            fill="var(--c-prussian)"
          >
            2. 肠道离子交换（不入血）
          </text>
          <text x="370" y="168" fontSize="12" fill="var(--c-muted)">
            口服后截断肠肝循环，把放射性
          </text>
          <text x="370" y="186" fontSize="12" fill="var(--c-muted)">
            阳离子牢牢锁进蓝晶格排出体外
          </text>

          <text
            x="370"
            y="218"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
            fill="var(--c-ochre)"
          >
            WHO Essential Medicine · Radiogardase
          </text>
        </g>
      </svg>
    </div>

    <p className="m-0 mt-2.5 font-sans text-xs leading-relaxed text-faint">
      注：图示为不溶性普鲁士蓝三维立方配位网络中单个晶胞空腔捕获 Cs⁺
      的原理简图。
    </p>
  </section>
);
