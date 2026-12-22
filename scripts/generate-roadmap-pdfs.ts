import { execFile } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import { roadmapsData } from "../src/data/roadmaps.ts";
import { siteConfig } from "../src/config/site.ts";
import type { GoogleColorToken, RoadmapGuide, RoadmapPhase } from "../src/types/index.ts";

const execFileAsync = promisify(execFile);

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUTPUT_DIR = join(process.cwd(), "public", "roadmaps");
const TMP_DIR = join(process.cwd(), ".tmp-roadmap-pdfs");

const COLOR_TOKENS: Record<
  GoogleColorToken,
  { hex: string; soft: string; text: string; border: string }
> = {
  blue: { hex: "#4285F4", soft: "#E8F0FE", text: "#1967D2", border: "#B7D1FA" },
  red: { hex: "#EA4335", soft: "#FCE8E6", text: "#C5221F", border: "#F4B8B2" },
  yellow: { hex: "#FBBC04", soft: "#FEF7E0", text: "#B06000", border: "#F9DE88" },
  green: { hex: "#34A853", soft: "#E6F4EA", text: "#137333", border: "#A8D9B5" },
};

function esc(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function googleMarkSvg(width = 36): string {
  const height = Math.round(width * 0.62);
  return `<svg width="${width}" height="${height}" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="17.5" width="20" height="7" rx="3.5" transform="rotate(-35 4 17.5)" fill="#EA4335"/>
    <rect x="8" y="16.5" width="20" height="7" rx="3.5" transform="rotate(35 8 16.5)" fill="#4285F4"/>
    <rect x="40" y="5.5" width="20" height="7" rx="3.5" transform="rotate(35 40 5.5)" fill="#34A853"/>
    <rect x="36" y="28.5" width="20" height="7" rx="3.5" transform="rotate(-35 36 28.5)" fill="#FBBC04"/>
  </svg>`;
}

function fourColorBar(height = "5px"): string {
  return `<div style="display:grid;grid-template-columns:repeat(4,1fr);height:${height};width:100%;">
    <div style="background:#4285F4;"></div>
    <div style="background:#EA4335;"></div>
    <div style="background:#FBBC04;"></div>
    <div style="background:#34A853;"></div>
  </div>`;
}

function pageHeader(guide: RoadmapGuide, pageLabel: string): string {
  return `<div class="page-head">
    <div class="page-head-left">
      ${googleMarkSvg(24)}
      <span class="page-head-brand">GDG on Campus · Amity University Patna</span>
    </div>
    <div class="page-head-right">${esc(guide.shortTitle)} Roadmap &nbsp;·&nbsp; ${pageLabel}</div>
  </div>`;
}

function pageFooter(guide: RoadmapGuide, pageNum: number, totalPages: number): string {
  return `<div class="page-foot">
    <span>gdgocaup.vercel.app/roadmaps/${esc(guide.slug)}</span>
    <span>AY ${esc(siteConfig.academicYear)} &nbsp;·&nbsp; Page ${pageNum} of ${totalPages}</span>
  </div>`;
}

function renderPhaseCard(
  phase: RoadmapPhase,
  c: { hex: string; soft: string; text: string; border: string }
): string {
  const items = phase.learnItems
    .map(
      (item) => `<li class="step-item">
        <span class="checkbox"></span>
        <div class="step-copy">
          <div class="step-label">${esc(item.label)}</div>
          <div class="step-detail">${esc(item.detail)}</div>
        </div>
      </li>`
    )
    .join("");

  const tools = phase.tools
    .map((t) => `<span class="tool-chip">${esc(t)}</span>`)
    .join("");

  return `<article class="phase-card">
    <div class="phase-head">
      <div class="phase-head-left">
        <div class="phase-num" style="background:${c.hex};">${esc(phase.number)}</div>
        <div>
          <div class="phase-title-row">
            <h3 class="phase-title">${esc(phase.title)}</h3>
            <span class="phase-time">${esc(phase.timeframe)}</span>
          </div>
          <p class="phase-summary">${esc(phase.summary)}</p>
        </div>
      </div>
      <span class="phase-count">${phase.learnItems.length} steps</span>
    </div>
    <div class="phase-body">
      <ul class="step-list">${items}</ul>
      <div class="phase-meta-grid">
        <div class="tools-box">
          <div class="micro-label">TOOLS TO TRY</div>
          <div class="tools-wrap">${tools}</div>
        </div>
        <div class="checkpoint-box" style="background:${c.soft};border-color:${c.border};">
          <div class="micro-label" style="color:${c.text};">PHASE ${esc(phase.number)} CHECKPOINT</div>
          <div class="checkpoint-text">${esc(phase.checkpoint)}</div>
        </div>
      </div>
    </div>
  </article>`;
}

function chunkPhases(phases: RoadmapPhase[]): RoadmapPhase[][] {
  // Balanced A4 pagination: 2 phases per page (for 4 phases -> [2, 2]; for 5 phases -> [2, 2, 1])
  const pages: RoadmapPhase[][] = [];
  for (let i = 0; i < phases.length; i += 2) {
    pages.push(phases.slice(i, i + 2));
  }
  return pages;
}

function buildHtml(guide: RoadmapGuide): string {
  const c = COLOR_TOKENS[guide.accentColor];
  const totalSteps = guide.phases.reduce((sum, p) => sum + p.learnItems.length, 0);
  const phasePages = chunkPhases(guide.phases);
  // 5-phase guides merge Phase 05 + Final Build/Mistakes cleanly OR give Final Build its own crisp page.
  // For 5 phases: Cover(1) + Overview(2) + Phases 1-2(3) + Phases 3-4(4) + Phase 5 + Mistakes(5) + Final Build + Docs + Connect(6)
  // Actually cleaner: keep Phase 5 paired with "Skip These Mistakes" on page 5, then Final Build + Docs + Connect on page 6!
  // For 4 phases: Cover(1) + Overview(2) + Phases 1-2(3) + Phases 3-4(4) + Final Build + Mistakes + Docs + Connect(5)
  const hasSingleLastPhase = phasePages[phasePages.length - 1]?.length === 1;
  const fullPhaseChunks = hasSingleLastPhase ? phasePages.slice(0, -1) : phasePages;
  const orphanPhase = hasSingleLastPhase ? phasePages[phasePages.length - 1][0] : null;

  const totalPages = 2 + fullPhaseChunks.length + (orphanPhase ? 1 : 0) + 1;

  const overviewNodes = guide.phases
    .map(
      (phase, idx) => `<div class="gl-node">
        <div class="gl-node-rail">
          <div class="gl-badge" style="background:${c.hex};">${esc(phase.number)}</div>
          ${idx < guide.phases.length - 1 ? `<div class="gl-line" style="background:${c.border};"></div>` : ""}
        </div>
        <div class="gl-node-card">
          <div class="gl-node-top">
            <span class="gl-node-title">${esc(phase.title)}</span>
            <span class="gl-node-time">${esc(phase.timeframe)} &nbsp;·&nbsp; ${phase.learnItems.length} steps</span>
          </div>
          <p class="gl-node-summary">${esc(phase.summary)}</p>
        </div>
      </div>`
    )
    .join("");

  const rulesHtml = guide.corePrinciples
    .map(
      (rule, i) => `<div class="rule-card">
        <span class="rule-num" style="background:${c.soft};color:${c.text};">0${i + 1}</span>
        <p class="rule-text">${esc(rule)}</p>
      </div>`
    )
    .join("");

  const mistakesHtml = guide.commonMistakes
    .map(
      (m) => `<li class="mistake-item">
        <span class="mistake-dot"></span>
        <span>${esc(m)}</span>
      </li>`
    )
    .join("");

  const deliverablesHtml = guide.starterProject.deliverables
    .map(
      (d, idx) => `<li class="deliv-item">
        <span class="deliv-num" style="background:${c.hex};">${idx + 1}</span>
        <span>${esc(d)}</span>
      </li>`
    )
    .join("");

  const resourcesHtml = guide.resources
    .map(
      (res) => `<a class="doc-card" href="${esc(res.url)}">
        <div class="doc-host">${esc(getHostname(res.url))}</div>
        <div class="doc-title">${esc(res.label)} &nbsp;↗</div>
        <div class="doc-note">${esc(res.note)}</div>
      </a>`
    )
    .join("");

  let currentPage = 3;
  const fullPhasePagesHtml = fullPhaseChunks
    .map((chunk) => {
      const pNum = currentPage++;
      const label =
        chunk.length === 2
          ? `Phases ${chunk[0].number}–${chunk[1].number}`
          : `Phase ${chunk[0].number}`;
      return `<section class="sheet">
        ${fourColorBar("4px")}
        <div class="sheet-inner">
          ${pageHeader(guide, label)}
          <div class="phases-stack">
            ${chunk.map((phase) => renderPhaseCard(phase, c)).join("")}
          </div>
          ${pageFooter(guide, pNum, totalPages)}
        </div>
      </section>`;
    })
    .join("");

  const orphanPageHtml = orphanPhase
    ? (() => {
        const pNum = currentPage++;
        return `<section class="sheet">
          ${fourColorBar("4px")}
          <div class="sheet-inner">
            ${pageHeader(guide, `Phase ${orphanPhase.number} & Pitfalls`)}
            <div class="phases-stack">
              ${renderPhaseCard(orphanPhase, c)}
              <div class="mistakes-card">
                <div class="mistakes-eyebrow"><span class="mistake-dot-solid"></span>SKIP THESE MISTAKES</div>
                <h3 class="mistakes-title">What slows most people down.</h3>
                <ul class="mistakes-list">${mistakesHtml}</ul>
              </div>
            </div>
            ${pageFooter(guide, pNum, totalPages)}
          </div>
        </section>`;
      })()
    : "";

  const finalPageNum = currentPage;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(guide.title)} Roadmap — GDG on Campus Amity University Patna</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
      color: #202124;
      background: #FFFFFF;
      font-size: 9.5pt;
      line-height: 1.5;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .sheet {
      width: 210mm;
      height: 297mm;
      position: relative;
      overflow: hidden;
      background: #FFFFFF;
      page-break-after: always;
      display: flex;
      flex-direction: column;
    }

    .sheet:last-child {
      page-break-after: auto;
    }

    .sheet-inner {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 13mm 15mm 11mm 15mm;
      position: relative;
      z-index: 2;
    }

    .dot-bg {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(#DADCE0 1.05px, transparent 1.05px);
      background-size: 6mm 6mm;
      opacity: 0.45;
      pointer-events: none;
      z-index: 0;
    }

    /* ---------------- Cover Page ---------------- */
    .cover-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 2;
    }

    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 11px;
    }

    .brand-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 13pt;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #202124;
      line-height: 1.15;
    }

    .brand-sub {
      font-size: 9pt;
      font-weight: 500;
      color: #5F6368;
      line-height: 1.25;
    }

    .ay-pill {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7.5pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #5F6368;
      background: #F8F9FA;
      border: 1px solid #DADCE0;
      border-radius: 999px;
      padding: 5px 12px;
    }

    .cover-hero {
      margin-top: 26mm;
      position: relative;
      z-index: 2;
    }

    .cover-cat {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      padding: 6px 13px;
      border-radius: 999px;
    }

    .cover-cat-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
    }

    .cover-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 38pt;
      font-weight: 800;
      letter-spacing: -0.035em;
      line-height: 1.04;
      color: #202124;
      margin-top: 14px;
      max-width: 175mm;
    }

    .cover-tagline {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 14pt;
      font-weight: 600;
      line-height: 1.35;
      margin-top: 14px;
      max-width: 150mm;
    }

    .cover-overview {
      margin-top: 14px;
      font-size: 10.5pt;
      line-height: 1.65;
      color: #5F6368;
      max-width: 152mm;
    }

    .cover-accent-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 18px;
    }

    .cover-snapshot {
      margin-top: auto;
      background: #202124;
      color: #FFFFFF;
      border-radius: 18px;
      overflow: hidden;
      position: relative;
      z-index: 2;
    }

    .snap-metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }

    .snap-cell {
      padding: 13px 16px;
      border-right: 1px solid rgba(255,255,255,0.12);
    }

    .snap-cell:last-child {
      border-right: none;
    }

    .snap-k {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.5pt;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.58);
    }

    .snap-v {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 13pt;
      font-weight: 800;
      color: #FFFFFF;
      margin-top: 3px;
    }

    .snap-v.sm {
      font-size: 10pt;
      font-weight: 700;
    }

    .snap-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      padding: 15px 18px 17px 18px;
    }

    .snap-text {
      font-size: 8.6pt;
      line-height: 1.5;
      color: rgba(255,255,255,0.88);
      margin-top: 4px;
    }

    .cover-foot {
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid #DADCE0;
      display: flex;
      justify-content: space-between;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7.4pt;
      color: #5F6368;
      position: relative;
      z-index: 2;
    }

    /* ---------------- Running Header & Footer ---------------- */
    .page-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 9px;
      margin-bottom: 14px;
      border-bottom: 1px solid #DADCE0;
    }

    .page-head-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .page-head-brand {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      color: #202124;
    }

    .page-head-right {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #5F6368;
    }

    .page-foot {
      margin-top: auto;
      padding-top: 8px;
      border-top: 1px solid #DADCE0;
      display: flex;
      justify-content: space-between;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7pt;
      color: #5F6368;
    }

    /* ---------------- Overview Page ---------------- */
    .section-eyebrow {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7.2pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #5F6368;
    }

    .section-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 19pt;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: #202124;
      margin-top: 4px;
    }

    .gl-list {
      margin-top: 14px;
    }

    .gl-node {
      display: flex;
      align-items: stretch;
      gap: 12px;
      margin-bottom: 8px;
    }

    .gl-node-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 28px;
      flex-shrink: 0;
    }

    .gl-badge {
      width: 28px;
      height: 28px;
      border-radius: 9px;
      color: #FFFFFF;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .gl-line {
      width: 2px;
      flex: 1;
      margin-top: 4px;
      border-radius: 2px;
      min-height: 16px;
    }

    .gl-node-card {
      flex: 1;
      background: #F8F9FA;
      border: 1px solid #DADCE0;
      border-radius: 13px;
      padding: 10px 14px;
    }

    .gl-node-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
    }

    .gl-node-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 10.5pt;
      font-weight: 700;
      color: #202124;
    }

    .gl-node-time {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7pt;
      font-weight: 600;
      color: #5F6368;
      white-space: nowrap;
    }

    .gl-node-summary {
      font-size: 8.5pt;
      color: #5F6368;
      margin-top: 3px;
      line-height: 1.45;
    }

    .rules-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 12px;
    }

    .rule-card {
      border: 1px solid #DADCE0;
      border-radius: 13px;
      padding: 12px 14px;
      background: #FFFFFF;
    }

    .rule-num {
      display: inline-block;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7.5pt;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 6px;
    }

    .rule-text {
      margin-top: 7px;
      font-size: 8.6pt;
      line-height: 1.48;
      color: #202124;
    }

    .how-strip {
      margin-top: 16px;
      border: 1px solid #DADCE0;
      background: #F8F9FA;
      border-radius: 14px;
      padding: 13px 16px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }

    .how-item-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 9pt;
      font-weight: 700;
      color: #202124;
    }

    .how-item-copy {
      font-size: 7.8pt;
      color: #5F6368;
      margin-top: 3px;
      line-height: 1.42;
    }

    /* ---------------- Phase Cards ---------------- */
    .phases-stack {
      display: flex;
      flex-direction: column;
      gap: 13px;
    }

    .phase-card {
      border: 1px solid #DADCE0;
      border-radius: 16px;
      overflow: hidden;
      background: #FFFFFF;
      break-inside: avoid;
    }

    .phase-head {
      background: #F8F9FA;
      border-bottom: 1px solid #DADCE0;
      padding: 12px 15px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }

    .phase-head-left {
      display: flex;
      align-items: flex-start;
      gap: 11px;
      flex: 1;
    }

    .phase-num {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      color: #FFFFFF;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .phase-title-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .phase-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 12pt;
      font-weight: 800;
      color: #202124;
      letter-spacing: -0.02em;
    }

    .phase-time {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.8pt;
      font-weight: 600;
      color: #5F6368;
      background: #FFFFFF;
      border: 1px solid #DADCE0;
      border-radius: 999px;
      padding: 2px 8px;
    }

    .phase-summary {
      font-size: 8.3pt;
      color: #5F6368;
      margin-top: 3px;
      line-height: 1.42;
    }

    .phase-count {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.8pt;
      font-weight: 600;
      color: #5F6368;
      white-space: nowrap;
      padding-top: 3px;
    }

    .phase-body {
      padding: 12px 15px 14px 15px;
    }

    .step-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .step-item {
      display: flex;
      align-items: flex-start;
      gap: 9px;
      border: 1px solid #E4E7EB;
      border-radius: 10px;
      padding: 8px 10px;
    }

    .checkbox {
      width: 13px;
      height: 13px;
      border: 1.5px solid #5F6368;
      border-radius: 4px;
      margin-top: 2px;
      flex-shrink: 0;
    }

    .step-label {
      font-size: 8.8pt;
      font-weight: 700;
      color: #202124;
      line-height: 1.3;
    }

    .step-detail {
      font-size: 7.9pt;
      color: #5F6368;
      margin-top: 2px;
      line-height: 1.42;
    }

    .phase-meta-grid {
      display: grid;
      grid-template-columns: 5fr 7fr;
      gap: 10px;
      margin-top: 10px;
    }

    .tools-box {
      border: 1px solid #DADCE0;
      background: #F8F9FA;
      border-radius: 10px;
      padding: 9px 11px;
    }

    .checkpoint-box {
      border: 1px solid #DADCE0;
      border-radius: 10px;
      padding: 9px 11px;
    }

    .micro-label {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.3pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #5F6368;
    }

    .tools-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 6px;
    }

    .tool-chip {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.8pt;
      font-weight: 600;
      background: #FFFFFF;
      border: 1px solid #DADCE0;
      border-radius: 5px;
      padding: 2px 6px;
      color: #202124;
    }

    .checkpoint-text {
      font-size: 8pt;
      font-weight: 600;
      color: #202124;
      margin-top: 4px;
      line-height: 1.4;
    }

    /* ---------------- Mistakes Card ---------------- */
    .mistakes-card {
      border: 1px solid #F4B8B2;
      background: #FFFFFF;
      border-radius: 16px;
      padding: 15px 17px;
      break-inside: avoid;
    }

    .mistakes-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.8pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #C5221F;
      background: #FCE8E6;
      padding: 3px 9px;
      border-radius: 999px;
    }

    .mistake-dot-solid {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #EA4335;
    }

    .mistakes-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 13pt;
      font-weight: 800;
      color: #202124;
      margin-top: 8px;
    }

    .mistakes-list {
      list-style: none;
      margin-top: 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mistake-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 8.3pt;
      color: #202124;
      background: #F8F9FA;
      border: 1px solid #E4E7EB;
      border-radius: 9px;
      padding: 7px 10px;
      line-height: 1.42;
    }

    .mistake-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #EA4335;
      margin-top: 5px;
      flex-shrink: 0;
    }

    /* ---------------- Final Build & Closing Page ---------------- */
    .project-dark {
      background: #202124;
      color: #FFFFFF;
      border-radius: 18px;
      padding: 19px 22px;
    }

    .project-eyebrow {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7pt;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.65);
    }

    .project-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 18pt;
      font-weight: 800;
      letter-spacing: -0.025em;
      margin-top: 6px;
      color: #FFFFFF;
    }

    .project-summary {
      font-size: 9pt;
      color: rgba(255,255,255,0.78);
      margin-top: 5px;
      line-height: 1.5;
    }

    .deliv-list {
      list-style: none;
      margin-top: 13px;
      padding-top: 13px;
      border-top: 1px solid rgba(255,255,255,0.14);
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .deliv-item {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 8.6pt;
      color: rgba(255,255,255,0.92);
    }

    .deliv-num {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      color: #FFFFFF;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7pt;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .docs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      margin-top: 10px;
    }

    .doc-card {
      border: 1px solid #DADCE0;
      background: #F8F9FA;
      border-radius: 12px;
      padding: 11px 13px;
      display: block;
    }

    .doc-host {
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 6.5pt;
      font-weight: 700;
      color: #5F6368;
      background: #FFFFFF;
      border: 1px solid #DADCE0;
      display: inline-block;
      padding: 1.5px 6px;
      border-radius: 5px;
    }

    .doc-title {
      font-family: "Plus Jakarta Sans", "Inter", sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
      color: #1967D2;
      margin-top: 6px;
    }

    .doc-note {
      font-size: 7.7pt;
      color: #5F6368;
      margin-top: 2px;
      line-height: 1.38;
    }

    .connect-card {
      margin-top: 16px;
      border: 1px solid #DADCE0;
      border-radius: 16px;
      overflow: hidden;
      background: #FFFFFF;
    }

    .connect-body {
      padding: 14px 17px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
    }

    .connect-links {
      display: flex;
      flex-direction: column;
      gap: 3px;
      font-family: "Montserrat", "Inter", sans-serif;
      font-size: 7.2pt;
      color: #1967D2;
      text-align: right;
    }

    .disclaimer {
      font-size: 7pt;
      color: #5F6368;
      line-height: 1.4;
      margin-top: 10px;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: EDITORIAL COVER -->
  <section class="sheet">
    ${fourColorBar("6px")}
    <div class="dot-bg"></div>
    <!-- Subtle Google I/O Geometric Accents (positioned in clear breathing room) -->
    <div style="position:absolute;top:-26mm;right:-24mm;width:86mm;height:86mm;border-radius:999px;background:${c.soft};z-index:1;"></div>
    <div style="position:absolute;top:154mm;right:20mm;width:34mm;height:34mm;border-radius:9mm;background:#FBBC04;opacity:0.88;transform:rotate(12deg);z-index:1;"></div>
    <div style="position:absolute;top:140mm;right:62mm;width:13mm;height:13mm;border-radius:999px;background:#EA4335;z-index:1;"></div>
    <div style="position:absolute;top:180mm;right:68mm;width:20mm;height:20mm;border-radius:999px;background:#34A853;z-index:1;"></div>
    <div style="position:absolute;top:164mm;left:15mm;width:36mm;height:12mm;border-radius:999px;background:${c.soft};border:1.5px solid ${c.border};z-index:1;"></div>

    <div class="sheet-inner">
      <div class="cover-top">
        <div class="brand-lockup">
          ${googleMarkSvg(42)}
          <div>
            <div class="brand-title">${esc(siteConfig.shortName)}</div>
            <div class="brand-sub">${esc(siteConfig.campusName)}</div>
          </div>
        </div>
        <div class="ay-pill">AY ${esc(siteConfig.academicYear)} · Chapter Guide</div>
      </div>

      <div class="cover-hero">
        <div class="cover-cat" style="background:${c.soft};color:${c.text};">
          <span class="cover-cat-dot" style="background:${c.hex};"></span>
          <span>${esc(guide.category)}</span>
        </div>

        <h1 class="cover-title">${esc(guide.title)}</h1>
        <p class="cover-tagline" style="color:${c.text};">${esc(guide.tagline)}</p>
        <p class="cover-overview">${esc(guide.overview)}</p>

        <div class="cover-accent-row">
          <span style="height:5px;width:34px;border-radius:99px;background:#4285F4;"></span>
          <span style="height:5px;width:16px;border-radius:99px;background:#EA4335;"></span>
          <span style="height:5px;width:16px;border-radius:99px;background:#FBBC04;"></span>
          <span style="height:5px;width:16px;border-radius:99px;background:#34A853;"></span>
        </div>
      </div>

      <div class="cover-snapshot">
        <div class="snap-metrics">
          <div class="snap-cell">
            <div class="snap-k">Phases</div>
            <div class="snap-v">${guide.phases.length}</div>
          </div>
          <div class="snap-cell">
            <div class="snap-k">Checkable Steps</div>
            <div class="snap-v">${totalSteps}</div>
          </div>
          <div class="snap-cell">
            <div class="snap-k">Level</div>
            <div class="snap-v sm">${esc(guide.level)}</div>
          </div>
          <div class="snap-cell">
            <div class="snap-k">Read Time</div>
            <div class="snap-v sm">${esc(guide.readTime)}</div>
          </div>
        </div>
        <div class="snap-details">
          <div>
            <div class="snap-k">Who it's for</div>
            <div class="snap-text">${esc(guide.whoIsThisFor)}</div>
          </div>
          <div>
            <div class="snap-k">End goal</div>
            <div class="snap-text">${esc(guide.endGoal)}</div>
          </div>
        </div>
      </div>

      <div class="cover-foot">
        <span>gdgocaup.vercel.app/roadmaps/${esc(guide.slug)}</span>
        <span>Student-run Developer Community · Patna, Bihar, India</span>
      </div>
    </div>
  </section>

  <!-- PAGE 2: PATH AT A GLANCE & 4 RULES -->
  <section class="sheet">
    ${fourColorBar("4px")}
    <div class="sheet-inner">
      ${pageHeader(guide, "Overview & Rules")}

      <div>
        <div class="section-eyebrow">Roadmap Overview</div>
        <h2 class="section-title">Your path at a glance.</h2>
      </div>

      <div class="gl-list">${overviewNodes}</div>

      <div style="margin-top:18px;">
        <div class="section-eyebrow">Before You Start</div>
        <h3 style="font-family:'Plus Jakarta Sans','Inter',sans-serif;font-size:13pt;font-weight:800;margin-top:4px;">4 rules that save weeks.</h3>
        <div class="rules-grid">${rulesHtml}</div>
      </div>

      <div class="how-strip">
        <div>
          <div class="how-item-title">01 · Go in order</div>
          <div class="how-item-copy">Don't skip Phase 01 to chase tools. Finish each checkpoint before moving down.</div>
        </div>
        <div>
          <div class="how-item-title">02 · Check every box</div>
          <div class="how-item-copy">Use this printed copy or save progress live on gdgocaup.vercel.app.</div>
        </div>
        <div>
          <div class="how-item-title">03 · Ship one build</div>
          <div class="how-item-copy">Finish the starter project on the final page and share the link at a meetup.</div>
        </div>
      </div>

      ${pageFooter(guide, 2, totalPages)}
    </div>
  </section>

  ${fullPhasePagesHtml}
  ${orphanPageHtml}

  <!-- FINAL PAGE: STARTER PROJECT, OFFICIAL DOCS & CONNECT -->
  <section class="sheet">
    ${fourColorBar("4px")}
    <div class="sheet-inner">
      ${pageHeader(guide, "Build & Resources")}

      <div class="project-dark">
        <div class="project-eyebrow">Final Build Checkpoint · ${guide.starterProject.deliverables.length} Deliverables</div>
        <h2 class="project-title">${esc(guide.starterProject.title)}</h2>
        <p class="project-summary">${esc(guide.starterProject.summary)}</p>
        <ul class="deliv-list">${deliverablesHtml}</ul>
      </div>

      ${
        !orphanPhase
          ? `<div class="mistakes-card" style="margin-top:14px;">
              <div class="mistakes-eyebrow"><span class="mistake-dot-solid"></span>SKIP THESE MISTAKES</div>
              <h3 class="mistakes-title">What slows most people down.</h3>
              <ul class="mistakes-list">${mistakesHtml}</ul>
            </div>`
          : ""
      }

      <div style="margin-top:16px;">
        <div class="section-eyebrow">Official Documentation</div>
        <h3 style="font-family:'Plus Jakarta Sans','Inter',sans-serif;font-size:13pt;font-weight:800;margin-top:4px;">Bookmark these links.</h3>
        <div class="docs-grid">${resourcesHtml}</div>
      </div>

      <div class="connect-card">
        ${fourColorBar("3px")}
        <div class="connect-body">
          <div class="brand-lockup">
            ${googleMarkSvg(32)}
            <div>
              <div class="brand-title" style="font-size:10.5pt;">${esc(siteConfig.shortName)}</div>
              <div class="brand-sub" style="font-size:7.8pt;">${esc(siteConfig.campusName)}</div>
            </div>
          </div>
          <div class="connect-links">
            <a href="${esc(siteConfig.links.officialGdgPlatform.url)}">gdg.community.dev/gdg-on-campus-amity-university-patna-india</a>
            <a href="${esc(siteConfig.links.instagram.url)}">Instagram: ${esc(siteConfig.links.instagram.handle)}</a>
            <a href="${esc(siteConfig.links.linkedin.url)}">LinkedIn: gdg-on-campus-amity-university-patna</a>
            <a href="${esc(siteConfig.url)}/roadmaps">Interactive Web Version: gdgocaup.vercel.app/roadmaps</a>
          </div>
        </div>
      </div>

      <p class="disclaimer">${esc(siteConfig.disclaimer)}</p>

      ${pageFooter(guide, finalPageNum, totalPages)}
    </div>
  </section>

</body>
</html>`;
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await mkdir(TMP_DIR, { recursive: true });

  for (const guide of roadmapsData) {
    const htmlPath = join(TMP_DIR, `${guide.slug}.html`);
    const pdfPath = join(OUTPUT_DIR, `${guide.slug}.pdf`);

    await writeFile(htmlPath, buildHtml(guide), "utf8");

    const fileUrl = pathToFileURL(htmlPath).href;
    await execFileAsync(CHROME_PATH, [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=8000",
      `--print-to-pdf=${pdfPath}`,
      fileUrl,
    ]);

    console.log(`Generated: ${pdfPath}`);
  }

  await rm(TMP_DIR, { recursive: true, force: true });
  console.log(`Done! Generated ${roadmapsData.length} PDFs in ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
