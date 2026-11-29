# Ashton Kutcher: review log

Reviewed 28 Nov 2026. Post: `posts/2026-11-29-ashton-kutcher.md`. Fact sheet: `ashton-kutcher.facts.md`.
Web searches used: 5 of 12. Everything else was fetched by URL with curl. Build check after the changes:
`3199 words, 8 figures, Check passed` (the only notes are the three links to posts of the same round:
venture-primer, peter-thiel, marc-andreessen). `draft: true` left in place.

Verdict: **ready to publish**, with the doubts in section (d) understood. The largest of them is that the
Anthropic stake figures exist only as a Bloomberg estimate relayed by other outlets.

## (a) What was recomputed

Independent script, all inputs taken from the fetched documents, not from the post.

| Number in the post | Recomputed | Result |
|---|---|---|
| 250/30 = 8.3 times | 8.33 | agrees |
| About 42% a year if all in on day one, six years | 42.4% | agrees |
| Uber 120 times, Airbnb 36 times | 60/0.5 = 120; 90/2.5 = 36 | agrees |
| Warby Parker $2.1m, Houzz $9m, Spotify $9m | 0.3 × 7; 1.5 × 6; 3 × 3 | agrees (these are cost times Forbes's multiple) |
| Uber and Airbnb: a tenth of the money, six-tenths of the value | 10.0%; 60.0% | agrees |
| Everything else 3.7 times ($100m on $27m) | 3.70; on the full $30m it is 3.33, which is Forbes's "3.3x" | agrees; note added to the figure |
| Stack figure parts | 0.5 + 2.5 + 27 = 30; 60 + 90 + 100 = 250 | agrees |
| A-Grade $68.27m is 27% of $250m | 27.3% | agrees |
| Sound Ventures gross assets $3,613m | 12 non-feeder funds parsed from the Form ADV: $3,613,259,288 | agrees |
| Each fund's bar ($m) | 1,549.0 · 508.4 · 362.5 · 326.1 · 245.3 · 231.0 · 196.0 · 92.1 · 52.1 · 43.4 · 7.4 | agrees; rounded rows add to 3,613.3 |
| AI fund + three AI vehicles 62%; with Co-Investment B 76% | 61.8%; 75.9% | agrees |
| Gross assets / amount sold: 5.83, 3.70, 1.83, 1.24, 0.99, 0.30 | same six values from Form ADV and Form D | agrees |
| Anthropic: about 16 times ($7bn on $435m); "$35m, then $400m" | 16.1; 435 − 35 = 400 | agrees |
| 0.5% of $1.4tn = $7bn | 7.0 | agrees |
| New in review: 0.5% of the 13,219,642,276 shares outstanding after the offering at $83 | $5.49bn (12.6 times $435m) | added to the text as "about $5.5bn" |
| "Four months before the listing" | 1 Jul to 19 Nov 2026 = 141 days | reworded to "more than four months" and "reported" |
| Six funds name KPMG | AI Fund, AI Co-Investment A, Blockchain, II, III, IV | agrees |

No arithmetic error was found. The errors were in what the numbers were said to be.

## (b) Sources fetched

| Claim | Source fetched | Supported? |
|---|---|---|
| $30m into $250m, "almost 8.5x", partners' books; $10m start (8 + 1 + 1); Uber, Airbnb, Spotify, Warby Parker, Houzz, Skype; Fab, Ooma, BlackJet; 90% listening; three tests | Forbes original, 23 Mar 2016, in the Internet Archive copy of 29 Mar 2016 (forbes.com itself answers 403) | Yes for the headline and the multiple. Not exactly for: Fab's $15m ("rumored"), BlackJet ("took a bath", not "failed"), the 60 to 70 companies forecast (it is for the new Sound Ventures money, not A-Grade), and the dollar values of Spotify, Warby Parker and Houzz (Forbes gives multiples). Forbes does not say the values follow the latest funding round, nor how much was cash. All corrected |
| Sound Ventures gross assets, fund by fund; KPMG; minimums; owners | Form ADV of Sound Development, LLC, 30 Mar 2026 (adviserinfo.sec.gov PDF, pdftotext) | Yes. $3,613.3m without the two feeders. Minimum is $1m for the AI fund and Fund IV only; funds II and III state $50,000: corrected |
| A-Grade $68,270,006, 31 owners | Form ADV of A-Grade Management LLC, 31 Mar 2026 | Yes |
| Disciplinary history | Both Form ADVs: "No Information Filed" under the criminal, regulatory and civil disclosure reporting pages | New finding, added to the limits paragraph |
| Amounts sold: AI Fund $265,817,500 (60 investors, 13 Oct 2023); Fund IV $262,375,000; Co-Investment B $137,600,000; A-III $50,300,000; ES $5,700,000; Vendr $5,725,000 | Seven Form D notices on EDGAR, plus each entity's filing list | Yes. No later amendment exists for the AI Fund. The Fund IV notice covers the feeder too |
| Notices up to May 2026 list Kutcher; September and October 2026 do not | Form D of A-IV (22 May 2026), AI Follow-On (2 Feb 2026), Sound Ventures V (4 Sep 2026), AI Inference Fund (19 Oct 2026) | Yes |
| Decimal Capital | Form D of Decimal Capital Fund I LP, 18 Sep 2026 | Exists; lists Morgan Beller only, no amount. Kutcher is not on it |
| Departure | TechCrunch 1 Jul 2026; The Next Web 1 Jul 2026; Newsweek 20 Nov 2026; TheWrap 19 Nov 2026; Ynet; Forbes Argentina | Yes: reported 1 Jul 2026 (WSJ via TechCrunch), stays an adviser, "partly" over stage. Newsweek and TheWrap say July; Forbes Argentina says May. Name and size of the new firm were not public on 1 Jul |
| Strebulaev remark | TechCrunch 1 Jul 2026 | Yes |
| Stoner Cats | SEC release 2023-178; order 33-11233 (PDF); Peirce and Uyeda statement; Fortune 13 Sep 2023; TechCrunch 13 Sep 2023 | Settled cease-and-desist order; Stoner Cats 2, LLC is the only respondent; $1m civil penalty; without admitting or denying. Neither document contains Kutcher, Kunis or Sound Ventures. TechCrunch does not say he voiced a character. Fortune: he was listed as a cast member, and Sound Ventures team members were listed among the project's staff. Two commissioners dissented. Rewritten |
| Anthropic price, shares, lock-up; Sound not named | Prospectus (424B4) on EDGAR | Yes: $83.00, 13,219,642,276 shares, lock-up up to 180 or 365 days. No mention of Sound Ventures or Kutcher |
| $435m, 0.5%, $7bn, first $35m at about $5bn; OpenAI more than $400m; asked Altman | Ynet, TheWrap, Newsweek, Forbes Argentina (all citing Bloomberg) | Supported as relayed. Bloomberg itself was not read. The $1.4tn was the valuation targeted before pricing |
| "Kind of cool when that works out." | TheWrap 19 Nov 2026 | Yes, verbatim, 7 words |
| "expensive educations"; Conway, Graham, Andreessen | TechCrunch 24 May 2011 | Yes |
| FTC: "is not and has no plans to investigate Ashton Kutcher"; ten of twelve; thin disclosure; editor's defence | iMediaEthics 23 Aug 2011 | Yes, verbatim. It relays the New York Times, Gawker and BetaBeat. No reply from Kutcher in it |
| OpenAI not sold by October 2024; no information passed; presentation forgotten; Altman since Loopt | TechCrunch 29 Oct 2024 | Yes. It does not say Kutcher asked Altman: that is Newsweek. Citation corrected |
| Six or seven positions, half invested, no reserves; founders' reasons; Chegg a portfolio company | TechCrunch 9 May 2023 | Yes |
| Seed and Series A; $100m valuation | TechCrunch 1 May 2013 | Yes. The cheque sizes are from Forbes, not from this article: citation corrected |
| Sound Ventures launch, larger cheques, any stage | TechCrunch 14 Mar 2015 | Yes |
| Bird; Epstein hired 2017 | TechCrunch 19 Nov 2020; Bird Global Form 8-K (Item 1.03, 20 Dec 2023) | Yes |
| Chegg fell 49% | Fortune 3 May 2023 | Yes, "this week". Fortune does not call it a portfolio company |
| Skype $8.5bn, 10 May 2011 | Microsoft release | Yes |
| First to one million Twitter followers, 17 Apr 2009 | CBS News / AP | Yes |
| Ooma and Blah Girls; Skype about three times; script method | CBS News profile | Yes, but the wording is that they did not work out "while Kutcher was still involved": corrected |
| Founder criteria; "8-9x" | LTSE article under Kutcher's name | Yes |
| $1bn, 300 companies, top quartile, biochemical engineering | Milken Institute biography | Yes |
| 6% of deals, 60% of returns | Benedict Evans on Horsley Bridge | Yes, and it agrees with the venture primer's fact sheet |

Could not be opened: Bloomberg, the Wall Street Journal, the New York Times, Inc., WIRED (not found).

Consistency with the primer: `posts/2026-11-29-venture-primer.md` does not exist yet. Checked against
`venture-primer.facts.md`: the Horsley Bridge figure and the definition of a unicorn agree; the profile gives the
6%/60% figure once and sends the reader to the primer for fund and angel base rates and for returns after a listing.

## (c) Changes made to the post (old to new, short form)

1. Summary, opening, At a glance, callouts: "a paper figure" / "marked at $250m" / "not cash" to "a mostly paper
   figure" / "reported as $250m" / "mostly paper". Forbes does not say how much was cash.
2. At a glance, Assets: "$3.6bn gross" to gross assets with the plain statement that these are the managers' own
   valuations, not money raised and not profit (lead 4).
3. Forbes citations (8 places, two figure sources): Forbes Brasil translation to the Forbes original, read in the
   Internet Archive copy (lead 2).
4. "His first technology ventures failed ... both went badly" to "did not work out: a spell at ... Ooma, which he
   left in 2008" with the CBS source. Ooma is a company that went on to list its shares.
5. A-Grade's $10m split: source changed from Forbes Argentina to Forbes 2016.
6. Edge table: "In 2016 the partners expected 4 big winners..." to "For the new fund in 2016, Kutcher expected 4 big
   winners at best...".
7. Added Chris Sacca's view that Kutcher had worked at technology daily for eight years (fairness: the thesis is
   that the edge was fame).
8. "That exchange has a cost to everyone else" to "carries a conflict of interest"; cut the editorial last sentence
   of the Details paragraph; added that the report records no reply from Kutcher.
9. Sizing: cheque sizes now cited to Forbes; TechCrunch 2013 kept for seed and Series A.
10. Record: added Kutcher's own "8 to 9 times" statement, and that the five largest stakes were still private so
    most of the total was paper.
11. Compare figure: removed "at the price of each company's latest funding round" (not in Forbes), "Before any fees"
    to "Not said to be after fees", removed "near a peak in private valuations" (unsourced).
12. Positions figure: title no longer says "A-Grade's ... paper value" (Skype is neither); note now says which
    numbers are Forbes's and which are own arithmetic, and explains 3.7 against Forbes's 3.3.
13. Stack figure note: the $100m is a remainder, not a Forbes figure.
14. Uber shares: now attributed to "one outlet says he told WIRED in February 2023", still "(not verified)" (lead 7).
15. A-Grade 27%: added that the filing does not say whether this fund holds everything the 2016 figure counted.
16. Milken biography: "the text is the firm's own" to "with no figures and no source".
17. Sound Ventures: "The filings show more" to "$3.6bn of gross assets (holdings at the manager's values)"; figure
    note: "They are not money raised and not gains".
18. Ratio figure (lead 3): new sentence in the text ("this profile's own arithmetic and not a return"); title and
    subtitle changed ("Own rough ratio of two filed numbers. Not a return"); note corrected: the amount sold is what
    investors had signed up for, later money is missing (which would make a ratio look too high), the Fund IV notice
    covers its feeder; "a third of its cost" to "a third of the amount it sold".
19. Anthropic (lead 1): new paragraph: $7bn is 0.5% of the valuation targeted before pricing; on the shares
    outstanding it is about $5.5bn. Tiles: "as relayed", "on paper", lock-up wording from the prospectus; "Later
    rounds went through new vehicles" removed (an inference); "he stopped being a partner four months before" to
    "his departure as a partner was reported more than four months before".
20. Losses: Fab "sold for about $15m" to "a rumoured $15m"; BlackJet "failed" to "he lost money on"; Chegg "a
    portfolio company" to "described by TechCrunch as a Sound portfolio company", "in a week".
21. Rivals: "asked Altman" now cited to Newsweek; "the firm says" to "he says".
22. Stoner Cats (lead 6): "in which he voiced a character" to what Fortune reports (listed in the cast; Sound
    Ventures team members listed among the staff; no immediate comment); "the SEC found" to "In a settled order ...
    the SEC found"; "civil penalty"; "It is the only respondent: neither ... names Kutcher, Sound Ventures or any
    other person"; added the two commissioners' dissent with its link.
23. Departure (lead 5): "he left over stage" to "reported on about 1 July 2026 that he was leaving, partly over
    stage"; timeline entry "Reported to leave"; Newsweek added as a second source. Decimal Capital (lead 7): "unnamed
    in July", named by one outlet, $500m "(not verified)", the notice "lists only Beller and no amount".
24. What carries over: "at a seed price" to "at early private prices"; quadrant "The cheque" to "Part of the
    cheque"; callout "A few AI stakes make most of the 2026 one" to the 62% of gross assets; "Fame bought the
    allocation ... made the return" to "Fame and relationships won the allocation ... made the paper gain".
25. What cannot be copied: "Sound raised new vehicles to put a reported $400m more" to "is reported to have put";
    "The main funds ask a minimum of $1m" to "Its AI fund and Fund IV".
26. Sources: Forbes original now read; the limits paragraph updated; the disciplinary pages finding added.
27. Length: the corrections added about 300 words, so wording was tightened elsewhere to stay at 3,200 (three "Not
    found" rows of the seven-questions table merged into one; a few bridge sentences and repeated remarks cut). No
    fact was removed except "No later value was found for Stability AI".

Fact sheet: review notes added to the source notes (Forbes wording), sections 1, 2, 3, 5, 6, 8, 12, the
calculations, the scorecard's evidence lines and the "Not verified" list. One error corrected there: Newsweek does
not name Decimal Capital. Scores left as proposed (3, 5, 5, 5, 2, 6; grade C).

## (d) Doubts that remain, most serious first

1. **Anthropic stake.** $435m, 0.5% and $7bn come from one Bloomberg report that could not be opened. The prospectus
   does not name Sound Ventures. The post presents them as relayed estimates and shows that the value depends on the
   share count ($5.5bn to $7.5bn at the offer price). The same holds for "more than $400m" in OpenAI.
2. **The $250m.** One article, the partners' own books, never checked from outside. How much was cash, and whether
   the $68m fund in the 2026 filing is the same pool, is unknown. The post says so.
3. **The ratio figure.** It is now labelled "not a return" three times, and its arithmetic is right, but a 5.83 bar
   can still be misread, and the AI Fund's amount sold is as of October 2023. If the editor wants no such risk, the
   figure and its two lead-in sentences can be cut without touching anything else (the post would then have seven
   figures and about 3,150 words).
4. **Date of the departure.** July 2026 by TechCrunch, Newsweek and TheWrap; May by Forbes Argentina. In the March
   2026 form a family trust owned 25% to 50% of the adviser; whether that changed is not public and is not in the
   post.
5. **Decimal Capital and $500m.** One outlet, attributing to a Wall Street Journal report that could not be read.
   Marked "(not verified)". The Form D under that name has no amount and does not list Kutcher.
6. **Uber shares sold.** One outlet citing a WIRED interview that one search did not find. Marked "(not verified)".
7. **Stoner Cats role.** "Listed in the cast" and the Sound Ventures staff listing rest on Fortune's reading of the
   project's website in 2023.
8. **Chegg as a portfolio company** rests on the interviewer's statement in TechCrunch, undisputed by Epstein.
9. **Details magazine episode.** iMediaEthics relays the New York Times, Gawker and BetaBeat; the originals were not
   opened.
10. **Primer.** The primer post was not yet written; consistency was checked against its fact sheet only.
11. Small: the Milken biography says biochemical engineering, TechCrunch 2011 says biomedical. The post follows the
    biography.
