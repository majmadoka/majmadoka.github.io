export const PrussianLatticeSvg = () => (
  <figure className="my-9 border-y border-line py-5">
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 600 240"
        className="w-full min-w-[460px]"
        role="img"
        aria-label="普鲁士蓝多孔立方晶格捕获放射性铯-137阳离子示意图"
      >
        <g
          stroke="var(--c-faint)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          fill="none"
        >
          <rect x="175" y="38" width="128" height="128" />
          <line x1="130" y1="78" x2="175" y2="38" />
          <line x1="258" y1="78" x2="303" y2="38" />
          <line x1="130" y1="206" x2="175" y2="166" />
          <line x1="258" y1="206" x2="303" y2="166" />
        </g>

        <rect
          x="130"
          y="78"
          width="128"
          height="128"
          stroke="var(--c-cobalt)"
          strokeWidth="2"
          fill="var(--c-subtle)"
          fillOpacity="0.6"
        />

        <circle
          cx="215"
          cy="122"
          r="21"
          fill="var(--c-accent)"
          fillOpacity="0.16"
        />
        <circle cx="215" cy="122" r="15" fill="var(--c-accent)" />
        <text
          x="215"
          y="126"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="ui-monospace, monospace"
          fontSize="11.5"
          fontWeight="600"
        >
          Cs⁺
        </text>

        <text
          x="194"
          y="71"
          textAnchor="middle"
          fill="var(--c-faint)"
          fontFamily="ui-monospace, monospace"
          fontSize="10.5"
        >
          — C≡N —
        </text>
        <text
          x="194"
          y="224"
          textAnchor="middle"
          fill="var(--c-faint)"
          fontFamily="ui-monospace, monospace"
          fontSize="10.5"
        >
          — C≡N —
        </text>

        <g
          fontFamily="ui-monospace, monospace"
          fontSize="9.5"
          fill="#ffffff"
          textAnchor="middle"
        >
          <circle cx="130" cy="78" r="12" fill="var(--c-cobalt)" />
          <text x="130" y="81.5">
            Fe²⁺
          </text>
          <circle cx="258" cy="78" r="12" fill="var(--c-ink)" />
          <text x="258" y="81.5" fill="var(--c-bg)">
            Fe³⁺
          </text>
          <circle cx="130" cy="206" r="12" fill="var(--c-ink)" />
          <text x="130" y="209.5" fill="var(--c-bg)">
            Fe³⁺
          </text>
          <circle cx="258" cy="206" r="12" fill="var(--c-cobalt)" />
          <text x="258" y="209.5">
            Fe²⁺
          </text>

          <circle cx="175" cy="38" r="6" fill="var(--c-faint)" />
          <circle cx="303" cy="38" r="6" fill="var(--c-faint)" />
          <circle cx="175" cy="166" r="6" fill="var(--c-faint)" />
          <circle cx="303" cy="166" r="6" fill="var(--c-faint)" />
        </g>

        <g fontFamily="-apple-system, PingFang SC, sans-serif">
          <text
            x="348"
            y="72"
            fontSize="13"
            fontWeight="600"
            fill="var(--c-ink)"
          >
            空腔大小刚好卡住目标
          </text>
          <text x="348" y="92" fontSize="12" fill="var(--c-muted)">
            立方骨架里的空隙，尺寸恰好吻合
          </text>
          <text x="348" y="110" fontSize="12" fill="var(--c-muted)">
            放射性铯-137 (Cs⁺) 与重金属铊 (Tl⁺)
          </text>

          <text
            x="348"
            y="152"
            fontSize="13"
            fontWeight="600"
            fill="var(--c-ink)"
          >
            只走肠道，不进血液
          </text>
          <text x="348" y="172" fontSize="12" fill="var(--c-muted)">
            吃下去后截住原本会在体内反复循环的
          </text>
          <text x="348" y="190" fontSize="12" fill="var(--c-muted)">
            放射性粒子，锁进笼子直接排出体外
          </text>
        </g>
      </svg>
    </div>

    <figcaption className="mt-3 text-xs leading-relaxed text-faint">
      普鲁士蓝的微观骨架由铁离子和氰根搭成三维方格，空腔大小刚好能锁住放射性铯（临床口服药
      Radiogardase 的原理简图）。
    </figcaption>
  </figure>
);
