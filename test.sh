#!/bin/bash
# Baut und testet Hefte: ./test.sh heft03f [heft04f ...]   (ohne Angabe: alle)
cd "$(dirname "$0")"
export PW_PATH=${PW_PATH:-/home/emrichschule/Lesefluss2/node_modules/playwright}
export CHROME_PATH=${CHROME_PATH:-/usr/bin/chromium}
python3 build.py "$@" || exit 1
ids=("$@"); [ ${#ids[@]} -eq 0 ] && ids=($(ls src/hefte | sed 's/\.js$//'))
rc=0
for h in "${ids[@]}"; do
  id=$(grep -oP '\bid:\s*"\K[^"]+' src/hefte/$h.js | head -1)
  QUIET=${QUIET:-1} timeout 900 node tests/test_heft.js dist/${id}_interaktiv.html $SHOTS || rc=1
done
exit $rc
