#!/usr/bin/env python3
"""Injects src/doccenter.js into the 6 school portals (idempotent) and exposes the OSDOC helpers it needs.
Run from the repo root:  python3 tools/inject_doccenter.py"""
import re,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTALS=['school-admin','school-owner','teacher','accountant','student','parent']
SRC=open(os.path.join(R,'src','doccenter.js'),encoding='utf8').read().strip()
BEGIN='/* ===== DOCCENTER:BEGIN'; END='/* ===== DOCCENTER:END ===== */'
MARK='/* ---------- boot ---------- */'
for p in PORTALS:
    f=os.path.join(R,'portal-%s.html'%p); h=open(f,encoding='utf8').read()
    # 1) OSDOC: let the transcript use "released terms only" on demand and share its helpers
    if 'window.OSDOCAPI' not in h:
        a="OSKIT.allow('odtr','odfs','odprint','odpick');"
        assert h.count(a)==1,p
        h=h.replace(a,a+"\nwindow.OSDOCAPI={CSS,header,sigBlock,wrap,infoBlock,transcriptHtml,statementHtml,preview,brand};")
    if 'OWN||!!window.__odRel' not in h:
        a='const T=terms(s,OWN),'; assert h.count(a)==1,p
        h=h.replace(a,'const T=terms(s,OWN||!!window.__odRel),')
    if 'lab.code' not in h:
        a="function header(title,sub){const s=S(),b=brand(),"; assert h.count(a)==1,p
        h=h.replace(a,"function header(title,sub,lab){lab=lab||{};const s=S(),b=brand(),")
        a="s.code?'School code: '+esc(s.code):'','Reg. no: '+esc(s.reg_no||b.regno||'not set')"; assert h.count(a)==1,p
        h=h.replace(a,"s.code?esc(lab.code||'School code')+': '+esc(s.code):'',esc(lab.reg||'Reg. no')+': '+esc(s.reg_no||b.regno||'not set')")
    # 2) the module
    if BEGIN in h:
        i=h.index(BEGIN); j=h.index(END)+len(END); h=h[:i]+SRC+h[j:]
    else:
        assert h.count(MARK)==1,p
        h=h.replace(MARK,SRC+'\n'+MARK)
    open(f,'w',encoding='utf8').write(h); print('ok',p)
