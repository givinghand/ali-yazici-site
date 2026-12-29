#!/usr/bin/env bash
# Alan adı itibarı, geçmişi ve üçüncü taraf okuma servisleri (yalnız okur).
D=alikyazici.com
note() { local t=$1; local b; b=$(cat); echo "=== $t"; echo "$b"; b=${b//'%'/'%25'}; b=${b//$'\n'/'%0A'}; echo "::notice title=$t::$b"; }
{ for z in dbl.spamhaus.org multi.surbl.org multi.uribl.com; do echo "$z: $(dig +short +time=5 "$D.$z" | tr '\n' ' ')(bos = listede degil) | kontrol test kaydi: $(dig +short +time=5 "test.$z" | tr '\n' ' ')"; done
  echo "URLhaus: $(curl -s -m 30 https://urlhaus.abuse.ch/downloads/hostfile/ | grep -c "$D") eslesme"
  echo "Google Safe Browsing: $(curl -s -m 30 "https://transparencyreport.google.com/transparencyreport/api/v3/safebrowsing/status?site=$D" | tr -d '\n' | tail -c 200)"; } | note "Kara listeler"
{ echo "Wayback: $(curl -s -m 60 "https://web.archive.org/cdx/search/cdx?url=$D&matchType=domain&limit=5&fl=timestamp,original,statuscode" | tr '\n' ';')"
  idx=$(curl -s -m 30 https://index.commoncrawl.org/collinfo.json | jq -r '.[0].id')
  echo "CommonCrawl $idx: $(curl -s -m 60 "https://index.commoncrawl.org/$idx-index?url=$D/*&output=json&limit=3" | head -c 300)"; } | note "Gecmis ve acik dizinler"
{ for u in "https://$D/" "https://example.com/"; do
    echo "jina $u -> $(curl -s -m 60 -o /tmp/j -w '%{http_code}' "https://r.jina.ai/$u") $(head -c 200 /tmp/j | tr '\n' ' ')"
    echo "W3C $u -> $(curl -s -m 60 -A 'erisim-testi' "https://validator.w3.org/nu/?out=json&doc=$u" | jq -r '[.messages[]?|select(.type=="non-document-error").message]|if length==0 then "okudu" else join("; ") end')"
    echo "PageSpeed(Google) $u -> $(curl -s -m 120 "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=$u" | jq -r '.error.message // ("okudu " + .lighthouseResult.finalDisplayedUrl)' | head -c 160)"; done; } | note "Baska okuma servisleri"
