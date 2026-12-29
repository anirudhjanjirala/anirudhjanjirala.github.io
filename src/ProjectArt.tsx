import { memo } from "react";
import { PhoneCall, Users, ReceiptText } from "lucide-react";

function Market() {
  const prices = [573,517,548,509,559,531,580,559,506,533,468,407,338,379,304,280,210,187,148,98,122,73,112,81,47,100,125,84,105,42];
  return (
    <svg viewBox="0 0 800 620" className="art market" aria-hidden="true">
      <defs>
        <pattern id="ledger" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" stroke="#353026" strokeOpacity=".15" fill="none"/>
        </pattern>
      </defs>
      <circle cx="400" cy="310" r="301" fill="url(#ledger)"/>
      <path d="M32 573H660M132 42H765" stroke="currentColor" strokeDasharray="3 7" opacity=".45"/>
      {prices.slice(1).map((price,i) => {
        const start = prices[i], high = Math.min(start,price), low = Math.max(start,price);
        return <g key={i} transform={`translate(${40 + 25.5*i} 0)`}>
          <g className="candle" style={{animationDelay: -(i * .37)+"s"}}>
            <path d={`M0 ${high-13}V${low+13}`} stroke="currentColor" strokeWidth="2"/>
            <rect x="-7" y={high} width="14" height={low-high} rx="1.5" stroke="currentColor" strokeWidth="2" fill={price<start?"currentColor":"var(--paper)"}/>
          </g>
        </g>
      })}
    </svg>
  );
}

function Voice() {
  return <svg viewBox="0 0 800 620" className="art voice" aria-hidden="true">
    <g fill="none" stroke="currentColor">
      {Array.from({length:24},(_,i)=>{
        const t=i/23;
        const y=310+(t-.5)*50;
        return <path key={i} className="voice-line" opacity={.36+t*.58} strokeWidth="1.8"
          style={{animationDelay:-t*2.6+"s"}}
          d={`M4 ${y} C105 ${y} 94 ${75+t*480} 183 ${214+t*166} S268 ${520-t*570} 400 310 S551 ${570-t*510} 631 ${320-t*99} S698 ${620-t*530} 796 ${620-y}`}/>;
      })}
    </g>
  </svg>;
}

function Network() {
  return <svg viewBox="0 0 800 620" className="art network" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M115 320V106Q115 68 153 68H490Q540 68 540 118V234M280 389V500Q280 570 330 570H690Q751 570 751 489V327Q751 280 704 280H584" strokeOpacity=".48"/>
      <path className="route" d="M115 320V106Q115 68 153 68H490Q540 68 540 118V234M280 389V500Q280 570 330 570H690Q751 570 751 489V327Q751 280 704 280H584" strokeWidth="5" strokeLinecap="round" strokeDasharray="25 140"/>
    </g>
    {([[200,55,PhoneCall],[540,59,Users],[564,570,ReceiptText]] as const).map(([x,y,Icon],i)=>
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className="node" style={{animationDelay:-i*1.3+"s"}}>
          <rect x="-33" y="-33" width="66" height="66" rx="19" fill="var(--paper)" stroke="currentColor" strokeWidth="2"/>
          <Icon x="-17" y="-17" width="34" height="34" strokeWidth={1.7}/>
        </g>
      </g>)}
  </svg>;
}

export const ProjectArt = memo(function ProjectArt({index}:{index:number}) {
  return <div className="artwork" aria-hidden="true">
    {index === 0 ? <Market/> : index === 1 ? <Voice/> : <Network/>}
  </div>;
});

export const Signal = memo(function Signal() {
  return <svg className="signal" viewBox="0 0 600 200" aria-hidden="true" fill="none" stroke="currentColor">
    {Array.from({length:27},(_,i)=><path key={i} strokeWidth="1.25" opacity={.38+i/48}/>)}
  </svg>;
});
