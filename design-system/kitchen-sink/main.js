import {el} from './lib.js'
const S=['color','type','shape','motion','icons','states','components','together']
const T={color:'Color, by job',type:'Type',shape:'Shape',motion:'Motion',icons:'Icons',states:'States that break',components:'Every component',together:'Together'}
const tokens=await fetch('/design-system/tokens.json').then(r=>r.json())
await Promise.all(['400','500','600','700'].map(w=>document.fonts.load(w+' 16px Gilroy')))
const only=new URLSearchParams(location.search).get('only')
for(const s of S){nav.append(el('a',{href:only?'?#'+s:'#'+s},T[s]));if(only&&only!==s)continue
 const sec=el('section',{id:s},el('h2',{className:'ks'},T[s]));main.append(sec)
 await(await import(`./sections/${s}.js`)).default(sec,tokens)}
document.body.dataset.ready='1'
