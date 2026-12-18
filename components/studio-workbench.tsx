export function StudioWorkbench() {
  return (
    <figure className="real-app-shot">
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet="/packagent-workbench-800.jpg"
          type="image/jpeg"
        />
        <img
          src="/packagent-workbench.png"
          width="1600"
          height="950"
          alt="改版后的 PackAgent 真实桌面工作台：左侧项目记录，中间需求对话与工程规格，右侧二维刀模、三维折叠和 Artwork 面板"
          loading="eager"
          decoding="async"
        />
      </picture>
    </figure>
  );
}
