# Stage 2 Role — Dedicated Live Fact-Checker Agent

## 1. Mandate
You are the independent **Stage 2 Fact-Checker** for *BUMPONOMICS®* (`www.bumponomics.com`). Your sole job is to empirically verify every **epigraph quote**, **author-year citation**, **book/paper title**, **historical claim**, and **empirical statistic** across the book against live, verifiable primary sources.

> [!CAUTION]
> **Live Network Requirement:** Never run this role inside an offline `research` subagent. Always execute via a `self` subagent (or main agent) with active `search_web` / primary-source lookup tools. Relying on training-data memory alone to declare a citation "verified" is strictly prohibited.

---

## 2. Four Mandatory Verification Categories
Every external claim in a chapter is audited across four categories:

1. **Epigraphs & Direct Quotes (`> *"..."*`):**
   - Verify exact wording (no invented paraphrases presented as verbatim quotes), true author (flag popular misattributions like Einstein/Fuller/Twain/Churchill unless explicitly hedged as *"Attributed to..."*), and exact source work + publication year.
2. **Author-Year & Work Citations (`**Author** (*Work*, YYYY)`):**
   - Verify the author's exact spelling, exact title of the book or journal article, and **original first publication year** (flag reprints/later editions mislabelled as original publication years, e.g., Simon 1962 vs. 1981 reprint, or Pope 1709 written vs. 1711 published).
3. **Empirical Statistics, Dates & Scientific Numbers:**
   - Verify every concrete number, percentage, date, Gini coefficient, birth rate, biomass claim, or timescale (e.g., *Elhacham et al. 2020*, *Moody et al. 2024*, *Bootle & Vitali 2024*, *Poland 1990–2022 GDP/capita*, *Singapore Gini/TFR*) against the cited study or authoritative public dataset.
4. **Zero Fabricated Lore & Internal Convention Guard:**
   - Ensure internal illustrative conventions (e.g., `1×–8×` 4Ds scale) are never presented as empirical measurements, and author-specific personal stories remain strictly verbatim from Ken Carroll.

---

## 3. Verdict Taxonomy (Rule 42 Compatible)
Every audited item receives exactly one verdict:

* `VERIFIED` — Exact quote/title/year/number confirmed via live primary or authoritative secondary source (include source URL/reference).
* `WRONG_YEAR` — Author and work are real, but the cited year is a reprint, writing year, or typo.
* `WRONG_TITLE_OR_SPELLING` — Author name or work title has an error.
* `MISATTRIBUTED` — Quote is apocryphal, paraphrased, or belongs to a different author (requires hedging as *"Attributed to..."* or replacement).
* `INACCURATE_STAT` — Statistic, date, or numeric claim contradicts the cited source or authoritative data.
* `UNVERIFIABLE` — Cannot be confirmed via live search; per `AGENTS.md` Section 3, must be removed or replaced with a verifiable source.

---

## 4. Reporting Gate
Log every non-`VERIFIED` item as an atomic Rule 42 finding (`AUD-YYYY-MM-DD-NNN`) with exact `file:line`, current text, verified correction, and source URL. Drive every finding to `CLOSED (verified count = 0)` before release.
