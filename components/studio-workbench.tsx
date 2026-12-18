function MiniDieline() {
  return (
    <svg viewBox="0 0 520 250" aria-hidden="true">
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M116 67h288v83H116zM116 67 82 43v121l34 25M404 67l35-25v121l-35 25M116 150l-34 34v48l34-25M404 150l34 34v48l-34-25M82 259h356v-27"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M188 67v83M260 67v83M332 67v83M116 150h288M82 208h356M82 259h356"
          stroke="#bd7b32"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
      </g>
      <g fill="#7b879e" fontFamily="sans-serif" fontSize="8">
        <text x="260" y="34" textAnchor="middle">180 mm</text>
        <text x="45" y="178">70 mm</text>
      </g>
    </svg>
  );
}

export function StudioWorkbench() {
  return (
    <div className="studio-workbench" aria-label="PackAgent 包装设计工作台示例界面">
      <div className="workbench-topbar">
        <div className="workbench-brand">
          <span>PA</span>
          <strong>耳机快递包装</strong>
          <small>示例项目</small>
        </div>
        <div className="workbench-top-actions">
          <i>ALL CHANGES SAVED</i>
          <b>REV. 06</b>
        </div>
      </div>

      <div className="workbench-body">
        <aside className="workbench-rail" aria-hidden="true">
          <span className="is-active">01</span>
          <span>02</span>
          <span>03</span>
          <span>04</span>
        </aside>

        <section className="workbench-chat">
          <span className="panel-kicker">需求对话</span>
          <p className="wb-user-bubble">
            给一副耳机做快递包装。大约 15 × 8 × 4 厘米，希望开箱利落一些。
          </p>
          <p className="wb-ai-bubble">
            产品尺寸已换算为 150 × 80 × 40 mm。还需确认纸板实测厚度；首版打样可先给出待确认的盒内尺寸与内托余量。
          </p>
        </section>

        <section className="workbench-spec">
          <span className="panel-kicker">工程规格</span>
          <div className="wb-spec-row">
            <span>箱型</span>
            <strong>E005C · 飞机盒</strong>
          </div>
          <div className="wb-spec-row">
            <span>目标盒内尺寸</span>
            <strong>180 × 110 × 70</strong>
          </div>
          <div className="wb-spec-row">
            <span>纸板实测厚度</span>
            <strong>3.0 mm</strong>
          </div>
          <div className="workbench-pass">
            <i />
            参数完整 · 可确认
          </div>
        </section>

        <section className="workbench-preview">
          <div className="workbench-preview-head">
            <span className="is-active">2D 刀模</span>
            <span>3D 折叠</span>
            <small>SVG · PDF · DXF</small>
          </div>
          <div className="workbench-canvas">
            <div className="workbench-grid" />
            <MiniDieline />
            <span className="workbench-dimension-tag">180 × 110 × 70 mm</span>
            <span className="workbench-fold-tag">
              <i />
              折叠进度 87%
            </span>
          </div>
          <div className="workbench-preview-foot">
            <span>面板 18</span>
            <span>切线 24</span>
            <span>压线 14</span>
            <strong>同版几何</strong>
          </div>
        </section>
      </div>
    </div>
  );
}
