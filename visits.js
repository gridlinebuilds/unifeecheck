// The visit counter is GoatCounter (https://www.goatcounter.com): free, no cookies.
// COUNTER is the account name at GoatCounter. It only runs on the public address, so copies and tests are not counted.
const COUNTER='unifeecheck',PUBLIC=location.hostname=='gridlinebuilds.github.io';
let planCounted=false;
if(COUNTER&&PUBLIC){const t=document.createElement('script');t.async=true;t.dataset.goatcounter=`https://${COUNTER}.goatcounter.com/count`;
 t.src='https://gc.zgo.at/count.v5.js';t.crossOrigin='anonymous';t.integrity='sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';document.head.append(t)}
// One count when someone adds their first university. It says nothing about which one, or about any answer.
function countPlan(){if(planCounted)return;planCounted=true;window.goatcounter?.count?.({path:'plan-made',title:'First university added',event:true})}
