import {textContrast} from './lib.js'
const wait=ms=>new Promise(r=>setTimeout(r,ms))
export async function audit(width){
 const C=await fetch('/api/cards.json').then(r=>r.json()),out=[]
 const f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;height:900px;border:0;opacity:.01;pointer-events:none';document.body.append(f)
 for(const c of C){const w=width||Math.max(c.width||760,320);f.style.width=w+'px'
  await new Promise(r=>{f.onload=r;f.src='/card/'+c.name});const d=f.contentDocument,W=f.contentWindow
  await Promise.race([d.fonts.ready,wait(1500)]);await wait(60)
  const o={name:c.name,group:c.group,w,over:d.documentElement.scrollWidth-w,broken:[...d.images].filter(i=>i.complete&&!i.naturalWidth).length,text:[],hit:[],font:new Set()}
  for(const e of d.querySelectorAll('body *')){const own=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());const b=e.getBoundingClientRect();if(!b.width||!b.height)continue;const k=W.getComputedStyle(e);if(k.visibility==='hidden'||+k.opacity===0)continue
   if(own&&!['STYLE','SCRIPT'].includes(e.tagName)&&b.width>2){const t=textContrast(e);if(t&&t.ratio<t.need)o.text.push([+t.ratio.toFixed(2),t.fg,t.bg,t.px,e.textContent.trim().slice(0,28)]);o.font.add(k.fontFamily.split(',')[0].replace(/["']/g,''))
    if(t&&t.px<11)(o.tiny??=[]).push([t.px,e.textContent.trim().slice(0,20)])}
   if(e.matches('button,a[href],input:not([type=hidden]),select,[role=button]')){const B=W.getComputedStyle(e,'::before');if((b.width<24||b.height<24)&&B.content==='none')o.hit.push([Math.round(b.width),Math.round(b.height),e.tagName,(e.getAttribute('aria-label')||e.textContent).trim().slice(0,24)])
    if(!(e.getAttribute('aria-label')||e.textContent.trim()||e.title||e.labels?.length||e.placeholder||e.querySelector('img[alt]:not([alt=""]),svg title')))(o.noname??=[]).push(e.tagName+'.'+e.className)}}
  o.font=[...o.font];out.push(o)}
 f.remove();return out}
