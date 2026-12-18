import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "数据与隐私说明 — PackAgent",
  description: "PackAgent 官网的反馈数据、Cookie、第三方服务与桌面软件本机数据边界。",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="install-page" id="main-content">
        <div className="install-hero">
          <span className="eyebrow">Data & Privacy</span>
          <h1>数据与隐私说明</h1>
          <p>
            本页根据当前官网代码说明实际存在的数据处理行为。它不声称覆盖桌面软件之外的
            其他网站或服务，也不替代正式运营后的法律文本。
          </p>
          <Link className="button button-primary" href="/">返回官网</Link>
        </div>

        <section className="install-grid">
          <article>
            <span className="install-number">01</span>
            <h2>反馈表单</h2>
            <p>
              表单可提交称呼、可选邮箱、反馈类别和正文。数据会写入官网配置的 libSQL/Turso
              数据库，用于项目团队查看、回复和产品评审，不会公开展示，也不会写入用户电脑上的
              PackAgent 项目文件。
            </p>
          </article>
          <article>
            <span className="install-number">02</span>
            <h2>Cookie 与第三方脚本</h2>
            <p>
              当前官网源码未接入广告、分析或追踪脚本，也未设置站点 Cookie。
              GitHub 链接和安装包下载会跳转到 GitHub，由第三方按照其自身规则处理访问数据。
            </p>
          </article>
          <article>
            <span className="install-number">03</span>
            <h2>DeepSeek 与云端能力</h2>
            <p>
              当前官网不调用 DeepSeek，也不会把反馈表单内容发送给 DeepSeek。
              桌面软件 PackAgent 的 AI 功能属于单独的可选能力，只会在用户主动使用时发送相关材料。
            </p>
          </article>
          <article>
            <span className="install-number">04</span>
            <h2>桌面软件的本机数据</h2>
            <p>
              官网本身不会访问用户电脑上的 PackAgent 文件。桌面软件的项目、Artwork、模型和
              渲染结果保存在本机用户目录，API Key 由本机服务端读取，不返回浏览器。
            </p>
          </article>
        </section>

        <section className="install-notice">
          <strong>当前范围与待补充信息</strong>
          <p>
            当前仓库没有配置自动过期或定期删除反馈的机制，也没有预置正式运营主体、联系邮箱和
            人工删除流程。官网正式对外运营前，应由运营方补充这些信息并更新本页。
          </p>
          <a
            className="button button-light install-download-link"
            href="https://github.com/germansparrow95-bit/packagent-website"
            target="_blank"
            rel="noreferrer"
          >
            查看开源仓库
          </a>
        </section>
      </main>
    </>
  );
}
