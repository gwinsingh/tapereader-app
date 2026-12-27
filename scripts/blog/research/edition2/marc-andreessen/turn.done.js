// one-off: builds the reader-first post from before-reader-first.md (figures and folds copied, never retyped). After this run the post is the source.
const fs=require("fs"),P=__dirname+"/../../../posts/2026-11-29-marc-andreessen.md",old=fs.readFileSync(__dirname+"/before-reader-first.md","utf8").replace(/\r\n/g,"\n");
const used=new Set();
const figs=old.match(/```figure[\s\S]*?```/g),folds=old.match(/^> \[!(?:more|evidence|test)\][^\n]*\n(?:>[^\n]*\n?)*/gm).map(x=>x.trimEnd());
const pick=(a,k)=>{const h=a.filter(x=>x.split("\n").slice(0,6).join("\n").includes(k));if(h.length!==1)throw Error(k+" "+h.length);used.add(h[0]);return h[0];};
const F=k=>pick(figs,k),D=(k,...add)=>pick(folds,k)+add.map(t=>"\n>\n> "+t).join("");
let fm=old.match(/^---[\s\S]*?\n---\n/)[0];
const set=(k,v)=>{fm=fm.replace(new RegExp("^"+k+": .*$","m"),()=>k+": "+v)};
set("title",'"Marc Andreessen: a few winners pay for everything"');set("updated","2026-12-27");
set("summary","Buys stakes in young private companies and adds to the ones that grow. How his firm gets in, how it is paid, and what the public got on the first day.");
set("hook","He says even the best venture firms lose on half of their deals. The mistake he fears more is the winner that got away.\nfit: Private companies · years to a decade · a few giants pay · theme investors, buyers of new listings\nproof: No audited returns are public. The fund figures come from the firm, through a writer with ties to it. Prices after a listing can be checked by anyone.");
const body=`
> [!short]
> - **How the money is made:** his firm buys stakes in young companies with other people's money, and buys more of the ones that grow. It earns a yearly fee and a share of the gains.
> - **What was achieved:** by the firm's own figures, its fund of 2012 made about nine times the money paid in. Much of what the newer funds show is still on paper.
> - **What to copy:** let someone attack an idea before the money goes in. After a loss, keep an open mind about the whole field.
> - **What to be careful with:** his companies on the day they list. Of 42 on US exchanges, 8 have beaten the S&P 500 since their first close.

## He was right about software, and three companies did most of it

On 20 August 2011, two weeks after a crash in share prices, Marc Andreessen published [an essay](https://a16z.com/why-software-is-eating-the-world/) in the Wall Street Journal. Software was eating the world, he wrote, and talk of a new bubble was wrong. He named the winners, and 17 of them could be bought on a US exchange, then or later.

By Christmas 2026, $1,000 in each had become $12,230 on average, against $8,600 in an S&P 500 fund.

${F('"module": "marc-andreessen-names"')}

Without Apple, Amazon and Google the average falls to $8,630. Seven of the 17 trailed the index. Microsoft, which he called "threatened with irrelevance", made 25 times the money.

A correct story is a reason to watch a share. The price still has to agree. [How the list was made](#how-good-was-the-list-in-the-essay)

## A lower offer cost him Uber

Also in 2011, his firm wanted a piece of Uber. By [a podcast's account](https://www.acquired.fm/episodes/andreessen-horowitz-part-ii), drawn from a book, it agreed to a value of about $300 million, then cut that to $220 million. The founder went elsewhere. By 2015 the New Yorker put the missed profit, on paper, at more than $3 billion.

His method is built to avoid that mistake. Good firms finance about 200 technology start-ups a year, and some 15 of them make nearly all the money, [he said in 2014](https://a16z.com/12-things-i-learned-from-marc-andreessen/). Even the best firms lose on half of their deals.

Put $1,000 into each of 20 such companies. Ten go to zero and nine return what they cost. The last has to bring back $11,000 to break even, and $51,000 to triple the money.

So he looks for one great strength and accepts visible faults. He refuses to settle a deal by vote, because a vote would favour the safe choice.

> [!card] One deal, from the first call to the exit
> | Moment | What his firm does |
> |---|---|
> | Getting in | Offers founders help with hiring, customers and the press |
> | Picking | Judges the founder first. About 20 deals from some 4,000 start-ups a year (2014) |
> | Deciding | One partner sponsors the deal, the others attack it, and the sponsor decides |
> | Paying | Would sooner pay more than miss the right company |
> | It works | Buys more in later rounds |
> | It fails | Has no rule for cutting. The stake can go to zero |
> | It is sold or listed | Sells, or hands the shares to the fund's investors |
> | Getting paid | A yearly fee, and a reported 30% of the gains |
>
> From a [talk at Stanford](https://www.gsb.stanford.edu/insights/marc-andreessen-we-are-biased-toward-people-who-never-give) (2014), an [interview](https://tim.blog/2018/01/01/the-tim-ferriss-show-transcripts-marc-andreessen/) (2016) and the [New Yorker](https://www.newyorker.com/magazine/2015/05/18/tomorrows-advance-man) (2015). The order is ours.

A trader with a stop needs a smaller winner. Ten equal positions stopped out at 3% are paid back by one that gains 30%, before costs.

## The fee pays for the door

A stake in a young company needs the founder's permission. Andreessen and Ben Horowitz opened their firm in 2009 and built a large staff to win it, paid from the yearly fee.

${F('"title": "How the fee pays for the door"')}

The fee comes whether or not a winner does, and it grows with the fund. The investors cannot leave for about ten years, which let the firm sit through 2022. [How large the winners must now be](#how-large-must-the-winners-be-now)

## The best fund is excellent, and much of the rest is unsold

The fund of 2012 held Coinbase, Databricks and GitHub. By the firm's own unaudited figures, it and its parallel fund stood at about nine times the money paid in by September 2025, after fees. Roughly half had been paid out. The funds begun since 2019 stood between 1.2 and 3.4 times, mostly unsold.

The worst reported stretch came in 2022, when the main crypto fund lost about 40% in six months. In September 2026 SpaceX alone was 92% of its reported US-listed shares. [The funds one by one](#how-good-are-the-funds)

## The public met Coinbase at $328

The firm's first Coinbase shares cost $1 each in 2013, and later ones more. On 14 April 2021 the public paid $328 at the first close.

${F('"title": "Coinbase since the first close"')}

At Christmas 2026 the share cost 69% less.

A shareholder suit alleges that directors, officers and the firm sold at the listing while holding information the public did not have; a committee of two directors found no merit in it, the court refused in January 2026 to end it, and no ruling on the merits was found. [The case](#which-court-cases-touch-the-firm)

**Did not hold up as a bare rule.** Bought at the first close, the typical one of his firm's 42 US listings lost 21%, and 8 beat the index. [The count](#what-happened-to-the-42-that-listed)

The rule was tested by itself. His judgement was not.

## Three habits that survive the trip to listed shares

**Let someone attack the idea first.** When Horowitz brings a deal, Andreessen tears into it, and Horowitz does the same to him. A trader working alone can write one sentence on what would prove the trade wrong. **Not tested here.** It is no guarantee: the firm backed the app Clubhouse in 2021, and half the staff was cut two years later.

**Leave room for the rare winner.** A stake of $250,000 in Instagram became $78 million in two years. It is also remembered as a miss: the firm did not add. Databricks it has bought in every round since 2013. **No clear difference.** On breakouts in listed shares, adding in steps came out level with one smaller purchase. [The test](#does-adding-to-a-winner-pay-in-listed-shares) Selling later is another way to leave room.

**With care: treat the price as secondary.** In [March 2026](https://rosetta.to/u/20vc/marc-andreessen-on-the-future-of-vc-will-a16z-go-public-why-introspection-is-dan) he said that every time the firm passed on a promising company over price, it was a mistake. He can be early and wait ten years. The buyer of Coinbase at $328 is still behind after five.

## One burn can keep an investor away from the next winner

In the same interview he warned against learning too much from a loss. An investor is burned in one field, swears off it, and is absent when it finally works. A trader who strikes off a setup after three stops does the same.

His firm once stayed out of health care altogether. Founders told the partners this was dumb. They were right, he said in 2016, and the firm turned round.

Asked that year how he handles the fear of missing out, he answered: "Mostly, we just fall right for it."

In 2022 the firm was widely criticised for putting about $350 million into a housing company run by Adam Neumann, whose WeWork had collapsed. By April 2025 the company's value had more than doubled, on paper.

He also says he does not look back at old decisions. A trader should: a hundred trades are a record worth reading.

> [!test] Ask this before following the name
> What did the famous backer pay, and in which year?
>
> For the next ten new listings with a well-known backer, write down the first close and the index on that day. Compare after six months.

**Read next.** [Peter Thiel](/research/peter-thiel) sold most of his Facebook shares early, where this firm likes to add. [Masayoshi Son](/research/masayoshi-son) makes the same kind of bet with borrowed money. The [venture primer](/research/venture-primer) explains the terms.

## Under the hood

What was tested: the companies named in one essay, every US listing the firm marks on its own page, and six dated forecasts. His choice of private companies was not tested, because the prices and the returns are not public.

### How good was the list in the essay?

Good, with a warning inside. It beat the S&P 500 by 17.7% a year to 15.1%, and ten of the 17 finished ahead. In a test for the note on [Cathie Wood](/research/cathie-wood), about a quarter of ordinary shares beat the index over three years, a shorter test.

Taking out the best three is done with hindsight, and almost any basket would look worse for it. A dull alternative did better than the list: a fund of 100 of the largest companies on the Nasdaq exchange turned $1,000 into $15,480. Nobody had to choose them.

The eight companies he called threatened made 7.8 times the money on average. Whoever had sold them [short](def:short) as the victims of a correct idea would have been ruined.

${D("The rule, the companies left out","**The rule** was fixed before any price was computed, though in 2026 nobody sorts such names without knowing how some of them ended. $1,000 goes into every company the essay presents as winning through software, at the close of the next Monday. If a company was not yet listed, the money waits in an S&P 500 fund until the close of its first day. If it was taken over, the money goes back into the fund.","**On the way.** The essay spoke of the next ten years. After ten the list had made 9.3 times the money and the index 4.9. By the end of 2022 the two were almost level, at 4.6 and 4.2. Facebook and Netflix were close behind the best three; without all five the average is $6,310. Three of the seven that trailed the index, Groupon, Pandora and Zynga, lost money outright. One essay and one starting day are a single trial.")}

### What did the first buyers of Netscape get?

They got 3.4 times their money, after a bad scare. Andreessen was 24 when Netscape, a company sixteen months old that had never made a profit, sold its shares to the public at $28 on 9 August 1995. The price touched $75 and [closed at about $58](https://fortune.com/2015/08/09/remembering-netscape/). After a split in two the next January, that first close counts as $29.

${F('"title": "Netscape, bought at the first close"')}

Microsoft's free browser won the war, and AOL paid for Netscape with its own soaring shares. On the closing day, 17 March 1999, a Netscape share stood at $97.63. The Nasdaq index had made 2.4 times. The late buyer had to sit through a fall of 78% from the top, and then needed a rich acquirer.

${D("The second company went from")}

### How does a deal get decided?

One partner sponsors it, the others attack it, and there is no vote. Around the partners stands the staff: 738 people at the end of 2025, of whom 88 did investment work.

The case against such a machine is old. Bill Gurley of the rival firm Benchmark said in 2016, about venture firms in general, that when funds are raised at a peak "the only type of return that's guaranteed is [excessive fee income](https://techcrunch.com/?p=1307557)". The firm answers that the staff is what gets it into the best companies. Databricks credits it with half of its early sales, in [an account by a writer](https://www.notboring.co/p/a16z-the-power-brokers) who has advised the firm and discloses it.

${D("How a deal gets decided","**The staff.** At the end of 2025 [the firm employed](https://reports.adviserinfo.sec.gov/reports/ADV/160489/PDF/160489.pdf) 738 people. In 2021 the total had been 311.","**The name.** The firm opened in July 2009 with $300 million. People call it a16z, for the sixteen letters between the a and the z.")}

### How good are the funds?

One is outstanding, and the later ones cannot be judged yet. In 2016 the Wall Street Journal saw investor documents and reported that the first three funds had nearly doubled their money, mostly on paper, and [trailed the best rivals](https://www.pymnts.com/?p=303976). The firm replied that values of unsold companies [cannot be compared](https://a16z.com/when-is-a-mark-not-a-mark-when-its-a-venture-capital-mark/) between firms, and that only cash counts. Time was kind to the third of them. It also held Lyft and Pinterest.

${F('"title": "The firm\'s own figures"')}

The two funds of 2012 had paid out $7 billion and still held a little less than that.

${D("What an outsider can check")}

### How large must the winners be now?

Very large. To give investors three times their money, a fund of $300 million needs one good company. The dial shows what $15 billion needs.

${F('"module": "marc-andreessen-fund"')}

In 2015 a rival said that the first four funds would need companies worth $240 billion to $480 billion, which sounded absurd. By the firm's count those companies were later worth $853 billion. What the four funds paid out together is not public.

It may be happening again. On 16 December 2026 Databricks was [valued at $236 billion](https://thenextweb.com/news/databricks-valuation-236bn-4bn-tpg-revenue-8bn). The firm had led its first round at a value of $44 million. SpaceX listed in June 2026, and on 30 September the firm [reported 121.8 million shares](https://www.billionaires.africa/2026/12/21/tech-billionaire-marc-andreessens-firm-has-92-of-its-stock-portfolio-in-spacex/) worth $18.4 billion, about 1% of the company. That is more than the whole raise of January, and it hangs on one share price.

${F('"title": "Money raised, by year of announcement"')}

${D("How the stake grew by 47 million","The firm first backed SpaceX in 2023, by Fortune's account, at a value of [$137 billion](https://fortune.com/2026/06/12/founders-fund-andreessen-horowitz-valor-and-the-biggest-vc-winners-from-spacexs-ipo/), when nobody would have called it young. In its first eight weeks on the exchange it closed as high as $211 and as low as $108.","**The raises of 2026,** more than in any year before: [$15 billion](https://a16z.com/why-did-we-raise-15b/) in January, $2.2 billion for crypto in May, [$1.1 billion](https://a16z.com/the-machine-age-fund/) for AI hardware in August, and [$1.75 billion more](https://a16z.com/expanding-the-a16z-growth-fund-and-platform/) for its growth fund three days later.")}

### What happened to the 42 that listed?

Most lost money, and four in five trailed the index. The firm's [portfolio page](https://a16z.com/portfolio/) marks the companies that listed. All 42 on US exchanges were bought at the close of their first day and held until Christmas 2026, or until they were sold or removed. The firm had first put money in more than six years earlier, at the median.

${F('"title": "42 companies, bought at the first close"')}

The average gained 51%, and the index over the same days 106%. Take Facebook out and the average gain is 7%.

A famous backer changed little. The [primer](/research/venture-primer) measured 549 venture-backed listings over three years, and one in five beat the index. Of this firm's 16 among them three did, again about one in five. The typical loss was smaller, 12% against 56%, but 16 companies are too few to build on.

${D("The best and the worst of the 42","**Coinbase.** The firm's first shares cost [$1 each](https://www.cnbc.com/2021/04/14/coinbase-who-gets-rich.html) in 2013. Its whole stake was worth about $9.7 billion at the first close. By the firm's figures its funds have distributed $7 billion of Coinbase before fees. A distribution can be cash or shares, and whoever kept the shares has shared the fall.")}

${D("The wins and the losses, deal by deal")}

### Does adding to a winner pay in listed shares?

It made no clear difference. The note on [Jesse Livermore](/research/jesse-livermore) ran the rule on breakouts in US shares: a position built in steps came out level with a single smaller purchase of the same risk.

### Were his forecasts right?

One of six was. The rule: made in public before 2022, with a date, in his own words, about something a published figure can check. Six were found, and there are surely more. Most came without a deadline, so for those "wrong so far" is the hardest mark possible. Four of them to try:

${F('"title": "What happened next?"')}

The one that was right is the essay on software, measured by the shares of his own list. One was a near miss, three are wrong so far, and one is open. An investor may do well with such a score, if the right one is the one with the money behind it. The essay ended by saying that his was.

${D("The six with dates and sources","**The fifth,** that the news business would grow [ten to a hundred times](https://a16z.com/the-future-of-the-news-business-a-monumental-twitter-stream-all-in-one-place/) in twenty years, runs until 2034. US newspapers had about 46,000 people in their newsrooms when he wrote it and 31,000 six years later.")}

### What rides on crypto and AI?

A great deal, and the two are moving in opposite directions. In crypto the firm has announced five funds since 2018, [$9.8 billion](https://techcrunch.com/2026/05/05/as-crypto-cools-a16zcrypto-raises-a-2-2b-fund/) in all. After the two small early ones bitcoin beat the Nasdaq-100. After the three large later ones both coins trailed it. Five dates prove no rule.

${F('"title": "What the coins did after each crypto fund was announced"')}

In AI the firm bought OpenAI shares in 2023 at a value of [$27 billion to $29 billion](https://techcrunch.com/2023/04/28/openai-funding-valuation-chatgpt/). In March 2026 the company raised money at [$852 billion](https://siliconangle.com/2026/03/31/openai-just-closed-record-breaking-122b-funding-round-brings-value-852b/).

The case against: most of the values are set by the latest buyer of a few shares, the holdings would fall together, and the largest sums came after prices had already risen a long way.

> [!more] More on the two bets: timing, paper values and a warning from Databricks
> **Crypto.** By the firm's figures the first fund had paid out 5.4 times its money in cash. The third and fourth were far larger and came in June 2021 and May 2022. The later funds have had less time, which is why the figure sets the coins beside the index. The dates fit a pattern in the primer: venture funds begun in the crowded years around 2000 did worst.
>
> The firm valued the fund of 2022 at 1.8 times its money in September 2025, when bitcoin stood at $114,000. On 24 December 2026 it stood at $49,000. No newer value of the fund is public.
>
> **AI.** The firm backed xAI, Cursor and the French company Mistral as well, and Databricks sells into the same demand. The head of Databricks himself told the Wall Street Journal in December that he would be surprised if next year were "just up and to the right" for AI.

### Which court cases touch the firm?

One is open, one is settled, and how a third went on was not found. A shareholder suit over the Coinbase listing goes on in Delaware, without a ruling on the merits. In California a judge let claims over the crypto project Lido go forward in 2024. Meta's directors and officers, Andreessen among them, settled a privacy case for $190 million, paid by insurers. The defendants denied all allegations.

${D("The two crypto-era lawsuits")}

### What else can be counted in a log?

The lead of the best few trades, first of all. It shows whether exits on winners deserve more study than entries.

${D("Five things to measure","**A longer version of the listing count** in the first half: four in five of this firm's companies have trailed the index since their first close.")}

${D("Seven questions asked of every name")}

${D("Sources, methods and limits","**Added on 27 December 2026:** the interview of 30 March 2026 with Harry Stebbings (20VC), read in an automatic transcript, and further passages of the 2016 interview, read in its published transcript.")}

A profile near to this one, beside those named above, is [Chamath Palihapitiya](/research/chamath-palihapitiya). How the series grades its evidence is in the [method note](/research/investor-styles-method).

This is a study of how one person invests. It is not advice to buy or sell anything.
`;
[...figs,...folds].forEach(x=>{if(!used.has(x))throw Error("unused: "+x.slice(0,120))});
fs.writeFileSync(P,fm+body);
