// Talentbridge — Sample 14 "Real": every visual is real material (photos, product screens, the client film, NASA Earth)
// arranged with motionsites.ai patterns (orbit sphere, arch frame, cover-flow shelf, depth stacks).
// Talentbridge — Sample 13 "3D" (Sample 12 + a content-matched 3D scene in every section; engine: assets/js/scenes.js)
// Talentbridge — Sample 12 "Group": the Talentbridge hub in talentbridge.co's own brand look (black/white,
// Hanken Grotesk, blue accent), mirroring the live sitemap, plus a redesigned website for every portfolio
// company that has one (written by ventures.mjs into /ventures/<id>/). All copy comes from the live sites
// (crawled 2026-11-16). Run:  node build.mjs   — never hand-edit the generated html.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const V = 5; // cache-bust for css/js

/* ======================= MEDIA ======================= */
const HERO_VID = '/assets/vid/hero-sunrise.mp4';
const I = n => `/assets/img/${n}.jpg`;
const VID = n => `/assets/vid/${n}.mp4`;

/* ======================= DATA (talentbridge.co) ======================= */
const COMPANIES = [
  { slug: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', loc: 'Global Operations', site: 'https://biltflow.com/', img: I('pr-construction'), vid: null,
    story: 'One intelligent agentic workflow.', head: 'The AI operating system for construction.',
    desc: 'The AI operating system for construction — BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow, from site discovery to project closeout.',
    body: ['BiltFlow OS™ is designed to unify the fragmented construction industry. By connecting every team, document, estimate, and supplier into a single intelligent agentic workflow, we bring unprecedented transparency and control to complex projects.', 'Operating globally, Biltflow provides commercial intelligence, data modeling, and operational oversight, orchestrating everything from site discovery to project closeout.'],
    chips: ['BiltFlow OS™', 'Agentic workflow', 'Commercial intelligence', 'Data modeling', 'Operational oversight'] },
  { slug: 'replaice-technologies', name: 'Replaice Technologies', short: 'Replaice', cat: 'Technology and Engineering', loc: 'Bangalore', site: 'https://replaice.ai/', img: I('aerial-bangalore'), vid: VID('bangalore'),
    story: 'Enterprise-grade autonomous systems.', head: 'Autonomous AI agents for enterprise growth.',
    desc: 'Autonomous AI Agents for enterprise growth — agentic CRM/ERP/HRMS/DMS systems, enterprise RAG (eRAG), AI Agent Workspace, LLM gateway.',
    body: ['Replaice Technologies delivers enterprise-grade autonomous systems. Our suite includes agentic CRM, ERP, HRMS, and DMS solutions powered by enterprise RAG (eRAG) infrastructure.', 'Headquartered operationally in Bangalore with governance from Singapore, Replaice provides the AI Agent Workspace and LLM gateways that secure and scale institutional AI deployment, fully compliant with international and MAS Technology Risk Management frameworks.'],
    chips: ['Agentic CRM', 'ERP', 'HRMS', 'DMS', 'eRAG', 'AI Agent Workspace', 'LLM gateway'] },
  { slug: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', loc: 'Global Operations', site: 'https://huntjobs.ai/', img: I('global-cities'), vid: null,
    story: 'Your next opportunity, delivered in a heartbeat.', head: 'AI-powered talent matching at scale.',
    desc: 'Your next opportunity, delivered in a heartbeat. An AI-powered jobs marketplace matching professionals with employers globally. Mobile apps available on the App Store and Google Play; used by candidates hired at major global companies.',
    body: ['HuntJobs is a sophisticated talent marketplace leveraging AI to match top-tier professionals with employers globally. Delivering candidates in a heartbeat, the platform significantly reduces time-to-hire while improving retention outcomes.', 'Available on the App Store and Google Play, HuntJobs is utilized by major global companies and is a cornerstone of our human capital infrastructure.'],
    chips: ['AI matching', 'App Store', 'Google Play', 'Global employers'] },
  { slug: 'skyforge', name: 'Skyforge', full: 'Skyforge Humanoids and Robotics', cat: 'Humanoids · Robotics', loc: 'Singapore · Bangalore · San Francisco', locDetail: 'San Francisco', site: null, img: I('aerial-sf'), vid: VID('san-francisco'),
    story: 'Robust hardware. Proprietary AI.', head: 'Humanoids for industry.',
    desc: 'Humanoids for industry. Skyforge builds humanoid robotics and operational intelligence for industrial environments, operating from Singapore, Bangalore and San Francisco — orchestrated and governed from Singapore.',
    body: ['Skyforge builds humanoid robotics and advanced operational intelligence specifically designed for industrial environments. We combine robust hardware engineering with proprietary AI models to automate physical tasks safely and efficiently.', 'Operating from San Francisco and Bangalore, with strict governance and orchestration from Singapore, Skyforge represents the convergence of deep-tech talent and institutional capital.'],
    chips: ['Humanoid robotics', 'Operational intelligence', 'Proprietary AI models', 'Industrial environments'] },
  { slug: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', loc: 'Global Operations', site: 'https://tribeapp.com.au/', img: I('aerial-sydney'), vid: VID('sydney'),
    story: 'The entire rental journey, one connected platform.', head: 'The intelligent operating system for rental living.',
    desc: 'The AI-powered operating and lifestyle platform for modern rental communities - connecting leasing, residents, property teams and neighbourhood services through one intelligent experience.',
    body: ['Tribe brings the entire rental journey into one connected platform - from property discovery and applications to leasing, payments, maintenance, amenities and everyday resident services.', 'Built around an AI-first operating model, Tribe connects residents, property teams and neighbourhood partners through intelligent workflows and a unified digital experience.', 'Residents can manage their home, access building services, book amenities, raise maintenance requests and discover nearby services from one place, while property teams gain greater automation, visibility and operational control.', 'With integrated AI assistants working across leasing, resident support and property operations, Tribe enables communities to operate more efficiently while delivering a more personalised living experience.'],
    chips: ['Leasing', 'Payments', 'Maintenance', 'Amenities', 'Resident services', 'AI assistants'] }
];
const co = s => COMPANIES.find(c => c.slug === s);
const VENTURES = { 'biltflow': 'biltflow', 'replaice-technologies': 'replaice', 'huntjobs': 'huntjobs', 'tribe': 'tribe' };
const nm = c => c.short || c.name;
const PRACTICES = [ // descriptions exactly as on talentbridge.co/practice
  { slug: 'investment', t: 'Investment', lead: 'Permanent Capital.', img: I('sg-arch'), p: 'We deploy our own patient capital with complete alignment and active ownership.' },
  { slug: 'venture-building', t: 'Venture Building', lead: 'Operational Depth.', img: I('pr-venture'), p: 'Our 120+ team works inside every venture — we build from within, not advise from sidelines.' },
  { slug: 'technology-engineering', t: 'Technology & Engineering', lead: 'IP at the Core.', img: I('pr-tech'), p: 'Proprietary, patent-protected technology designed to compound and define industries.' },
  { slug: 'construction-intelligence', t: 'Construction Intelligence', lead: '', img: I('pr-construction'), p: 'Advanced construction systems, commercial intelligence, data modeling, and operational control globally.' }
];
const PRACTICE_BODY = ['Our practice areas represent the convergence of capital, technology, and operating capability. We invest our own capital (Permanent Capital) and deploy our 120+ team worldwide (Operational Depth) to ensure the success of our ventures.', 'With IP at the core of our strategy, we build proprietary systems designed to compound, scaling these innovations globally from our Singapore headquarters.'];
// talentbridge.co/about/approach words the four principles differently from /about
const APPROACH = [
  ['Permanent Capital', 'We invest our own capital, ensuring complete alignment with the long-term success of our portfolio.'],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines.'],
  ['IP at the Core', 'We develop proprietary, patent-protected technology designed to compound value over time.'],
  ['Global by Design', 'Orchestrated from our Singapore headquarters, we scale our ventures across five global cities from Asia-Pacific to the Americas.']
];
// the five operating cities and their roles (talentbridge.co data)
const NODES = [
  ['Singapore', 'APAC', 'Group HQ — capital strategy, IP management, enterprise commercial ops.', 'Asia/Singapore'],
  ['Sydney', 'APAC', 'APAC enterprise partnerships and commercial operations.', 'Australia/Sydney'],
  ['Bangalore', 'APAC', 'Engineering & innovation centre; Replaice home.', 'Asia/Kolkata'],
  ['London', 'UK/Europe', 'UK/Europe enterprise partnerships.', 'Europe/London'],
  ['San Francisco', 'North America', 'Deep-tech talent, North America expansion.', 'America/Los_Angeles']
];
const PRINCIPLES = [
  ['Permanent Capital', "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate."],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines — forming companies, developing commercial models and scaling operating infrastructure.'],
  ['IP at the Core', 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.'],
  ['Global by Design', 'We grow our core regions through autonomous products and partner with enterprises building their own AI — consistently governed from our Singapore headquarters.']
];
const REGIONS = [
  ['APAC', 'Group HQ in Singapore, scaling autonomous intelligence across South East Asia, India and Australia.'],
  ['MENA', 'Enterprise AI deployments and strategic partnerships across the Gulf region.'],
  ['UK/Europe', 'Capital integration and enterprise operating infrastructure for European markets.'],
  ['North America', 'Deep-tech integration and scaling autonomous products across the Americas.']
];
const CITIES = [
  { n: 'Singapore', s: 'Group HQ', tz: 'Asia/Singapore', img: I('aerial-singapore'), vid: VID('singapore'), hq: true },
  { n: 'Sydney', s: 'Australia', tz: 'Australia/Sydney', img: I('aerial-sydney'), vid: VID('sydney') },
  { n: 'Bangalore', s: 'India', tz: 'Asia/Kolkata', img: I('aerial-bangalore'), vid: VID('bangalore') },
  { n: 'San Francisco', s: 'USA', tz: 'America/Los_Angeles', img: I('aerial-sf'), vid: VID('san-francisco') },
  { n: 'London', s: 'UK', tz: 'Europe/London' }
];
const BADGES = ['SOC 2 Type II', 'ISO/IEC 27001', 'ISO/IEC 42001 (AI)', 'GDPR', 'Singapore PDPA', 'MAS TRM Aligned', 'ACRA Registered'];
const VALUES = ['Conviction', 'Discipline', 'Ownership', 'Execution', 'Partnership', 'Long-term thinking'];
const POST = { slug: 'institutional-ai', t: 'Enterprise AI and Institutional Governance', d: 'How rigorous MAS and ACRA frameworks accelerate our global AI deployment.', year: '2024',
  body: ['Enterprise AI does not fail on capability. It fails on trust. Boards, regulators, and enterprise counterparties do not ask whether a system is intelligent — they ask whether it is governed. This is where Singapore gives Talentbridge a structural advantage.', 'Operating within the MAS technology risk framework and as an ACRA-registered institution, every platform we build is designed for institutional scrutiny from day one: auditable decision trails, controlled model deployment, and data governance aligned with PDPA and GDPR. Governance is not a constraint on our velocity — it is the reason enterprises deploy our systems at all.', 'As autonomous systems move from pilots to production across construction, talent, and robotics, the companies that win will be those whose intelligence is matched by their accountability. We build both, from Singapore, for the world.'] };

const NAV = [['/about/', 'About'], ['/portfolio/', 'Portfolio'], ['/practice/', 'Practice'], ['/regions/', 'Global Presence'], ['/insights/', 'Insights'], ['/careers/', 'Careers']];
const GROUPS = [
  [['/about/', 'Overview'], ['/about/vision-values/', 'Vision & Values'], ['/about/approach/', 'Approach'], ['/about/why-singapore/', 'Why Singapore'], ['/about/recognition/', 'Recognition']],
  [['/portfolio/', 'All companies'], ...COMPANIES.map(c => [`/portfolio/${c.slug}/`, nm(c)])],
  [['/practice/', 'Overview'], ...PRACTICES.map(p => [`/practice/${p.slug}/`, p.t])],
  [['/regions/', 'Global Presence'], ['/insights/', 'Insights'], ['/careers/', 'Careers'], ['/contact/', 'Contact']],
  [['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms & Conditions']]
];

/* ======================= PARTIALS ======================= */
const amp = s => String(s).replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const attr = s => amp(s).replace(/"/g, '&quot;');

// staircase heading: "a|b|c" = explicit lines; otherwise words are packed into short lines.
// second half of the lines steps in, last line in accent cyan.
const stair = (text, { tag = 'h2', size = 'l', from, s2 = false, cls = '', max = 22, keep = false } = {}) => {
  let lines;
  if (keep) lines = text.split('|').map(s => s.trim());
  else { text = text.replace(/\s*\|\s*/g, ' ');
    lines = []; let cur = '';
    for (const w of text.split(/\s+/)) {
      const len = w.replace(/&[a-z]+;/g, '&').length;
      if (cur && (cur.replace(/&[a-z]+;/g, '&').length + 1 + len > max)) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) lines.push(cur);
  }
  const n = lines.length, start = from ?? (n <= 1 ? 99 : Math.ceil(n / 2));
  return `<${tag} class="st st-${size}${s2 ? ' s2' : ''} rv${cls ? ' ' + cls : ''}">${lines.map((l, i) =>
    `<span class="l${i >= start ? ' in' : ''}${i === n - 1 && n > 1 ? ' ac' : ''}" style="--i:${i}">${amp(l)}</span>`).join('')}</${tag}>`;
};
const REAL = {
  hub: ['aerial-singapore', 'sg-night', 'aerial-sydney', 'pr-construction', 'aerial-bangalore', 'sg-arch', 'aerial-sf', 'pr-tech', 'global-cities', 'pr-venture', 'contact'].map(I)
    .concat(['biltflow/class-highdensity-v2-1200.webp', 'tribe/party-1200.webp', 'biltflow/plate-development.webp', 'biltflow/class-datacentres-1200.webp', 'tribe/supper-1200.webp', 'replaice/biltflow-vault.webp', 'biltflow/class-hospitality-v5-1200.webp', 'huntjobs/hero-mobile.webp', 'biltflow/class-commercial-1200.webp', 'tribe/bbq-1200.webp', 'biltflow/plate-commercial.webp', 'biltflow/class-healthcare-1200.webp', 'tribe/movie-1200.webp', 'biltflow/class-education-1200.webp'].map(x => '/assets/co/' + x)),
  card: { biltflow: '/assets/co/biltflow/plate-development.webp', 'replaice-technologies': '/assets/co/replaice/biltflow-vault.webp', huntjobs: '/assets/co/huntjobs/hero-mobile.webp', skyforge: I('aerial-sf'), tribe: '/assets/co/tribe/party-1200.webp' },
  stack: { biltflow: ['biltflow/plate-development.webp', 'biltflow/plate-commercial.webp', 'biltflow/plate-construction.webp'], 'replaice-technologies': ['replaice/biltflow-vault.webp', 'replaice/biltflow-feasibility.webp', 'replaice/biltflow-pulse.webp'], huntjobs: ['huntjobs/hero-mobile.webp'], tribe: ['tribe/party-1200.webp', 'tribe/bbq-1200.webp', 'tribe/supper-1200.webp'] }
};
// depth stack: real images layered in perspective, tilting with the pointer
const POS = [[['8%', '10%', '84%', '0px']], [['4%', '6%', '70%', '0px'], ['30%', '40%', '66%', '90px']], [['2%', '4%', '64%', '-40px'], ['30%', '22%', '62%', '50px'], ['14%', '52%', '60%', '140px']]];
const dstack = (srcs, { cls = '', alt = '' } = {}) => `<div class="dstack${cls ? ' ' + cls : ''}" role="img" aria-label="${attr(alt)}"><div class="ds-in">${srcs.map((u, i) => { const [x, y, w, z] = POS[srcs.length - 1][i]; return `<img class="ds-l" src="${u}" alt="" loading="lazy" style="--x:${x};--y:${y};--w:${w};--z:${z}">`; }).join('')}</div></div>`;
const x3d = (scene, { k = '', cls = '', tone = 'dark', label = '', imgs = null, mode = '' } = {}) => `<div class="x3d${cls ? ' ' + cls : ''}" data-3d="${scene}"${k ? ` data-k="${k}"` : ''} data-tone="${tone}"${imgs ? ` data-imgs="${imgs.join(',')}"` : ''}${mode ? ` data-mode="${mode}"` : ''} role="img" aria-label="${attr(label || '3D illustration')}"></div>`;
const kick = t => `<p class="kick rv">${amp(t)}</p>`;
const media = (m, { cls = '', alt = '', lazy = true } = {}) => `<div class="hue${cls ? ' ' + cls : ''}">${m.vid
  ? `<video muted playsinline loop autoplay preload="${lazy ? 'none' : 'auto'}" poster="${m.img}" data-auto><source src="${m.vid}" type="video/mp4"></video>`
  : `<img src="${m.img}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ''}>`}</div>`;
const paras = l => l.map(p => `<p>${amp(p)}</p>`).join('');
const btn = (href, label, { dark = false, ext = false, sm = false } = {}) => `<a class="cbtn${dark ? ' dark' : ''}${ext ? ' ext' : ''}${sm ? ' sm' : ''}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${amp(label)}</a>`;
const tlink = (href, label) => `<a class="tlink" href="${href}">${amp(label)}</a>`;
const stats = (dark = false) => `<div class="stats rv">
      <div><b data-count="5">0</b><span>Portfolio companies</span></div>
      <div><b data-count="120" data-suffix="+">0</b><span>Team worldwide</span></div>
      <div><b data-count="4">0</b><span>Operating regions</span></div>
      <div><b data-count="39" data-suffix="+">0</b><span>Patents filed</span></div>
    </div>`;
// each company shows its name once (text, no logo beside it)
const rows = (list, compact = false) => `<ul class="rows${compact ? ' compact' : ''}">${list.map(c => `<li class="row rv" data-focus="${COMPANIES.indexOf(c)}"><a href="/portfolio/${c.slug}/">
      ${media(c)}
      <div><span class="r-cat">${amp(c.cat)}</span><h3>${amp(nm(c))}</h3></div>
      <p>${amp(c.head)}</p>
      <span class="r-go" aria-hidden="true">&rarr;</span></a></li>`).join('\n')}</ul>`;
const nodes = (list = NODES) => `<ul class="nodes">${list.map(([n, r, d, tz]) => `<li class="rv"><span class="nd-r">${amp(r)}</span><b>${n}</b><p>${amp(d)}</p><time data-tz="${tz}">--:--</time></li>`).join('')}</ul>`;
const plist = (L = PRINCIPLES) => `<ol class="plist">${L.map(([t, p]) => `<li class="rv"><h3>${t}</h3><p>${amp(p)}</p></li>`).join('')}</ol>`;
const regions = () => `<ul class="regions">${REGIONS.map(([t, p]) => `<li class="rv"><h3>${amp(t)}</h3><p>${p}</p></li>`).join('')}</ul>`;
const cityTiles = () => `<ul class="cities">${CITIES.filter(c => c.img).map(c => `<li class="city rv${c.hq ? ' hq' : ''}">${media(c, { alt: c.n })}<div class="city-m"><div><b>${c.n}</b><br><span>${c.s}</span></div><time data-tz="${c.tz}">--:--</time></div></li>`).join('')}</ul>`;
const cityText = () => `<ul class="ctext">${CITIES.map(c => `<li class="rv"><b>${c.n}</b><span>${c.s}</span><span><time data-tz="${c.tz}">--:--</time></span></li>`).join('')}</ul>`;
const badges = (l = BADGES) => `<ul class="badges rv">${l.map(b => `<li>${b}</li>`).join('')}</ul>`;
const chips = l => `<ul class="chips rv">${l.map(x => `<li>${amp(x)}</li>`).join('')}</ul>`;
const llist = l => `<ul class="llist">${l.map(([h, t, d]) => `<li class="rv"><a href="${h}"><b>${amp(t)}</b><span>${amp(d)}</span><i aria-hidden="true">&rarr;</i></a></li>`).join('')}</ul>`;
const next = (href, label, k = 'Next') => `<a class="next rv" href="${href}"><span>${amp(k)}</span><b>${amp(label)} <em>&rarr;</em></b></a>`;
const crumb = l => `<p class="crumb rv"><a href="/">Talentbridge</a>${l.map(([t, h]) => `<i></i>${h ? `<a href="${h}">${amp(t)}</a>` : `<b>${amp(t)}</b>`}`).join('')}</p>`;
const sec = (inner, cls = '') => `<section class="sec${cls ? ' ' + cls : ''}">\n${inner}\n</section>`;

const MARK = `<svg viewBox="0 0 520 490" aria-hidden="true"><g transform="translate(0,490) scale(0.1,-0.1)"><path d="M2175 4409 c-16 -12 -115 -74 -220 -138 l-190 -118 -3 -1032 -2 -1031 -238 -1 c-130 -1 -304 -3 -387 -5 -82 -1 -162 0 -177 3 l-28 5 0 759 c0 418 -2 759 -4 759 -2 0 -62 -37 -133 -82 -71 -46 -165 -105 -211 -133 l-82 -50 0 -1321 0 -1321 217 -134 c119 -74 221 -135 225 -137 4 -2 9 302 10 675 l3 678 403 3 402 2 0 -347 c0 -192 3 -594 7 -895 l6 -548 217 0 217 0 6 422 c10 581 9 4008 0 4007 -5 0 -21 -9 -38 -20z"/><path d="M2612 2081 c1 -5 75 -72 162 -150 l159 -141 261 -2 c144 -1 329 -3 411 -3 83 -1 151 -4 153 -8 1 -4 2 -157 2 -339 l-1 -333 -237 -139 c-493 -290 -1207 -720 -1214 -730 -4 -6 -8 -62 -8 -123 l0 -113 264 0 264 0 358 218 c198 120 445 271 549 336 105 65 237 148 295 183 58 35 108 67 112 71 4 4 8 293 9 642 l2 635 -772 3 c-446 1 -771 -2 -769 -7z"/><path fill="#15BCDF" d="M2584 4256 c-55 -37 -64 -55 -64 -127 0 -53 21 -85 75 -119 30 -18 44 -21 88 -15 28 4 63 13 77 20 30 16 61 51 53 59 -30 30 243 -39 392 -99 702 -281 1214 -882 1374 -1610 58 -264 67 -638 22 -890 -104 -583 -417 -1089 -897 -1452 -16 -12 -24 -22 -18 -22 18 -1 154 106 261 205 382 354 627 834 699 1364 30 224 14 559 -37 800 -122 567 -497 1106 -1004 1444 -184 122 -411 226 -627 286 -134 37 -167 48 -152 49 14 1 2 64 -16 86 -15 19 -113 55 -148 55 -15 0 -50 -15 -78 -34z"/></g></svg>`;
const MAIL = `<svg viewBox="0 0 17 13" aria-hidden="true"><rect x=".7" y=".7" width="15.6" height="11.6"/><path d="M.7 .9 8.5 7.2 16.3 .9"/></svg>`;

const nav = path => `<header class="nav" id="nav">
  <a class="logo" href="/" aria-label="Talentbridge — home"><span class="logo-m">${MARK}</span><span class="logo-w">talentbridge</span></a>
  <ul class="nav-links">
${NAV.map(([h, l]) => `    <li><a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ''}>${amp(l)}</a></li>`).join('\n')}
  </ul>
  <a class="nav-cta" href="/contact/">${MAIL}Contact us</a>
  <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><i></i><i></i><i></i></button>
  <ul class="mmenu" id="mmenu">
    <li><a href="/">Home</a></li>
${NAV.map(([h, l]) => `    <li><a href="${h}">${amp(l)}</a></li>`).join('\n')}
    <li><a href="/contact/">Contact us</a></li>
    <li><a class="mail" href="mailto:hello@talentbridge.co">hello@talentbridge.co</a></li>
  </ul>
</header>`;

const subnav = path => {
  const g = GROUPS.find(l => l.some(([h]) => h === path));
  if (!g) return '';
  const parent = path === g[0][0] ? '/' : g[0][0];
  return `<nav class="subnav" aria-label="In this section"><a class="back" href="${parent}">Back</a>${g.map(([h, l]) => `<a href="${h}"${h === path ? ' class="on" aria-current="page"' : ''}>${amp(l)}</a>`).join('')}</nav>`;
};

const footer = () => `<footer class="foot">
  <div class="foot-top">
    <div>
      <a class="logo" href="/"><span class="logo-m">${MARK}</span><span class="logo-w">talentbridge</span></a>
      <p class="foot-tag">Singapore's Global Technology Holding Group. Building companies for an autonomous world.</p>
    </div>
    <form class="news" id="news">
      <label for="newsEmail">Subscribe to our newsletter</label>
      <div><input id="newsEmail" type="email" placeholder="Email address" required autocomplete="email"><button class="cbtn sm" type="submit">Submit</button></div>
    </form>
  </div>
  <div class="foot-cols">
    <div><h4>Talentbridge</h4><p>Level 8, 2 Venture Drive<br>Singapore 608526</p><a href="mailto:hello@talentbridge.co">hello@talentbridge.co</a><a href="/contact/">Contact</a></div>
    <div><h4>About</h4><a href="/about/">About Us</a><a href="/about/vision-values/">Vision &amp; Values</a><a href="/about/approach/">Approach</a><a href="/about/why-singapore/">Why Singapore</a><a href="/about/recognition/">Recognition</a></div>
    <div><h4>Portfolio</h4>${COMPANIES.map(c => `<a href="/portfolio/${c.slug}/">${c.name}</a>`).join('')}</div>
    <div><h4>Practice</h4>${PRACTICES.map(p => `<a href="/practice/${p.slug}/">${amp(p.t)}</a>`).join('')}</div>
    <div><h4>Company websites</h4><a href="/ventures/biltflow/">Biltflow</a><a href="/ventures/replaice/">Replaice</a><a href="/ventures/huntjobs/">HuntJobs</a><a href="/ventures/tribe/">Tribe</a></div>
    <div><h4>Explore</h4><a href="/regions/">Global Presence</a><a href="/insights/">Insights</a><a href="/careers/">Careers</a><a href="https://linkedin.com/" target="_blank" rel="noopener">LinkedIn</a></div>
  </div>
  <p class="foot-word" aria-hidden="true">Talentbridge<span>.</span></p>
  <div class="foot-bot"><span>© 2026 Talentbridge PTE Ltd. All rights reserved.</span><span><a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms &amp; Conditions</a></span></div>
</footer>`;

const layout = ({ path, title, desc, body, home = false }) => `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${home ? 'Talentbridge — Building companies for an autonomous world' : `${amp(title)} — Talentbridge`}</title>
<meta name="description" content="${attr(desc)}">
<meta name="theme-color" content="#000000">
<meta property="og:title" content="${attr(home ? 'Talentbridge' : title + ' — Talentbridge')}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23000'/%3E%3Crect x='12' y='12' width='16' height='16' fill='%235B9BFF' transform='rotate(45 20 20)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css?v=${V}">
<link rel="stylesheet" href="/assets/css/real.css?v=${V}">
<script>document.documentElement.classList.replace('no-js','js')</script>
</head>
<body class="${home ? 'home' : 'pg'}">
<a class="skip" href="#main">Skip to content</a>
${home ? '' : nav(path)}
${home ? '' : subnav(path)}
<main id="main">
${body}
</main>
${footer()}
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"}}</script>
<script type="module" src="/assets/js/scenes.js?v=${V}"></script>
<script src="/assets/js/depth.js?v=${V}" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/assets/js/motion.js?v=${V}" defer></script>
<script src="/assets/js/site.js?v=${V}" defer></script>
</body>
</html>
`;

// sub-page hero: crumbs + staircase title + lead, media flush to the right edge
const phero = ({ crumbs, kicker, title, lead, m, extra = '', max }) => `<section class="phero">
  <div class="phero-l">
    ${crumb(crumbs)}
    ${kicker ? kick(kicker) : ''}
    ${stair(title, { tag: 'h1', size: 'l', max })}
    ${lead ? `<p class="lead rv">${amp(lead)}</p>` : ''}
    ${extra}
  </div>
  <div class="phero-r rv">${media(m, { lazy: false })}</div>
</section>`;

/* ======================= HOME ======================= */
const home = layout({ path: '/', home: true, title: 'Home', desc: "Singapore's Global Technology Holding Group. Capital, technology and operating capability under one house — building companies for an autonomous world.", body: `
<section class="hero" aria-label="Talentbridge">
  <video class="hero-vid" data-auto autoplay muted loop playsinline preload="auto" poster="/assets/img/sg-night.jpg"><source src="${HERO_VID}" type="video/mp4"></video>
  <div class="hero-shade" aria-hidden="true"></div>
  ${nav('/')}
  ${x3d('sphere', { cls: 'hero-3d', imgs: REAL.hub, label: 'An orbit sphere of real photographs from Talentbridge and its companies — drag to turn it' })}
  <p class="hero-drag" aria-hidden="true">Drag to explore</p>
  <div class="hero-body">
    <p class="kick rv">Singapore · Global technology holding group</p>
    ${stair('Building companies|for an autonomous world', { tag: 'h1', size: 'xl', keep: true })}
    <p class="hero-sub rv">A Singapore institution. Built for the world.</p>
    <div class="btns rv">${btn('/portfolio/', 'Explore our portfolio')}${btn('/contact/', 'Start a conversation', { dark: true })}</div>
  </div>
  <div class="hero-stats rv">
    <div><b data-count="5">0</b><span>Portfolio companies</span></div>
    <div><b data-count="120" data-suffix="+">0</b><span>Team worldwide</span></div>
    <div><b data-count="4">0</b><span>Operating regions</span></div>
    <div><b data-count="39" data-suffix="+">0</b><span>Patents filed</span></div>
  </div>
</section>

<div class="names" aria-hidden="true"><div class="names-tr">${[...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES].map(c => `<span>${amp(c.full || c.name)}</span><i>${amp(c.cat)}</i>`).join('')}</div></div>

<section class="split">
  <div class="split-l">
    ${kick('Talentbridge')}
    ${stair('Capital, technology and operating capability under one house.', { size: 'm', max: 26 })}
    <div class="prose rv"><p>Singapore's Global Technology Holding Group. We build the companies that define industries. We invest our own capital, operate from within, and hold proprietary IP designed to compound.</p><p>Permanent Capital and Operational Depth. We deploy our own patient capital with complete alignment. Our 120+ team works inside every venture — we build from within, not advise from the sidelines, navigating the complexities of global expansion from a stable, institutional base.</p></div>
    <div class="btns rv">${btn('/about/', 'About Talentbridge')}</div>
  </div>
  <div class="split-r rv"><figure class="arch"><div class="arch-img"><img src="${I('sg-arch')}" alt="Singapore architecture" loading="lazy"></div>
    <span class="chip c1"><b>5</b>Portfolio companies</span><span class="chip c2"><b>120+</b>Team worldwide</span><span class="chip c3"><b>4</b>Operating regions</span><span class="chip c4"><b>39+</b>Patents filed</span></figure></div>
</section>


${sec(`  <div class="heart">
    <div>
      ${kick('Operations')}
      ${stair('The|Heart.', { size: 'l', from: 1, s2: true })}
      <p class="lead rv" style="margin-top:28px">Orchestrated from Singapore. Scaling globally across APAC, MENA, UK/Europe and North America.</p>
      <div class="prose rv" style="margin-top:18px"><p>Our portfolio operates synchronously through a unified agentic framework. We partner with large enterprises across our key regions to build and deploy autonomous AI solutions, optimizing infrastructure and driving regional growth, all governed from our central HQ.</p></div>
      <div class="sys rv" aria-label="System core">
        <div class="sys-h"><span>System core</span><span>The Heart — Singapore HQ</span></div>
        <div class="sys-g"><div><small>Tasks today</small><b data-tick="140283" data-step="5">140,283</b></div><div><small>Messages exchanged</small><b data-tick="892105" data-step="15">892,105</b></div><div><small>Network status</small><b class="ok"><i></i>Optimal</b></div></div>
        <p>An AI-first operating core. Specialized agents across Biltflow, Replaice, HuntJobs, Skyforge and Group HQ process data, monitor capital flows and execute operational directives around the clock — orchestrated and governed from Singapore.</p>
      </div>
    </div>
    <div class="rv">${x3d('earth', { cls: 'tall', mode: 'night', label: 'Earth at night from NASA imagery, Singapore lit, arcs to Sydney, Bangalore, San Francisco and London' })}</div>
  </div>`, 'dark')}

${sec(`  <div class="sec-head">
    <div>${kick('Portfolio & divisions')}${stair('Operating|Companies', { size: 'l', from: 1, s2: true })}</div>
    <div class="rv">${tlink('/portfolio/', 'View all investments')}</div>
  </div>
  <div class="pf-grid"><div class="pf-stick"><div class="cf-wrap"><div class="cflow" tabindex="0" aria-label="Operating companies">${COMPANIES.map(c => `<a class="cf-card" href="/portfolio/${c.slug}/"><img src="${REAL.card[c.slug]}" alt="" loading="lazy"><span class="cf-cap"><small>${amp(c.cat)}</small><b>${amp(nm(c))}</b></span></a>`).join('')}</div><div class="cf-nav"><button class="cf-prev" aria-label="Previous company">&larr;</button><button class="cf-next" aria-label="Next company">&rarr;</button></div></div></div><div>${rows(COMPANIES, true)}</div></div>`)}

${sec(`  <div class="sec-head">
    <div>${kick('Practice')}${stair('How we|build', { size: 'l', from: 1, s2: true })}</div>
    <p class="lead rv">Strategic operating capabilities across four key practices.</p>
  </div>
    <div class="tiles">${PRACTICES.map(p => `<article class="tile rv">${media(p, { alt: p.t })}<p class="kick">${amp(p.t)}</p><h3>${amp(p.lead || p.t)}</h3><p>${amp(p.p)}</p>${tlink(`/practice/${p.slug}/`, 'Explore practice')}</article>`).join('')}</div>`, 'alt')}

${sec(`  ${kick('How we operate')}
  ${stair('Four principles|behind every|company', { size: 'm', from: 1 })}
  <div style="margin-top:clamp(40px,5vw,70px)">${plist()}</div>`)}

${sec(`  <div class="sec-head">
    <div>${kick('Global presence')}${stair('Governed|from Singapore', { size: 'l', from: 1, s2: true })}</div>
    <p class="lead rv">Delivering autonomous intelligence to the world. Regional growth through autonomous technology.</p>
  </div>
  <div class="globe-grid">${x3d('earth', { cls: 'globe-3d', label: 'Earth from NASA Blue Marble imagery, arcs from Singapore to the operating cities — drag to turn it' })}<ul class="regions v">${REGIONS.map(([t, p]) => `<li class="rv"><h3>${amp(t)}</h3><p>${p}</p></li>`).join('')}</ul></div>
  <div style="margin-top:clamp(36px,4vw,56px)">${cityText()}</div>`, 'alt')}

${sec(`  <div class="gov">
    <div>${kick('Governance')}${stair('Enterprise-grade|Security &|Governance', { size: 'm', from: 1 })}</div>
    <div><p class="lead rv">Rigorous security and institutional governance are the foundations for our global enterprise AI deployment.</p>${badges()}</div>
  </div>`, 'dark')}

${sec(`  <div class="sec-head">
    <div>${kick('Insights')}${stair('Research, updates, and market perspectives.', { size: 'm', max: 24 })}</div>
    <div class="rv">${tlink('/insights/', 'All insights')}</div>
  </div>
  <a class="icard rv" href="/insights/${POST.slug}/">${media({ img: I('sg-night') }, { alt: '' })}<div><span class="meta">Articles · ${POST.year}</span><h3>${POST.t}</h3><p>${POST.d}</p><span class="tlink">Read article</span></div></a>`, 'tight')}

${sec(`  <div class="cta">
    <div>${kick('Contact')}${stair('Let’s build|what comes|next.', { size: 'l', from: 1 })}</div>
    <div><div class="prose rv"><p>For investment opportunities, strategic partnerships and portfolio enquiries, speak with Talentbridge. Governed from Singapore.</p></div><div class="btns rv">${btn('/contact/', 'Start a conversation')}${btn('mailto:hello@talentbridge.co', 'Email us', { dark: true })}</div></div>
  </div>`, 'white')}
` });

/* ======================= SUB PAGES ======================= */
const pages = { '/': home };
const PAGEREAL = (p, title) => {
  const m = p.match(/^\/portfolio\/([^/]+)\/$/);
  if (m && REAL.stack[m[1]]) return dstack(REAL.stack[m[1]].map(x => '/assets/co/' + x), { cls: 'phero-ds', alt: title + ' — product and imagery' });
  const q = p.match(/^\/practice\/([^/]+)\/$/);
  if (q) { const pr = PRACTICES.find(x => x.slug === q[1]); return dstack([pr.img, I(['aerial-singapore', 'global-cities', 'sg-night', 'aerial-bangalore'][PRACTICES.indexOf(pr)])], { cls: 'phero-ds', alt: pr.t }); }
  if (['/regions/', '/about/why-singapore/'].includes(p)) return x3d('earth', { cls: 'phero-3d', label: 'Earth from NASA imagery, Singapore facing you' });
  if (['/about/', '/careers/', '/insights/'].includes(p)) return x3d('sphere', { cls: 'phero-3d', imgs: REAL.hub, label: 'An orbit sphere of real photographs — drag to turn it' });
  return null;
};
const page = (path, title, desc, body) => {
  const html = layout({ path, title, desc, body: body.join('\n\n') }), alt = PAGEREAL(path, title);
  pages[path] = alt ? html.replace(/<div class="phero-r rv"><div class="hue">[\s\S]*?<\/div><\/div>/, `<div class="phero-r rv">${alt}</div>`) : html;
};

/* About — talentbridge.co/about */
page('/about/', 'About', "Singapore's Global Technology Holding Group. We build the companies that define industries.", [
  phero({ crumbs: [['About']], kicker: 'About Talentbridge', title: 'We build the companies that define industries.', lead: 'A Singapore institution. Built for the world.', m: { img: I('sg-night') } }),
  sec(`  ${kick('Who we are')}
  ${stair("Singapore's global technology holding group.", { size: 'm', max: 26 })}
  <p class="lead rv" style="margin-top:28px">Singapore's Global Technology Holding Group. We build the companies that define industries. We invest our own capital, operate from within, and hold proprietary IP designed to compound.</p>
  ${stats()}`, 'alt'),
  sec(`  ${kick('How we operate')}
  ${stair('Four principles behind every company we build.', { size: 'm', max: 26 })}
  <div style="margin-top:clamp(40px,5vw,70px)">${plist()}</div>`),
  sec(`  <div class="heart">
    <div>${kick('Why Singapore')}<blockquote class="quote-xl rv">“Singapore is not where we happen to be. It is the strategic foundation everything we build is designed around.”</blockquote>
      <div class="prose rv" style="margin-top:24px"><p>Institutional IP framework. World-class governance. The gateway connecting enterprise partners across Sydney, Bangalore, London and San Francisco.</p></div>
      <div class="rv" style="margin-top:26px">${tlink('/about/why-singapore/', 'Read more')}</div></div>
    <div class="rv">${media({ img: I('sg-arch') }, { cls: 'cut', alt: 'Singapore architecture' })}</div>
  </div>`, 'dark'),
  sec(`  ${kick('Group HQ · Singapore')}
  ${regions()}`, 'alt'),
  sec(`  ${kick('Explore')}
  ${stair('More about Talentbridge.', { size: 'm', max: 26 })}
  <div style="margin-top:clamp(36px,5vw,60px)">${llist([['/about/vision-values/', 'Vision & Values', 'Operating principles that guide our venture building.'], ['/about/approach/', 'Our Approach', 'Permanent capital, operational depth, IP at the core.'], ['/about/why-singapore/', 'Why Singapore', 'Singapore as the strategic foundation for everything we build.'], ['/about/recognition/', 'Recognition', 'Institutional validation across our operating regions.']])}</div>`),
  sec(`  <div class="gov">
    <div>${kick('Governance')}${stair('Enterprise-grade Security & Governance', { size: 'm', max: 20 })}</div>
    <div><p class="lead rv">Rigorous security and institutional governance are the foundations for our global enterprise AI deployment.</p>${badges()}</div>
  </div>`, 'dark'),
  sec(`  <div class="cta">
    <div>${kick('Work with us')}${stair('Let’s build together.', { size: 'l', max: 14 })}</div>
    <div class="btns rv">${btn('/contact/', 'Contact Talentbridge')}</div>
  </div>`, 'white')
]);

/* talentbridge.co/about/vision-values */
page('/about/vision-values/', 'Vision & Values', 'Operating principles that guide our venture building.', [
  phero({ crumbs: [['About', '/about/'], ['Vision & Values']], title: 'Vision & Values', lead: 'Operating principles that guide our venture building.', m: { img: I('global-cities') } }),
  sec(`  <p class="lead rv">Talentbridge is built on a foundation of Conviction, Discipline, Ownership, Execution, Partnership, and Long-term thinking. We do not dabble. We dominate.</p>
  <ul class="values rv">${VALUES.map(v => `<li>${v}</li>`).join('')}</ul>
  <div class="prose rv" style="margin-top:40px"><p>Our conviction is backed by our own capital, ensuring complete alignment with the ventures we build. We execute with precision, leveraging our 120+ team of operators who work from within, driving growth rather than advising from the sidelines.</p></div>
  ${next('/about/approach/', 'Our Approach')}`, 'alt')
]);

/* talentbridge.co/about/approach */
page('/about/approach/', 'Our Approach', "Permanent capital, operational depth, IP at the core. We don't dabble. We dominate.", [
  phero({ crumbs: [['About', '/about/'], ['Our Approach']], title: 'Our Approach', lead: 'We don’t dabble. We dominate.', m: { img: I('pr-tech') } }),
  sec(`  ${plist(APPROACH)}
  ${next('/about/why-singapore/', 'Why Singapore')}`, 'alt')
]);

/* talentbridge.co/about/why-singapore */
page('/about/why-singapore/', 'Why Singapore', 'Singapore as the strategic foundation for everything we build.', [
  phero({ crumbs: [['About', '/about/'], ['Why Singapore']], title: 'Why Singapore', lead: '“Singapore is not where we happen to be. It is the strategic foundation everything we build is designed around.”', m: { img: I('aerial-singapore'), vid: VID('singapore') } }),
  sec(`  <div class="prose wide rv">${paras(['Singapore provides the institutional IP framework, world-class governance, and stability required to build enduring global enterprises. Operating within the robust MAS framework and registered with ACRA, we leverage Singapore as the ultimate gateway to global capital.', 'From this strategic foundation, we seamlessly connect enterprise partners across APAC, MENA, UK/Europe and North America with our operational centers in Sydney, Bangalore, London and San Francisco.'])}</div>`, 'dark'),
  sec(`  ${kick('Operational centres')}
  ${nodes()}
  ${next('/about/recognition/', 'Recognition')}`, 'alt')
]);

/* talentbridge.co/about/recognition */
page('/about/recognition/', 'Recognition', 'Institutional validation across our operating regions.', [
  phero({ crumbs: [['About', '/about/'], ['Recognition']], title: 'Recognition', lead: 'Institutional validation.', m: { img: I('sg-arch') } }),
  sec(`  <div class="prose wide rv">${paras(['As a Singapore-headquartered institution, our commitment to excellence, governance, and technological innovation is continuously recognized across our operating regions.', 'Our portfolio companies frequently achieve industry accolades for advancements in enterprise AI, construction intelligence, and robotics, reflecting our core strategy of building proprietary, patent-protected IP.'])}</div>
  ${next('/portfolio/', 'Portfolio')}`, 'alt')
]);

/* talentbridge.co/portfolio — company cards with a working sector filter */
const SECTORS = [...new Set(COMPANIES.map(c => c.cat))];
page('/portfolio/', 'Portfolio', 'Companies built for long-term relevance — technology, construction intelligence, talent, robotics and property platforms.', [
  phero({ crumbs: [['Portfolio']], kicker: 'Portfolio & Divisions', title: 'Companies built for long-term relevance.', lead: 'Our portfolio comprises technology, construction intelligence, talent, robotics and property-related platforms operating globally.', m: { img: I('global-cities') } }),
  sec(`  <div class="pf-filter rv" role="group" aria-label="Filter by sector"><button class="on" data-sector="all">All Divisions</button>${SECTORS.map(x => `<button data-sector="${attr(x)}">${amp(x)}</button>`).join('')}</div>
  <div class="pcards">${COMPANIES.map(c => `<article class="pcard rv" data-sector="${attr(c.cat)}">
    <a class="pc-img" href="/portfolio/${c.slug}/" tabindex="-1" aria-hidden="true"><img src="${REAL.card[c.slug]}" alt="" loading="lazy"></a>
    <div class="pc-tx"><span class="r-cat">${amp(c.cat)}</span><h3>${amp(c.full || c.name)}</h3><p>${amp(c.desc)}</p>
      <dl><div><dt>Location</dt><dd>${amp(c.loc)}</dd></div><div><dt>Governance</dt><dd>Singapore HQ</dd></div></dl>
      <div class="btns">${btn(`/portfolio/${c.slug}/`, 'View details', { sm: true })}${c.site ? btn(c.site, 'Visit website', { dark: true, ext: true, sm: true }) : ''}</div></div>
  </article>`).join('')}</div>
  ${next('/practice/', 'How we build')}`)
]);

COMPANIES.forEach((c, i) => {
  const nx = COMPANIES[(i + 1) % COMPANIES.length];
  page(`/portfolio/${c.slug}/`, c.full || c.name, c.desc, [
    phero({ crumbs: [['Portfolio', '/portfolio/'], [nm(c)]], kicker: c.cat, title: c.full || c.name, max: 12, lead: c.desc, m: c,
      extra: `<dl class="pmeta rv"><div><dt>Location</dt><dd>${amp(c.locDetail || c.loc)}</dd></div><div><dt>Governance</dt><dd>Singapore HQ</dd></div></dl>
    ${c.site ? `<div class="btns rv">${btn(c.site, 'Visit ' + c.name, { ext: true })}</div>` : ''}` }),
    sec(`  <div class="gov">
    <div>${stair(c.head, { size: 'm', max: 18 })}</div>
    <div class="prose rv">${paras(c.body)}</div>
  </div>
  ${VENTURES[c.slug] ? `<a class="vlink rv" href="/ventures/${VENTURES[c.slug]}/"><div><span>Company website · redesigned</span><b>Explore the full ${amp(nm(c))} website</b></div><i aria-hidden="true">&rarr;</i></a>` : ''}`, 'alt'),
    sec(`  ${kick('Also in the portfolio')}
  ${rows(COMPANIES.filter(o => o !== c), true)}
  ${next(`/portfolio/${nx.slug}/`, nm(nx), 'Next company')}`)
  ]);
});

/* talentbridge.co/practice */
page('/practice/', 'Practice', 'How we build — strategic operating capabilities across four key practices.', [
  phero({ crumbs: [['Practice']], title: 'How we build', lead: 'Strategic operating capabilities across four key practices.', m: { img: I('pr-venture') } }),
  sec(`  <div class="tiles">${PRACTICES.map(p => `<article class="tile rv">${media(p, { alt: p.t })}<p class="kick">${amp(p.t)}</p><h3>${amp(p.lead || p.t)}</h3><p>${amp(p.p)}</p>${tlink(`/practice/${p.slug}/`, 'Explore practice')}</article>`).join('')}</div>
  ${next('/regions/', 'Global Presence')}`, 'alt')
]);

PRACTICES.forEach((p, i) => {
  const nx = PRACTICES[(i + 1) % PRACTICES.length];
  page(`/practice/${p.slug}/`, p.t, `${p.t} — ${p.lead} ${p.p}`, [
    phero({ crumbs: [['Practice', '/practice/'], [p.t]], kicker: 'Practice', title: p.t, max: 12, lead: 'Deep operational and capital deployment.', m: p }),
    sec(`  <p class="lead rv">${amp([p.lead, p.p].filter(Boolean).join(' '))}</p>
  <div class="prose wide rv" style="margin-top:28px">${paras(PRACTICE_BODY)}</div>
  ${next(`/practice/${nx.slug}/`, nx.t, 'Next practice')}`, 'alt')
  ]);
});

/* talentbridge.co/regions */
page('/regions/', 'Global Presence', 'Governed from Singapore. Delivering autonomous intelligence to the world.', [
  phero({ crumbs: [['Global Presence']], title: 'Global Presence', lead: 'Governed from Singapore. Delivering autonomous intelligence to the world.', m: { img: I('aerial-singapore'), vid: VID('singapore') } }),
  sec(`  <div class="gov">
    <div>${kick('Enterprise partnership')}${stair('Regional growth through autonomous technology.', { size: 'm', max: 20 })}</div>
    <div class="prose rv">${paras(['Our global footprint is defined not by capital deployment, but by enterprise partnership. We partner with large institutional clients across our key regions to build, integrate, and scale autonomous AI solutions.', 'By deploying our proprietary operating systems into these markets, we help accelerate regional growth, enabling our partners to operate with unprecedented intelligence and efficiency. Every deployment is orchestrator-led and governed from our Singapore headquarters, ensuring institutional-grade security and capability globally.'])}</div>
  </div>`, 'alt'),
  sec(`  ${kick('Strategic Nodes')}
  <p class="lead rv">Our presence across APAC, MENA, UK/Europe, and North America enables deep integration with regional enterprises.</p>
  <div style="margin-top:clamp(36px,5vw,60px)">${nodes(NODES.filter(n => n[0] !== 'London'))}</div>`),
  sec(`  ${kick('Operating regions')}
  ${regions()}
  ${next('/insights/', 'Insights')}`, 'dark')
]);

/* talentbridge.co/insights */
page('/insights/', 'Insights', 'Research, updates, and market perspectives from the Talentbridge portfolio.', [
  phero({ crumbs: [['Insights']], title: 'Insights', lead: 'Research, updates, and market perspectives from the Talentbridge portfolio.', m: { img: I('sg-night') } }),
  sec(`  <div class="sec-head">${kick('Latest')}<div class="filters rv" id="insFilters"><button class="on" data-ins="all">All Insights</button><button data-ins="articles">Articles</button><button data-ins="news">News</button></div></div>
  <div id="insList">
    <a class="icard rv" data-type="articles" href="/insights/${POST.slug}/">${media({ img: I('sg-arch') }, { alt: '' })}<div><span class="meta">Articles · ${POST.year}</span><h3>${POST.t}</h3><p>${POST.d}</p><span class="tlink">Read article</span></div></a>
    <p class="empty" hidden>No news published yet.</p>
  </div>
  ${next('/contact/', 'Contact')}`, 'alt')
]);
page(`/insights/${POST.slug}/`, POST.t, POST.d, [
  phero({ crumbs: [['Insights', '/insights/'], ['Articles']], kicker: `Articles · ${POST.year}`, title: POST.t, max: 18, lead: POST.d, m: { img: I('sg-arch') } }),
  sec(`  <article class="article">
    <p class="lead rv">${POST.body[0]}</p>
    ${POST.body.slice(1).map(p => `<p class="rv">${p}</p>`).join('\n    ')}
  </article>
  ${next('/insights/', 'All insights', 'Back to')}`, 'alt')
]);

/* talentbridge.co/careers */
page('/careers/', 'Careers', 'Build the companies that define industries. Join our team of 120+ operators worldwide.', [
  phero({ crumbs: [['Careers']], title: 'Careers', lead: 'Build the companies that define industries.', m: { img: I('pr-venture') },
    extra: `<div class="btns rv">${btn('mailto:hello@talentbridge.co?subject=Careers%20at%20Hunt%20Global', 'Contact our talent team')}</div>` }),
  sec(`  <div class="prose wide rv">${paras(['Join our team of 120+ operators worldwide. We seek individuals with extreme conviction, operational depth, and a desire to build from within.', 'Whether in engineering at our Bangalore innovation center, enterprise partnerships in Sydney or London, robotics in San Francisco, or group strategy in Singapore, a career at Talentbridge means complete alignment with the ventures you scale.'])}</div>
  <div style="margin-top:clamp(40px,5vw,70px)">${nodes()}</div>
  ${next('/contact/', 'Contact')}`, 'alt')
]);

/* talentbridge.co/contact */
page('/contact/', 'Contact', 'For investment opportunities, strategic partnerships and portfolio enquiries.', [
  sec(`  ${crumb([['Contact']])}
  <div class="cgrid">
    <div>
      ${stair('Start a conversation.', { tag: 'h1', size: 'l', max: 14 })}
      <p class="lead rv" style="margin-top:28px">For investment opportunities, strategic partnerships and portfolio enquiries.</p>
      <dl class="cinfo rv">
        <div><dt>Direct email</dt><dd><a href="mailto:hello@talentbridge.co">hello@talentbridge.co</a></dd></div>
        <div><dt>Registered office</dt><dd>Level 8, 2 Venture Drive<br>Singapore 608526</dd></div>
        <div><dt>Operating regions</dt><dd>APAC · MENA · UK/Europe</dd></div>
        <div><dt>Singapore time</dt><dd><time data-tz="Asia/Singapore">--:--</time> SGT</dd></div>
      </dl>
      ${x3d('earth', { cls: 'contact-3d', label: 'Governed from Singapore, connected to the world' })}
    </div>
    <form class="form rv" id="enquiry" novalidate>
      <div class="frow"><label class="field"><span>Full name *</span><input name="name" required autocomplete="name"></label>
      <label class="field"><span>Email address *</span><input name="email" type="email" required autocomplete="email"></label></div>
      <div class="frow"><label class="field"><span>Company</span><input name="company" autocomplete="organization"></label>
      <label class="field"><span>Position</span><input name="position" autocomplete="organization-title"></label></div>
      <div class="frow"><label class="field"><span>Region *</span><select name="region" required><option value="">Select a region</option><option>APAC</option><option>MENA</option><option>UK/Europe</option><option>ANZ</option><option>North America</option><option>Other</option></select></label>
      <label class="field"><span>Enquiry type *</span><select name="topic" required><option value="">Select enquiry type</option><option>Investment opportunity</option><option>Strategic partnership</option><option>Portfolio enquiry</option><option>Technology and engineering</option><option>Construction intelligence</option><option>Media</option><option>Careers</option><option>General</option></select></label></div>
      <label class="field"><span>Message *</span><textarea name="message" rows="4" required></textarea></label>
      <div><button class="cbtn" type="submit">Send Enquiry</button></div>
      <p class="note" id="formNote" role="status">Opens your email app, addressed to hello@talentbridge.co</p>
    </form>
  </div>`, 'alt')
]);

/* talentbridge.co/privacy, /terms */
page('/privacy/', 'Privacy Policy', 'Institutional data governance — Singapore PDPA and GDPR.', [
  phero({ crumbs: [['Privacy Policy']], title: 'Privacy Policy', lead: 'Institutional Data Governance.', m: { img: I('sg-arch') } }),
  sec(`  <div class="prose wide rv">${paras(['As an ACRA-registered Singapore institution operating globally, Talentbridge PTE Ltd adheres to the strictest international data protection standards, including the Singapore PDPA and GDPR.', 'Our commitment to enterprise-grade security means your data is managed with the same rigor we apply to our proprietary IP and capital operations.'])}</div>
  ${next('/terms/', 'Terms & Conditions')}`, 'alt')
]);
page('/terms/', 'Terms & Conditions', 'Terms of use for the Talentbridge platform and corporate resources.', [
  phero({ crumbs: [['Terms & Conditions']], title: 'Terms & Conditions', lead: 'Terms of Use.', m: { img: I('contact') } }),
  sec(`  <div class="prose wide rv">${paras(['These terms govern your use of the Talentbridge platform and corporate resources. Talentbridge PTE Ltd is a Singapore-based investment holding company operating within the robust MAS framework.', 'All proprietary technology, including patents filed across our portfolio (Biltflow, Replaice, HuntJobs, Skyforge), are protected intellectual property.'])}</div>
  ${next('/privacy/', 'Privacy Policy')}`, 'alt')
]);

/* 404 */
pages['/404/'] = layout({ path: '/404/', title: 'Not found', desc: 'Page not found.', body: phero({ crumbs: [['Not found']], title: 'Page|not found.', lead: 'The page you are looking for has moved. Start from the home page or explore the portfolio.', m: { img: I('global-cities') }, extra: `<div class="btns rv">${btn('/', 'Back home')}${btn('/portfolio/', 'Portfolio', { dark: true })}</div>` }) });

/* ======================= WRITE ======================= */
for (const [path, html] of Object.entries(pages)) {
  const file = path === '/' ? 'index.html' : path === '/404/' ? '404.html' : path.slice(1) + 'index.html';
  mkdirSync(dirname(file) || '.', { recursive: true });
  writeFileSync(file, html);
}
console.log('built', Object.keys(pages).length, 'hub pages');
await import('./ventures.mjs');
