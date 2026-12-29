#!/usr/bin/env bash
# Canlı siteye dışarıdan erişim teşhisi. Hiçbir şeyi değiştirmez.
# Sonuçlar hem günlüğe hem iş akışı notlarına (annotation) yazılır.
D=${1:-alikyazici.com}
note() { local t=$1; local b; b=$(cat); echo "=== $t"; echo "$b"; b=${b//'%'/'%25'}; b=${b//$'\n'/'%0A'}; echo "::notice title=$t::$b"; }

{ curl -s -m 20 "https://rdap.verisign.com/com/v1/domain/$D" | jq -r '(.events[]? | "\(.eventAction): \(.eventDate)"), "durum: \(.status|join(", "))", "ns: \([.nameservers[].ldhName]|join(", "))"'; } | note "Alan adi kaydi"

# Güvenlik filtreli çözücüler: 0.0.0.0, NXDOMAIN ya da farklı adres dönerse alan adı listede demektir.
{ for r in 8.8.8.8:Google 1.1.1.1:Cloudflare 1.1.1.2:Cloudflare-zararli 1.1.1.3:Cloudflare-aile 9.9.9.9:Quad9 208.67.222.222:OpenDNS 208.67.222.123:OpenDNS-aile 94.140.14.14:AdGuard 185.228.168.9:CleanBrowsing 76.76.2.2:ControlD 8.26.56.26:Comodo 77.88.8.88:Yandex-guvenli 86.54.11.1:DNS4EU; do
    ip=${r%%:*}; for h in "$D" "www.$D"; do
      st=$(dig +time=4 +tries=2 @"$ip" "$h" A | sed -n 's/.*status: \([A-Z]*\).*/\1/p')
      a=$(dig +short +time=4 +tries=2 @"$ip" "$h" A | sort | tr '\n' ' ')
      echo "${r#*:} $h ${st:-YANIT-YOK} $a"
    done; done; } | note "DNS cozuculer"

{ for ns in $(dig +short NS "$D"); do for t in A AAAA CAA; do echo "$ns $t: $(dig +norecurse +time=4 @"$ns" "$D" $t | awk '/status:/{print $6} !/^;/ && NF>4{printf "%s ", $NF}' | tr '\n' ' ')"; done; done
  echo "DS: $(dig +short DS "$D")"; echo "DNSKEY: $(dig +short DNSKEY "$D" | wc -l)"
  echo "HTTPS kaydi: $(dig +short TYPE65 "$D")"; } | note "Yetkili sunucular"

{ for h in "$D" "www.$D"; do for ip in 185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153; do
    for v in --tlsv1.2 --tlsv1.3; do echo "$h $ip $v $(curl -s -m 15 $v --resolve "$h:443:$ip" -o /dev/null -w '%{http_code} dogrulama=%{ssl_verify_result}' "https://$h/" || echo " HATA $?")"; done; done; done
  for h in "$D" "www.$D"; do echo "$h zincir:"; echo | openssl s_client -connect "$h:443" -servername "$h" -verify_return_error 2>&1 | grep -E '^ *[0-9] s:|^ *i:|Verify return|verify error'
    echo | openssl s_client -connect "$h:443" -servername "$h" 2>/dev/null | openssl x509 -noout -dates -ext subjectAltName | tr '\n' ' '; echo; done
  for ip in 2606:50c0:8000::153 2606:50c0:8001::153; do echo "IPv6 $ip $(curl -6 -s -m 10 --resolve "$D:443:[$ip]" -o /dev/null -w '%{http_code}' "https://$D/" || echo " (calistiricida IPv6 yok olabilir)")"; done; } | note "TLS"

{ for ua in 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' \
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot' 'OAI-SearchBot/1.0; +https://openai.com/searchbot' 'GPTBot/1.2' 'ClaudeBot/1.0'; do
    for p in / /robots.txt /sitemap-index.xml /sitemap-0.xml; do for v in --http1.1 --http2; do
      echo "${ua:0:12}|${ua##*compatible; } $p $v $(curl -s -m 30 $v -A "$ua" -o /dev/null -w '%{http_code} %{size_download}b %{time_total}s %{content_type}' "https://$D$p")"; done; done; done | sed 's/; +https[^ ]*//'; } | note "User-agent ve protokol"

{ for u in "http://$D/" "http://www.$D/" "https://www.$D/" "https://$D/"; do echo "$u -> $(curl -s -L -m 20 -o /dev/null -w '%{num_redirects} yonlendirme, %{http_code} %{url_effective}' "$u")"; done
  curl -sI -m 20 "https://$D/" | tr -d '\r' | grep -iE '^(HTTP|server|content-type|content-length|strict|x-robots|cache|vary|alt-svc)'
  echo "br/gzip: $(curl -s -m 20 -H 'Accept-Encoding: br, gzip' -D - -o /dev/null "https://$D/" | tr -d '\r' | grep -i content-encoding)"
  echo "HEAD: $(curl -s -I -m 20 -o /dev/null -w '%{http_code}' "https://$D/")"
  echo "Range: $(curl -s -m 20 -r 0-99 -o /dev/null -w '%{http_code}' "https://$D/")"; } | note "Yonlendirme ve basliklar"
