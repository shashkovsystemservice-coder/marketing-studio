// Synthetic demonstration only. No external research or verified market facts.
import {sample,definitions,evaluate} from './engine.mjs';
export const context={id:'DEMO-INDUSTRIAL',status:'synthetic',scope:'annual-industrial',currency:'USD',note:'Comparison and market-entry examples are separate scenarios; common company identity is a proposed demo assumption, not a verified integration.'};
export function observations(data=sample){
 return Object.entries(data).flatMap(([company,offer])=>['price','response','visits'].map(key=>({id:'E-'+company+'-'+key,company,key,value:offer[key],unit:{price:'USD/year',response:'hours',visits:'visits/year'}[key],scope:offer.scope,source:'engine.mjs / synthetic sample or user-edited scenario',status:offer[key]==null?'missing':'synthetic',domain:key==='response'?4:3})));
}
export const knowledgeGaps=[
 {id:'G01',domain:1,question:'What is the actual demand and buying criteria?',status:'unknown',tasks:['Q05','Q08','Q19']},
 {id:'G02',domain:2,question:'What delivery capacity and unit economics are available?',status:'unknown',tasks:['Q04','Q19','Q21']},
 {id:'G03',domain:5,question:'Which real buyers and projects are confirmed?',status:'unknown',tasks:['Q01','Q15']},
 {id:'G04',domain:6,question:'Does response time influence buyer choice?',status:'unknown',tasks:['Q06','Q17','Q24']}
];
export function comparisonKnowledge(data=sample){
 return evaluate(data).map(f=>({...f,evidenceIds:f.deps.filter(p=>!p.endsWith('.scope')).map(p=>'E-'+p.replace('.','-')),task:'Q06',statusOfSource:'synthetic',approval:'not-approved'}));
}
export const routes=[
 {task:'Q06',input:'E-*',output:'C01–C03',implementation:'engine.mjs',boundary:'comparison only; buyer value unverified'},
 {task:'Q24',input:'changed observation',output:'affected finding IDs',implementation:'engine.mjs',boundary:'bounded dependencies only'},
 {task:'Q19/Q20/Q21/Q22/Q23',input:'separate synthetic market-entry scenario',output:'strategy, plan, budget, control example',implementation:'examples/integrated-flow.html',boundary:'no shared runtime state or proven handoff'}
];
