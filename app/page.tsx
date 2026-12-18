import Link from "next/link";
import { BoxLibrary } from "@/components/box-library";
import { DownloadPanel } from "@/components/download-panel";
import { FeedbackForm } from "@/components/feedback-form";
import { OutputShowcase } from "@/components/output-showcase";
import { SiteHeader } from "@/components/site-header";
import { StudioWorkbench } from "@/components/studio-workbench";
import { WorkflowDemo } from "@/components/workflow-demo";
import "./redesign.css";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M4 9h10M10 5l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function GeometrySection() {
  return (
    <section className="studio-geometry" id="product" aria-labelledby="geometry-title">
      <div className="studio-container studio-geometry-grid">
        <div className="geometry-copy">
          <span className="studio-kicker">DETERMINISTIC GEOMETRY</span>
          <h2 id="geometry-title">尺寸先被确认，<br />刀模才开始生成。</h2>
          <p>
            PackAgent 的目标盒内尺寸、材料和纸厚先经过规则校验，再由固定几何程序生成切线、
            压线与面板。改一个参数，就会得到新的规格版本，不会混用旧模型。
          </p>

          <div className="geometry-rules" aria-label="几何与输入规则">
            <div>
              <span>盒内长 / 宽 / 高</span>
              <strong>50–2000 / 50–1200 / 50–1500 mm</strong>
            </div>
            <div>
              <span>纸板厚度</span>
              <strong>0.2–5 mm</strong>
            </div>
            <div>
              <span>DXF 曲线离散误差</span>
              <strong>最大弦高 0.02 mm</strong>
            </div>
            <div>
              <span>轮廓检查</span>
              <strong>E005C 面板自交直接阻断</strong>
            </div>
          </div>
        </div>

        <div className="geometry-board" aria-label="0421 刀模结构示例">
          <div className="geometry-board-head">
            <div>
              <span>DIELINE / 0421</span>
              <strong>翻盖展示盒</strong>
            </div>
            <div className="geometry-revision">
              <i />
              REV. 06 · 已确认
            </div>
          </div>

          <div className="geometry-dieline-canvas">
            <svg viewBox="0 0 780 520" role="img" aria-label="300×200×50 毫米翻盖展示盒刀模">
              <defs>
                <linearGradient id="studio-cut" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#101a35" />
                  <stop offset="1" stopColor="#4260a7" />
                </linearGradient>
              </defs>
              <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                <path
                  d="M140 177h500v146H140zM140 177 82 139v210l58 26M640 177l58-39v211l-58 26M140 323l-58 52v96l58-33M640 323l58 52v95l-58-32M82 471h558v-62"
                  stroke="url(#studio-cut)"
                  strokeWidth="2.4"
                />
                <path
                  d="M236 177v146M332 177v146M430 177v146M528 177v146M140 323h500M82 375h558M82 471h558M199 138h23v39h-23zM295 138h23v39h-23zM403 138h23v39h-23zM499 138h23v39h-23z"
                  stroke="#c08037"
                  strokeWidth="1.5"
                  strokeDasharray="7 5"
                />
              </g>
              <g fill="#69758e" fontFamily="sans-serif" fontSize="11">
                <text x="390" y="102" textAnchor="middle">300 mm</text>
                <text x="714" y="258">50 mm</text>
                <text x="38" y="394">200 mm</text>
              </g>
              <g fill="#2058e8">
                <circle cx="140" cy="177" r="5" />
                <circle cx="640" cy="323" r="5" />
                <circle cx="82" cy="471" r="5" />
              </g>
            </svg>
            <span className="geometry-tag geometry-tag-a">CUT / 切线</span>
            <span className="geometry-tag geometry-tag-b">CREASE / 压线</span>
          </div>

          <div className="geometry-board-foot">
            <span>目标盒内尺寸 300 × 200 × 50 mm</span>
            <strong>SVG · PDF · DXF</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrivacySection() {
  const facts = [
    {
      label: "PROJECT",
      title: "项目与规格",
      detail: "JSON 保存在当前用户的数据目录，不随安装包上传。",
    },
    {
      label: "MEDIA",
      title: "Artwork 与渲染",
      detail: "贴图 PNG、.blend、GLB 和渲染图留在本机。",
    },
    {
      label: "NETWORK",
      title: "DeepSeek 是可选能力",
      detail: "只有用户发起对话或视觉检查时，相关材料才发送到云端。",
    },
    {
      label: "SECRET",
      title: "API Key 不返回浏览器",
      detail: "服务只显示“已配置”状态，不把密钥值返回到页面。",
    },
  ];

  return (
    <section
      className="studio-privacy"
      id="privacy"
      data-header-theme="dark"
      aria-labelledby="privacy-title"
    >
      <div className="studio-container studio-privacy-grid">
        <div className="studio-privacy-copy">
          <span className="studio-kicker studio-kicker-light">LOCAL BY ARCHITECTURE</span>
          <h2 id="privacy-title">默认在本机。<br />联网由你决定。</h2>
          <p>
            官网运行在云端；PackAgent 工作台包含云端依赖，但官网不会隐藏这一点。
            手工规格、几何生成、导出与本机 Blender 流程都可以在不连接 AI 的情况下使用。
          </p>
          <div className="privacy-address">
            <span className="privacy-pulse" />
            Local service
            <code>127.0.0.1:3077–3090</code>
          </div>
        </div>

        <div className="privacy-ledger">
          {facts.map((fact) => (
            <div key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.title}</strong>
              <p>{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://packagent-website-vm2o.vercel.app";
  const canonicalSiteUrl = siteUrl.replace(/\/$/, "");
  const softwareSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalSiteUrl}/#software`,
        name: "PackAgent",
        applicationCategory: "DesignApplication",
        operatingSystem: "Windows 10, Windows 11",
        description:
          "将自然语言需求、包装规格、二维刀模、折叠预览与 Blender 模型连接为同一条本地设计流程。",
        softwareVersion: "0.1.5",
        license: "https://opensource.org/license/mit",
        codeRepository:
          "https://github.com/germansparrow95-bit/packagent-website",
        downloadUrl:
          "https://github.com/germansparrow95-bit/packagent-website/releases/tag/v0.1.5",
        url: canonicalSiteUrl,
        publisher: { "@id": `${canonicalSiteUrl}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${canonicalSiteUrl}/#website`,
        url: canonicalSiteUrl,
        name: "PackAgent",
        inLanguage: "zh-CN",
        publisher: { "@id": `${canonicalSiteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${canonicalSiteUrl}/#organization`,
        name: "PackAgent",
        url: canonicalSiteUrl,
        sameAs: ["https://github.com/germansparrow95-bit/packagent-website"],
        logo: {
          "@type": "ImageObject",
          url: `${canonicalSiteUrl}/icon.svg`,
        },
      },
    ],
  };

  return (
    <div className="studio-shell">
      <SiteHeader />
      <main id="main-content">
        <section className="studio-hero" id="top">
          <div className="studio-hero-grid" aria-hidden="true" />
          <div className="studio-container studio-hero-layout">
            <div className="studio-hero-copy">
              <div className="studio-hero-status">
                <span />
                PACKAGENT 0.1.5
                <i>Windows Desktop</i>
              </div>
              <h1>
                包装设计，
                <br />
                从需求到刀模。
              </h1>
              <p>
                描述产品、确认尺寸，PackAgent 生成二维刀模与可折叠模型，
                并导出 SVG、PDF、DXF、GLB 和 Blender 文件。
              </p>
              <div className="studio-hero-actions">
                <a className="studio-button studio-button-ghost" href="#workflow">
                  查看完整流程
                  <ArrowIcon />
                </a>
                <a className="studio-button studio-button-primary" href="#download">
                  下载 Windows 版
                  <ArrowIcon />
                </a>
              </div>
              <div className="studio-hero-facts">
                <div>
                  <strong>5</strong>
                  <span>受支持箱型</span>
                </div>
                <div>
                  <strong>0.02 mm</strong>
                  <span>DXF 最大弦高误差</span>
                </div>
                <div>
                  <strong>1:1</strong>
                  <span>同版 2D / 3D / 文件</span>
                </div>
              </div>
            </div>

            <div className="studio-workbench-wrap">
              <span className="studio-float-label studio-float-label-top">
                <i />
                真实布局示意 · 当前规格已确认
              </span>
              <StudioWorkbench />
              <span className="studio-float-label studio-float-label-bottom">
                SVG · PDF · DXF · GLB · .blend
              </span>
            </div>
          </div>
        </section>

        <section className="studio-process" id="workflow" aria-labelledby="workflow-title">
          <div className="studio-container">
            <div className="studio-section-head">
              <div>
                <span className="studio-kicker">FOUR CHECKPOINTS</span>
                <h2 id="workflow-title">四个阶段，<br />每一步都有可检查的结果。</h2>
              </div>
              <p>
                AI 只负责理解需求，规则程序负责几何，最终规格必须由用户确认。
                每次规格变化都会形成新版本，旧刀模和模型不会继续冒充当前结果。
              </p>
            </div>
            <WorkflowDemo />
          </div>
        </section>

        <GeometrySection />
        <OutputShowcase />
        <BoxLibrary />
        <PrivacySection />
        <FeedbackForm />

        <section className="studio-download" id="download" aria-labelledby="download-title">
          <div className="studio-download-orbit" aria-hidden="true" />
          <div className="studio-container studio-download-grid">
            <div className="studio-download-copy">
              <span className="studio-kicker studio-kicker-light">PACKAGENT FOR WINDOWS</span>
              <h2 id="download-title">从第一个盒子开始。</h2>
              <p>
                Windows 10 / 11 64 位。可在安装时选择已有 Blender，或使用安装包内置的
                Blender 5.2.2 LTS。macOS 与 Linux 当前不受支持。
              </p>
              <div className="studio-download-disclaimer">
                <strong>投产前必须完成</strong>
                <span>
                  由纸盒厂核对刀模、纸厚和压痕，并制作实物样品。当前输出用于设计检查与首版打样。
                </span>
              </div>
            </div>
            <DownloadPanel />
          </div>
        </section>
      </main>

      <footer className="studio-footer">
        <div className="studio-container studio-footer-main">
          <div className="studio-footer-brand">
            <a className="brand brand-footer" href="/#top">
              <span className="brand-mark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>PackAgent</span>
            </a>
            <p>包装结构设计辅助工具。把 AI 理解、几何生成和 Blender 模型放进同一个版本。</p>
          </div>
          <div className="studio-footer-links">
            <div>
              <strong>产品</strong>
              <a href="#workflow">工作流</a>
              <a href="#product">几何规则</a>
              <a href="#outputs">成果输出</a>
              <a href="#capabilities">支持箱型</a>
            </div>
            <div>
              <strong>交付</strong>
              <Link href="/install">安装说明</Link>
              <Link href="/privacy">数据与隐私</Link>
              <a href="#download">Windows 下载</a>
            </div>
            <div>
              <strong>开源</strong>
              <a
                href="https://github.com/germansparrow95-bit/packagent-website"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://github.com/germansparrow95-bit/packagent-website/releases/tag/v0.1.5"
                target="_blank"
                rel="noreferrer"
              >
                Release
              </a>
              <span>MIT License</span>
            </div>
          </div>
        </div>
        <div className="studio-container studio-footer-bottom">
          <span>© 2026 PackAgent</span>
          <span>设计辅助软件，不替代结构工程师、纸盒厂与实物测试。</span>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
    </div>
  );
}
