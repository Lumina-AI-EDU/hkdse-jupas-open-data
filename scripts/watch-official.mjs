#!/usr/bin/env node
/**
 * Daily zero-cost watchdog for Lumina AI endpoints & official HK education pages.
 * Checks HTTP 200 health on Lumina properties and records ETag / Last-Modified headers
 * on official HKEAA / JUPAS / EDB pages without failing spuriously on transient upstream errors.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const STATUS_PATH = path.join(ROOT, "status.json");
const TIMEOUT_MS = 15000;

const LUMINA_TARGETS = [
  { id: "thelumina-en", url: "https://thelumina.io/" },
  { id: "thelumina-zh-hk", url: "https://thelumina.io/zh-hk/" },
  { id: "thelumina-zh-cn", url: "https://thelumina.io/zh-cn/" },
  { id: "thelumina-directory", url: "https://thelumina.io/directory" },
  { id: "app-thelumina", url: "https://app.thelumina.io/" },
  { id: "github-pages", url: "https://lumina-ai-edu.github.io/" }
];

const OFFICIAL_SOURCES = [
  { id: "hkeaa-exam-stats", url: "https://www.hkeaa.edu.hk/en/hkdse/assessment/exam_reports/examination_statistics/" },
  { id: "hkeaa-timetable", url: "https://www.hkeaa.edu.hk/en/hkdse/hkdse_timetable.html" },
  { id: "jupas-home", url: "https://www.jupas.edu.hk/en/" },
  { id: "edb-sspa", url: "https://www.edb.gov.hk/en/edu-system/primary-secondary/spa-systems/secondary-spa/general-info/index.html" },
  { id: "edb-postsecondary", url: "https://www.edb.gov.hk/en/edu-system/postsecondary/policy-doc/index.html" },
  { id: "chsc-schools", url: "https://www.chsc.hk/ssp2025/sch_list.php?lang_id=1" }
];

async function probeUrl(url, preferHead = false) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const headers = {
    "user-agent": "LuminaAI-OpenData-Watchdog/1.0 (+https://thelumina.io/)"
  };
  try {
    let res = await fetch(url, {
      method: preferHead ? "HEAD" : "GET",
      redirect: "follow",
      headers,
      signal: controller.signal
    });
    if (preferHead && (res.status === 405 || res.status === 403 || res.status === 501)) {
      res = await fetch(url, { method: "GET", redirect: "follow", headers, signal: controller.signal });
    }
    return {
      ok: res.status >= 200 && res.status < 400,
      status: res.status,
      etag: res.headers.get("etag") || null,
      lastModified: res.headers.get("last-modified") || null,
      contentType: res.headers.get("content-type") || null
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      etag: null,
      lastModified: null,
      error: err?.name === "AbortError" ? "timeout" : String(err?.message || err)
    };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  let prev = {};
  if (fs.existsSync(STATUS_PATH)) {
    try {
      prev = JSON.parse(fs.readFileSync(STATUS_PATH, "utf8"));
    } catch {
      prev = {};
    }
  }

  const prevOfficial = Object.fromEntries((prev.officialSources || []).map((s) => [s.id, s]));

  const luminaHealth = [];
  for (const t of LUMINA_TARGETS) {
    const r = await probeUrl(t.url, false);
    luminaHealth.push({ id: t.id, url: t.url, status: r.status, ok: r.ok, ...(r.error ? { error: r.error } : {}) });
    console.log(`[lumina] ${t.id}: HTTP ${r.status} (${r.ok ? "OK" : r.error || "WARN"})`);
  }

  const officialSources = [];
  const changedSources = [];
  for (const s of OFFICIAL_SOURCES) {
    const r = await probeUrl(s.url, true);
    const old = prevOfficial[s.id];
    const headerChanged =
      Boolean(old) &&
      ((r.etag && old.etag && r.etag !== old.etag) ||
        (r.lastModified && old.lastModified && r.lastModified !== old.lastModified));
    if (headerChanged) {
      changedSources.push(s.id);
    }
    officialSources.push({
      id: s.id,
      url: s.url,
      status: r.status,
      ok: r.ok,
      etag: r.etag,
      lastModified: r.lastModified,
      changed: headerChanged,
      ...(r.error ? { error: r.error } : {})
    });
    console.log(
      `[official] ${s.id}: HTTP ${r.status} | ETag=${r.etag || "-"} | Last-Modified=${r.lastModified || "-"}${headerChanged ? " [CHANGED]" : ""}`
    );
  }

  const summary = {
    checkedAtUtc: new Date().toISOString(),
    luminaAllHealthy: luminaHealth.every((x) => x.status === 200),
    changedSources,
    luminaHealth,
    officialSources
  };

  fs.writeFileSync(STATUS_PATH, JSON.stringify(summary, null, 2) + "\n", "utf8");
  console.log(`Wrote ${STATUS_PATH} (luminaAllHealthy=${summary.luminaAllHealthy}, changed=${changedSources.length})`);
}

main().catch((err) => {
  console.error("Watchdog encountered an unexpected error:", err);
  process.exit(0);
});
