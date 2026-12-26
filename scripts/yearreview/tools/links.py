import subprocess,concurrent.futures as cf,re,html,hashlib,sys
sys.stdout.reconfigure(encoding='utf-8')
def f(u):
    p='pages/'+hashlib.md5(u.encode()).hexdigest()[:10]
    r=subprocess.run(['curl','-sL','--compressed','--max-time','20','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64)','-w','%{http_code}','-o',p,u],capture_output=True,text=True)
    return r.stdout,u[8:110]
with cf.ThreadPoolExecutor(10) as ex:
    for r in ex.map(f,[l.strip() for l in open(sys.argv[1]) if l.strip()]): print(*r)
