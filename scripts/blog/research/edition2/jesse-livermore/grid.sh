# Every version of the ladder test, one line each → results.json. bash grid.sh <dir with d1/, yh.json, gspc.json>
JL=$1; H=$(dirname "$0"); echo "[" > $H/results.json; first=1
while read -r name opts; do node --max-old-space-size=700 $H/pyramid.js $JL/d1 --yahoo $JL/yh.json --market $JL/gspc.json --json $JL/tmp.json $opts >/dev/null 2>&1; [ $first = 1 ] || echo "," >> $H/results.json; first=0; [ "$name" = base ] && cp $JL/tmp.json $JL/base.json
 node -e 'const o=JSON.parse(require("fs").readFileSync(process.argv[1])).out;o.version=process.argv[2];process.stdout.write(JSON.stringify(o))' $JL/tmp.json $name >> $H/results.json; done <<'L'
base
trail2atr --trail 1
trail5atr --trail 2.5
under50day --exit ma50
rungs0.25R --step 0.25
rungs1R --step 1
stop1atr --ratr 1 --trail 3
stop3atr --ratr 3 --trail 1
range120 --range 120
L
echo "]" >> $H/results.json
