export interface Project {
  name: string;
  tagline: string;
  year?: string;
  // Omit while a repo is private. A missing repoUrl renders the card unlinked
  // instead of pointing the public at a 404.
  repoUrl?: string;
  description: string;
  stack: string[];
  // Homepage "building" index. Entries without it live on /projects only.
  home?: boolean;
}

export const projects: Project[] = [
  {
    name: 'WattShed',
    tagline: 'Energy Software for Data Centers, Homeowners and Energy Auditors',
    year: '2025',
    // Repo is private; the link points at the live app, wattshed.co.
    repoUrl: 'https://wattshed.co',
    description:
      'Energy software for three audiences: WattShed Home for homeowners, WattWalk for commercial energy auditors (open-source edition on public TestFlight), and for data centers, software that prices and verifies household efficiency rebates and issues the payment instructions. A public, no-login program designer covers all 50 states and DC, vision AI audits each home from video, and a deterministic engine prices every rebate, so the model never decides the money. 30 of its 40 modules run as public tools, with an MCP server over the pricing engine.',
    stack: ['Next.js 16', 'React 19', 'Firebase', 'OpenAI vision', 'Deterministic qualification engine'],
    home: true,
  },
  {
    name: 'Hawesville, Kentucky',
    tagline: 'The Hawesville Power Contract',
    year: '2026',
    repoUrl: 'https://wattshed.co/case-study/hancock-county',
    description:
      'A 482 MW data center contract in Kentucky, priced term by term from public filings. One finding: on an assumed nine-month ramp, at least $9.7M of demand and transmission charges billed on capacity not yet used.',
    stack: [],
    home: true,
  },
  {
    name: 'Wythe County, Virginia',
    tagline: 'Community Bill Reducer, a Wythe County Case Study',
    year: '2026',
    repoUrl: 'https://wattshed.co/case-study/wythe-county',
    description:
      "What a $10M home-upgrade and battery program near a ~210 MW campus would cost if Virginia's capacity credit law credits it 1-for-1. $5.6M net cost over 14 years in the base case.",
    stack: [],
    home: true,
  },
  {
    name: 'Re_Tera',
    tagline: 'AI Insurance Copilot for Homeowners and Renters',
    year: '2026',
    // Internal page, not a repo link: /retera. It carries the App Store link.
    repoUrl: '/retera',
    description:
      "A native iOS insurance policy app for homeowners and renters, on the Apple App Store for iPhone and iPad. Re_Tera reads your policy, explains coverage in plain English, and flags gaps, sublimits and exclusions against your state's insurance code. It also keeps the records a claim asks for.",
    stack: ['Swift', 'SwiftUI', 'Firebase', 'OpenAI', 'Apple Vision', 'RevenueCat'],
    home: true,
  },
  {
    name: 'PowerUP',
    tagline: 'Neighborhood Islands for a Home-Battery Fleet',
    year: '2026',
    repoUrl: 'https://github.com/mrbese/PowerUp',
    description:
      'Built in a team of four at the InnovateLA Dual-Use Hackathon (USC, October 2026) on the Base Power track; poster presentation on demo day. I owned the energy design: homes that go dark only because their feeder runs through fire country run as one opt-in island behind an existing SCE switch. The build adds a wildfire-shutoff dispatcher replayed on the real October 2026 Malibu shutoff and a guard that checks every order to the fleet.',
    stack: ['JavaScript', 'SCE, CEC and CAISO data', 'ArcGIS open data', 'Dynamic programming dispatch'],
  },
  {
    name: 'WattShed Home',
    tagline: 'iOS Home Energy Management App',
    year: '2026',
    repoUrl: 'https://apps.apple.com/us/app/wattshed-home/id6759580676',
    description:
      "WattShed's home energy management app on the App Store: LiDAR room scanning via Apple RoomPlan, simplified Manual J room load estimates, HVAC nameplate OCR via Apple Vision, utility-bill and tariff checks, and upgrade recommendations with payback periods. Peak shaving is in beta and free during the beta, on Apple Home with Home Assistant as a second route. The audit needs no account, and its data stays on the device.",
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'ARKit', 'RoomPlan', 'AVFoundation', 'Vision OCR', 'CoreLocation', 'PDFKit'],
    home: true,
  },
  {
    name: 'CellSense',
    tagline: 'Battery ROI Calculator',
    year: '2026',
    repoUrl: 'https://github.com/mrbese/cellsense',
    description:
      'Compare Tesla Powerwall 3, Enphase IQ 5P, Pila Mesh, and Base Power side by side. Supports 16 utilities, 35 rate plans, NEM 3.0, and VPP earnings projections for ELRP, ConnectedSolutions, and ERCOT.',
    stack: ['Vanilla JavaScript', 'Zero dependencies', 'Canvas charts'],
  },
  {
    name: 'HazShip',
    tagline: 'Lithium Battery HAZMAT Shipping Classifier',
    year: '2026',
    repoUrl: 'https://github.com/mrbese/HazShip',
    description:
      'Encodes the entire regulatory decision tree for 49 CFR 173.185, IATA DGR 66th Edition, and IMDG Code Amendment 42-24. Outputs UN numbers, packing instructions, labels, and documentation checklists. Grew out of preparing UN 38.3 lithium-battery shipping compliance for a medical device.',
    stack: ['SwiftUI (iOS 17+)', 'Pure engine pattern', 'Zero dependencies', 'Fully offline'],
  },
  {
    name: 'DashOff',
    tagline: 'Consumer Self-Help Campaigns',
    year: '2026',
    // Internal page, not a repo link: /shitster.
    repoUrl: '/shitster',
    description:
      'BMW pushed a Spider-Man ad to the dashboard of cars people own, on a screen it once called a private space. I read the 28-page contract they wrote, found the clause that gives every owner who sends a notice of dispute an individual conference with BMW, and built the tools that generate those letters in the browser. Zero accounts, zero stored data. First campaign: DashOff.',
    stack: [],
  },
  {
    name: '1Relay',
    tagline: 'API Key Wallet for AI Services',
    year: '2026',
    // Repo is private; the link points at the live product.
    repoUrl: 'https://1relay.com',
    description:
      'An API key wallet with a zero-knowledge vault, and a proxy for AI services, with budget and rate limiting across OpenAI and Anthropic. Keys are encrypted at rest and decrypted only inside a V8 isolate on Cloudflare Workers.',
    stack: ['TypeScript', 'Cloudflare Workers', 'Hono', 'Drizzle', 'D1', 'Next.js'],
  },
];
