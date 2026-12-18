"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type PublicRelease = {
  id: string;
  version: string;
  channel: string;
  platform: string;
  fileName: string;
  fileSize: number | null;
  sha256: string | null;
  releaseNotes: string;
  downloadCount: number;
  publishedAt: string;
};

const fallbackRelease: PublicRelease = {
  id: "release-0.1.5-win-x64",
  version: "0.1.5",
  channel: "stable",
  platform: "win-x64",
  fileName: "PackAgent-Setup-0.1.5-win-x64.exe",
  fileSize: 335010895,
  sha256: "0F1047D927531523AE4225B1732C4F0705F1C38F4EA7DF926FA27B871D368BE0",
  releaseNotes: "PackAgent 0.1.5：更新真实产品工作台 UI。",
  downloadCount: 0,
  publishedAt: "2026-12-18T00:00:00.000Z",
};

function formatBytes(bytes: number | null) {
  if (!bytes) return "大小待定";
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M4 9h10M10 5l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function DownloadPanel() {
  const [release, setRelease] = useState<PublicRelease | null>(fallbackRelease);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/releases/latest?platform=win-x64&channel=stable")
      .then(async (response) => {
        if (!response.ok) return { release: null };
        return (await response.json()) as { release: PublicRelease | null };
      })
      .then((data) => {
        if (active) setRelease(data.release || fallbackRelease);
      })
      .catch(() => {
        if (active) setRelease(fallbackRelease);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  async function copyHash() {
    if (!release?.sha256) return;

    try {
      await navigator.clipboard.writeText(release.sha256);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = release.sha256;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="download-card">
      <div className="download-icon" aria-hidden="true">
        <span />
        <i />
      </div>
      <div className="download-info">
        <span>PackAgent for Windows</span>
        <strong>
          {!loaded
            ? "正在检查最新版本…"
            : release
              ? `${formatBytes(release.fileSize)} · Windows 10 / 11`
              : "Windows 10 / 11 · 64-bit"}
        </strong>
      </div>
      <div className="download-spec">
        <span>版本</span>
        <strong>{release?.version || fallbackRelease.version}</strong>
      </div>
      {release ? (
        <a
          className="button button-white"
          href={`/api/download/${encodeURIComponent(release.id)}?source=website`}
        >
          下载 Windows 版
          <ArrowIcon />
        </a>
      ) : (
        <Link className="button button-white" href="/install">
          {loaded ? "安装与要求" : "查看最新版本"}
          <ArrowIcon />
        </Link>
      )}
      {release?.sha256 ? (
        <div className="download-verification">
          <div className="download-verification-head">
            <span>SHA256 完整校验值</span>
            <button type="button" onClick={copyHash} aria-live="polite">
              {copied ? "已复制" : "复制哈希"}
            </button>
          </div>
          <code>{release.sha256}</code>
          <div className="download-badges">
            {["0.1.4", "0.1.5"].includes(release.version) ? (
              <span className="unsigned-badge">当前版本未代码签名</span>
            ) : null}
            <span>下载后可用 SHA256 校验文件完整性</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
