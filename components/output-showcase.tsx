import { Reveal } from "@/components/reveal";

function OutputDieline() {
  return (
    <svg viewBox="0 0 760 390" role="img" aria-label="0421 包装刀模与折线示例">
      <defs>
        <linearGradient id="showcase-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eee9df" />
        </linearGradient>
      </defs>
      <rect width="760" height="390" rx="24" fill="url(#showcase-paper)" />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M127 106h506v137H127zM127 106 74 71v191l53 28M633 106l54-35v191l-54 28M127 243l-53 45v75l53-31M633 243l54 45v75l-54-31M74 363h559v-44"
          stroke="#1d1d1f"
          strokeWidth="2.2"
        />
        <path
          d="M211 106v137M297 106v137M390 106v137M476 106v137M127 243h506M74 288h559M74 363h559M180 71h24v35h-24zM266 71h24v35h-24zM359 71h24v35h-24zM445 71h24v35h-24z"
          stroke="#b28750"
          strokeWidth="1.4"
          strokeDasharray="6 5"
        />
      </g>
      <g fill="#a3a09a" fontFamily="sans-serif" fontSize="10">
        <text x="380" y="55" textAnchor="middle">300 mm</text>
        <text x="704" y="180">50 mm</text>
        <text x="38" y="326">200 mm</text>
      </g>
      <g fill="#1d1d1f">
        <circle cx="127" cy="106" r="4" />
        <circle cx="633" cy="243" r="4" />
        <circle cx="74" cy="363" r="4" />
      </g>
    </svg>
  );
}

function OutputBox() {
  return (
    <svg viewBox="0 0 420 260" role="img" aria-label="包装盒三维折叠效果示例">
      <defs>
        <linearGradient id="showcase-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eee6d8" />
          <stop offset="1" stopColor="#c9bca6" />
        </linearGradient>
        <linearGradient id="showcase-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cfc3ae" />
          <stop offset="1" stopColor="#918573" />
        </linearGradient>
      </defs>
      <ellipse cx="217" cy="226" rx="126" ry="22" fill="#9a8e7a" opacity=".16" />
      <path
        d="M63 111 208 66 358 124 217 177Z"
        fill="#fffaf1"
        stroke="#7d7568"
        strokeWidth="1.4"
      />
      <path
        d="M63 111 217 177 217 226 63 156Z"
        fill="#ddd3c1"
        stroke="#7d7568"
        strokeWidth="1.4"
      />
      <path
        d="M217 177 358 124 358 175 217 226Z"
        fill="url(#showcase-front)"
        stroke="#7d7568"
        strokeWidth="1.4"
      />
      <path
        d="M208 66 358 124 358 175 217 177Z"
        fill="url(#showcase-side)"
        stroke="#7d7568"
        strokeWidth="1.4"
        opacity=".86"
      />
      <path d="M150 101 217 177 289 113" fill="none" stroke="#a29684" strokeWidth="1" />
      <rect x="265" y="158" width="48" height="25" rx="2" fill="#1d1d1f" opacity=".78" />
    </svg>
  );
}

function RenderGrid() {
  return (
    <div className="render-grid" role="img" aria-label="四张 Blender 渲染图示例">
      <span className="render-frame render-frame-top"><i /></span>
      <span className="render-frame render-frame-side"><i /></span>
      <span className="render-frame render-frame-front"><i /></span>
      <span className="render-frame render-frame-hero"><i /></span>
    </div>
  );
}

export function OutputShowcase() {
  return (
    <section className="output-section" id="outputs" aria-labelledby="outputs-title">
      <div className="section-inner">
        <Reveal className="output-heading">
          <div>
            <span className="eyebrow">One revision, every output</span>
            <h2 id="outputs-title">一份规格，<br />四种一致表达。</h2>
          </div>
          <p>
            网页刀模、折叠模型、渲染图和交换文件都来自同一个已确认版本。
            不是拼图式截图，而是可以继续检查、交付和打样的结构。
          </p>
        </Reveal>

        <div className="output-grid">
          <Reveal className="output-card output-card-dieline">
            <div className="output-card-head">
              <div>
                <span className="output-type">2D / DIELINE</span>
                <h3>先看清结构。</h3>
              </div>
              <span className="output-revision">REV. 06</span>
            </div>
            <div className="output-dieline-frame">
              <OutputDieline />
              <span className="output-tag output-tag-size">300 × 200 × 50 mm</span>
              <span className="output-tag output-tag-type">0421 · 翻盖展示盒</span>
            </div>
            <div className="output-card-foot">
              <span>CUT / CREASE</span>
              <span>SVG · PDF · DXF</span>
            </div>
          </Reveal>

          <div className="output-side">
            <Reveal className="output-card output-card-model" delay={60}>
              <div className="output-model-copy">
                <span className="output-type">3D / GLB</span>
                <h3>折叠可验证。</h3>
                <p>Blender 关键帧与网页预览共享同一组面板和折线。</p>
              </div>
              <div className="output-model-visual">
                <OutputBox />
                <span className="animation-chip"><i /> 24 FPS</span>
              </div>
            </Reveal>

            <div className="output-pair">
              <Reveal className="output-card output-card-render" delay={80}>
                <span className="output-type">RENDER / 768PX</span>
                <h3>四个检查视角。</h3>
                <RenderGrid />
              </Reveal>

              <Reveal className="output-card output-card-layers" delay={120}>
                <span className="output-type">DXF / LAYERS</span>
                <h3>图层清晰交付。</h3>
                <div className="layer-stack" aria-hidden="true">
                  <span className="layer layer-cut">CUT</span>
                  <span className="layer layer-crease">CREASE</span>
                  <span className="layer layer-perf">PERF</span>
                </div>
                <p>mm 单位，曲线按 0.02 mm 最大弦高误差离散。</p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
