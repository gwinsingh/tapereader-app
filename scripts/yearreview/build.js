#!/usr/bin/env node
// "2026, seen from a distance": one static page in web/public/studies/year-2026/ (index.html, style.css, page.js, img/).
//   node scripts/yearreview/build.js                  the page for the site
//   node scripts/yearreview/build.js --single <file>  one self-contained HTML file (for a private preview)
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { V, months, events, next } = require("./data/events.js");
const market = require("./data/market.json"), map = require("./data/map.json");
const OUT = path.join(__dirname, "..", "..", "web", "public", "studies", "year-2026");
const si = process.argv.indexOf("--single"), single = si > 0 ? process.argv[si + 1] : null;
const SITE = "https://tapereader.us", PATHN = "/studies/year-2026";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");
const css = read("assets/style.css"), js = read("assets/page.js");
const hash = crypto.createHash("md5").update(css + js).digest("hex").slice(0, 8);
const abs = (u) => (u[0] === "/" ? SITE + u : u);
const link = (u, t) => `<a href="${esc(single ? abs(u) : u)}"${u[0] === "/" ? "" : ' rel="noopener"'}>${esc(t)}</a>`;
const img = (n) => (single ? "data:image/webp;base64," + fs.readFileSync(path.join(OUT, "img", n)).toString("base64") : `${PATHN}/img/${n}`);

/* ---- numbers used in the text, all taken from the stored prices ---- */
const day = Object.fromEntries(market.days.map((d) => [d[0], d]));
const idx = (d) => market.days.findIndex((x) => x[0] === d);
const pc = (a, b) => { const v = (b / a - 1) * 100; return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1) + "%"; };
const n0 = (v) => Math.round(v).toLocaleString("en-US"), n2 = (v) => v.toFixed(2);
const S = (d) => day[d][1], B = (d) => day[d][2];
const last = market.days[market.days.length - 1][0];
const sx = Object.fromEntries(market.spcx), sxLast = market.spcx[market.spcx.length - 1][1];
const stops = [
  ["2026-01-27", "27 January", "Before the war", `The S&P 500 closes at a record ${n0(S("2026-01-27"))}. Three weeks earlier US forces had seized Venezuela's president, and markets had barely moved.`],
  ["2026-03-02", "2 March", "First trading day of the war", `The US and Israel struck Iran over the weekend. Stocks close flat. Brent crude, the global oil price, jumps ${pc(B("2026-02-27"), B("2026-03-02")).slice(1)} to $${n2(B("2026-03-02"))}.`],
  ["2026-03-30", "30 March", "The low", `With the Strait of Hormuz shut, stocks are down ${pc(S("2026-01-27"), S("2026-03-30")).slice(1)} from their January high. Brent peaks a day later at $${n2(B("2026-03-31"))}.`],
  ["2026-04-15", "15 April", "All of it back", `A ceasefire is in place, and ${idx("2026-04-15") - idx("2026-03-30")} trading days after the low the index is at a new record. Oil is still above $90.`],
  ["2026-06-12", "12 June", "The biggest listing ever", `SpaceX raises about $75 billion. The index is at ${n0(S("2026-06-12"))}, a little below the record it set ten days earlier.`],
  ["2026-10-06", "6 October", "The top", `${n0(S("2026-10-06"))}, the highest close of the year and ${pc(S("2026-03-30"), S("2026-10-06")).slice(1)} above the March low. Oil is back over $100 as attacks on ships and oil facilities continue.`],
  ["2026-11-20", "20 November", "The AI sell-off", `Two bad weeks in AI stocks leave the index ${pc(S("2026-10-06"), S("2026-11-20")).slice(1)} below its peak. The VIX, a gauge of expected swings, closes near 36, its highest of the year. After a bounce the index closes a little lower still, at ${n0(S("2026-12-15"))}, on 15 December.`],
  [last, "24 December", "Where it stands", `${n0(S(last))}, up ${pc(S("2025-12-31"), S(last)).slice(1)} for the year. Oil is up far more: ${pc(B("2025-12-31"), B(last)).slice(1)}, after coming close to its March peak again in late April and late October.`],
];

/* ---- section 1: twelve lines ---- */
const TOPICS = [["world", "World"], ["votes", "Votes"], ["planet", "Planet"], ["science", "Science and AI"], ["money", "Money"], ["culture", "Culture and sport"], ["farewell", "Farewells"]];
const tname = Object.fromEntries(TOPICS);
const row = (e) => `<li data-t="${e[2]}"><time>${esc(e[1])}</time><div><p>${esc(e[3])}</p><p class="src"><span>${tname[e[2]]}</span>${link(e[5], e[4])}</p></div></li>`;
const monthRows = months.map((m, i) => {
  const ev = events.filter((e) => e[0] === i + 1);
  return `<details class="month" id="${m[0].toLowerCase()}"><summary><b>${m[0]}</b><span class="line">${esc(m[2])}</span><span class="n" title="events">${ev.length}</span></summary><ul>${ev.map(row).join("")}</ul></details>`;
}).join("\n");
/* ---- the other sections ---- */
const nextRows = next.map((n) => `<li><p class="was"><b>${n[0]}</b>${esc(n[1])}</p><div class="then"><h3>${esc(n[2])}</h3><p>${esc(n[3])} <span class="s">${link(n[5], n[4])}${n[6] ? ", " + link(n[7], n[6]) : ""}</span></p></div></li>`).join("");
const steps = stops.map((s) => `<li data-d="${s[0]}"><p class="d">${s[1]}</p><h3>${esc(s[2])}</h3><p>${esc(s[3])}</p></li>`).join("");
const ballots = [
  ["Alberta", "19 October", "voted to remain in Canada, on a preliminary count.", 76, "https://www.aljazeera.com/news/2026/10/20/alberta-rejects-separation-referendum-whats-next-for-canadian-province", "Al Jazeera"],
  ["Serbia", "25 October", "backed the students' list, which took 140 of 250 seats.", 53.7, "https://n1info.rs/english/news/election-commission-announces-final-results-of-parliamentary-elections/", "N1"],
  ["Brazil", "25 October", "chose Lula in the runoff against Flávio Bolsonaro, on the preliminary count.", 51.8, "https://saudigazette.com.sa/article/665726", "Saudi Gazette"],
  ["Bulgaria", "19 April", "voted for Rumen Radev's alliance, enough for a majority of seats.", 44.7, "https://www.aljazeera.com/news/2026/4/20/bulgarias-former-president-radev-wins-election-all-you-need-to-know", "Al Jazeera"],
].map((b) => `<li><div class="bl"><b>${b[0]}</b><span>${b[1]}</span></div><div class="track"><i style="width:${b[3]}%"></i></div><p><b>${b[3]}%</b> ${esc(b[2])} ${link(b[4], b[5])}</p></li>`).join("");
const seats = (name, was, now) => `<div class="seat"><h4>${name}</h4>${[["Before", was], ["After", now]].map((r) => `<div class="sr"><span>${r[0]}</span><div class="seg" role="img" aria-label="${name}, ${r[0].toLowerCase()} the election: Democrats ${r[1][0]}, Republicans ${r[1][1]}"><i class="dem" style="flex:${r[1][0]}">${r[1][0]}</i><i class="rep" style="flex:${r[1][1]}">${r[1][1]}</i></div></div>`).join("")}</div>`;
const scores = [
  ["1–0", "Spain beat Argentina in the World Cup final. Ferran Torres, a substitute, scored in extra time."],
  ["53 years", "The wait the Knicks ended by beating San Antonio 94–90 in Game 5. Jalen Brunson scored 45."],
  ["41 medals", "Norway's haul at the Winter Olympics, 18 of them gold. No country has ever won more of either at one Winter Games."],
  ["30 weeks", "Choosin' Texas at number one in the US, eight more than the old record, held by Mariah Carey's Christmas song."],
  ["3 for 3", "Matthew Rhys has now won lead acting Emmys for a drama, a comedy and a limited series. No man had done it before."],
  ["6 Oscars", "One Battle After Another took Best Picture and the first award ever given for casting."],
].map((s) => `<li><b>${s[0]}</b><p>${esc(s[1])}</p></li>`).join("");
const bye = [["Catherine O'Hara", 71, "30 January", "Home Alone, Schitt's Creek"], ["James Van Der Beek", 48, "11 February", "Dawson's Creek"], ["Jesse Jackson", 84, "17 February", "Civil rights leader"], ["Chuck Norris", 86, "19 March", "Walker, Texas Ranger"], ["Oliver Tree", 32, "14 June", "Life Goes On"], ["Dolly Parton", 80, "25 August", "Jolene, I Will Always Love You"], ["Patrick Stewart", 86, "28 October", "Star Trek, X-Men"], ["Warren Buffett", 96, "1 December", "Berkshire Hathaway"]]
  .map((p) => `<li><b>${p[0] === "Warren Buffett" ? link("/research/warren-buffett", p[0]) : esc(p[0])}</b><span>${esc(p[3])}</span><time>${p[2]}, aged ${p[1]}</time></li>`).join("");
const good = [
  ["He fell 71 times and finished anyway.", "Dale Sanders, 91, known on the trail as Grey Beard, took back his record as the oldest person to complete the Appalachian Trail.", "PBS News", "https://www.pbs.org/newshour/nation/at-91-dale-grey-beard-sanders-reclaims-record-as-oldest-hiker-to-complete-the-appalachian-trail"],
  ["The screams on the Upper West Side were owls.", "A barn owl family was living in a rooftop water tower near Central Park, the first nest of the species documented in Manhattan in modern history.", "PBS News", "https://www.pbs.org/newshour/nation/a-rare-family-of-barn-owls-moved-into-manhattans-upper-west-side-captivating-new-yorkers"],
  ["The world has a new wild cat.", "Leopardus tilcayo, from Bolivia's cloud forest, is the first new wild cat species since 1923.", "National Geographic", "https://www.nationalgeographic.com/animals/article/meet-the-first-new-cat-species-discovered-in-100-years"],
  ["A line of monks walked from Texas to Washington.", "It took 15 weeks and 2,300 miles, through winter storms, and crowds came out to meet them.", "PBS News", "https://www.pbs.org/newshour/nation/walk-for-peace-concludes-as-buddhist-monks-arrive-in-washington-after-15-week-trek"],
  ["Gaudí's tower is up.", "On the hundredth anniversary of the architect's death, the Sagrada Família became the tallest church in the world, at 172.5 meters (566 feet). The building still needs years of work.", "Euronews", "https://www.euronews.com/culture/2026/06/11/sagrada-familia-opens-new-tower-before-120000-people"],
].map((g) => `<li><h3>${esc(g[0])}</h3><p>${esc(g[1])} <span class="s">${link(g[3], g[2])}</span></p></li>`).join("");
const table = (head, rows) => `<details class="nums"><summary>Show the numbers</summary><div class="scroll"><table><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div></details>`;
const place = (p) => p.replace(/^\d+ km [A-Z]+ of /, "Near ");
const quakeTable = table(["Date", "Magnitude", "Place"], map.quakes.map((q) => [q[0], q[3].toFixed(1), place(q[4])]));
const deep = [["The Moon, on average", 238855, "a"], ["Artemis II", 252756, "b"], ["Roman Space Telescope", 930000, "c"]];

const more = [
  ["/research/warren-buffett", "Warren Buffett died this month. What did his record really show?", "Where 61 years of returns came from, and what an ordinary investor can take from them."],
  ["/studies/market-drops", "Anatomy of a drop", "How market drops unfold and end, from 1950 to this November."],
  ["/research/nvda-options-500-to-1-million", "$2,600 to $1 million in ten trading days, and what it risked", "A Reddit account's run in Nvidia options, rebuilt trade by trade."],
].map((m) => `<li><a href="${single ? SITE : ""}${m[0]}"><b>${esc(m[1])}</b><span>${esc(m[2])}</span></a></li>`).join("");

const title = "2026, seen from a distance";
const desc = "The whole year in one minute, and how the biggest stories turned out.";
const data = JSON.stringify({ days: market.days, spcx: market.spcx, map }).replace(/</g, "\\u003c");
const band = (file, line, credit, tall, pos) => `<figure class="band${tall ? " tall" : ""}" style="background-image:url('${img(file)}')${pos ? ";background-position:" + pos : ""}"><figcaption><p>${line}</p><small>${credit}</small></figcaption></figure>`;
const card = SITE + "/research/img/og-year-2026.png";
const headSite = `<link rel="canonical" href="${SITE}${PATHN}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE}${PATHN}">
<meta property="og:site_name" content="TapeReader Research">
<meta property="og:image" content="${card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${card}">
<link rel="icon" href="/research/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/research/assets/icon-180.png">
<script>(function(){try{var t=localStorage.getItem("blog-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()</script>
<link rel="stylesheet" href="${PATHN}/style.css?v=${hash}">`;
const home = (single ? SITE : "") + "/research";

// American dates in the text: "6 April 2026" is written "April 6, 2026", "3–9 Jul" becomes "Jul 3–9"
const MN = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec";
const us = (t) => t.replace(new RegExp("\\b(\\d{1,2}(?:(?:–| and )\\d{1,2})?) (" + MN + ")\\b(?: (\\d{4}))?", "g"), (m, d, mon, y) => `${mon} ${d}${y ? ", " + y : ""}`);

const html = us(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="An illustrated review of the year 2026. Twelve month lines open into sourced events that can be filtered by topic, followed by ten big stories and their outcomes, a market chart that draws as the page scrolls, a world map that changes projection, and short sections on elections, space, money, sport and farewells. A year in review, timeline and scrolling data story.">
<meta name="description" content="${esc(desc)}">
${single ? `<style>${css}</style>` : headSite}
</head>
<body>
<a class="skip" href="#year">Skip to the text</a>
<div id="bar" aria-hidden="true"></div>
<header class="hero" style="background-image:url('${img("earthset.webp")}')">
  <nav class="top" aria-label="Site"><a class="brand" href="${home}"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27H17A11 11 0 1 0 6 16" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="17" cy="16" r="4" fill="#eb6834"/></svg><b>TapeReader</b><span>Research</span></a><span class="tr"><a href="${home}">All research</a>${single ? "" : '<button class="theme" type="button" aria-label="Switch between light and dark" title="Light / dark"><i></i></button>'}</span></nav>
  <div class="in">
    <p class="date">The year in review<time datetime="2026-12-25">25 December 2026</time></p>
    <h1>${title}</h1>
    <p>The whole year in one minute, and how ten of the biggest stories turned out.</p>
    <p class="go"><a href="#year">The year in a minute</a><a href="#next">How it turned out</a></p>
  </div>
  <p class="cred">Earth setting behind the Moon, photographed from Artemis II on 6 April 2026. NASA</p>
</header>
<main>
<section id="year">
  <h2>The year in a minute</h2>
  <p class="lead">Tap a month to see what happened. ${events.length} events, each with its source.</p>
  <div class="chips" role="group" aria-label="Show one topic"><button type="button" data-t="" aria-pressed="true">Everything</button>${TOPICS.map((t) => `<button type="button" data-t="${t[0]}" aria-pressed="false">${t[1]}</button>`).join("")}<button type="button" id="all">Open all months</button></div>
  <div id="months">${monthRows}</div>
</section>

<section id="next" class="tint"><div class="w">
  <h2>Ten big stories, and how they turned out</h2>
  <p class="lead">What the news said first, and where things stood in late December.</p>
  <ol class="next">${nextRows}</ol>
</div></section>

<section id="market">
  <h2>A war and an AI scare hit stocks. They are still up ${pc(S("2025-12-31"), S(last)).slice(1)} for the year.</h2>
  <p class="lead">Eight dates to know. The blue line is the S&amp;P 500, the main US stock index. The orange line is the price of oil.</p>
  <div class="scrolly"><div class="stick"><svg id="line" role="img" aria-label="S&amp;P 500 and Brent crude oil through 2026, daily closes"></svg><p class="cap">Daily closes to 24 December 2026. Source: Yahoo Finance.</p></div><ol class="steps">${steps}</ol></div>
  ${table(["Date", "S&P 500", "Brent, $ a barrel"], stops.map((s) => [s[1], n0(S(s[0])), n2(B(s[0]))]))}
  <p>The November sell-off has its own study, set beside every big drop since 1950: ${link("/studies/market-drops", "Anatomy of a drop")}.</p>
</section>

${band("tirana.webp", "Protesters in Albania marched behind a flamingo. In India, it was a cockroach.", "Protesters in Tirana, 14 June 2026. Photo: Albinfo, CC BY 4.0, cropped")}

<section id="votes">
  <h2>Five big votes</h2>
  <p class="lead">Serbia's student protesters won a majority in parliament. Alberta voted to stay in Canada. The dashed line marks half the vote.</p>
  <ul class="ballots">${ballots}</ul>
  <h3 class="sub">In the United States, both houses changed hands</h3>
  <p class="key"><span><i class="dem"></i>Democrats</span><span><i class="rep"></i>Republicans</span></p>
  <div class="seats">${seats("House, 435 seats", [215, 220], [260, 175])}${seats("Senate, 100 seats", [47, 53], [56, 44])}</div>
  <p class="cap">Senate Democrats include independents who sit with them. Source: ${link("https://www.cookpolitical.com/analysis/national/national-politics/how-far-will-democratic-waters-recede-next-cycle", "Cook Political Report")}, 15 December 2026.</p>
</section>

<section id="planet" class="tint"><div class="w">
  <h2>Venezuela's earthquakes killed more than 6,500 people</h2>
  <p class="lead">That is the ${link("https://www.20minutos.es/internacional/venezuela-supera-los-6-500-muertos-despues-dos-meses-los-terremotos_7028958_0.html", "official count from late August")}. Two quakes struck on 24 June, the second on the coast near Caracas. Worldwide, the number of large earthquakes was about average: ${map.quakes.length} of magnitude 7 to 7.9, as many as the US Geological Survey ${link("https://www.usgs.gov/faqs/why-are-we-having-so-many-earthquakes-has-naturally-occurring-earthquake-activity-been", "expects in a typical year")}.</p>
  <canvas id="map" role="img" aria-label="World map with the ${map.quakes.length} earthquakes of magnitude 7 or more in 2026"></canvas>
  <div class="seg2" role="group" aria-label="Map projection"><button type="button" data-p="0" aria-pressed="true">Mercator</button><button type="button" data-p="1" aria-pressed="false">Equal Earth</button></div>
  <p class="cap">Orange: earthquakes of magnitude 7 or more, 1 January to 24 December. Blue: Africa and Greenland. On Mercator, the familiar wall map, they look alike in size. Africa is about 14 times larger.</p>
  <p>The map itself made news. In September the UN General Assembly voted ${link("https://www.un.org/osaa/fr/node/899", "164 to 1")} to encourage projections that show continents at their true relative size. The United States cast the one vote against.</p>
  ${quakeTable}
  <p class="cap">Earthquakes: USGS catalogue. Outlines: Natural Earth.</p>
</div></section>

${band("roman.webp", "NASA's Roman telescope crosses the rising sun.", "Florida, 30 August 2026. NASA/John Kraus", true)}

<section id="space">
  <h2>People went farther than ever. A telescope went nearly four times as far.</h2>
  <p class="lead">Artemis II beat Apollo 13's distance record, set in 1970, by about 4,000 miles. The crew of four looked back and took the picture at the top of this page.</p>
  <div class="deep" role="img" aria-label="Distances from Earth to scale: the Moon 238,855 miles, Artemis II 252,756 miles, Roman telescope about 930,000 miles"><i class="earth"></i>${deep.map((d) => `<div class="${d[2]}" style="left:${((d[1] / 960000) * 100).toFixed(1)}%"><i></i><p><b>${d[2] === "c" ? "about " : ""}${d[1].toLocaleString("en-US")} miles</b>${d[0]}</p></div>`).join("")}</div>
  <p class="cap">Distance from Earth, to scale. Roman's figure is the point it was sent to work from. Source: ${link("https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/", "NASA")}.</p>
  <p>In March, physicists at CERN put a trap of antiprotons on a truck and drove it around the site. Antimatter vanishes when it touches ordinary matter, so keeping it intact on the road was the test. The aim is to ${link("https://home.cern/news/base-experiment-cern-succeeds-transporting-antimatter/", "deliver it to other laboratories in Europe")}.</p>
</section>

<section id="money" class="tint"><div class="w">
  <h2>SpaceX's record stock market debut, six months on</h2>
  <p class="lead">SpaceX sold shares at $135 on 12 June. Four days later they closed at $${n2(sx["2026-06-16"])}. By 5 August they were at $${n2(sx["2026-08-05"])}, below what the first buyers paid. On 24 December they closed at $${n2(sxLast)}, about ${Math.round((sxLast / 135 - 1) * 100)}% above the offer price.</p>
  <svg id="spcx" role="img" aria-label="SpaceX share price, daily closes from 12 June to 24 December 2026"></svg>
  <p class="cap">SpaceX daily closes to 24 December 2026. The dashed line is the $135 offer price. Source: Yahoo Finance.</p>
  ${table(["Date", "Close, $"], [["12 June, first day", n2(sx["2026-06-12"])], ["16 June, highest", n2(sx["2026-06-16"])], ["5 August, lowest", n2(sx["2026-08-05"])], ["24 December", n2(sxLast)]])}
  <ul class="facts">
    <li><b>$40 trillion</b><p>US national debt passed the mark on 18 August. It grew by about $2.4 trillion between 29 December 2025 and 23 December 2026. ${link("https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/debt-to-the-penny", "US Treasury")}</p></li>
    <li><b>$3.7 billion</b><p>The gap by which Amazon's revenue beat Walmart's to lead the Fortune 500. ${link("https://fortunemedia.mediaroom.com/2026-06-03-Amazon-Claims-No-1-Spot-on-the-Fortune-500", "Fortune")}</p></li>
    <li><b>15 years</b><p>Tim Cook's time in charge of Apple. John Ternus, its head of hardware, took over on 1 September. ${link("https://techcrunch.com/2026/04/20/tim-cook-stepping-down-as-apple-ceo-john-ternus-taking-over/", "TechCrunch")}</p></li>
  </ul>
</div></section>

${band("spain.webp", "Spain, champions of the first 48-team World Cup.", "New Jersey, 19 July 2026. Photo: Bryan Berlin, CC BY-SA 4.0, cropped", true, "50% 80%")}

<section id="scores">
  <h2>Sport, music and film in six numbers</h2>
  <ul class="scores">${scores}</ul>
</section>

<section id="farewell" class="dark"><div class="w">
  <h2>Farewells</h2>
  <ul class="bye">${bye}</ul>
</div></section>

<section id="good" class="split">
  <figure><img src="${img("sagrada.webp")}" alt="Blue and green stained glass between the tall stone columns of the Sagrada Família" width="1000" height="1125" loading="lazy"><figcaption class="cap">Inside the Sagrada Família, August 2026. Photo: Triptychon, CC0</figcaption></figure>
  <div><h2>Five good things to remember from 2026</h2><ol class="good">${good}</ol></div>
</section>

<section id="method" class="tint"><div class="w">
  <h2>How this was made</h2>
  <p>The starting point was a recap video, ${link(`https://www.youtube.com/watch?v=${V}`, "Everything That Happened in 2026 in 8 minutes")} by Mark Originals. It served as a first list of events. Each one was then looked up in news reports, official records or price data, and written from those. Some were left out, and others were added, such as the Winter Olympics and the November sell-off.</p>
  <p>Tolls from the disasters in Venezuela and Nepal were still disputed or rising when last reported. The war with Iran had no final settlement in late December. Checked on 25 December 2026; the page is not updated automatically.</p>
  <p class="cap">Research and education only. Nothing here is investment advice.</p>
</div></section>

<section id="more">
  <h2>Read next</h2>
  <ul class="more">${more}</ul>
  <p class="go"><a href="${home}">All research</a></p>
</section>
</main>
<div id="tip" hidden></div>
`) + `<script type="application/json" id="data">${data}</script>
${single ? `<script>${js}</script>` : `<script src="${PATHN}/page.js?v=${hash}"></script>`}
</body>
</html>
`;
const words = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<details class="nums"[\s\S]*?<\/details>/g, " ").replace(/<\/summary><ul>[\s\S]*?<\/details>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
if (single) fs.writeFileSync(single, html);
else {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "index.html"), html);
  fs.writeFileSync(path.join(OUT, "style.css"), css);
  fs.writeFileSync(path.join(OUT, "page.js"), js);
}
console.log(`${events.length} events, ${words} words visible with the months closed, ${(html.length / 1024).toFixed(0)} KB of HTML`);
if (process.argv.includes("--text")) stops.forEach((s) => console.log(" ", s[1], "|", s[3]));
