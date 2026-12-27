export const WhaleImpulseSvg = () => (
  <figure className="my-9 border-y border-line py-5">
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 600 210"
        className="w-full min-w-[460px]"
        role="img"
        aria-label="人类稳态周期元音波形与抹香鲸100微秒宽带瞬态脉冲的物理对比"
      >
        <text
          x="8"
          y="24"
          fontFamily="-apple-system, PingFang SC, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          fill="var(--c-ink)"
        >
          人类元音 /a/：准周期稳态波形（约 100–200 毫秒）
        </text>
        <line
          x1="8"
          y1="62"
          x2="592"
          y2="62"
          stroke="var(--c-line)"
          strokeWidth="1"
        />
        <path
          d="M8 62 Q18 38 28 62 T48 62 T68 62 T88 62 T108 62 T128 62 T148 62 T168 62 T188 62 T208 62 T228 62 T248 62 T268 62 T288 62 T308 62 T328 62 T348 62 T368 62 T388 62 T408 62 T428 62 T448 62 T468 62 T488 62 T508 62 T528 62 T548 62 T568 62"
          fill="none"
          stroke="var(--c-cobalt)"
          strokeWidth="1.8"
        />
        <text
          x="8"
          y="94"
          fontFamily="-apple-system, PingFang SC, sans-serif"
          fontSize="11"
          fill="var(--c-muted)"
        >
          声带持续振动加口腔主动滤波，这是线性预测编码（LPC）的设计前提
        </text>

        <line
          x1="8"
          y1="112"
          x2="592"
          y2="112"
          stroke="var(--c-line)"
          strokeDasharray="3 3"
        />

        <text
          x="8"
          y="138"
          fontFamily="-apple-system, PingFang SC, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          fill="var(--c-ink)"
        >
          抹香鲸单次咔嗒声：超短宽带瞬态脉冲（仅约 100 微秒）
        </text>
        <line
          x1="8"
          y1="176"
          x2="592"
          y2="176"
          stroke="var(--c-line)"
          strokeWidth="1"
        />
        <path
          d="M8 176 L112 176 L116 140 L120 202 L124 158 L128 188 L132 172 L138 176 L202 176 L205 165 L208 184 L211 174 L216 176 L292 176 L295 170 L298 180 L301 176 L592 176"
          fill="none"
          stroke="var(--c-accent)"
          strokeWidth="2"
        />
        <text
          x="122"
          y="202"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fill="var(--c-accent)"
        >
          主脉冲 ~0.1ms
        </text>
        <text
          x="206"
          y="202"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fill="var(--c-faint)"
        >
          颅腔被动回声 p1 / p2 ...
        </text>
      </svg>
    </div>

    <figcaption className="mt-3 text-xs leading-relaxed text-faint">
      时间尺度相差近一千倍：拿面向稳态语音的 LPC 强行拟合 100
      微秒瞬态脉冲，很容易把鲸脑油油囊的被动脉冲响应误判成主动构音的元音共振峰。
    </figcaption>
  </figure>
);
