// Public resume, rendered at /resume, with /Omer-Bese-Resume.pdf as the download.
// The page text follows the public resume of 2026-11-10, with the home app merged into WattShed as WattShed Home on 2026-11-23.
// The PDF is the current general resume without phone or email (career-data output/public-cv/v008, 2026-12-06).
// The two carry the same jobs, dates and figures; the PDF's wording is newer. A fact changed here must be changed
// in the PDF too, and the reverse.

export interface ResumeJob {
  org: string;
  role: string;
  period: string;
  location: string;
  link?: { label: string; href: string };
  intro?: string[];
  points: string[];
}

export interface ResumeItem {
  name: string;
  href?: string;
  links?: { label: string; href?: string }[];
  text: string;
}

export const summary =
  'Energy systems engineer and founder. Work from the primary text: read the tariff, power contract or statute, find the clause that decides the cost, and build the tool that prices it. Most recent: three independent case studies from public filings on what power contracts and large-load tariffs cost data center campuses in Virginia, Texas and Kentucky, and Lens, the national location model behind them. Started on contractor-side LADWP rebate projects, then co-launched an industrial energy-audit program at the Istanbul Chamber of Industry. Built WattShed independently; now looking to do this work inside a team.';

export const jobs: ResumeJob[] = [
  {
    org: 'WattShed',
    role: 'Founder',
    period: 'June 2025 to present',
    location: 'Los Angeles',
    link: { label: 'wattshed.co', href: 'https://wattshed.co' },
    intro: ['Energy software for three audiences: a rebate-program platform and published case studies for data centers, WattShed Home for homeowners (a home energy management app on the App Store), and WattWalk for commercial energy auditors (open-source edition on public TestFlight and live at judge.wattwalk.co).'],
    points: [
      'Published the Hawesville power contract case study (wattshed.co/case-study/hancock-county), an independent reading of the power contract for the 482 MW Hawesville, Kentucky campus that TeraWulf is building and Anthropic has leased, from public filings (Kentucky PSC case 2026-00115): a live model and a 2-page memo. The six-year billing floor starts the first of the month after a 30-minute peak above 50 MW, or after a completion notice if earlier, so on an assumed nine-month ramp the campus is billed at least $9.7M of demand and transmission charges on capacity not yet used, plus $0.97M for each further month of ramp.',
      "Built Lens (wattshed.co/lens; free MCP access with no login at wattshed.co/plugin), a data center location model for all 3,143 US counties and the shared model behind all three studies, run as a web workbench and a 21-tool public read-only MCP connector for Claude. For Hawesville it holds a power assumptions sheet and the stakeholder record: 10 parties including the PSC and the Attorney General, 10 deciding dates, and 7 open questions, each graded by source.",
      "Also priced in the study (modeled): the capacity charge sits outside the floor and is set on a seasonal peak the campus names by each 1 October, so naming a summer peak 10% lower and holding to it takes about $2.1M a year off the capacity charge. The campus buys MISO energy at the hourly price, and gas set MISO's system-wide price in 63% of intervals in 2024, so each $1 per MMBtu adds about $17M a year to its power bill.",
      "Ratepayer test in the study, on a $10M household program (734 homes): about $169K a year is shifted to other Big Rivers customers if a $120 per kW-year credit comes off billed demand; nothing is shifted at the ~$43 the grid avoids, or off metered demand under the 482 MW floor.",
      "Wrote the Wythe County, Virginia case study (wattshed.co/case-study/wythe-county) in four days, in a market not worked in before: from Appalachian Power's Tariff 28, the SCC's large-load order and Va. Code 56-596.7, priced a $10M home-upgrade and battery program near Fluidstack's campus, assuming 1-for-1 credits under Va. Code 56-596.7, at a $5.6M net cost over 14 years in the base case ($3.7M to $8.5M across battery sizes and credit rules, $8.5M with no credit), and named three terms to request in Appalachian Power's January 15, 2027 filing.",
      'Built and validated the program runtime end to end on production with test accounts (October 2026): funders set locked, versioned terms, households apply, contractors document the work, reviewers clear it, and payments reconcile to outside transfers (the platform never holds funds). About 2,000 unit tests.',
      'WattShed Home (wattshed.co/home), the first product (started June 2025): native iOS home energy management app, live on the App Store since October 2026. Its home energy audit uses LiDAR room scanning (ARKit, RoomPlan), simplified Manual J room load estimates with ASHRAE window solar-gain factors, HVAC nameplate OCR, and upgrade recommendations with payback periods.',
      "WattShed Home reads utility bills (demand charges, rate tiers), compares the utility's tariffs on a year of the home's usage, and matches the home to paid demand response and VPP programs.",
      "Built peak shaving in WattShed Home (in beta and free during the beta): the app writes a short list of automations into the household's own Apple Home (HomeKit), timed to the plan's peak hours, and the home hub runs them with the app closed, with no account and no server. Home Assistant is a second route. The peak-shaving controller is a deterministic state machine: it projects each billing interval's final demand and sheds the fewest loads in priority order (EV charging, water heater, HVAC setback).",
      "Modeled a July week on Salt River Project's E-16 demand plan: WattShed Home's peak-shaving controller (the Home Assistant route) cut a home's billed demand from 13.65 kW to 7.65 kW (44%), with the house never above 77.2°F.",
      "Built a demand-tariff dataset for peak shaving: researched residential demand charges at 165 US utilities and verified 73, each with the governing tariff sentence quoted and linked. Includes a bill check for LADWP's Power Access Charge, in effect a demand ratchet measured in kWh.",
    ],
  },
  {
    org: 'Bonjuur',
    role: 'Founder',
    period: 'April 2022 to June 2025',
    location: 'New York',
    points: [
      'Built a housekeeping service and raised $90,000, $25,000 of it from Jason Calacanis after his pre-accelerator (one of roughly four funded from a cohort of about 150), getting him to break both of his rules: no solo founders, no service businesses.',
      'Cleaned houses personally every weekday for six months, more than 500 visits, to find the bottlenecks firsthand. First customer: Jordan Fliegel, Managing Director of Techstars NYC, right after Techstars rejected Bonjuur.',
    ],
  },
  {
    org: 'Tulip Haus',
    role: 'Co-Founder',
    period: 'March 2020 to June 2025',
    location: 'New York',
    points: [
      'Imported handmade Turkish home goods with a co-founder: sourcing, customs brokerage and tariff classification, ocean freight and fulfillment. Personally handled every invoice and import document.',
      'When a shipyard crane damaged the first container and the cargo insurer rejected the claim, pursued it with the shipyard operator directly, reading the coverage terms and shipping law along the way.',
    ],
  },
  {
    org: 'Spirohome',
    role: 'Business Developer',
    period: 'April 2019 to November 2019',
    location: 'Ankara, Turkey',
    points: [
      'Coordinated FDA submission preparation for a battery-powered IoT medical device across hardware engineering, regulatory and sales. Opened its Amazon UK and EU stores in a restricted medical-device category in three months (usually ten).',
    ],
  },
  {
    org: 'Istanbul Chamber of Industry',
    role: 'Associate Specialist, Energy & Environment',
    period: 'January 2018 to March 2019',
    location: 'Istanbul, Turkey',
    points: [
      "Co-developed an industrial energy-audit program for a Chamber of more than 18,000 member manufacturers and launched it after about a year of approvals: the Chamber funded the equipment, Yıldız Technical University students audited member factories at no charge on real data, and professors oversaw the reports. Supervised the first audit, at Sümer Plastik's 12,000 m² factory.",
    ],
  },
  {
    org: 'Nularis',
    role: 'Energy Efficiency Engineer',
    period: 'November 2016 to November 2017',
    location: 'Los Angeles',
    points: [
      "Worked at a contractor on LADWP's preferred list for the Commercial Lighting Incentive Program. Delivered 27 rebate projects (about 92 kW of lighting load removed, about $149,000 in rebates) from application and LADWP pre-inspection to the post-installation audit, several at once over four-to-six-month cycles, at sites from small garages to the Radisson Hotel at USC and the Jonathan Club. All 27 passed LADWP's audits and were paid in full.",
      "Counted existing bulbs one by one for the audits, to Title 24 and ASHRAE standards. Most clients saw at least a 30% cut in lighting energy use. Replaced about half of the Jonathan Club's bulbs personally when crews were short-staffed.",
    ],
  },
];

// Built with AI agents, 2026. Solo except PowerUP (hackathon team of four).
export const projects: ResumeItem[] = [
  {
    name: 'PowerUP',
    links: [
      { label: 'GitHub', href: 'https://github.com/mrbese/PowerUp' },
      { label: 'live demo', href: 'https://mrbese.github.io/PowerUp/' },
    ],
    text: "Neighborhood islands for a home-battery fleet, hackathon build, October 2026. Built at USC's InnovateLA Dual-Use Hackathon, on the Energy and Grid Hardening track sponsored by Base Power, in a team of four. Owned the energy design and directed the build with Claude Code: homes behind an SCE line switch run as one island on their batteries, SCE opens the switch and bills, and a utility officer approves the recharge. In the simulated replay at clear-sky solar, the 456-home pilot carries all 16 historical shutoffs.",
  },
  {
    name: 'Re_Tera',
    links: [{ label: 'getretera.com', href: 'https://getretera.com' }],
    text: "Insurance-policy investigator for homeowners and renters, live on the App Store. Reads a homeowner's or renter's policy, explains the coverage in plain language and flags gaps, sublimits and exclusions, checking findings against state insurance statutes. Behind it is a statute corpus covering all 50 states, more than 95,000 sections. Every statute citation in an answer is checked against that corpus, and any that is not found is replaced with a visible marker. To decide how to keep the corpus current, tested on five states whether a search index of government documents could find amendments by itself. It found 52% of 75 hand-verified amendments, so it is used only for leads. One lead was Alaska's 2025 omnibus insurance act (SB 132, 57 sections amended), which the amendment records had missed.",
  },
];

export const publications = [
  { title: 'Geothermal Is in "Heat", and this time, buyer is moving in', date: '08.26', href: '/writing/geothermal-heat/' },
  { title: 'Current War II: Tesla vs Edison', date: '07.26', href: '/writing/war-of-the-currents/' },
  { title: 'What I Learned About Base Power', date: '02.26', href: '/writing/base-power/' },
  { title: 'Pila Energy: The Permissionless Insight, Not the Battery', date: '05.26', href: '/writing/pila-energy/' },
];

export const education = [
  {
    org: 'Columbia University',
    role: 'M.S. Sustainability Management',
    period: '2015 to 2016',
    note: 'Coursework in Energy Markets and Innovation and Solar Project Development. WWF capstone: proposed UHT milk to cut cold-chain emissions and built the evidence case to win over an initially skeptical 9-person team; WWF selected it for implementation.',
  },
  {
    org: 'Istanbul Bilgi University',
    role: 'B.S. Energy Systems Engineering',
    period: '2010 to 2014',
    note: "Geothermal thesis on the Seferihisar field. The well data was private and even the local government did not hold it; tracked down Ormat Technologies' regional manager, who handed it over with permission to publish, and modeled a 2 MW plant on it, with feasibility and payback. Attended the Stanford Geothermal Workshop.",
  },
];

export const community =
  'Hustle Fund Angel Squad member since 2021. On Deck founder fellowship (ODF17, 2023). Hosts seated dinners for 12 to 14 people from different parts of life.';

export const skills = [
  { label: 'Building with AI agents', text: 'Claude Code, Codex and Cursor, used to specify, architect, verify and ship production web, mobile and cloud software; deterministic engines and MCP servers.' },
  { label: 'Energy markets and programs', text: 'MISO and Kentucky (Hawesville), PJM and Virginia (Wythe), ERCOT (Base Power essay), CAISO and SCE data (PowerUP), LADWP rebate programs.' },
];
