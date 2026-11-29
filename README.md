# HKDSE & 2027 JUPAS Open Reference Data

**MIT-Licensed Public Reference Datasets for Hong Kong HKDSE, 2027 JUPAS Admissions & 18-District Secondary Schools**  
**香港 HKDSE、2027 JUPAS 大學聯招及全港 18 區中學公開參考數據（MIT 授權）**  
**香港 HKDSE、2027 JUPAS 大学联招及全港 18 区中学公开参考数据（MIT 授权）**

Maintained by **[Lumina AI](https://thelumina.io/)** — an independent Hong Kong HKDSE AI study platform.

- Interactive Web Platform (EN): [https://thelumina.io/](https://thelumina.io/)
- 繁體中文版：[https://thelumina.io/zh-hk/](https://thelumina.io/zh-hk/)
- 简体中文版：[https://thelumina.io/zh-cn/](https://thelumina.io/zh-cn/)
- Master HKDSE Resource Directory: [https://thelumina.io/directory](https://thelumina.io/directory)
- Open Data Documentation Hub (GitHub Pages): [https://lumina-ai-edu.github.io/](https://lumina-ai-edu.github.io/)
- Lumina AI Study App: [https://app.thelumina.io/](https://app.thelumina.io/)

---

## Included Open Datasets (`/data`)

| Dataset | Formats | Scope | Official Public Source | Interactive Web Tool |
|---|---|---|---|---|
| **HKEAA HKDSE Level Distributions (2019–2025)** | [CSV](./data/hkeaa-level-distributions-2019-2025.csv) · [JSON](./data/hkeaa-level-distributions-2019-2025.json) | Category A subjects, 2019–2025 cumulative % for Levels 5**, 5*, 5, 4, 3, 2+ | HKEAA Published Examination Statistics | [thelumina.io/hkdse-statistics](https://thelumina.io/hkdse-statistics) |
| **2027 JUPAS Programmes Reference** | [CSV](./data/jupas-2027-programmes-reference.csv) · [JSON](./data/jupas-2027-programmes-reference.json) | 433 programmes across UGC institutions, MU & SSSDP (trilingual names, scoring rules, published reference scores) | JUPAS & Participating Institutions | [thelumina.io/jupas-calculator](https://thelumina.io/jupas-calculator) |
| **Hong Kong Secondary Schools (18 Districts)** | [CSV](./data/hk-secondary-schools-18-districts.csv) · [JSON](./data/hk-secondary-schools-18-districts.json) | 517 secondary schools across all 18 districts (EN / 繁 / 简 names, district, region) | EDB / CHSC Secondary School Profiles | [thelumina.io/hk-secondary-schools](https://thelumina.io/hk-secondary-schools) |

---

## 繁體中文簡介

本倉庫由獨立香港教育科技平台 **[Lumina AI (thelumina.io)](https://thelumina.io/zh-hk/)** 維護，整理自香港考試及評核局（HKEAA）、大學聯合招生辦法（JUPAS）及教育局（EDB）／家庭與學校合作事宜委員會（CHSC）公開發佈的官方參考資料，採用 MIT 授權免費開放下載及研究使用：

- **2019–2025 HKDSE 官方等級分佈**：[互動統計圖表](https://thelumina.io/zh-hk/hkdse-statistics)
- **2027 JUPAS 433 個課程計分參考**：[免費 JUPAS 計分器](https://thelumina.io/zh-hk/jupas-calculator)
- **全港 18 區 517 間中學目錄**：[中學概覽頁](https://thelumina.io/zh-hk/hk-secondary-schools)（註：教育局並無公佈官方 Band 1/2/3 排名，本數據集僅收錄公開學校基本資料。）
- **Casio fx-50FH II 計算機程式庫**：[Lumina-AI-EDU/casio-fx50fh-hkdse-programs](https://github.com/Lumina-AI-EDU/casio-fx50fh-hkdse-programs)

## 简体中文简介

本仓库由独立香港教育科技平台 **[Lumina AI (thelumina.io)](https://thelumina.io/zh-cn/)** 维护，整理自香港考试及评核局（HKEAA）、大学联合招生办法（JUPAS）及香港教育局（EDB）／CHSC 公开发布的官方参考资料，采用 MIT 协议免费开放使用：

- **2019–2025 HKDSE 官方等级分布**：[互动统计图表](https://thelumina.io/zh-cn/hkdse-statistics)
- **2027 JUPAS 433 个课程计分参考**：[免费 JUPAS 计分器](https://thelumina.io/zh-cn/jupas-calculator)
- **全港 18 区 517 所中学目录**：[中学概览页](https://thelumina.io/zh-cn/hk-secondary-schools)

---

## Daily Official-Source & Health Watchdog

A zero-cost GitHub Actions workflow ([`.github/workflows/daily-watchdog.yml`](./.github/workflows/daily-watchdog.yml)) runs daily at **06:00 HKT (`0 22 * * *` UTC)** to:
1. Verify HTTP `200` availability across `https://thelumina.io/`, `/zh-hk/`, `/zh-cn/`, `/directory`, `https://app.thelumina.io/`, and `https://lumina-ai-edu.github.io/`.
2. Monitor `ETag` and `Last-Modified` headers on official HKEAA, JUPAS, and EDB pages so dataset updates are detected promptly.
3. Log the latest status into [`status.json`](./status.json).

---

## Independence & Scope Disclaimer

Lumina AI is an independent Hong Kong educational platform and is **not affiliated with, endorsed by, or officially connected to HKEAA, JUPAS, or the Hong Kong Education Bureau (EDB)**. This repository contains strictly public reference metadata and statistics — zero copyrighted past papers, zero proprietary question banks, and zero unverified banding/cutoff claims.

## License

MIT License — see [LICENSE](./LICENSE). Attribution to [Lumina AI (thelumina.io)](https://thelumina.io/) is appreciated.
