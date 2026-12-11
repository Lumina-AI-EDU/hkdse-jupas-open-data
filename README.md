# HKDSE & 2027 JUPAS Open Reference Data

**MIT-Licensed Public Reference Datasets for Hong Kong HKDSE, 2027 JUPAS Admissions & 18-District Secondary Schools**  
**香港 HKDSE、2027 JUPAS 大學聯招收生分數及全港 18 區中學（附教育局資助／男女校／宗教）公開參考數據（MIT 授權）**  
**香港 HKDSE、2027 JUPAS 大学联招录取分数及全港 18 区中学公开参考数据（MIT 授权）**

Maintained by **[Lumina AI](https://thelumina.io/?utm_source=github&utm_medium=readme&utm_campaign=open_data)** — an independent Hong Kong HKDSE AI study platform covering 25 subjects, 28,700+ original practice questions, and free interactive tools.

- Interactive Web Platform: [thelumina.io (EN)](https://thelumina.io/) · [繁體中文版](https://thelumina.io/zh-hk) · [简体中文版](https://thelumina.io/zh-cn)
- Master HK Pathways Hub & 8 Free A4 PDFs: [thelumina.io/pathways](https://thelumina.io/pathways) · [香港升學總覽](https://thelumina.io/zh-hk/pathways)
- Hong Kong Universities Ranking, Tuition & Comparator (22 Institutions): [thelumina.io/hk-universities](https://thelumina.io/hk-universities) · [香港大學排名](https://thelumina.io/zh-hk/hk-universities)
- OpenAPI 3.1 Read-Only Dataset Spec: [thelumina.io/api-open/openapi.json](https://thelumina.io/api-open/openapi.json) · RFC 9727 API Catalog: [/.well-known/api-catalog](https://thelumina.io/.well-known/api-catalog) · AI Index: [llms.txt](https://thelumina.io/llms.txt) · [llms-full.txt](https://thelumina.io/llms-full.txt)
- Open Data Documentation Hub (GitHub Pages): [lumina-ai-edu.github.io](https://lumina-ai-edu.github.io/)
- Lumina AI Study App (HK$0 Free + 30 Days Free Usage): [app.thelumina.io](https://app.thelumina.io/welcome?utm_source=github&utm_medium=readme&utm_campaign=open_data)

---

## Included Open Datasets (`/data`)

| Dataset | Formats | Scope & Columns | Official Public Source | Interactive Web Tool |
|---|---|---|---|---|
| **HKEAA HKDSE Level Distributions (2019–2025)** | [CSV](./data/hkeaa-level-distributions-2019-2025.csv) · [JSON](./data/hkeaa-level-distributions-2019-2025.json) | 16 Category A subjects, 2019–2025 cumulative % for Levels `5**`, `5*`, `5`, `4`, `3`, `2`, `1` + candidate counts | HKEAA Published Examination Statistics | [HKDSE Statistics](https://thelumina.io/hkdse-statistics) · [繁中統計](https://thelumina.io/zh-hk/hkdse-statistics) |
| **2027 JUPAS Programmes Reference** | [CSV](./data/jupas-2027-programmes-reference.csv) · [JSON](./data/jupas-2027-programmes-reference.json) | 433 programmes across 16 institutions (8 UGC + HKMU + SSSDP), trilingual names, 7-pt / 8.5-pt formulas, median/LQ/UQ, flexible admission & interview flags | JUPAS & Participating Institutions | [2027 JUPAS Calculator](https://thelumina.io/jupas-calculator) · [繁中計分器](https://thelumina.io/zh-hk/jupas-calculator) |
| **2027 Hong Kong Universities & Tertiary Institutions (22)** | [CSV](./data/hk-universities-2027.csv) · [JSON](./data/hk-universities-2027.json) | All 22 HK institutions (8 UGC + HKMU + 7 SSSDP/Self-fin + 6 Sub-degree): QS/THE/ARWU rankings, UGC 2024/25 GES avg salary & employment %, 2026/27→2027/28 tuition, 5** scholarships, hostel places & Y1 guarantee, Flexible Admission & Retake policy | UGC, JUPAS, EDB/CSPE, QS/THE/ARWU | [HK Universities Hub](https://thelumina.io/hk-universities) · [繁中大學排名](https://thelumina.io/zh-hk/hk-universities) |
| **Hong Kong Secondary Schools (18 Districts · EDB Enriched)** | [CSV](./data/hk-secondary-schools-18-districts.csv) · [JSON](./data/hk-secondary-schools-18-districts.json) | 511 deduplicated secondary schools across 18 districts (442 mainstream HKDSE + 60 International/IB/Private + 9 Evening) with trilingual names + official EDB `financeType`, `gender`, `religion`, `tel`, `website` | EDB `SCH_LOC_EDB.json` / CHSC SSP | [HK Secondary Schools](https://thelumina.io/hk-secondary-schools) · [全港中學名單](https://thelumina.io/zh-hk/hk-secondary-schools) |
| **2027 HK Mainstream Secondary Schools DSE & Weighted Index** | [CSV](./data/hk-secondary-schools-dse-2027.csv) · [JSON](./data/hk-secondary-schools-dse-2027.json) | 442 mainstream HKDSE schools: 6-factor Empirical-Bayes Weighted Index (365/365 disclosed & ranked: 92 Tier A · 225 Tier B · 48 Tier C), 91 cohort-normalized Big-3, 3-tier JUPAS (38 T1 / 231 T2 / 62 T3 / 193 332A2), dual-track IB/IAL, 2,174 subject entries (258 schools), 967 school-year rows (249 multi-year schools, 2022–2026) & CHSC EMI ratios | School Reports, EDB & CHSC 2025/2026 | [HK School Ranking](https://thelumina.io/hk-secondary-schools/ranking) · [全港中學排名榜](https://thelumina.io/zh-hk/hk-secondary-schools/ranking) |

---

## Quickstart (Python / pandas & R)

```python
import pandas as pd

# Load 2027 JUPAS 433-programme admission reference directly
jupas = pd.read_csv(
    "https://raw.githubusercontent.com/Lumina-AI-EDU/hkdse-jupas-open-data/main/data/jupas-2027-programmes-reference.csv"
)
print(jupas.groupby("university")["jupas_code"].count().sort_values(ascending=False))

# Load 2019–2025 HKEAA HKDSE level distributions
hkeaa = pd.read_csv(
    "https://raw.githubusercontent.com/Lumina-AI-EDU/hkdse-jupas-open-data/main/data/hkeaa-level-distributions-2019-2025.csv"
)
print(hkeaa[hkeaa["year"] == 2025][["subject_en", "pct_5_star_star", "pct_5", "pct_4"]])

# Load 511 deduplicated HK secondary schools with EDB financeType / gender / religion
schools = pd.read_csv(
    "https://raw.githubusercontent.com/Lumina-AI-EDU/hkdse-jupas-open-data/main/data/hk-secondary-schools-18-districts.csv"
)
print(schools["financeType"].value_counts())

# Load 22 HK universities & tertiary institutions (QS/THE, UGC 2024/25 salaries, tuition, 5** scholarships)
unis = pd.read_csv(
    "https://raw.githubusercontent.com/Lumina-AI-EDU/hkdse-jupas-open-data/main/data/hk-universities-2027.csv"
)
print(unis[unis["tier"] == "ugc"][["code", "qs_display", "ges_avg_annual_hkd", "tuition_local_2027_hkd"]])

# Load 442 mainstream schools 6-Factor Weighted HKDSE Index & disclosed DSE metrics
dse_schools = pd.read_csv(
    "https://raw.githubusercontent.com/Lumina-AI-EDU/hkdse-jupas-open-data/main/data/hk-secondary-schools-dse-2027.csv"
)
print(dse_schools[["weighted_index_rank", "name_en", "weighted_index_score"]].dropna().head(10))
```

```r
# R one-liner (base R or tidyverse)
jupas <- read.csv("https://thelumina.io/datasets/jupas-2027-programmes-reference.csv")
head(jupas[, c("jupas_code", "university", "program_en", "score_mode", "median_score")])
```

---

## 2027 JUPAS University Admission Score Hubs (HKU · CUHK · HKUST · PolyU · CityU · HKBU)

- **HKU 香港大學 (8.5-pt):** [EN](https://thelumina.io/jupas/hku) · [繁體中文](https://thelumina.io/zh-hk/jupas/hku) · [简体中文](https://thelumina.io/zh-cn/jupas/hku)
- **CUHK 香港中文大學 (8.5-pt):** [EN](https://thelumina.io/jupas/cuhk) · [繁體中文](https://thelumina.io/zh-hk/jupas/cuhk) · [简体中文](https://thelumina.io/zh-cn/jupas/cuhk)
- **HKUST 香港科技大學 (8.5-pt):** [EN](https://thelumina.io/jupas/hkust) · [繁體中文](https://thelumina.io/zh-hk/jupas/hkust) · [简体中文](https://thelumina.io/zh-cn/jupas/hkust)
- **PolyU 香港理工大學 (8.5-pt):** [EN](https://thelumina.io/jupas/polyu) · [繁體中文](https://thelumina.io/zh-hk/jupas/polyu) · [简体中文](https://thelumina.io/zh-cn/jupas/polyu)
- **CityU 香港城市大學 (8.5-pt):** [EN](https://thelumina.io/jupas/cityu) · [繁體中文](https://thelumina.io/zh-hk/jupas/cityu) · [简体中文](https://thelumina.io/zh-cn/jupas/cityu)
- **HKBU 香港浸會大學 (7-pt):** [EN](https://thelumina.io/jupas/hkbu) · [繁體中文](https://thelumina.io/zh-hk/jupas/hkbu) · [简体中文](https://thelumina.io/zh-cn/jupas/hkbu)
- **Full 16-Institution JUPAS Band A, Flexible Entry, Scholarships & Rankings:** [2027 香港大學世界排名 (QS/THE)](https://thelumina.io/zh-hk/hk-university-rankings) · [2027 JUPAS 彈性收生](https://thelumina.io/zh-hk/jupas-flexible-admission) · [香港八大 5** 獎學金](https://thelumina.io/zh-hk/hk-university-scholarships) · [DSE 海外升學 (英澳加美)](https://thelumina.io/zh-hk/hkdse-overseas-universities) · [Band A 排位攻略](https://thelumina.io/zh-hk/jupas-band-a-strategy) · [2027 JUPAS 面試與 MMI 攻略](https://thelumina.io/zh-hk/jupas-interview-guide) · [內地 169 所免試招收港生院校](https://thelumina.io/zh-hk/dse-mainland-universities)

---

## Free Printable A4 PDF Handbooks (8 Titles · 23 Localized Editions)

| Handbook | English | 繁體中文（香港） | 简体中文 |
|---|---|---|---|
| **2027 HKDSE Timetable & 4-Week Study Grid (3 pp)** | [PDF](https://thelumina.io/pdf/2027-hkdse-timetable-en.pdf) | [PDF](https://thelumina.io/pdf/2027-hkdse-timetable-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/2027-hkdse-timetable-zh-cn.pdf) |
| **2027 JUPAS Scoring, Tuition & Band A Guide (4 pp)** | [PDF](https://thelumina.io/pdf/2027-jupas-scoring-guide-en.pdf) | [PDF](https://thelumina.io/pdf/2027-jupas-scoring-guide-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/2027-jupas-scoring-guide-zh-cn.pdf) |
| **Casio fx-50FH II Keystroke Map & 9 Programs (4 pp)** | [PDF](https://thelumina.io/pdf/casio-fx50fh-hkdse-programs-en.pdf) | [PDF](https://thelumina.io/pdf/casio-fx50fh-hkdse-programs-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/casio-fx50fh-hkdse-programs-zh-cn.pdf) |
| **HKDSE 12 Prescribed Classical Chinese Texts (10 pp)** | — | [PDF](https://thelumina.io/pdf/hkdse-12-classical-texts-summary-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/hkdse-12-classical-texts-summary-zh-cn.pdf) |
| **2027 P6 SSPA Parent Handbook & 叩門 Checklist (3 pp)** | [PDF](https://thelumina.io/pdf/2027-sspa-parent-handbook-en.pdf) | [PDF](https://thelumina.io/pdf/2027-sspa-parent-handbook-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/2027-sspa-parent-handbook-zh-cn.pdf) |
| **S3 Elective & JUPAS Prerequisite Guide (3 pp)** | [PDF](https://thelumina.io/pdf/hkdse-s3-elective-jupas-guide-en.pdf) | [PDF](https://thelumina.io/pdf/hkdse-s3-elective-jupas-guide-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/hkdse-s3-elective-jupas-guide-zh-cn.pdf) |
| **2027 JUPAS Interviews, MMI & OEA/SPN Playbook (3 pp)** | [PDF](https://thelumina.io/pdf/2027-jupas-interview-oea-guide-en.pdf) | [PDF](https://thelumina.io/pdf/2027-jupas-interview-oea-guide-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/2027-jupas-interview-oea-guide-zh-cn.pdf) |
| **HKDSE Parent 36-Month Roadmap & Hotlines (3 pp)** | [PDF](https://thelumina.io/pdf/hkdse-parent-36m-roadmap-en.pdf) | [PDF](https://thelumina.io/pdf/hkdse-parent-36m-roadmap-zh-hk.pdf) | [PDF](https://thelumina.io/pdf/hkdse-parent-36m-roadmap-zh-cn.pdf) |

---

## 繁體中文簡介（香港 DSE／JUPAS／升中派位）

本倉庫由獨立香港教育科技平台 **[Lumina AI (thelumina.io)](https://thelumina.io/zh-hk)** 維護，採用 MIT 授權免費開放下載及研究使用：

- **2027 JUPAS 433 課程計分器（7 分／8.5 分制）**：[免費 JUPAS 計分器](https://thelumina.io/zh-hk/jupas-calculator) · [香港大學世界排名](https://thelumina.io/zh-hk/hk-university-rankings) · [JUPAS 彈性收生](https://thelumina.io/zh-hk/jupas-flexible-admission) · [八大 5** 獎學金](https://thelumina.io/zh-hk/hk-university-scholarships) · [DSE 海外升學](https://thelumina.io/zh-hk/hkdse-overseas-universities)
- **2027 DSE Mock Exam 衝刺與 100 日攻略**：[模擬試備考指南](https://thelumina.io/zh-hk/dse-mock-exam-prep) · [2027 考試時間表](https://thelumina.io/zh-hk/hkdse-timetable-2027)
- **DSE 中文十二篇指定文言範文（逐段語譯與註釋）**：[十二篇範文精讀](https://thelumina.io/zh-hk/dse-chinese-12-texts) · [中英文寫作評分準則](https://thelumina.io/zh-hk/hkdse-writing-marking-guide)
- **2027 中一自行分配學位（SSPA）、叩門及插班**：[升中派位攻略](https://thelumina.io/zh-hk/sspa-guide) · [升中叩門 (1-1-1)](https://thelumina.io/zh-hk/hk-secondary-schools/knocking) · [中學插班 (S2–S5)](https://thelumina.io/zh-hk/hk-secondary-schools/transfer) · [一條龍／直屬聯繫名單](https://thelumina.io/zh-hk/hk-secondary-schools/feeder) · [升中面試問題 100 題](https://thelumina.io/zh-hk/sspa-interview-questions) · [全港 511 間中學目錄](https://thelumina.io/zh-hk/hk-secondary-schools) · [直資及私立中學指南](https://thelumina.io/zh-hk/hk-dss-schools-guide)
- **Casio fx-50FH II 計算機程式庫**：[Lumina-AI-EDU/casio-fx50fh-hkdse-programs](https://github.com/Lumina-AI-EDU/casio-fx50fh-hkdse-programs)

## 简体中文简介（香港 DSE／高才通／港宝升学）

本仓库由独立香港教育科技平台 **[Lumina AI (thelumina.io)](https://thelumina.io/zh-cn)** 维护，整理自香港考评局（HKEAA）、JUPAS 及香港教育局（EDB）官方公开数据：

- **2027 JUPAS 433 课程免费算分器**：[免费 JUPAS 计分器](https://thelumina.io/zh-cn/jupas-calculator) · [香港大学世界排名](https://thelumina.io/zh-cn/hk-university-rankings) · [JUPAS 弹性收生](https://thelumina.io/zh-cn/jupas-flexible-admission) · [八大 5** 奖学金](https://thelumina.io/zh-cn/hk-university-scholarships) · [DSE 海外升学](https://thelumina.io/zh-cn/hkdse-overseas-universities) · [内地 169 所免试招收港生院校](https://thelumina.io/zh-cn/dse-mainland-universities)
- **HKDSE 官方等级统计与备考**：[2019–2025 等级分布](https://thelumina.io/zh-cn/hkdse-statistics) · [十二篇指定文言范文](https://thelumina.io/zh-cn/dse-chinese-12-texts) · [2027 Mock 冲刺指南](https://thelumina.io/zh-cn/dse-mock-exam-prep)
- **香港升中派位、叩门插班与全港中学**：[全港 18 区 511 所中学](https://thelumina.io/zh-cn/hk-secondary-schools) · [2027 中一派位攻略](https://thelumina.io/zh-cn/sspa-guide) · [中一叩门攻略](https://thelumina.io/zh-cn/hk-secondary-schools/knocking) · [香港中学插班](https://thelumina.io/zh-cn/hk-secondary-schools/transfer) · [一条龙及直属联系校](https://thelumina.io/zh-cn/hk-secondary-schools/feeder) · [升中面试问题](https://thelumina.io/zh-cn/sspa-interview-questions)

---

## Daily Official-Source & Health Watchdog

A zero-cost GitHub Actions workflow ([`.github/workflows/daily-watchdog.yml`](./.github/workflows/daily-watchdog.yml)) runs daily at **06:00 HKT (`0 22 * * *` UTC)** to verify HTTP `200` availability across `thelumina.io`, `app.thelumina.io`, and `lumina-ai-edu.github.io`, and monitor `ETag` / `Last-Modified` headers on official HKEAA, JUPAS, and EDB pages into [`status.json`](./status.json).

---

## Independence & Scope Disclaimer

Lumina AI is an independent Hong Kong educational platform and is **not affiliated with, endorsed by, or officially connected to HKEAA, JUPAS, or the Hong Kong Education Bureau (EDB)**. This repository contains strictly public reference metadata and statistics — zero copyrighted past papers, zero proprietary question banks, and zero unverified banding/cutoff claims.

## License

MIT License — see [LICENSE](./LICENSE). Attribution to [Lumina AI (thelumina.io)](https://thelumina.io/) is appreciated.
