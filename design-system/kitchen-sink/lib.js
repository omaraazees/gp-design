export const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n==='style'?e.style.cssText=v:n==='html'?e.innerHTML=v:n in e&&n!=='list'?e[n]=v:e.setAttribute(n,v);e.append(...k);return e}
export const cell=(label,...k)=>el('div',{className:'ks-cell'},el('span',{className:'ks-label'},label),...k)
export const grid=(...k)=>el('div',{className:'ks-grid'},...k)
export const h3=t=>el('h3',{className:'ks'},t)
export const parse=c=>{const m=c.match(/[\d.]+/g)?.map(Number)||[0,0,0,0];return{r:m[0],g:m[1],b:m[2],a:m[3]??1}}
export const over=(f,b)=>({r:f.r*f.a+b.r*(1-f.a),g:f.g*f.a+b.g*(1-f.a),b:f.b*f.a+b.b*(1-f.a),a:1})
const lum=c=>{const f=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
export const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
export const hex=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')
/* Effective background: stacks translucent fills. null when an image or gradient sits behind the text. */
export const bgOf=e=>{const s=[];for(let n=e;n;n=n.parentElement){const c=n.ownerDocument.defaultView.getComputedStyle(n);if(c.backgroundImage!=='none')return null;const p=parse(c.backgroundColor);if(p.a>0)s.push(p);if(p.a===1)break}return s.reverse().reduce((b,f)=>over(f,b),{r:255,g:255,b:255,a:1})}
export const textContrast=e=>{const b=bgOf(e);if(!b)return null;const c=e.ownerDocument.defaultView.getComputedStyle(e);const px=parseFloat(c.fontSize),large=px>=24||(px>=18.66&&+c.fontWeight>=700);const f=over(parse(c.color),b);return{ratio:ratio(f,b),need:large?3:4.5,fg:hex(f),bg:hex(b),px}}
const docs={}
export const card=n=>docs[n]??=fetch('/card/'+n).then(r=>r.text()).then(t=>new DOMParser().parseFromString(t,'text/html'))
/* A live node taken from the component's own preview, never retyped. */
export const part=async(n,sel,i=0)=>document.importNode((await card(n)).querySelectorAll(sel)[i],true)
/* A preview keeps its real layout width and is scaled down to fit the cell, so nothing is cut off.
   fixed: hold the width even when the content overflows it (used to show a break). */
export const frame=(src,w,h,title,fixed)=>{
 const f=el('iframe',{src,title,className:'ks-frame',loading:'lazy'}),note=el('a',{className:'ks-label',href:src,target:'_blank'}),box=el('div',{className:'ks-fit'},f),wrap=el('div',{},box,note)
 let last=0,H=h
 const place=W=>{const a=wrap.clientWidth,s=Math.min(1,a/W);f.style.width=W+'px';f.style.height=H+'px';f.style.transform=s<1?`scale(${s})`:'none';box.style.width=W*s+'px';box.style.height=Math.ceil(H*s)+'px';note.textContent=`${Math.round(W)}px wide`+(s<1?`, shown at ${Math.round(s*100)}%`:'')+' - open full size'}
 const fit=()=>{const a=wrap.clientWidth;if(!a)return;last=a;let W=w||a;const d=f.contentDocument
  if(!d?.body?.children.length)return place(W)
  f.style.width=W+'px';f.style.height='0';const c=Math.max(d.documentElement.scrollWidth,d.body.scrollWidth)
  if(!fixed&&c>W){W=c;f.style.width=W+'px'}
  H=Math.max(d.documentElement.scrollHeight,d.body.scrollHeight);place(W)}
 f.addEventListener('load',()=>{fit();f.contentDocument.fonts?.ready.then(fit);setTimeout(fit,900)})
 new ResizeObserver(()=>{if(wrap.clientWidth!==last)fit()}).observe(wrap)
 return wrap}
