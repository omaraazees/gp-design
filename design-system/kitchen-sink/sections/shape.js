import {el,grid,h3,cell} from '../lib.js'
export default async(root,t)=>{
 root.append(h3('Radii'),grid(...t.radius.tokens.map(r=>{const b=el('div',{className:'ks-box',style:`border-radius:var(--${r.name})`});const c=cell('',b);requestAnimationFrame(()=>c.firstChild.textContent=`${r.name} - ${getComputedStyle(b).borderRadius}`);return c})))
 const n=(r,p,k)=>el('div',{style:`border-radius:var(--${r});padding:var(--${p});background:var(--bg-primary);border:1px solid var(--border-secondary)`},k||el('span',{className:'small'},r))
 root.append(h3('Nested as the product nests them'),grid(cell('card radius-lg, field radius-md, padding 24',n('radius-lg','spacing-5xl',n('radius-md','spacing-2xl'))),cell('menu radius-md, option radius-sm, padding 4',n('radius-md','spacing-xs',n('radius-sm','spacing-md'))),cell('card radius-lg, button radius-sm, padding 24',n('radius-lg','spacing-5xl',n('radius-sm','spacing-2xl')))))
 root.append(h3('Shadows'),grid(...t.shadow.tokens.map(s=>{const c=cell(s.name,el('div',{className:'ks-box',style:`box-shadow:var(--${s.name});border:0;background:var(--bg-primary);border-radius:var(--radius-lg)`}));c.style.cssText='background:var(--bg-secondary);padding:var(--spacing-7xl)';return c})))
 root.append(h3('Spacing'),grid(...t.spacing.tokens.map(s=>cell(`${s.name} - ${s.value}`,el('div',{style:`width:var(--${s.name});height:var(--spacing-md);background:var(--bg-brand-solid)`})))))
}
