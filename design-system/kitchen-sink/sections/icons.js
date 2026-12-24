import {el,grid,cell} from '../lib.js'
export default async root=>{const I=await fetch('/api/icons.json').then(r=>r.json())
 root.append(el('p',{className:'ks-label'},I.length+' icons, native size'),el('div',{className:'ks-strip'},...I.map(n=>el('div',{title:n,style:'padding:var(--spacing-md);box-sizing:border-box;background:var(--bg-quaternary);border:1px solid var(--bg-primary)'},el('img',{src:'/design-system/icons/'+n,alt:n,style:'max-width:100%'}),el('span',{className:'ks-label'},n.replace('.svg',''))))))}
