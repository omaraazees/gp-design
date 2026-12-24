import {h3,frame} from '../lib.js'
export default async root=>{root.append(
 h3('Dashboard, built only from system components'),frame('/kitchen-sink/dashboard.html',1440,900,'Dashboard from the system'),
 h3('The shipped dashboard, for comparison'),frame('/card/ScreenDashboard',1440,900,'Live dashboard'),
 h3('The same system dashboard on a phone (390px)'),frame('/kitchen-sink/dashboard.html',390,900,'Dashboard at 390px',true))}
