# Japanese Green Tea Café, Restaurant & Retail Operations Open Kit

[![Release v1.0.0](https://img.shields.io/github/v/release/carrabre/japanese-green-tea-cafe-operations-kit?label=Download%20Spec%20Card%20%26%20CSVs&color=2f5a3e)](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit/releases/tag/v1.0.0)
[![Datasets: 48 Verified Rows](https://img.shields.io/badge/data-48%20verified%20rows-4a6d45)](#files-included)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-2f5a3e)](LICENSE)

Clean, machine-readable CSV & JSON operational datasets — plus a printable back-of-house barista & kitchen spec card PNG — for **US cafés, coffee shops, restaurants, hotels, corporate offices, and specialty grocery stores** planning loose-leaf Japanese green tea (sencha) programs.

Compiled from primary public **JETRO**, **MAFF**, **US FDA (21 CFR 1.279 & 101.9)**, **USITC HTSUS Chapter 9**, **Tokyo Metropolitan Government**, and **Nakamura Tokichi** references.

- **Download printable back-of-house spec card PNG:** [`cafe-sencha-wholesale-spec-card.png`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit/releases/download/v1.0.0/cafe-sencha-wholesale-spec-card.png)
- **Interactive Monthly Volume Planner & Quote Desk:** [prefecturestea.com/wholesale](https://www.prefecturestea.com/wholesale) ([Markdown spec](https://www.prefecturestea.com/wholesale.md))
- **Interactive `$/kg` & `$/lb` Leaf Cost-per-Cup Calculator:** [prefecturestea.com/wholesale#cost-per-cup](https://www.prefecturestea.com/wholesale#cost-per-cup)
- **Free Zero-Tracking Embeddable Calculator Widget:** [prefecturestea.com/embed/wholesale-calculator](https://www.prefecturestea.com/embed/wholesale-calculator)

> **Commercial pricing note:** Cost-per-serving tables in this kit use strictly illustrative delivered quote benchmarks (`$40–$120/kg` and `$20–$60/lb`) so operators can compare any supplier's quote on equal footing. Prefectures' actual US wholesale pricing, minimum order quantities, pack sizes, sample options, and lead times for Kyushu Fukuoka deep-steamed and Miyazaki Nichinan-Midori sencha are confirmed by quote at [prefecturestea.com/wholesale#request-quote](https://www.prefecturestea.com/wholesale#request-quote).

---

## Preview — Printable Back-of-House Sencha Spec Card

<p align="center">
  <img src="dist/cafe-sencha-wholesale-spec-card.png" alt="Printable Back-of-House Japanese Sencha Wholesale Spec Card covering Fukuoka deep-steamed (40s) and Miyazaki Nichinan-Midori (60s), JETRO 10-15 g/L cold brew, monthly café sizing, and storage rules" width="680" />
</p>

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
| [`data/monthly-business-volume-scenarios.csv`](data/monthly-business-volume-scenarios.csv) / [`.json`](data/monthly-business-volume-scenarios.json) | 12 | Monthly kg & lb planning scenarios for coffee shops, cafés, restaurants, offices, hotels, and grocers |
| [`data/us-green-tea-import-and-retail-compliance.csv`](data/us-green-tea-import-and-retail-compliance.csv) / [`.json`](data/us-green-tea-import-and-retail-compliance.json) | 10 | Verified FDA Facility Registration, `21 CFR 1.279` Prior Notice timings, FSVP, `21 CFR 101.9(j)(4)` labeling, HTS `0902`, and `$800` de minimis status |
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
- **Sushi Bars & Ramen Shops:** [Wholesale Japanese green tea for sushi restaurants & ramen shops](https://www.prefecturestea.com/learn/japanese-green-tea-for-sushi-and-ramen)
- **Café Sample Cupping SOP:** [4-phase wholesale Japanese green tea tasting protocol](https://www.prefecturestea.com/learn/wholesale-green-tea-tasting-protocol)
- **Spas, Wellness & Corporate Gifts:** [Wholesale green tea for spas, wellness studios & corporate gifts](https://www.prefecturestea.com/learn/wholesale-green-tea-for-spas-and-gifts)

---

## License & Primary Citations

Released under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Full primary authority URLs and compliance disclaimers are recorded in [`NOTICE`](NOTICE) and [`CITATION.cff`](CITATION.cff).
