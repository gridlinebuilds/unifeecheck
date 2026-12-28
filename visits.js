// The visit counter is GoatCounter (https://www.goatcounter.com): free, no cookies.
// It stays off until COUNTER holds the site code chosen at sign-up, and it only runs on the public address.
const COUNTER='',PUBLIC=location.hostname=='gridlinebuilds.github.io';
let planCounted=false;
if(COUNTER&&PUBLIC){const t=document.createElement('script');t.async=true;t.dataset.goatcounter=`https://${COUNTER}.goatcounter.com/count`;
 t.src='https://gc.zgo.at/count.v5.js';t.crossOrigin='anonymous';t.integrity='sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';document.head.append(t)}
// One count when someone adds their first university. It says nothing about which one, or about any answer.
function countPlan(){if(planCounted)return;planCounted=true;window.goatcounter?.count?.({path:'plan-made',title:'First university added',event:true})}
