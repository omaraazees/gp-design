import {el,grid,h3,textContrast,parse,ratio,hex,over} from '../lib.js'
const px=v=>{const p=el('i',{style:`color:var(--${v})`});document.body.append(p);const c=parse(getComputedStyle(p).color);p.remove();return c}
export default async(root,t)=>{
 const C=t.color.tokens,has=n=>C.some(c=>c.name===n)
 const surf=['bg-primary','bg-secondary','dashboard-bg'].filter(has)
 const say={'text-primary':'Please enter your contact info','text-secondary':'This information will be placed at the top of your resume','text-placeholder':'budi.santoso@telkom.co.id','text-error-primary':'This field is required','field-error-text':'This field is required','text-brand-primary':'Add one more employment','meta-text':'Updated 07 December 2026, 08:00','field-label':'FIRST NAME (REQUIRED)'}
 const roles=C.filter(c=>/^(text-|field-(text|placeholder|label$|error-text)|link-|meta-text|card-title|auth-title|modal-(title|text)|picker-title|empty-text|wordmark)/.test(c.name)&&c.name!=='text-white')
 const pair=(fg,bg,txt,use)=>{const p=el('span',{style:`color:var(--${fg});font:var(--text-lead)`},txt);const n=el('span',{className:'ks-label'});const d=el('div',{className:'ks-cell',title:use||''},n,p);d.style.background=`var(--${bg})`;requestAnimationFrame(()=>{const c=textContrast(p);n.textContent=`${fg} on ${bg} - ${c.ratio.toFixed(2)}:1 `;if(c.ratio<c.need)n.append(el('b',{className:'ks-fail'},'below 4.5'));d.dataset.pair=`${fg}|${bg}|${c.ratio.toFixed(2)}`});return d}
 root.append(h3('Text roles on the surfaces they sit on'))
 root.append(grid(...roles.flatMap(r=>surf.map(b=>pair(r.name,b,say[r.name]||'Digital Marketing Coordinator',r.usage)))))
 root.append(h3('Text on fills'),grid(...[
  ['button-primary-fg','button-primary-bg','Next: Experience'],['button-primary-fg','button-primary-bg_hover','Next: Experience'],['button-disabled-fg','button-disabled-bg','Next: Experience'],['ai-button-disabled-fg','ai-button-disabled-bg','Improve with AI'],
  ['text-brand-primary','bg-brand-subtle','Most popular'],['text-success-primary','bg-success-subtle','Resume saved'],['text-warning-primary','bg-warning-subtle','Trial ends today'],['text-error-primary','bg-error-subtle','Upload failed'],
  ['text-white','upgrade-to','Upgrade to Pro'],['text-white','dreamresume-accent','Create my CV'],['text-white','cvelevator-accent','Upload your CV'],['text-white','cvelevator-cta','Use this template'],['text-white','elegantcv-primary','Create my CV'],['text-white','elegantcv-accent','Improve with AI'],['text-white','checkout-popular','MOST POPULAR'],['text-white','badge-popular','Most Popular'],['text-white','badge-recommended','Recommended'],['cvlite-pro-fg','cvlite-pro-bg','Pro']
 ].filter(p=>has(p[0])&&has(p[1])).map(p=>pair(...p))))
 const nest=(a,...r)=>el('div',{style:`background:var(--${a});padding:var(--spacing-5xl)`},el('span',{className:'ks-label'},a),...(r.length?[nest(...r)]:[]))
 root.append(h3('Surfaces, nested'),grid(...[['bg-secondary','bg-primary','bg-tertiary'],['dashboard-bg','bg-primary','bg-secondary'],['bg-primary','bg-quaternary'],['bg-primary','bg-disabled']].map(n=>el('div',{className:'ks-cell'},nest(...n)))))
 const borders=C.filter(c=>/border/.test(c.name))
 root.append(h3('Borders on each surface'),grid(...surf.map(s=>{const d=el('div',{className:'ks-cell',style:`background:var(--${s})`},el('span',{className:'ks-label'},s));borders.forEach(b=>d.append(el('div',{style:`border:1px solid var(--${b.name});border-radius:var(--radius-md);padding:var(--spacing-md);margin-bottom:var(--spacing-md);font:var(--text-small)`},`${b.name} - ${ratio(over(px(b.name),px(s)),px(s)).toFixed(2)}:1`)));return d})))
 const by={};C.forEach(c=>(by[hex(px(c.name))+'/'+px(c.name).a]??=[]).push(c.name))
 root.append(h3('Same value, more than one name'),grid(...Object.entries(by).filter(e=>e[1].length>1).sort((a,b)=>b[1].length-a[1].length).map(([k,n])=>el('div',{className:'ks-cell'},el('div',{style:`height:var(--spacing-7xl);background:var(--${n[0]});border:1px solid var(--border-secondary)`}),el('span',{className:'ks-label'},`${k.split('/')[0]} - ${n.length} names: ${n.join(', ')}`)))))
 const src=await fetch('/design-system/components/bundle.css').then(r=>r.text())+(await Promise.all((await fetch('/api/cards.json').then(r=>r.json())).map(c=>fetch('/card/'+c.name).then(r=>r.text())))).join('')
 root.append(h3('Full list, unused steps marked'),el('div',{className:'ks-strip'},...C.map(c=>el('div',{title:c.usage},el('div',{style:`height:var(--spacing-7xl);background:var(--${c.name})`}),el('span',{className:'ks-label'},c.name+(new RegExp(`var\\(--${c.name}[),]`).test(src)?'':' - unused'))))))
}
