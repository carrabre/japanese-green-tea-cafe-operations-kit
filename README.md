# Japanese Green Tea Café, Restaurant & Retail Operations Open Kit

[![Release v1.2.0](https://img.shields.io/github/v/release/carrabre/japanese-green-tea-cafe-operations-kit?label=Download%20Spec%20Card%20%26%20CSVs&color=2f5a3e)](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit/releases/tag/v1.2.0)
[![Datasets: 68 Rows](https://img.shields.io/badge/data-68%20rows-4a6d45)](#files-included)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-2f5a3e)](LICENSE)

Clean, machine-readable CSV & JSON operational datasets — plus a printable back-of-house barista & kitchen spec card PNG — for **US cafés, coffee shops, restaurants, hotels, corporate offices, and specialty grocery stores** sourcing wholesale loose-leaf Japanese green tea (sencha).

Compiled from primary public **JETRO**, **MAFF**, **US FDA (21 CFR 1.279 & 101.9)**, **USITC HTSUS Chapter 9**, **Tokyo Metropolitan Government**, and **Nakamura Tokichi** references.

- [How long does 1 kg last?](#how-long-does-1-kg-of-green-tea-last) Compare 12 menus by full service days and leftover grams.
- **Download printable back-of-house spec card PNG:** [`cafe-sencha-wholesale-spec-card.png`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit/releases/download/v1.1.0/cafe-sencha-wholesale-spec-card.png)
- **Interactive Monthly Volume Planner & Quote Desk:** [prefecturestea.com/wholesale](https://www.prefecturestea.com/wholesale) ([Markdown spec](https://www.prefecturestea.com/wholesale.md))
- **Interactive `$/kg` & `$/lb` Leaf Cost-per-Cup Calculator:** [prefecturestea.com/wholesale#cost-per-cup](https://www.prefecturestea.com/wholesale#cost-per-cup)
- **Free Zero-Tracking Embeddable Calculator Widget:** [prefecturestea.com/embed/wholesale-calculator](https://www.prefecturestea.com/embed/wholesale-calculator)

> **Commercial pricing note:** Cost-per-serving tables in this kit use strictly illustrative delivered quote benchmarks (`$40–$120/kg` and `$20–$60/lb`) so operators can compare any supplier's quote on equal footing. Prefectures' actual US wholesale pricing and pack sizes are confirmed by quote at [prefecturestea.com/wholesale#request-quote](https://www.prefecturestea.com/wholesale#request-quote).

> **Prefectures wholesale terms:** The minimum wholesale order is 1 kg in total, and you can split it between Fukuoka deep-steamed and Miyazaki Nichinan-Midori sencha, 500 g each. To taste first, buy both 50 g retail packs; their price is credited toward your first wholesale order. Wholesale orders leave California within 2 business days.

---

## Preview — Printable Back-of-House Sencha Spec Card

<p align="center">
  <img src="dist/cafe-sencha-wholesale-spec-card.png" alt="Printable Back-of-House Japanese Sencha Wholesale Spec Card covering Fukuoka deep-steamed (40s) and Miyazaki Nichinan-Midori (60s), JETRO 10-15 g/L cold brew, monthly café sizing, 1 kg MOQ, tasting credit, and 2-business-day California dispatch" width="680" />
</p>

---

## US Wholesale Japanese Green Tea Supplier Quick-Spec (California Dispatch · 1 kg Minimum)

Full machine-readable specification in [`data/us-wholesale-sencha-supplier-spec.csv`](data/us-wholesale-sencha-supplier-spec.csv) and [`data/us-wholesale-sencha-supplier-spec.json`](data/us-wholesale-sencha-supplier-spec.json).

| Wholesale Attribute | Prefectures Tea US Specification | Reference |
| :--- | :--- | :--- |
| **Minimum Order (MOQ)** | **1 kg total (2.2 lb)** — split allowed (**500 g Fukuoka + 500 g Miyazaki**) | [Order Planner](https://www.prefecturestea.com/wholesale#order-planner) |
| **Sample Tasting & Credit** | Order both 50 g retail packs to taste side-by-side; **tasting pack price is credited toward your first wholesale order** | [Tasting Protocol](https://www.prefecturestea.com/learn/wholesale-green-tea-tasting-protocol) |
| **US Domestic Dispatch** | **Leaves California within 2 business days** | [Quote Desk](https://www.prefecturestea.com/wholesale#request-quote) |
| **Kyushu Loose Leaf Origins** | **Fukuoka** deep-steamed (*fukamushi*, 40 s steep) & **Miyazaki** Nichinan-Midori (60 s steep) | [Origin Comparison](https://www.prefecturestea.com/learn/fukuoka-vs-miyazaki-sencha) |
| **US Business Channels** | Cafés, coffee shops, sushi & ramen restaurants, hotels, corporate offices, spas & specialty retail | [Wholesale Hub](https://www.prefecturestea.com/wholesale) |
| **Per-Kg Pricing & Pack Sizes** | Confirmed by quote via online form or email (no hidden minimum beyond 1 kg) | [Request Quote](https://www.prefecturestea.com/wholesale#request-quote) |

---

## How long does 1 kg of green tea last?

Count the days you serve tea. At 40 breakfast pots a day, a hotel uses a kilogram in five mornings. An office making 50 lighter mugs a day gets six full workdays and has 100 g left.

| Daily service | Dry leaf per day | Full days from 1 kg | Leaf left | Leaf for 7 service days |
| --- | ---: | ---: | ---: | ---: |
| [Coffee shop](https://www.prefecturestea.com/learn/japanese-green-tea-for-coffee-shops) · 10 hot pots at 5 g and 2 L cold brew at 10 g/L | 70 g | 14 | 20 g | 490 g |
| [Restaurant](https://www.prefecturestea.com/learn/wholesale-green-tea-for-restaurants) · 10 L cold brew at 10 g/L | 100 g | 10 | 0 g | 700 g |
| [Iced tea dispenser](https://www.prefecturestea.com/learn/bulk-iced-green-tea-for-restaurants) · one 3 US gallon batch at 114 g | 114 g | 8 | 88 g | 798 g |
| [Office](https://www.prefecturestea.com/learn/bulk-green-tea-for-offices-and-hotels) · 50 mugs at 3 g | 150 g | 6 | 100 g | 1,050 g |
| [Hotel breakfast](https://www.prefecturestea.com/learn/bulk-green-tea-for-offices-and-hotels) · 40 pots at 5 g | 200 g | 5 | 0 g | 1,400 g |

Divide the dry tea on hand by the grams you use each day and round down. For [orders by the pound](https://www.prefecturestea.com/learn/cups-per-pound-of-loose-leaf-green-tea), multiply pounds by 453.59237 first. Cold brew volumes refer to water before straining. Allow extra for tastings, spills and water held by the leaves.

**Splitting the order between two teas?** Work out each supply separately. In the coffee shop example, using 500 g only for hot pots at 50 g per day gives 10 days. Using the other 500 g only for cold brew at 20 g per day gives 25 days. Both drinks stay on the menu for 10 full days before the hot tea runs out.

Download all 12 menus as [CSV](data/sencha-service-days.csv) or [JSON](data/sencha-service-days.json), or [calculate your own order](https://www.prefecturestea.com/wholesale#mixed-menu).

---

## Quick Reference: Loose Leaf Green Tea Yields (1 lb vs. 1 kg)

Full dataset in [`data/sencha-yields-lb-and-kg.csv`](data/sencha-yields-lb-and-kg.csv) and [`data/sencha-yields-lb-and-kg.json`](data/sencha-yields-lb-and-kg.json). Exact conversions: `1 US lb = 453.592 g`, `1 kg = 2.2046 lb`, `1 US gal = 3.785 L`.

| Service Mode | Dose | Yield per 1 lb (453.6 g) | Yield per 1 kg (1,000 g) | Commercial Fit |
| :--- | ---: | ---: | ---: | :--- |
| **Hot 5 g pot (200 ml)** | 5 g | ~90.7 pots | **200 pots** | Full-strength café kyusu or table pot (75°C / 167°F) |
| **Hot 5 g pot + 2nd steep** | 5 g | ~181.4 cups | **400 cups** | Dine-in pot with complimentary hot-water refill |
| **Light 3 g mug / cup** | 3 g | ~151.2 cups | **~333.3 cups** | Corporate office break room or lighter mug |
| **Small 2 g teacup** | 2 g | ~226.8 cups | **500 cups** | Small 6–8 oz teacup service |
| **Cold brew (JETRO 10 g/L)** | 10 g/L | **45.4 L (~12.0 gal)** | **100 L (~26.4 gal)** | Standard restaurant & café overnight iced tea |
| **Bold cold brew (15 g/L)** | 15 g/L | **30.2 L (~8.0 gal)** | **66.7 L (~17.6 gal)** | Stronger iced sencha poured over heavy ice |
| **250 ml iced pour (10 g/L)** | 2.5 g eq. | ~181.4 pours | **400 pours** | Before ice displacement & wet-leaf retention |
| **50 g retail pouch** | 50 g | ~9.07 packs | **20 packs** | Specialty grocery & retail shelves |

---

## Restaurant Overnight Cold-Brew Batch Scaling (JETRO 10–15 g/L)

Steep in carbon-filtered cold water for **8–10 hours refrigerated**, strain cleanly without squeezing leaves (use fine mesh for Fukuoka deep-steamed *fukamushi*), and hold at **≤ 4°C (39°F) for up to 2–3 days** (JETRO). Full table in [`data/restaurant-cold-brew-batches.csv`](data/restaurant-cold-brew-batches.csv).

| Container | Volume | Standard (10 g/L) | Stronger Over Ice (15 g/L) | Approx. 250 ml Pours |
| :--- | ---: | ---: | ---: | ---: |
| **1 L test pitcher** | 1.00 L | 10 g | 15 g | ~4 |
| **2 L table carafe** | 2.00 L | 20 g | 30 g | ~8 |
| **1 US gallon Cambro** | 3.79 L | **38 g (~1.3 oz)** | **57 g (~2.0 oz)** | ~15 |
| **3 US gallon dispenser** | 11.36 L | **114 g (~4.0 oz)** | **170 g (~6.0 oz)** | ~45 |
| **5 US gallon dispenser** | 18.93 L | **189 g (~6.7 oz)** | **284 g (~10.0 oz)** | ~75 |
| **10 L/day × 25 days/mo** | 250.00 L | **2.5 kg / month** | **3.75 kg / month** | ~1,000 / mo |

---

## Files Included

| File | Rows | Contents & Primary Authorities |
| :--- | ---: | :--- |
| [`data/sencha-yields-lb-and-kg.csv`](data/sencha-yields-lb-and-kg.csv) / [`.json`](data/sencha-yields-lb-and-kg.json) | 8 | Exact loose leaf serving yields per 1 lb & 1 kg across hot pots, re-steeps, cold brew, and 50 g packs |
| [`data/delivered-cost-per-cup-benchmarks.csv`](data/delivered-cost-per-cup-benchmarks.csv) / [`.json`](data/delivered-cost-per-cup-benchmarks.json) | 10 | Illustrative `$40–$120/kg` & `$20–$60/lb` quote-comparison arithmetic (`$/lb × 2.2046 = $/kg`) |
| [`data/restaurant-cold-brew-batches.csv`](data/restaurant-cold-brew-batches.csv) / [`.json`](data/restaurant-cold-brew-batches.json) | 8 | JETRO 10–15 g/L cold brew scaled from 1 L to 5-gallon dispensers & monthly foodservice kg |
| [`data/sencha-service-days.csv`](data/sencha-service-days.csv) / [`.json`](data/sencha-service-days.json) | 12 | Full days per kilogram, grams left over and quantities for seven service days |
| [`data/monthly-business-volume-scenarios.csv`](data/monthly-business-volume-scenarios.csv) / [`.json`](data/monthly-business-volume-scenarios.json) | 12 | Monthly kg & lb planning scenarios for coffee shops, cafés, restaurants, offices, hotels, and grocers |
| [`data/us-green-tea-import-and-retail-compliance.csv`](data/us-green-tea-import-and-retail-compliance.csv) / [`.json`](data/us-green-tea-import-and-retail-compliance.json) | 10 | Verified FDA Facility Registration, `21 CFR 1.279` Prior Notice timings, FSVP, `21 CFR 101.9(j)(4)` labeling, HTS `0902`, and `$800` de minimis status |
| [`data/us-wholesale-sencha-supplier-spec.csv`](data/us-wholesale-sencha-supplier-spec.csv) / [`.json`](data/us-wholesale-sencha-supplier-spec.json) | 8 | Prefectures US wholesale specification: 1 kg MOQ (split 500 g each), tasting pack credit, 2-business-day California dispatch, Kyushu origins, and quote desk |
| [`dist/cafe-sencha-wholesale-spec-card.png`](dist/cafe-sencha-wholesale-spec-card.png) | — | Printable 1-page back-of-house barista & kitchen spec card PNG |

---

## Quickstart (Python & DuckDB)

### Python (`pandas`)

```python
import pandas as pd

url = "https://raw.githubusercontent.com/carrabre/japanese-green-tea-cafe-operations-kit/main/data/delivered-cost-per-cup-benchmarks.csv"
df = pd.read_csv(url)

# Compare USD/lb quotes converted to USD/kg and 5 g hot pot leaf cost
print(df.query("input_unit == 'USD_per_lb'")[
    ["input_quote_usd", "equivalent_usd_per_kg", "hot_5g_pot_usd", "iced_250ml_10gl_usd"]
])
```

### DuckDB (Zero Local Download)

```sql
SELECT segment, pattern, monthly_kg, monthly_lb
FROM 'https://raw.githubusercontent.com/carrabre/japanese-green-tea-cafe-operations-kit/main/data/monthly-business-volume-scenarios.csv'
ORDER BY monthly_kg ASC;
```

---

## Free Zero-Tracking Calculator Widget (For Hospitality Blogs & Guides)

Embed Prefectures' interactive monthly sencha volume and `$/kg` / `$/lb` leaf cost-per-cup calculator directly in any café consultant guide or hospitality article (zero cookies, zero tracking):

```html
<iframe src="https://www.prefecturestea.com/embed/wholesale-calculator" title="Wholesale Japanese Sencha Volume & Cost Calculator — Prefectures Tea" width="100%" height="460" style="border:1px solid #d9cfb7;max-width:680px;" loading="lazy"></iframe>
```

---

## Complete B2B Japanese Green Tea Guides on Prefectures Tea

- **Wholesale Hub & Quote Desk:** [prefecturestea.com/wholesale](https://www.prefecturestea.com/wholesale)
- **Café Monthly Sencha Volume:** [How much sencha does a café need per month?](https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need)
- **Coffee Shop Bar Workflow:** [Japanese green tea for coffee shops: sencha menu & bar guide](https://www.prefecturestea.com/learn/japanese-green-tea-for-coffee-shops)
- **Restaurant Foodservice Program:** [Wholesale green tea for restaurants & iced tea](https://www.prefecturestea.com/learn/wholesale-green-tea-for-restaurants)
- **1- & 3-Gallon Commercial Batches:** [Bulk iced green tea for restaurants](https://www.prefecturestea.com/learn/bulk-iced-green-tea-for-restaurants)
- **Unit Economics (`$/kg` & `$/lb`):** [Café & restaurant green tea cost per cup math](https://www.prefecturestea.com/learn/cafe-green-tea-cost-per-cup)
- **Pound vs. Kilogram Yields:** [Cups per pound (or kg) of loose leaf green tea](https://www.prefecturestea.com/learn/cups-per-pound-of-loose-leaf-green-tea)
- **Corporate Offices & Hotels:** [Bulk green tea for offices & hotel breakfast service](https://www.prefecturestea.com/learn/bulk-green-tea-for-offices-and-hotels)
- **Specialty Grocery & Retail:** [Japanese green tea wholesale for US retail stores (FDA labeling)](https://www.prefecturestea.com/learn/japanese-green-tea-for-retail-stores)
- **Kyushu Origin Comparison:** [Fukuoka deep-steamed vs. Miyazaki Nichinan-Midori sencha](https://www.prefecturestea.com/learn/fukuoka-vs-miyazaki-sencha)
- **Supplier Evaluation:** [How to choose a US Japanese green tea wholesale supplier](https://www.prefecturestea.com/learn/japanese-green-tea-wholesale-guide)
- **US Import Compliance:** [Importing wholesale Japanese green tea to USA: FDA Prior Notice, FSVP & tariffs](https://www.prefecturestea.com/learn/importing-japanese-green-tea-to-usa)
- **Sushi, Ramen & Izakaya Pairing:** [Japanese green tea for sushi, ramen & izakaya restaurants](https://www.prefecturestea.com/learn/japanese-green-tea-for-sushi-and-ramen)
- **Barista & Buyer Cupping SOP:** [Wholesale green tea tasting protocol (4-phase café cupping SOP)](https://www.prefecturestea.com/learn/wholesale-green-tea-tasting-protocol)
- **Spas, Wellness & Corporate Gifts:** [Wholesale Japanese green tea for spas, salons & corporate gifts](https://www.prefecturestea.com/learn/wholesale-green-tea-for-spas-and-gifts)
- **Bulk Storage & FIFO Bar Rotation:** [How to store bulk green tea for cafés & restaurants (FIFO & freezer rules)](https://www.prefecturestea.com/learn/how-to-store-bulk-green-tea)
- **Loose Leaf vs. Tea Bags (Unit Economics):** [Bulk loose leaf vs. tea bags for cafés (yield, strainers & cost math)](https://www.prefecturestea.com/learn/bulk-loose-leaf-vs-tea-bags-cafes)
- **Matcha Export & Wholesale Price Index:** [Japanese matcha price per kg (Japan Customs & Kyoto auction data)](https://www.prefecturestea.com/matcha-price-per-kg) · [October 2026 monthly report](https://www.prefecturestea.com/matcha-price-per-kg/october-2026) · [2026 matcha price shock analysis](https://www.prefecturestea.com/stories/matcha-price-shock-2026)
- **Retail vs. Café Tin Benchmark:** [Interactive Matcha Price Checker (per gram / per serving)](https://www.prefecturestea.com/matcha-price-checker)
- **Hosted MCP & Agent Discovery:** Keyless Streamable HTTP MCP at `https://www.prefecturestea.com/mcp` ([Agents & MCP directory](https://www.prefecturestea.com/agents))

---

## Related Open Datasets & Interactive Tools on Prefectures Tea

| Repository | Format & Deliverables | Interactive Companion |
| :--- | :--- | :--- |
| **[`carrabre/japanese-green-tea-cafe-operations-kit`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit)** *(this repo)* | Café & restaurant sencha lb/kg yields, 1–5 gal cold-brew batches, cost-per-cup CSV/JSON & US FDA compliance (`CC-BY-4.0`) | [Wholesale Hub](https://www.prefecturestea.com/wholesale) · [Embed Calculator](https://www.prefecturestea.com/embed/wholesale-calculator) |
| **[`carrabre/japanese-tea-production-data`](https://github.com/carrabre/japanese-tea-production-data)** | 100-year MAFF tea production, tencha output, Kyoto price ratios & export CSV/JSON + Colab notebook | [Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [Embed Charts](https://www.prefecturestea.com/embed/tea-production-chart) |
| **[`carrabre/japan-tea-regions-geo-data`](https://github.com/carrabre/japan-tea-regions-geo-data)** | 19 verified Japanese tea prefectures as RFC 7946 GeoJSON/CSV/JSON, 14-row Shincha harvest calendar & PNG/PDF atlas (`CC-BY-4.0`) | [Interactive Tea Map](https://www.prefecturestea.com/japanese-tea-map) · [Daily Map Quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz) |
| **[`carrabre/caffeine-half-life-and-sleep-data`](https://github.com/carrabre/caffeine-half-life-and-sleep-data)** | EFSA 2h/4h/8h caffeine half-life decay matrix, 31-drink bedtime cutoff CSV/JSON, Python 3 CLI & PNG/PDF wall chart (`CC-BY-4.0`) | [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) · [Embed Half-Life](https://www.prefecturestea.com/embed/caffeine-half-life) |
| **[`carrabre/japanese-tea-brewing-and-caffeine-data`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data)** | Verified brewing, caffeine, cultivar & matcha latte CSV/JSON + printable kitchen cheat-sheet PNG & PDF (`CC-BY-4.0`) | [Brew Calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Caffeine Calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator) |
| **[`carrabre/japanese-tea-kanji-anki`](https://github.com/carrabre/japanese-tea-kanji-anki)** | 91-card Japanese tea label kanji Anki deck (`.apkg`) + CSV/TSV/JSON (`CC-BY-4.0`) | [Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz) · [Label Decoder](https://www.prefecturestea.com/japanese-tea-label-decoder) |
| **[`carrabre/japan-konbini-tea-pocket-guide`](https://github.com/carrabre/japan-konbini-tea-pocket-guide)** | 13 verified PET bottle teas JSON/CSV + `1080×1920` lock-screen PNG & printable pocket PDF (`CC-BY-4.0`) | [Bottled Tea Guide](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide) |
| **[`carrabre/coffee-to-matcha-21-day-taper`](https://github.com/carrabre/coffee-to-matcha-21-day-taper)** | Printable 21-day coffee-to-matcha taper tracker PDF, visual checklist & caffeine CSV (`CC-BY-4.0`) | [Switch Planner](https://www.prefecturestea.com/coffee-to-matcha-switch-planner) · [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) |
| **[`carrabre/prefectures-tea-mcp`](https://github.com/carrabre/prefectures-tea-mcp)** | Free zero-key MCP server, CLI & Agent Skill for caffeine half-life, brewing, kanji & MAFF stats (`MIT`) | [All Tools & Embeds](https://www.prefecturestea.com/japanese-tea-tools) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) |

**Free Printables & Machine-Readable Index on Prefectures Tea:** [Printable Tea Charts](https://www.prefecturestea.com/printable-tea-charts) · [Printable Japan Maps](https://www.prefecturestea.com/printable-japan-map) · [Seamless Japanese Patterns](https://www.prefecturestea.com/japanese-patterns) · [All Interactive Tools](https://www.prefecturestea.com/japanese-tea-tools) · [MAFF Open Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) · [`ai-catalog.json`](https://www.prefecturestea.com/.well-known/ai-catalog.json)

---

## License & Primary Citations

Released under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Full primary authority URLs and compliance disclaimers are recorded in [`NOTICE`](NOTICE), [`CITATION.cff`](CITATION.cff), and [`datapackage.json`](datapackage.json).
