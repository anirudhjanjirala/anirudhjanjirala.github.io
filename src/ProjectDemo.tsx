import {useEffect, useRef, useState} from "react";
import {X, RotateCcw} from "lucide-react";

const prices=[100,104,102,108,115,112,107,119,116,124,121,129,122,118,124,135,130,139,137,146];
function Trade(){
  const [tick,move]=useState(7);
  const [shares,hold]=useState(0);
  const [cash,balance]=useState(1000);
  const [log,report]=useState("Try buying a share, then advance the market.");
  const price=prices[tick];
  function trade(q:number){
    hold(shares+q);
    balance(cash-price*q-1);
    report((q>0?"Bought":"Sold")+" one share at ₹"+price+" · ₹1 fee");
  }
  return <>
    <div className="demo-row"><strong>DEMO / ₹{price}</strong><span>Net ₹{cash+shares*price-1000}</span></div>
    <svg viewBox="0 0 360 115" aria-label="Simulated price history" role="img">
      {[20,55,90].map(y=><path key={y} d={`M0 ${y}H360`} stroke="#ffffff24"/>)}
      <polyline fill="none" stroke="#7de4bd" strokeWidth="3" points={prices.slice(0,tick+1).map((v,i)=>[6+348*i/tick,105-2*(v-100)].join(",")).join(" ")}/>
      <circle cx="354" cy={105-2*(price-100)} r="5" fill="#7de4bd"/>
    </svg>
    <div className="demo-row"><span>Cash ₹{cash}</span><span>{shares} shares</span></div>
    <p role="status">{log}</p>
    <div className="demo-row"><button disabled={cash<price+1} onClick={()=>trade(1)}>Buy</button>
      <button disabled={!shares} onClick={()=>trade(-1)}>Sell</button>
      <button disabled={tick===prices.length-1} onClick={()=>{move(tick+1);report("Market advanced one day.")}}>Next day →</button></div>
  </>;
}

const languages=[
  ["English","Which time works for you?","Sample appointment confirmed"],
  ["తెలుగు","మీకు ఏ సమయం అనుకూలంగా ఉంటుంది?","నమూనా అపాయింట్‌మెంట్ ఖరారైంది"],
  ["हिन्दी","आपको कौन सा समय ठीक लगेगा?","नमूना अपॉइंटमेंट की पुष्टि हुई"],
  ["தமிழ்","எந்த நேரம் உங்களுக்கு வசதியாக இருக்கும்?","மாதிரி சந்திப்பு உறுதி செய்யப்பட்டது"]
];
function Call(){
  const [language,select]=useState(0);
  const [slot,book]=useState("");
  return <>
    <small>Appointment simulator · Text only</small>
    <div className="demo-row">{languages.map(([name],i)=><button key={name} aria-pressed={language===i} onClick={()=>select(i)}>{name}</button>)}</div>
    <p lang={["en","te","hi","ta"][language]} role="status">{languages[language][slot?2:1]} {slot}</p>
    <div className="demo-row">{slot?<button onClick={()=>book("")}>Change time</button>:["10 AM","2 PM","4 PM"].map(time=><button key={time} onClick={()=>book(time)}>{time}</button>)}</div>
    <small>Switch languages at any step</small>
  </>;
}

function Leads(){
  const [leads,update]=useState([0,1,2]);
  const stages=["New","Contacted","Won"];
  return <>
    <div className="demo-row"><strong>Lead pipeline</strong><span>{leads.filter(n=>n===2).length} / 3 won</span></div>
    {["Cedar Studio","Orbit Coffee","Kite Works"].map((name,i)=><label className="demo-row" key={name}>
      {name}<select value={leads[i]} onChange={e=>update(leads.map((n,k)=>i===k?Number(e.target.value):n))}>
      {stages.map((stage,j)=><option key={stage} value={j}>{stage}</option>)}</select>
    </label>)}
    <p role="status">Won revenue · ₹{leads.reduce((sum,n,i)=>sum+(n===2?[24000,16000,8500][i]:0),0).toLocaleString("en-IN")}</p>
  </>;
}

export function ProjectDemo({index,close}:{index:number;close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  const [pass,reset]=useState(0);
  useEffect(()=>{
    const modal=ref.current!;
    const opener=document.activeElement;
    modal.showModal();
    return ()=>{modal.close();if(opener instanceof HTMLElement)opener.focus({preventScroll:true})};
  },[]);
  return <dialog ref={ref} className="lab" aria-labelledby="lab-name" onCancel={close}
    onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div>
      <div className="demo-row"><small>Interactive demo · Sample data</small><button aria-label="Close demo" onClick={close}><X size={18}/></button></div>
      <h3 id="lab-name">{["Agam","Sravani","SETU"][index]}<em>.</em></h3>
      <section key={pass}>{index===0?<Trade/>:index===1?<Call/>:<Leads/>}</section>
      <button className="restart" onClick={()=>reset(pass+1)}><RotateCcw size={14}/> Reset demo</button>
    </div>
  </dialog>;
}
