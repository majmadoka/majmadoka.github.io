export const WhaleImpulseSvg = () => (
  <section
    aria-label="人类稳态元音与抹香鲸瞬态脉冲时间尺度对比"
    className="my-8 rounded-lg border border-rule bg-surface p-5"
  >
    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 font-sans text-xs font-semibold tracking-wider text-prussian">
      <span>物理尺度鸿沟：为什么拿语音 LPC 测咔嗒声可能产生「幻听」</span>
      <span className="font-mono text-[11px] font-normal text-faint">
        100 ms vs 100 μs (1,000×)
      </span>
    </div>

    <div className="w-full overflow-x-auto rounded-md border border-rule bg-paper p-3">
      <svg
        viewBox="0 0 600 220"
        className="w-full min-w-[460px]"
        role="img"
        aria-label="人类稳态周期元音波形与抹香鲸100微秒宽带瞬态脉冲的物理对比"
      >
        <text
          x="16"
          y="28"
          fontFamily="-apple-system, PingFang SC, sans-serif"
          fontSize="13"
          fontWeight="600"
          fill="var(--c-prussian)"
        >
          人类元音 /a/：准周期稳态波形（持续 ~100–200 毫秒）
        </text>
        <line
          x1="16"
          y1="68"
          x2="584"
          y2="68"
          stroke="var(--c-rule)"
          strokeWidth="1"
        />
        <path
          d="M16 68 Q26 42 36 68 T56 68 T76 68 T96 68 T116 68 T136 68 T156 68 T176 68 T196 68 T216 68 T236 68 T256 68 T276 68 T296 68 T316 68 T336 68 T356 68 T376 68 T396 68 T416 68 T436 68 T456 68 T476 68 T496 68 T516 68 T536 68 T556 68 T576 68"
          fill="none"
          stroke="var(--c-prussian)"
          strokeWidth="2"
        />
        <text
          x="16"
          y="102"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fill="var(--c-muted)"
        >
          声带持续振动 + 舌位/口腔主动滤波 → 线性预测编码 (LPC) 的设计前提
        </text>

        <line
          x1="16"
          y1="120"
          x2="584"
          y2="120"
          stroke="var(--c-rule)"
          strokeDasharray="4 4"
        />

        <text
          x="16"
          y="146"
          fontFamily="-apple-system, PingFang SC, sans-serif"
          fontSize="13"
          fontWeight="600"
          fill="var(--c-sakura)"
        >
          抹香鲸单次咔嗒声：超短宽带瞬态脉冲（仅 ~100 微秒）
        </text>
        <line
          x1="16"
          y1="184"
          x2="584"
          y2="184"
          stroke="var(--c-rule)"
          strokeWidth="1"
        />
        <path
          d="M16 184 L120 184 L124 146 L128 214 L132 166 L136 196 L140 180 L146 184 L210 184 L213 172 L216 192 L219 182 L224 184 L300 184 L303 178 L306 188 L309 184 L584 184"
          fill="none"
          stroke="var(--c-sakura)"
          strokeWidth="2.2"
        />
        <text
          x="130"
          y="210"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fill="var(--c-sakura)"
        >
          主脉冲 (~0.1ms)
        </text>
        <text
          x="212"
          y="210"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fill="var(--c-faint)"
        >
          颅腔被动回声 p1 / p2 ...
        </text>
      </svg>
    </div>

    <p className="m-0 mt-2.5 font-sans text-xs leading-relaxed text-faint">
      Spisländer 指出：LPC 是为人类稳态周期波形构建的算法；强行拟合 100
      微秒的瞬态冲击波，很可能把鲸脑油油囊的被动脉冲响应误读成了主动构音的「元音共振峰」。
    </p>
  </section>
);
