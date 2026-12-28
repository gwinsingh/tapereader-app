// One-off: the edits made to key-trades-make.js while the note was written (28 Dec 2026). Each is checked in key-trades.md, the captions or the bars.
const fs = require("fs"), f = __dirname + "/key-trades-make.js"; let s = fs.readFileSync(f, "utf8");
const R = [
  // ARM May: a small gain was kept, so the card is neither "won" nor "lost"
  ['date: "2026-05-18", side: "long", sign: -1, star: true', 'date: "2026-05-18", side: "long", sign: 0, star: true'],
  ['result: "About +2.5% kept; the stock then doubled. His first mistake of the year, in his own list"', 'result: "About +2.5% kept (our reading); within a month the stock had doubled. First in his own list of the year\'s mistakes"'],
  // gold: the small cover on day one was said of silver; the cover of 30 January has no price on record
  ['By 10:36 it has fallen to {l}. He covers a little and keeps the rest. Then it climbs back and closes at {c}, in the upper half of the day\'s range.', 'By 10:36 it has fallen to {l}. He takes a little off in silver and keeps the rest. Then gold climbs back and closes at {c}, in the upper half of the day\'s range.'],
  ['It opens at {o} and falls all day. His target is the 21-day average, near **$442**. Price gets there after midday and he covers. Low {l}, close {c}: {chg} in one session.', 'It opens at {o} and falls all day. He covers both shorts today, sooner than he had planned. His price is not on record; we mark the 21-day average, near **$442**. Low {l}, close {c}: {chg}.'],
  ['A cover by that rule made about 10%. His cover at the 21-day average made 13% in one day: about 39 times the risk on one share.', 'A cover by that rule made about 10%. A cover at the 21-day average made 13% in one day: about 39 times the risk on one share.'],
  ['result: "About +13% in a day on a position larger than his account; about 39R on one share (our reading of entry and stop)"', 'result: "About +13% in a day on a position larger than his account, his word; about 39R on one share (our reading of entry, stop and cover)"'],
  // Dell: July 2024 close 114, January 2026 close 114, with swings between 66 and 168
  ['Dell went sideways for a year and a half.', 'Dell went nowhere for a year and a half.'],
  // SanDisk: QQQ closed at its high of the year on 2 October 2026 (749.58) and again on 5 October (756.20)
  ['The Nasdaq is at an all-time high. This stock just closed weak.', 'The Nasdaq fund just closed at its high of the year. This stock closed weak.'],
];
R.forEach(([a, b]) => { if (s.includes(b)) return; if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 60)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");

// second round (same day): Marvell's last step said he did not buy it back. On 10 June 2026 he speaks of being shaken out of Marvell again, so that sentence went.
(function () {
  let s = fs.readFileSync(f, "utf8");
  const a = "The day after he sold, he named Marvell as probably his biggest long of the year so far. He did not buy it back, as far as his account of it goes.", b = "The day after he sold, he named Marvell as probably his biggest long of the year so far. In June he said he should have trailed it better.";
  if (s.includes(a)) { fs.writeFileSync(f, s.replace(a, b)); console.log("Marvell step corrected"); } else console.log("Marvell step: already corrected");
})();
