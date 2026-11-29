// MASTER RC5 draft: executable subset of control case 2026-11-21.
// Prepared evidence is fictional. No AI or external research.
export const source="MASTER RC5 / control case 1, 2026-11-21";
export const prepared={object:"Existing B2B industrial equipment company",market:"One country",period:"Last three months versus preceding three months",owner:"Business owner",revenueChange:-20,budgetChange:30,crmVerified:false,segment:"",leadsChange:null,conversionBefore:null,conversionAfter:null,ticketChange:null};
export const wave2={crmVerified:true,segment:"Affected segment",leadsChange:0,conversionBefore:25,conversionAfter:15,ticketChange:0};
export const dependencies={scope:["object","market","period","owner"],decline:["revenueChange","period"],conversion:["crmVerified","segment","leadsChange","conversionBefore","conversionAfter","ticketChange"],advertising:["revenueChange","crmVerified","segment","leadsChange","conversionBefore","conversionAfter","ticketChange","budgetChange"]};
const present=v=>typeof v==="string"&&v.trim().length>0;
const numeric=v=>typeof v==="number"&&Number.isFinite(v);
export function evaluateDecline(d){
 const missing=dependencies.scope.filter(k=>!present(d[k]));
 const validConversion=[d.conversionBefore,d.conversionAfter].every(v=>numeric(v)&&v>=0&&v<=100);
 const crm=d.crmVerified===true&&present(d.segment)&&validConversion&&numeric(d.leadsChange)&&numeric(d.ticketChange);
 const localized=crm&&d.leadsChange===0&&d.ticketChange===0&&d.conversionAfter<d.conversionBefore;
 const decline=numeric(d.revenueChange)&&d.revenueChange<0;
 return {source,scope:{status:missing.length?"missing":"provided",missing},decline:{status:decline?"reported":"not established",value:d.revenueChange},conversion:{status:crm?"provided evidence":"missing",delta:crm?d.conversionAfter-d.conversionBefore:null,localized},advertising:{status:"hypothesis",evidencePass:false,ownerApproval:false,proposedChange:d.budgetChange},cause:{status:"unknown"},next:missing.length?["00 — Clarify task passport"]:localized?["07 — Buying roles","10 — Alternatives","14 — Proof points","15 — Offer and terms","20 — Measurement and feedback"]:["03 — Product and outcome","04 — Reference market","05–08 — Demand and buying context","14 — Obtain primary sales and funnel evidence","20 — Measurement and feedback"],limitations:["No causal conclusion from conversion change alone.","Prepared data are illustrative; user-entered evidence is not independently verified.","Budget approval is not implemented in this diagnostic subset."]};
}
export function affected(previous,next){return Object.entries(dependencies).filter(([id,keys])=>keys.some(k=>!Object.is(previous[k],next[k]))).map(([id])=>id);}
