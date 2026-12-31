const providers=new Set(['AWS','Azure','GCP']);
export const headers=['date','provider','service','resource','cost','currency','utilization'];
const str=(v,k)=>{if(typeof v!=='string'||!v.trim()||v.length>300)throw Error('Invalid '+k);return v.trim()};
export function csv(text){
 const rows=[];let row=[],value='',quoted=false,closed=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){value+='"';i++}else if(c==='"'){quoted=false;closed=true}else value+=c}
 else if(c==='"'&&!value&&!closed){quoted=true}else if(c===','||c==='\n'||c==='\r'){row.push(value);value='';closed=false;if(c!==','){if(c==='\r'&&text[i+1]==='\n')i++;if(row.some(Boolean))rows.push(row);row=[]}}else{if(closed||c==='"')throw Error('Malformed CSV');value+=c}}
 if(quoted)throw Error('Unclosed quote');row.push(value);if(row.some(Boolean))rows.push(row);
 const h=rows.shift()?.map(x=>x.replace(/^\uFEFF/,'').trim());if(!h||new Set(h).size!==h.length||!headers.slice(0,6).every(k=>h.includes(k)))throw Error('Required CSV headers: '+headers.slice(0,6).join(', '));
 return rows.map(r=>{if(r.length!==h.length)throw Error('CSV column count mismatch');return Object.fromEntries(h.map((k,i)=>[k,r[i]]))});
}
export function normalize(input){
 if(!Array.isArray(input)||input.length>50000)throw Error('Expected array, maximum 50,000 rows');
 const rows=input.map(r=>{const date=str(r.date,'date'),provider=str(r.provider,'provider'),currency=str(r.currency,'currency').toUpperCase();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||!providers.has(provider)||!/^[A-Z]{3}$/.test(currency))throw Error('Invalid date, provider or currency');
 if(!['number','string'].includes(typeof r.cost)||String(r.cost).trim()===''||!Number.isFinite(Number(r.cost))||Math.abs(Number(r.cost))>1e9)throw Error('Invalid cost');
 let utilization=null;if(r.utilization!==undefined&&r.utilization!==null&&r.utilization!==''){utilization=Number(r.utilization);if(!Number.isFinite(utilization)||utilization<0||utilization>100)throw Error('Invalid utilization')}
 return {date,provider,service:str(r.service,'service'),resource:str(r.resource,'resource'),cost:Number(r.cost),currency,utilization}});
 if(new Set(rows.map(r=>r.currency)).size>1)throw Error('One currency per import; convert externally first');return rows;
}
export function parse(text){return normalize(text.trim().startsWith('[')?JSON.parse(text):csv(text))}
export function analyze(rows,budget=0){
 const months=new Map(),byProvider=new Map(),byService=new Map(),resources=new Map();
 for(const r of rows){const month=r.date.slice(0,7);months.set(month,(months.get(month)||0)+r.cost);byProvider.set(r.provider,(byProvider.get(r.provider)||0)+r.cost);byService.set(r.service,(byService.get(r.service)||0)+r.cost);const key=JSON.stringify([r.provider,r.resource]);const a=resources.get(key)||{provider:r.provider,resource:r.resource,cost:0,measurements:[],count:0};a.cost+=r.cost;a.count++;if(r.utilization!==null)a.measurements.push(r.utilization);resources.set(key,a)}
 const series=[...months].sort(([a],[b])=>a.localeCompare(b)).map(([label,value])=>({label,value}));
 const latest=series.at(-1),history=series.slice(-3);const forecast=history.length>=2?history.reduce((s,r)=>s+r.value,0)/history.length:null;
 const opportunities=[...resources.values()].filter(r=>r.measurements.length===r.count&&r.measurements.every(x=>x<10)&&r.cost>0).map(r=>({provider:r.provider,resource:r.resource,cost:r.cost,utilization:r.measurements.reduce((a,b)=>a+b,0)/r.count,action:'Review low utilization; validate workload requirements before resizing or stopping.'})).sort((a,b)=>b.cost-a.cost);
 return {total:rows.reduce((s,r)=>s+r.cost,0),currency:rows[0]?.currency??null,latest:latest??null,forecast,budget,budgetDelta:latest&&budget>0?latest.value-budget:null,series,providers:[...byProvider].map(([label,value])=>({label,value})),services:[...byService].map(([label,value])=>({label,value})).sort((a,b)=>b.value-a.value),opportunities};
}
