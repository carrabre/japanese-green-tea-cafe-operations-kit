import { writeFileSync } from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve(import.meta.dir, "../data");
const LB_GRAMS = 453.59237;
const KG_GRAMS = 1000;
const POUNDS_PER_KG = KG_GRAMS / LB_GRAMS;
const US_GAL_LITERS = 3.785411784;

function csvEscape(value: string | number | boolean) {
	const s = String(value);
	return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function writeDataset<T extends Record<string, string | number | boolean>>(
	stem: string,
	rows: T[],
	meta: Record<string, unknown>,
) {
	const headers = Object.keys(rows[0] ?? {});
	const csv = [
		headers.join(","),
		...rows.map((row) => headers.map((key) => csvEscape(row[key] ?? "")).join(",")),
	].join("\n");
	writeFileSync(path.join(DATA_DIR, `${stem}.csv`), `${csv}\n`, "utf8");
	writeFileSync(
		path.join(DATA_DIR, `${stem}.json`),
		`${JSON.stringify({ ...meta, row_count: rows.length, data: rows }, null, 2)}\n`,
		"utf8",
	);
}

const yieldsRows = [
	{
		service_mode: "Hot 5 g pot (200 ml)",
		dose_grams: 5,
		yield_per_lb: Number((LB_GRAMS / 5).toFixed(1)),
		yield_per_kg: 200,
		unit_label: "fresh pots",
		commercial_fit: "Full-strength specialty cafe kyusu or table pot (75 C / 167 F)",
		source_authority: "Prefectures / JETRO",
	},
	{
		service_mode: "Hot 5 g pot + 2nd hot steep",
		dose_grams: 5,
		yield_per_lb: Number(((LB_GRAMS / 5) * 2).toFixed(1)),
		yield_per_kg: 400,
		unit_label: "poured cups",
		commercial_fit: "Dine-in tea service offering complimentary hot water refill",
		source_authority: "Prefectures / JETRO",
	},
	{
		service_mode: "Light 3 g mug / office cup",
		dose_grams: 3,
		yield_per_lb: Number((LB_GRAMS / 3).toFixed(1)),
		yield_per_kg: Number((KG_GRAMS / 3).toFixed(1)),
		unit_label: "cups",
		commercial_fit: "Corporate break room or lighter single mug pour",
		source_authority: "Prefectures",
	},
	{
		service_mode: "Small 2 g traditional cup",
		dose_grams: 2,
		yield_per_lb: Number((LB_GRAMS / 2).toFixed(1)),
		yield_per_kg: 500,
		unit_label: "cups",
		commercial_fit: "Small 6-8 oz teacup service",
		source_authority: "Arithmetic from 453.592 g/lb",
	},
	{
		service_mode: "Cold brew standard (10 g/L)",
		dose_grams: 10,
		yield_per_lb: Number((LB_GRAMS / 10).toFixed(1)),
		yield_per_kg: 100,
		unit_label: "liters (~12.0 gal/lb; ~26.4 gal/kg)",
		commercial_fit: "JETRO standard overnight refrigerated cold brew (8-10 h)",
		source_authority: "JETRO",
	},
	{
		service_mode: "Cold brew stronger (15 g/L)",
		dose_grams: 15,
		yield_per_lb: Number((LB_GRAMS / 15).toFixed(1)),
		yield_per_kg: Number((KG_GRAMS / 15).toFixed(1)),
		unit_label: "liters (~8.0 gal/lb; ~17.6 gal/kg)",
		commercial_fit: "JETRO bold iced sencha poured over heavy ice",
		source_authority: "JETRO",
	},
	{
		service_mode: "250 ml iced pour (10 g/L cold brew)",
		dose_grams: 2.5,
		yield_per_lb: Number((LB_GRAMS / 2.5).toFixed(1)),
		yield_per_kg: 400,
		unit_label: "250 ml pours before ice/retention",
		commercial_fit: "Restaurant & cafe iced green tea by the glass",
		source_authority: "JETRO",
	},
	{
		service_mode: "50 g retail pouch",
		dose_grams: 50,
		yield_per_lb: Number((LB_GRAMS / 50).toFixed(2)),
		yield_per_kg: 20,
		unit_label: "50 g retail packs",
		commercial_fit: "Specialty grocery & cafe retail shelf stocking",
		source_authority: "Prefectures",
	},
];

writeDataset("sencha-yields-lb-and-kg", yieldsRows, {
	dataset: "sencha-yields-lb-and-kg",
	version: "1.0.0",
	license: "CC-BY-4.0",
	conversion_constants: {
		grams_per_us_lb: LB_GRAMS,
		grams_per_kg: KG_GRAMS,
		pounds_per_kg: Number(POUNDS_PER_KG.toFixed(6)),
		liters_per_us_gallon: Number(US_GAL_LITERS.toFixed(6)),
	},
	canonical_guide: "https://www.prefecturestea.com/learn/cups-per-pound-of-loose-leaf-green-tea",
});

const kgBenchmarks = [40, 60, 80, 100, 120];
const lbBenchmarks = [20, 30, 40, 50, 60];
const costRows = [
	...kgBenchmarks.map((kgPrice) => ({
		input_unit: "USD_per_kg",
		input_quote_usd: kgPrice,
		equivalent_usd_per_kg: kgPrice,
		equivalent_usd_per_lb: Number((kgPrice / POUNDS_PER_KG).toFixed(2)),
		hot_5g_pot_usd: Number(((kgPrice * 5) / 1000).toFixed(4)),
		light_3g_cup_usd: Number(((kgPrice * 3) / 1000).toFixed(4)),
		cold_1l_10gl_usd: Number(((kgPrice * 10) / 1000).toFixed(4)),
		cold_1l_15gl_usd: Number(((kgPrice * 15) / 1000).toFixed(4)),
		iced_250ml_10gl_usd: Number(((kgPrice * 2.5) / 1000).toFixed(4)),
		illustrative_arithmetic_only: true,
	})),
	...lbBenchmarks.map((lbPrice) => {
		const kgPrice = Number((lbPrice * POUNDS_PER_KG).toFixed(4));
		return {
			input_unit: "USD_per_lb",
			input_quote_usd: lbPrice,
			equivalent_usd_per_kg: Number(kgPrice.toFixed(2)),
			equivalent_usd_per_lb: lbPrice,
			hot_5g_pot_usd: Number(((kgPrice * 5) / 1000).toFixed(4)),
			light_3g_cup_usd: Number(((kgPrice * 3) / 1000).toFixed(4)),
			cold_1l_10gl_usd: Number(((kgPrice * 10) / 1000).toFixed(4)),
			cold_1l_15gl_usd: Number(((kgPrice * 15) / 1000).toFixed(4)),
			iced_250ml_10gl_usd: Number(((kgPrice * 2.5) / 1000).toFixed(4)),
			illustrative_arithmetic_only: true,
		};
	}),
];

writeDataset("delivered-cost-per-cup-benchmarks", costRows, {
	dataset: "delivered-cost-per-cup-benchmarks",
	version: "1.0.0",
	license: "CC-BY-4.0",
	disclaimer:
		"Illustrative quote-comparison arithmetic only—not Prefectures wholesale pricing. Request a quote for actual bulk rates.",
	interactive_calculator: "https://www.prefecturestea.com/wholesale#cost-per-cup",
	canonical_guide: "https://www.prefecturestea.com/learn/cafe-green-tea-cost-per-cup",
});

const batchContainers: [string, number, string][] = [
	["1 L test pitcher", 1, "Side-by-side Fukuoka vs Miyazaki tasting"],
	["2 L table carafe", 2, "Small cafe or lunch service pitcher (~8 x 250 ml)"],
	["1 US gallon cambro", US_GAL_LITERS, "Standard 1-gallon walk-in batch (~15 x 250 ml)"],
	["2 US gallon cambro", US_GAL_LITERS * 2, "Mid-volume restaurant batch (~30 x 250 ml)"],
	["3 US gallon dispenser", US_GAL_LITERS * 3, "Commercial restaurant iced tea dispenser (~45 x 250 ml)"],
	["5 US gallon dispenser", US_GAL_LITERS * 5, "High-volume catering / hotel station (~75 x 250 ml)"],
	["10 L/day x 25 days (monthly)", 250, "250 L/mo restaurant iced green tea (~1,000 x 250 ml)"],
	["3 gal/day x 30 days (monthly)", US_GAL_LITERS * 3 * 30, "340.7 L/mo daily dispenser (~1,362 x 250 ml)"],
];

const batchRows = batchContainers.map(([container, liters, notes]) => ({
	container,
	volume_liters: Number(liters.toFixed(2)),
	volume_us_gallons: Number((liters / US_GAL_LITERS).toFixed(2)),
	standard_10gl_grams: Math.round(liters * 10),
	standard_10gl_oz: Number(((liters * 10) / 28.349523125).toFixed(2)),
	stronger_15gl_grams: Math.round(liters * 15),
	stronger_15gl_oz: Number(((liters * 15) / 28.349523125).toFixed(2)),
	steep_hours_refrigerated: "8-10",
	max_hold_days_at_or_below_4c: "2-3",
	notes,
	source_url: "https://japan-food.jetro.go.jp/greentea/business/serving/index.html",
}));

writeDataset("restaurant-cold-brew-batches", batchRows, {
	dataset: "restaurant-cold-brew-batches",
	version: "1.0.0",
	license: "CC-BY-4.0",
	canonical_guide: "https://www.prefecturestea.com/learn/bulk-iced-green-tea-for-restaurants",
});

const serviceScenarios = [
	{
		segment: "Coffee shop (starter)",
		pattern: "10 hot 5 g pots + 10 iced 200 ml (10 g/L) / day",
		days_per_month: 25,
		monthly_kg: 1.75,
		monthly_lb: Number((1.75 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/japanese-green-tea-for-coffee-shops",
	},
	{
		segment: "Cafe (hot pots only)",
		pattern: "40 hot 5 g pots / day",
		days_per_month: 25,
		monthly_kg: 5.0,
		monthly_lb: Number((5.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need",
	},
	{
		segment: "Cafe (mixed 200 ml light cold brew)",
		pattern: "20 hot 5 g pots + 20 iced 200 ml (10 g/L) / day",
		days_per_month: 25,
		monthly_kg: 3.5,
		monthly_lb: Number((3.5 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need",
	},
	{
		segment: "Cafe (mixed 200 ml full cold brew)",
		pattern: "20 hot 5 g pots + 20 iced 200 ml (15 g/L) / day",
		days_per_month: 25,
		monthly_kg: 4.0,
		monthly_lb: Number((4.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need",
	},
	{
		segment: "Cafe (mixed 250 ml light cold brew)",
		pattern: "20 hot 5 g pots + 20 iced 250 ml (10 g/L) / day",
		days_per_month: 25,
		monthly_kg: 3.75,
		monthly_lb: Number((3.75 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need",
	},
	{
		segment: "Cafe (mixed 250 ml full cold brew)",
		pattern: "20 hot 5 g pots + 20 iced 250 ml (15 g/L) / day",
		days_per_month: 25,
		monthly_kg: 4.375,
		monthly_lb: Number((4.375 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/how-much-sencha-does-a-cafe-need",
	},
	{
		segment: "Restaurant (standard iced tea)",
		pattern: "10 L cold brew / day at 10 g/L",
		days_per_month: 25,
		monthly_kg: 2.5,
		monthly_lb: Number((2.5 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/wholesale-green-tea-for-restaurants",
	},
	{
		segment: "Restaurant (bold iced tea)",
		pattern: "10 L cold brew / day at 15 g/L",
		days_per_month: 25,
		monthly_kg: 3.75,
		monthly_lb: Number((3.75 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/wholesale-green-tea-for-restaurants",
	},
	{
		segment: "Company office pantry (50 cups/day)",
		pattern: "50 light 3 g cups / workday",
		days_per_month: 20,
		monthly_kg: 3.0,
		monthly_lb: Number((3.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/bulk-green-tea-for-offices-and-hotels",
	},
	{
		segment: "Hotel breakfast service",
		pattern: "40 hot 5 g breakfast pots / day",
		days_per_month: 30,
		monthly_kg: 6.0,
		monthly_lb: Number((6.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/bulk-green-tea-for-offices-and-hotels",
	},
];

const scenarioRows = [
	...serviceScenarios,
	{
		segment: "Specialty grocer (2-SKU Kyushu display)",
		pattern: "60 retail packs of 50 g / month",
		days_per_month: 30,
		monthly_kg: 3.0,
		monthly_lb: Number((3.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/japanese-green-tea-for-retail-stores",
	},
	{
		segment: "High-turn specialty grocery",
		pattern: "100 retail packs of 50 g / month",
		days_per_month: 30,
		monthly_kg: 5.0,
		monthly_lb: Number((5.0 * POUNDS_PER_KG).toFixed(2)),
		guide_url: "https://www.prefecturestea.com/learn/japanese-green-tea-for-retail-stores",
	},
];

writeDataset("monthly-business-volume-scenarios", scenarioRows, {
	dataset: "monthly-business-volume-scenarios",
	version: "1.0.0",
	license: "CC-BY-4.0",
	interactive_planner: "https://www.prefecturestea.com/wholesale#order-planner",
});

// Keep retail inventory out of daily brewing estimates. Each daily menu uses
// one pooled stock of dry leaf. Calculate each origin separately if needed.
const dispenser = batchRows.find((row) => row.container === "3 US gallon dispenser");
if (!dispenser) throw new Error("Missing 3 US gallon recipe");

const dailyMenus = [
	...serviceScenarios.map(({ segment, pattern, days_per_month, monthly_kg, guide_url }) => ({
		segment,
		pattern,
		daily_grams: (monthly_kg * KG_GRAMS) / days_per_month,
		guide_url,
	})),
	...[dispenser.standard_10gl_grams, dispenser.stronger_15gl_grams].map((dose) => ({
		segment: "Restaurant (3 US gallon dispenser)",
		pattern: `1 batch per day at ${dose} g per 3 US gallons of water`,
		daily_grams: dose,
		guide_url: "https://www.prefecturestea.com/learn/bulk-iced-green-tea-for-restaurants",
	})),
];

const serviceDays = dailyMenus.map(({ segment, pattern, daily_grams, guide_url }) => {
	if (!Number.isFinite(daily_grams) || daily_grams <= 0) throw new Error(`Check the dose for ${segment}`);
	const fullDays = Math.floor(KG_GRAMS / daily_grams);
	return {
		segment,
		pattern,
		daily_grams,
		full_service_days_per_kg: fullDays,
		grams_left_after_full_days: KG_GRAMS - fullDays * daily_grams,
		seven_service_days_grams: 7 * daily_grams,
		guide_url,
	};
});

writeDataset("sencha-service-days", serviceDays, {
	dataset: "sencha-service-days",
	version: "1.2.0",
	license: "CC-BY-4.0",
	starting_grams: KG_GRAMS,
	method: "Divide 1000 g by daily dry leaf use and round down to complete service days. For 3 US gallon batches use the rounded kitchen dose.",
	assumptions: "Count fresh portions once. Use water volume before straining. Excludes waste, tastings and stock held in reserve. Calculate separate teas separately.",
	planner: "https://www.prefecturestea.com/wholesale#order-planner",
});

const complianceRows = [
	{
		topic: "Foreign Food Facility Registration",
		authority: "US FDA",
		rule_citation: "21 CFR Part 1 Subpart H",
		requirement_summary:
			"Foreign manufacturer, processor, or packer must register with FDA, designate a US Agent, and renew biennially (Oct-Dec of even-numbered years).",
		source_url:
			"https://www.fda.gov/food/guidance-regulation-food-and-dietary-supplements/registration-food-facilities-and-other-submissions",
	},
	{
		topic: "FDA Prior Notice — Land by road",
		authority: "US FDA / CBP",
		rule_citation: "21 CFR 1.279(a)(1)",
		requirement_summary: "Confirmed by FDA no less than 2 hours before arriving at the port of arrival.",
		source_url: "https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-sec1-279.pdf",
	},
	{
		topic: "FDA Prior Notice — Rail or Air",
		authority: "US FDA / CBP",
		rule_citation: "21 CFR 1.279(a)(2)-(3)",
		requirement_summary: "Confirmed by FDA no less than 4 hours before arriving at the port of arrival.",
		source_url: "https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-sec1-279.pdf",
	},
	{
		topic: "FDA Prior Notice — Water (Ocean)",
		authority: "US FDA / CBP",
		rule_citation: "21 CFR 1.279(a)(4)",
		requirement_summary:
			"Confirmed by FDA no less than 8 hours before port arrival (file <=30 calendar days early via ABI/ACE/ITDS or <=15 days via FDA PNSI).",
		source_url: "https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-sec1-279.pdf",
	},
	{
		topic: "FDA Prior Notice — International Mail",
		authority: "US FDA / CBP",
		rule_citation: "21 CFR 1.279(c),(e)",
		requirement_summary:
			"Must be submitted prior to dispatch; PN Confirmation Number must appear on CN22/CN23 Customs Declaration.",
		source_url: "https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol1/pdf/CFR-2024-title21-vol1-sec1-279.pdf",
	},
	{
		topic: "FSMA Foreign Supplier Verification Program (FSVP)",
		authority: "US FDA",
		rule_citation: "21 CFR Part 1 Subpart L",
		requirement_summary:
			"Commercial US importer of record verifies foreign food safety compliance via hazard analysis and supplier evaluations.",
		source_url:
			"https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-foreign-supplier-verification-programs-fsvp-importers-food-humans-and-animals",
	},
	{
		topic: "US Retail Tea Packaging Mandatory Elements",
		authority: "US FDA",
		rule_citation: "FDA Food Labeling Guide",
		requirement_summary:
			"Statement of identity, dual metric/US customary net quantity in bottom 30% of PDP, ingredient list, and manufacturer/packer/distributor name & address.",
		source_url:
			"https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-food-labeling-guide",
	},
	{
		topic: "Plain Tea Nutrition Facts Exemption",
		authority: "US FDA",
		rule_citation: "21 CFR 101.9(j)(4)",
		requirement_summary:
			"Plain, unflavored tea leaves with insignificant amounts of required nutrients are generally exempt from Nutrition Facts if no nutrient/health claims appear.",
		source_url: "https://www.govinfo.gov/content/pkg/CFR-2024-title21-vol2/pdf/CFR-2024-title21-vol2-sec101-9.pdf",
	},
	{
		topic: "US Tariff — Unflavored Green Tea (HTS 0902.10.90 / 0902.20.90)",
		authority: "USITC / USTR",
		rule_citation: "HTSUS Chapter 9",
		requirement_summary:
			"0% normal duty (<=3 kg packs under 0902.10.90; >3 kg bulk under 0902.20.90); exempt from July 2026 12.5% Section 301 tariffs on Japan.",
		source_url:
			"https://web.archive.org/web/20250827144743/https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%209",
	},
	{
		topic: "$800 De Minimis Exemption Suspension",
		authority: "US CBP / Federal Register",
		rule_citation: "FR 2026-12670",
		requirement_summary:
			"$800 de minimis suspended worldwide Aug 29, 2025 (interim customs rule effective June 24, 2026); small courier orders still need customs entry.",
		source_url: "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm",
	},
];

writeDataset("us-green-tea-import-and-retail-compliance", complianceRows, {
	dataset: "us-green-tea-import-and-retail-compliance",
	version: "1.1.0",
	license: "CC-BY-4.0",
	disclaimer: "Informational reference compiled from primary public FDA, CFR, Federal Register, and USITC sources—not legal or customs brokerage advice.",
	canonical_guide: "https://www.prefecturestea.com/learn/importing-japanese-green-tea-to-usa",
});

const supplierSpecRows = [
	{
		attribute: "US Wholesale Supplier & Channels",
		specification:
			"Prefectures Tea — US wholesale loose-leaf Japanese green tea for cafés, coffee shops, sushi & ramen restaurants, hotels, offices, spas, and specialty grocers",
		canonical_url: "https://www.prefecturestea.com/wholesale",
	},
	{
		attribute: "Minimum Order Quantity (MOQ)",
		specification: "1 kg total (2.2 lb); split orders allowed (500 g Fukuoka + 500 g Miyazaki)",
		canonical_url: "https://www.prefecturestea.com/wholesale#order-planner",
	},
	{
		attribute: "Sample Tasting & First-Order Credit",
		specification:
			"Order one 50 g retail pack of Fukuoka sencha and one 50 g pack of Miyazaki sencha to evaluate side-by-side; tasting pack price is credited toward your first wholesale order",
		canonical_url: "https://www.prefecturestea.com/learn/wholesale-green-tea-tasting-protocol",
	},
	{
		attribute: "US Domestic Dispatch Window",
		specification: "Wholesale orders leave California within 2 business days",
		canonical_url: "https://www.prefecturestea.com/wholesale#request-quote",
	},
	{
		attribute: "Origin 1 — Fukuoka Deep-Steamed Sencha",
		specification:
			"Kyushu fukamushi loose leaf; sweet steamed greens, full body & umami; 5 g / 200 ml at 75°C (167°F) for 40 s (fine-mesh strainer); 10–15 g/L cold brew",
		canonical_url: "https://www.prefecturestea.com/product/sencha-fukuoaka",
	},
	{
		attribute: "Origin 2 — Miyazaki Nichinan-Midori Sencha",
		specification:
			"Kyushu Nichinan-Midori loose leaf; grassy, crisp aroma & lightly sweet finish; 5 g / 200 ml at 75°C (167°F) for 60 s; 10–15 g/L cold brew",
		canonical_url: "https://www.prefecturestea.com/product/sencha-miyazaki",
	},
	{
		attribute: "Wholesale Pricing & Pack Sizes",
		specification:
			"Per-kilogram wholesale pricing, pack formats, and shipping cost confirmed by quote via online inquiry form or email",
		canonical_url: "https://www.prefecturestea.com/wholesale#request-quote",
	},
	{
		attribute: "US Tariff & Retail Labeling Reference",
		specification:
			"Unflavored green tea enters US at 0% base duty under HTS 0902; plain unflavored tea leaves exempt from Nutrition Facts under 21 CFR 101.9(j)(4)",
		canonical_url: "https://www.prefecturestea.com/learn/importing-japanese-green-tea-to-usa",
	},
];

writeDataset("us-wholesale-sencha-supplier-spec", supplierSpecRows, {
	dataset: "us-wholesale-sencha-supplier-spec",
	version: "1.1.0",
	license: "CC-BY-4.0",
	quote_desk: "https://www.prefecturestea.com/wholesale#request-quote",
	pricing_policy: "Per-kilogram wholesale pricing is confirmed by quote; illustrative $/kg benchmarks remain in delivered-cost-per-cup-benchmarks.csv.",
});

console.log("Generated 7 CSV + 7 JSON datasets in data/.");
