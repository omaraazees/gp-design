import {el,grid,cell,h3,part} from '../lib.js'
/* Every node is lifted from the component's own preview; only text, value and state attributes change. */
const set=(n,s,t)=>{const e=s?n.querySelector(s):n;const x=[...e.childNodes].find(c=>c.nodeType===3&&c.data.trim());x?x.data=t:e.append(t);return n}
export default async root=>{
 const P=part,row=(...k)=>el('div',{className:'ks-row'},...k),pad=c=>(c.style.background='var(--bg-secondary)',c)
 const btn=async(i,t,dis)=>{const b=await P('Button','.fef-btn',i);if(t)set(b,null,t);if(dis)b.disabled=true;return b}
 const field=async(i,f)=>{const d=el('div',{},await P('InputField','.fef-field',i));if(i===3)d.append(await P('InputField','.fef-field__error'));f?.(d);d.querySelectorAll('[id]').forEach(e=>e.id+='-'+Math.random().toString(36).slice(2,6));d.querySelector('label').htmlFor=d.querySelector('input').id;d.style.paddingTop='var(--spacing-lg)';return d}
 root.append(h3('Actions'),grid(
  pad(cell('Button - enabled beside disabled',row(await btn(0),await btn(0,null,1)))),
  pad(cell('Button - longest real label (German)',row(await btn(0,'Weiter: Berufserfahrung und Praktika ')))),
  pad(cell('AI button - enabled beside disabled',row(await btn(3),await btn(3,null,1)))),
  pad(cell('Outline - enabled beside disabled',row(await btn(2),await btn(2,null,1)))),
  pad(cell('Back beside Next',row(await btn(1),await btn(0)))),
  pad(cell('Badge',row(...await Promise.all(['Most popular','Saved','Trial ends today','Upload failed'].map(async(t,i)=>set(await P('Badge','.fef-badge',i),null,t))))))))
 const lng=d=>{d.querySelector('input').value='Siti Nurhaliza Kusumawardhani Prawiranegara-Hadiningrat'}
 root.append(h3('Fields'),grid(
  pad(cell('InputField - empty',await field(1))),pad(cell('InputField - valid, long value under the check',await field(2,lng))),
  pad(cell('InputField - error, long value under the icon',await field(3,lng))),
  pad(cell('InputField - disabled',await field(1,d=>{d.querySelector('input').disabled=true;d.querySelector('input').value='Santoso'}))),
  pad(cell('InputField - longest label (German)',await field(1,d=>set(d,'label','Staatsangehörigkeit und Aufenthaltsstatus (erforderlich)')))),
  pad(cell('Field beside a button',row(await field(1),await btn(0)))),
  pad(cell('Select',await P('Select','.fef'))),
  pad(cell('Checkbox',row(...await Promise.all([0,1].map(i=>P('Checkbox','.fef-check',i))),await P('Checkbox','.fef-check').then(c=>(c.querySelector('input').disabled=true,c))))),
  pad(cell('Toggle - last one disabled',row(...await Promise.all([0,1].map(i=>P('Toggle','.fef-toggle',i))),await P('Toggle','.fef-toggle').then(c=>(c.querySelector('input').disabled=true,c)))))))
 const ban=async(k,t,m)=>{const b=await P('Banner','.fef-banner');b.className='fef-banner fef-banner--'+k;b.querySelector('.fef-banner__title').textContent=t;b.querySelector('.fef-banner__msg').textContent=m;return b}
 const modal=await P('Modal','.fef-modal');modal.querySelector('h2').textContent='Delete "Digital Marketing Coordinator - Quantum Dynamics, Los Angeles"?';modal.querySelector('p').textContent='This resume and its cover letter are removed for good. You cannot undo this.';set(modal,'.fef-btn','Delete resume')
 root.append(h3('Feedback'),grid(
  cell('Banner - info',await ban('info','Your trial ends tomorrow','Cancel any time before 08:00 on 18 December.')),cell('Banner - success',await ban('success','Resume downloaded','Check your Downloads folder.')),
  cell('Banner - warning',await ban('warning','Two sections are still empty','Recruiters expect at least one education entry.')),cell('Banner - error',await ban('error','We could not read this file','Upload a PDF or DOCX smaller than 10 MB, or start from a blank resume.')),
  cell('Modal - long title',modal),cell('Tooltip',await P('Tooltip','.fef-tooltip'))))
}
