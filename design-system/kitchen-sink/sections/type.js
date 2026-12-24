import {el,grid,h3,cell} from '../lib.js'
export default async(root,t)=>{
 root.append(el('p',{className:'ks-label'},'Gilroy loaded: '+['400','500','600','700'].map(w=>w+' '+([...document.fonts].some(f=>/Gilroy/.test(f.family)&&f.weight===w&&f.status==='loaded')?'yes':'NO')).join(', ')))
 for(const g of t.type.groups){const G=grid();root.append(h3(g.name),G)
  for(const s of g.styles){const p=el('div',{className:s.name},s.sample||'Digital Marketing Coordinator');const c=cell('',p);c.classList.add('ks-wide');G.append(c);const k=getComputedStyle(p);c.firstChild.textContent=`${s.name} - ${k.fontFamily.split(',')[0]} ${k.fontSize}/${k.lineHeight} ${k.fontWeight}`}}
 root.append(h3('Wrapping'),grid(cell('page-title',el('div',{className:'page-title'},'Tell us about your most recent job and the results you are proud of in that role')),cell('landing-title',el('div',{className:'landing-title'},'Pick a resume template recruiters can read in ten seconds')),cell('lead',el('div',{className:'lead'},'Start with your most recent position and work backwards. Add only the roles from the last ten years that support the job you want next, and keep each one to three or four results.'))))
 root.append(h3('Numbers in a column'),grid(cell('small',...['$0.60','$11.10','$111.95'].map(n=>el('div',{className:'small',style:'text-align:right'},n)))))
}
