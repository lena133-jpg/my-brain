#!/usr/bin/env python3
"""Renders the nine markdown documents into one readable page (no external converter)."""
import re, html, os, glob
H=os.path.dirname(os.path.abspath(__file__))
def inline(t):
    t=html.escape(t,quote=False)
    t=re.sub(r'`([^`]+)`',r'<code>\1</code>',t); t=re.sub(r'\*\*([^*]+)\*\*',r'<b>\1</b>',t); return t
BADGE={"VERIFIED WORKING":"vw","IMPLEMENTED, UNTESTED":"iu","PARTIALLY IMPLEMENTED":"pi","DOCUMENTED ONLY":"do","MISSING":"mi","UNVERIFIED":"do"}
def cell(t):
    s=t.strip()
    if s in ("VW","IU","PI","DO","MI"): return f'<span class="b {s.lower()}">{s}</span>'
    for k,v in BADGE.items():
        if s.startswith(k): return f'<span class="b {v}">{k.title() if k!="IMPLEMENTED, UNTESTED" else "Implemented, untested"}</span>'+inline(s[len(k):])
    return inline(s)
def md(text):
    out=[];L=text.split("\n");i=0
    while i<len(L):
        l=L[i]
        if l.startswith("|") and i+1<len(L) and re.match(r'^\|[-| ]+\|$',L[i+1]):
            head=[c for c in l.strip().strip("|").split("|")];i+=2;rows=[]
            while i<len(L) and L[i].startswith("|"): rows.append(L[i].strip().strip("|").split("|"));i+=1
            out.append('<div class="tw"><table><thead><tr>'+"".join(f"<th>{inline(c.strip())}</th>" for c in head)+"</tr></thead><tbody>"+"".join("<tr>"+"".join(f"<td>{cell(c)}</td>" for c in r)+"</tr>" for r in rows)+"</tbody></table></div>");continue
        if l.startswith("- ") or re.match(r'^\d+\. ',l):
            tag="ul" if l.startswith("- ") else "ol";items=[]
            while i<len(L) and (L[i].startswith("- ") or re.match(r'^\d+\. ',L[i])): items.append(re.sub(r'^(- |\d+\. )','',L[i]));i+=1
            out.append(f"<{tag}>"+"".join(f"<li>{inline(x)}</li>" for x in items)+f"</{tag}>");continue
        m=re.match(r'^(#{1,4}) (.*)',l)
        if m:
            n=len(m.group(1));t=m.group(2)
            if n==2 and "—" in t and len(t)<80: out.append(f'<h2 class="agent" id="{re.sub("[^a-z]","",t.split(" ")[0].lower())}">{inline(t)}</h2>')
            else: out.append(f"<h{n}>{inline(t)}</h{n}>")
        elif l.startswith("> "): out.append(f'<p class="q">{inline(l[2:])}</p>')
        elif l.strip()=="---": out.append("<hr>")
        elif l.strip():
            mm=re.match(r'^\*\*(L\d [^:]+): ([A-Z, ]+)\*\*$',l)
            if mm: out.append(f'<p class="lay"><b>{inline(mm.group(1))}</b> <span class="b {BADGE.get(mm.group(2),"do")}">{mm.group(2).capitalize()}</span></p>')
            else: out.append(f"<p>{inline(l)}</p>")
        i+=1
    return "\n".join(out)
files=sorted(glob.glob(os.path.join(H,"[1-9]-*.md")))
TAB=["Master report","Agent cards","Seven-layer matrix","Skills and knowledge","Tools","Shared infrastructure","Traceability","Roadmap","Stage One"]
secs="".join(f'<section class="doc" id="d{i+1}" hidden>{md(open(f).read())}</section>' for i,f in enumerate(files))
nav="".join(f'<a href="#d{i+1}" data-t="d{i+1}">{i+1}. {t}</a>' for i,t in enumerate(TAB))
page=f'''<title>Workforce readiness audit</title>
<meta name="claude:search" content="Read-only readiness audit of the eighteen planned agents of My Brain, House of Her, dated 19 December 2026: nine documents in tabs covering a master report, one audit card per agent across seven layers, a coverage matrix, skills, tools, shared infrastructure, capability traceability, a roadmap and the Stage One assessment.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600;700&display=swap">
<style>
/* Layout: a sticky row of nine document tabs over one reading column; tables scroll inside their own frame. The house's single light look. */
:root{{--esp:#1B1210;--cocoa:#3A2620;--mocha:#6B4A3A;--taupe:#B9A596;--ivory:#FAF6F1;--cream:#F1E9E0;--blush:#F4D6D9;--rose:#E3A4AE;--burg:#6E1E2B;--brass:#B8935A;--hair:rgba(27,18,16,.14);--ok:#2F6B4F;--warn:#8A5A12;--fd:"Archivo","Helvetica Neue",Arial,sans-serif;--fb:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;color-scheme:light}}
*{{box-sizing:border-box}}
body{{background:var(--ivory);color:var(--esp);font-family:var(--fb);font-size:15.5px;line-height:1.55}}
body::before{{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--esp)}}
header{{background:var(--esp);color:var(--ivory);padding-block:30px 22px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
header div{{max-width:1080px;margin:0 auto}}
header span{{font-family:var(--fd);font-stretch:118%;font-weight:600;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--brass)}}
header h1{{font-family:var(--fd);font-stretch:62%;font-weight:800;text-transform:uppercase;font-size:clamp(38px,7vw,76px);line-height:.9;margin:10px 0 12px}}
header h1 em{{font-style:normal;color:var(--blush)}}
header p{{margin:0;color:var(--taupe);max-width:70ch}}
nav{{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:var(--ivory);border-bottom:1px solid var(--esp);padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
nav div{{max-width:1080px;margin:0 auto;display:flex;gap:4px;overflow-x:auto;padding:10px 0}}
nav a{{flex:none;text-decoration:none;color:var(--mocha);font-weight:600;font-size:13px;padding:8px 13px;border-radius:999px;white-space:nowrap}}
nav a[aria-current="page"]{{background:var(--esp);color:var(--ivory)}}
nav a:focus-visible{{outline:2px solid var(--burg);outline-offset:2px}}
main{{max-width:1080px;margin:0 auto;padding-block:26px 90px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
.doc>*{{max-width:78ch}}.doc>.tw,.doc>h1,.doc>h2{{max-width:none}}
h1,h2,h3{{font-family:var(--fd);font-stretch:62%;font-weight:800;text-transform:uppercase;line-height:1;text-wrap:balance}}
.doc h1{{font-size:clamp(30px,4.6vw,48px);margin:8px 0 16px}}
.doc h2{{font-size:27px;margin:38px 0 12px;border-top:2px solid var(--esp);padding-top:14px}}
.doc h2.agent{{font-size:clamp(30px,4.4vw,44px);color:var(--burg);margin-top:54px;scroll-margin-top:70px}}
.doc h3{{font-size:19px;margin:26px 0 8px;color:var(--cocoa)}}
p{{margin:0 0 10px}}p.q{{color:var(--mocha);font-size:13.5px;margin:0 0 4px}}p.lay{{margin:16px 0 4px}}
ul,ol{{margin:0 0 12px;padding-left:20px;display:grid;gap:5px}}
code{{font-family:ui-monospace,Menlo,monospace;font-size:.88em;background:var(--cream);padding:1px 5px;border-radius:4px;overflow-wrap:anywhere}}
hr{{border:0;border-top:1px solid var(--hair);margin:30px 0}}
.tw{{overflow-x:auto;margin:6px 0 18px;border:1px solid var(--hair);border-radius:12px}}
table{{border-collapse:collapse;width:100%;font-size:14px}}
th{{text-align:left;font-family:var(--fd);font-stretch:118%;font-weight:600;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mocha);background:var(--cream);padding:10px 12px;white-space:nowrap}}
td{{padding:10px 12px;border-top:1px solid var(--hair);vertical-align:top;min-width:9ch}}
.b{{display:inline-block;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;white-space:nowrap;border:1px solid transparent;margin-right:4px}}
.b.vw{{background:var(--ok);color:#fff}}.b.iu{{border-color:var(--ok);color:var(--ok)}}.b.pi{{background:var(--blush);color:var(--esp)}}.b.do{{border-color:var(--taupe);color:var(--mocha)}}.b.mi{{background:var(--burg);color:#fff}}
.jump{{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px;max-width:none}}
.jump a{{text-decoration:none;color:var(--esp);border:1px solid var(--esp);border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600}}
</style>
<header><div><span>My Brain · House of Her · 19 December 2026 · read-only audit</span><h1>Are the eighteen <em>ready?</em></h1><p>Nine documents. Nothing was built or changed to write them. The short answer is on the first tab.</p></div></header>
<nav aria-label="Documents"><div>{nav}</div></nav>
<main>{secs}</main>
<script>
(function(){{var docs=[].slice.call(document.querySelectorAll('.doc')),tabs=[].slice.call(document.querySelectorAll('nav a'));
var c=document.getElementById('d2'),names=[].slice.call(c.querySelectorAll('h2.agent'));
if(names.length){{var j=document.createElement('div');j.className='jump';names.forEach(function(h){{var a=document.createElement('a');a.href='#d2';a.textContent=h.textContent.split(' ')[0];a.addEventListener('click',function(e){{e.preventDefault();show('d2');h.scrollIntoView();}});j.appendChild(a);}});c.insertBefore(j,c.children[1]);}}
function show(id){{docs.forEach(function(d){{d.hidden=d.id!==id}});tabs.forEach(function(t){{if(t.dataset.t===id)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')}});}}
function route(){{var h=(location.hash||'#d1').slice(1);if(!document.getElementById(h))h='d1';show(h);window.scrollTo(0,0);}}
window.addEventListener('hashchange',route);route();}})();
</script>
'''
open(os.path.join(H,"audit-page.html"),"w").write(page);print(len(page))
