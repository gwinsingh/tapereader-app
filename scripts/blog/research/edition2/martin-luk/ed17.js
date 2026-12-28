const fs = require("fs");
let k = fs.readFileSync(__dirname + "/key-trades.md", "utf8");
const a = "6 (an exit against his rule; `sign` −1 as instructed although a small gain was kept)", b = "6 (an exit against his rule; `sign` 0 since the note was written, because a small gain was kept: the card is neither \"won\" nor \"lost\")";
if (k.includes(a)) k = k.replace(a, b);
if (!/## Changed while the note was written/.test(k)) k += `
## Changed while the note was written (28 December 2026)
Source edits are in \`kt-edit.js\` (run once on \`key-trades-make.js\`; the state before is \`key-trades-make.before-note.js\`). The book is now written by \`key-trades-book.js\`.
- **ARM, May:** \`sign\` 0 in place of −1. About +2.5% was kept, so "lost" would be untrue and "won" would hide the mistake; the lesson line carries it.
- **Gold:** the small cover on the first day was said of silver (D26 [22:18](https://www.youtube.com/watch?v=-XRflzsd2H0&t=1338s)), and the cover of 30 January has no price on record. On 5 February he said he sold all the silver that Friday near 81 to 82 because it fell so fast that he could not help himself, against a plan to hold toward the 50-day average ([26:04](https://www.youtube.com/watch?v=4i0leXxP5zk&t=1564s)). The steps now say "he covers both shorts today, sooner than he had planned" and "we mark the 21-day average".
- **Dell:** "went nowhere for a year and a half" in place of "went sideways" (monthly closes: 114 in July 2024, 114 in January 2026, between 66 and 168 on the way).
- **SanDisk:** the question said the Nasdaq was at an all-time high. Checked on bars: the Nasdaq-100 fund closed at its high of the year on 2 October 2026 (749.58) and again on 5 October (756.20). The text now says "high of the year".
- **Marvell:** the last step said he did not buy it back. On 10 June 2026 he speaks of being shaken out of Marvell again and says he should have trailed it better ([52:28](https://www.youtube.com/watch?v=E24lil89pj8&t=3148s)), so that sentence was replaced.
- **Also checked on bars for the note:** the chip index fund SOXX opened 3.9% lower on 18 August 2026 (537.42 against a close of 559.12) and closed 5.0% down.
`;
fs.writeFileSync(__dirname + "/key-trades.md", k);
let f = fs.readFileSync(__dirname + "/facts.md", "utf8");
if (!/## 16\. Checked in the captions/.test(f)) f += `
## 16. Checked in the captions while the note was written (28 December 2026)
Each line was opened in the caption file at the second given (\`cap.js\`). "Readers" = the private digest of his streams.
| Lead | Found | Link |
|---|---|---|
| Seven-figure account | Yes, twice in his own words: 12 May 2026 ("yes" to a viewer's question) and 28 Aug 2026. On 27 Aug a viewer says he entered the contest in January with less than $1 million; the caption does not make clear who is speaking. Used once in the note, as his word | [12 May](https://www.youtube.com/watch?v=RA5jmPfRk8k&t=3048s), [28 Aug](https://www.youtube.com/watch?v=ufN4u_ncWZg&t=8834s) |
| 27 Apr 2026, "maybe I just panic sold" | Yes; the caption cuts the last word. Paraphrased in the note | [33:07](https://www.youtube.com/watch?v=297D7gVsLY4&t=1987s) |
| 11 May 2026, Dell sold as too slow, one of his biggest mistakes | Yes: sold at 215, thought it too slow, calls selling nearly everything that day a pretty bad decision | [49:27](https://www.youtube.com/watch?v=NhlSoNsb5vg&t=2967s) |
| 20 May 2026, ARM: not stopped, panic-sold | Yes, on a 15-minute candle, with the Monday entry called perfect | [1:13:13](https://www.youtube.com/watch?v=603RKPXwd3Y&t=4393s) |
| 8 Sep 2026, a no-trade day decided at the weekend | Yes; he also calls the chip stocks a perfect short that day and lets it go | [4:40](https://www.youtube.com/watch?v=asj4AsRSafk&t=280s), [26:58](https://www.youtube.com/watch?v=asj4AsRSafk&t=1618s) |
| 23 Jul 2026, a morning of stops | Yes: "tons of" losing trades, which he says he deserved for trying to pick the turn | [1:02:00](https://www.youtube.com/watch?v=0AZFeoV6ikY&t=3720s) |
| December 2025: 74 trades, 9 winners, 46% | Yes: 46% random or avoidable, 20% good, 34% fair. "Unacceptable" is said at 1:13:41, not at 1:07:25 | [1:10:26](https://www.youtube.com/watch?v=IgiOMLGVD_A&t=4226s) |
| 13 Feb 2026, logging out of the broker | Yes, said while wanting to add to shorts before a long weekend. That he did not add is the readers' note; not checked further and not used | [1:10:39](https://www.youtube.com/watch?v=gpNtx3ZOZ-w&t=4239s) |
| 26 Feb 2026, seven tries at a SanDisk short | Yes; he says they were spread over more than three weeks and that more than half were break-even or small gains | [52:20](https://www.youtube.com/watch?v=2TKdfQC8V2M&t=3140s) |
| 3 Sep 2026, wrong three times in four | Yes, at 38:46 (the readers' note gave 35:50) | [38:46](https://www.youtube.com/watch?v=x_29NiEqP8s&t=2326s) |
| "Swing trading school" | In January a viewer asks and he says there is none at the moment; on 30 Nov he says one, and a "part two", are coming soon and asks for topics. It reads as a teaching stream, not a product | [30 Nov](https://www.youtube.com/watch?v=QGPxe8TH27Y&t=4743s) |
| A25 45:01, pullbacks "being studied" | Not found at that second; the note says "only under study" without quotation marks | |
| Gold short, risk | Live (30 Jan): more than 0.5%. December: 1% each. With a stop under 0.5%, the live figure fits "larger than the account" best; the December figure means at least twice the account | [54:59](https://www.youtube.com/watch?v=aSOA8pW_GHc&t=3299s) |
`;
fs.writeFileSync(__dirname + "/facts.md", f); console.log("research files updated");
