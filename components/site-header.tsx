"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "产品", href: "/#product", section: "product" },
  { label: "工作流", href: "/#workflow", section: "workflow" },
  { label: "成果", href: "/#outputs", section: "outputs" },
  { label: "能力", href: "/#capabilities", section: "capabilities" },
  { label: "安装", href: "/install", section: "install" },
  { label: "下载", href: "/#download", section: "download" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [darkHeader, setDarkHeader] = useState(false);

  useEffect(() => {
    const sectionIds = [
      "workflow",
      "product",
      "outputs",
      "capabilities",
      "privacy",
      "download",
    ];
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      setActive(window.location.pathname === "/install" ? "install" : "");

      if (window.location.pathname !== "/") return;

      let current = "";
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (node && window.scrollY >= node.offsetTop - 150) current = id;
      }
      setActive(current);

      const headerLine = 72;
      setDarkHeader(
        Array.from(
          document.querySelectorAll<HTMLElement>('[data-header-theme="dark"]'),
        ).some((node) => {
          const rect = node.getBoundingClientRect();
          return rect.top <= headerLine && rect.bottom >= headerLine;
        }),
      );
    };

    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  function handleNavigation(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    setOpen(false);
    const nextSection = links.find((link) => link.href === href)?.section;
    if (nextSection) setActive(nextSection);
    if (!href.startsWith("/#")) return;

    const target = document.querySelector(href.slice(1));
    if (!target || window.location.pathname !== "/") return;

    event.preventDefault();
    target.scrollIntoView({ block: "start", behavior: "auto" });
    window.history.replaceState(null, "", href.slice(1));
  }

  return (
    <>
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <header
        className={[
          "site-header",
          scrolled ? "is-scrolled" : "",
          darkHeader ? "on-dark" : "",
        ].filter(Boolean).join(" ")}
      >
      <a className="brand" href="/" aria-label="PackAgent 首页">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>PackAgent</span>
      </a>

      <nav
        id="mobile-navigation"
        className={`main-nav ${open ? "is-open" : ""}`}
        aria-label="主导航"
      >
        {links.map(({ label, href, section }) => (
          <a
            key={href}
            href={href}
            className={active === section ? "is-active" : ""}
            aria-current={active === section ? "page" : undefined}
            onClick={(event) => handleNavigation(event, href)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <span className="version-pill">v0.1.5</span>
        <a
          className="button button-small"
          href="/#download"
          onClick={(event) => handleNavigation(event, "/#download")}
        >
          获取 PackAgent
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      </header>
    </>
  );
}
