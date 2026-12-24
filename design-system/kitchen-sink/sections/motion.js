import {el,grid,h3,cell,frame} from '../lib.js'
export default async root=>{
 const R=getComputedStyle(document.documentElement),v=n=>R.getPropertyValue(n).trim()
 const M=[['Button press','press','ease-out'],['Tooltip enter','tooltip','ease-out'],['Select menu enter','menu','ease-out'],['Modal enter','modal','ease-drawer'],['Any exit','exit','ease-exit'],['Entry open and close','expand','ease-in-out']]
 root.append(grid(...M.map(([l,d,e])=>{const b=el('div',{className:'ks-box',style:'width:var(--spacing-8xl);height:var(--spacing-8xl);border-radius:var(--radius-md)'});return cell(`${l} - ${v('--duration-'+d)} ${e}`,b,el('button',{className:'fef-link',type:'button',onclick:()=>b.animate([{transform:'translateX(0)'},{transform:'translateX(160px)'}],{duration:parseFloat(v('--duration-'+d)),easing:v('--'+e)})},'Play'))})),h3('The system\'s own motion card'),frame('/card/Motion',760,420,'Motion'))
}
