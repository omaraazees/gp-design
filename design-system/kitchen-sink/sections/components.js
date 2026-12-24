import {el,grid,cell,h3,frame} from '../lib.js'
export default async root=>{const C=await fetch('/api/cards.json').then(r=>r.json()),g={}
 C.forEach(c=>(g[c.group]??=[]).push(c));root.append(el('p',{className:'ks-label'},`${C.length} component cards, each one its own preview.html`))
 for(const[k,v]of Object.entries(g))root.append(h3(`${k} (${v.length})`),grid(...v.map(c=>{const d=cell(c.name+' - '+c.subtitle,frame('/card/'+c.name,c.width,c.height,c.name));if(!c.width||c.width>560)d.classList.add('ks-wide');return d})))}
