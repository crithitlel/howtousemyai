"use client";
import ExternalArrow from "@/app/components/ExternalArrow";
import {useState} from "react";
import {PRICED_TOOLS} from "@/lib/pricing";

type Bill = {amount:string; annual:boolean};
const money = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
export default function CostCalculator(){
  const [bills,setBills]=useState<Record<string,Bill>>({});
  const entries=Object.entries(bills);
  const missing=entries.filter(([,b])=>b.amount==="" || Number(b.amount)<0).length;
  const cents=entries.reduce((sum,[,b])=>sum+Math.max(0,Math.round(Number(b.amount)*100))*(b.annual?1:12),0);
  function toggle(name:string){
    const next={...bills};
    if (name in next) delete next[name];
    else next[name]={amount:"",annual:false};
    setBills(next);
  }
  return <div>
    <div className="v2-calc-grid">
      {PRICED_TOOLS.map(t=><button key={t.name} type="button" aria-pressed={!!bills[t.name]} onClick={()=>toggle(t.name)}
        className={"v2-calc-item v2-panel"+(bills[t.name]?" is-active":"")}>
        <span className="v2-calc-name">{t.name}</span>
        <span className="v2-calc-price">{bills[t.name]?"✓ Added":"+ Add"}</span>
      </button>)}
    </div>
    {entries.length>0 && <ul className="v2-calc-list bills">
      {entries.map(([name,bill])=><li key={name} className="v2-calc-row">
        <strong>{name}</strong>
        <input type="number" aria-label={name+" amount in USD"} min="0" step=".01" placeholder="USD" value={bill.amount}
          onChange={e=>setBills({...bills,[name]:{...bill,amount:e.target.value}})}/>
        <select aria-label={name+" billing period"} value={bill.annual?"year":"month"} onChange={e=>setBills({...bills,[name]:{...bill,annual:e.target.value==="year"}})}>
          <option value="month">Monthly</option><option value="year">Yearly</option>
        </select>
        <a href={PRICED_TOOLS.find(t=>t.name===name)?.pricingUrl} target="_blank" rel="noopener noreferrer">Check pricing <ExternalArrow /></a>
        <button type="button" onClick={()=>toggle(name)} aria-label={"Remove "+name}>Remove</button>
      </li>)}
    </ul>}
    <div className="v2-calc-total v2-panel" aria-live="polite">
      <span className="v2-cell-id">{missing?"SUBTOTAL":"MONTHLY AVERAGE"}</span>
      <div className="v2-calc-totalnum">{money.format(cents/1200)}<em>/mo</em></div>
      <span className="v2-calc-totalsub">{money.format(cents/100)} per year{missing>0 && " · Enter the remaining prices for a complete total."}</span>
    </div>
    <p className="v2-calc-disclaimer">Annual charges are spread over twelve months. Include taxes, extra seats and usage fees in the amounts you enter. Your entries stay on this page.</p>
  </div>
}
