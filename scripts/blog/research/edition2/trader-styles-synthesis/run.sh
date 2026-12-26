# Everything of this note, in order. bash run.sh <dir of the Livermore data (d1/, yh.json, gspc.json, base.json)> <scratch dir>   (about 5 minutes)
H=$(dirname "$0"); N="node --max-old-space-size=700"
$N $H/hands.js $1 --variants --json $2/main.json > $H/main.txt 2>/dev/null
$N $H/hands.js $1 --pick $($N $H/lot.js $2/main.json) --json $2/drawn.json > /dev/null 2>&1
$N $H/extra.js $2/main.json > $H/extra.txt
( for v in "--ratr 1" "--ratr 3" "--exit trail" "--to 2021-12-31" "--from 2022-01-01" "--cost 0.0005"; do echo "## $v"; $N $H/hands.js $1 $v 2>/dev/null | sed -n '2,12p' | cut -f1-6,17-25; done ) > $H/robust.txt
$N $H/compile.js $2
