import { Reveal } from "@/components/reveal";

const boxes = [
  {
    code: "0201",
    name: "标准纸箱",
    structure: "上下四片摇盖，适合常规运输包装。",
    materials: "瓦楞纸板",
  },
  {
    code: "0421",
    name: "翻盖展示盒",
    structure: "翻盖式展示结构，可用于打开后陈列。",
    materials: "瓦楞 / 白卡",
  },
  {
    code: "E005C",
    name: "飞机盒",
    structure: "一体翻盖结构，生成前检查面板轮廓自交。",
    materials: "瓦楞纸板",
  },
  {
    code: "C001GX",
    name: "锁扣盒",
    structure: "带锁扣闭合结构，执行底锁边界检查。",
    materials: "瓦楞 / 白卡",
  },
  {
    code: "K016A",
    name: "提手盒",
    structure: "带提手结构的携行包装。",
    materials: "瓦楞 / 白卡",
  },
] as const;

function BoxGlyph({ code }: { code: string }) {
  const paths: Record<string, string> = {
    "0201": "M14 28h62v29H14zM14 28 4 19v47l10 4M76 28l10-9v47l-10 4M4 55h82M14 57l-10 9v16l10-6M76 57l10 9v16l-10-6",
    "0421": "M12 26h66v29H12zM12 26 3 17v47l9 4M78 26l10-9v47l-10 4M12 55l-9 9v16l9-6M78 55l10 9v16l-10-6M26 15h38v11H26z",
    E005C: "M13 28h64v30H13zM13 28 4 19v47l9 4M77 28l10-9v47l-10 4M13 58l-9 9v14h82V67l-9-9M26 16h38v12H26z",
    C001GX: "M13 27h64v30H13zM13 27 4 18v47l9 4M77 27l10-9v47l-10 4M13 57l-9 9v15h82V66l-9-9M35 18h20v9H35z",
    K016A: "M13 29h64v29H13zM13 29 4 20v47l9 4M77 29l10-9v47l-10 4M13 58l-9 9v14h82V67l-9-9M34 20c0-12 22-12 22 0",
  };

  return (
    <svg viewBox="0 0 90 85" aria-hidden="true">
      <path
        d={paths[code]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BoxLibrary() {
  return (
    <section className="studio-library" id="capabilities" aria-labelledby="library-title">
      <div className="studio-container">
        <Reveal className="studio-section-head">
          <div>
            <span className="studio-kicker">SUPPORTED STRUCTURES</span>
            <h2 id="library-title">不是万能建模器。<br />先把手里的盒子做对。</h2>
          </div>
          <p>
            当前版本明确支持五种箱型。每种结构都有独立的轮廓、折线、材料兼容和 Blender
            折叠关系，而不是把参数套进一张示意图。
          </p>
        </Reveal>

        <div className="box-library-table" role="table" aria-label="PackAgent 支持的箱型">
          <div className="box-library-head" role="row">
            <span role="columnheader">结构</span>
            <span role="columnheader">名称</span>
            <span role="columnheader">使用范围</span>
            <span role="columnheader">当前材料</span>
          </div>
          {boxes.map((box) => (
            <div className="box-library-row" role="row" key={box.code}>
              <div className="box-library-code" role="cell">
                <BoxGlyph code={box.code} />
                <strong>{box.code}</strong>
              </div>
              <div className="box-library-name" role="cell">
                <strong>{box.name}</strong>
                <span>同版 2D / 3D / Blender</span>
              </div>
              <p role="cell">{box.structure}</p>
              <span className="box-library-material" role="cell">{box.materials}</span>
            </div>
          ))}
        </div>

        <div className="box-library-rules">
          <div>
            <strong>输入范围</strong>
            <span>长 50–2000 · 宽 50–1200 · 高 50–1500 mm</span>
          </div>
          <div>
            <strong>纸厚范围</strong>
            <span>0.2–5 mm；实际组合仍按箱型规则校验</span>
          </div>
          <div>
            <strong>检查边界</strong>
            <span>结构检查不能替代纸盒厂审核和实物打样</span>
          </div>
        </div>
      </div>
    </section>
  );
}
