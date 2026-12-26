import re,html,sys
sys.stdout.reconfigure(encoding='utf-8')
s=open('web/public/studies/year-2026/index.html',encoding='utf-8').read()
s=re.sub(r'<(script|style)[^>]*>.*?</\1>',' ',s,flags=re.S)
s=re.sub(r'<details class="nums".*?</details>','',s,flags=re.S)
s=re.sub(r'</(p|h1|h2|h3|h4|li|summary|figcaption|section|a)>','\n',s)
s=html.unescape(re.sub(r'<[^>]+>',' ',s))
print('\n'.join(x for x in (re.sub(r'\s+',' ',l).strip() for l in s.split('\n')) if x))
