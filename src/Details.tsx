import {useEffect,useState} from "react";

export function Details({active}:{active:number}){
  const [tilt,setTilt]=useState(false);
  const [denied,setDenied]=useState(false);
  const [night,setNight]=useState(false);
  async function enable(){
    if(tilt){setTilt(false);return}
    try{
      const sensor=window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<string>};
      if(!sensor || (sensor.requestPermission && await sensor.requestPermission()!=="granted"))throw Error();
      setTilt(true);
    }catch{setDenied(true)}
  }
  useEffect(()=>{
    const hero=document.querySelector<HTMLElement>(".hero")!;
    const logo=document.querySelector<HTMLElement>(".logo")!;
    const pointer=document.querySelector<HTMLElement>(".guide")!;
    const contact=document.querySelector<HTMLElement>(".contact")!;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const root=document.querySelector<HTMLElement>("main")!;
    const clamp=(v:number)=>Math.max(-1,Math.min(1,v));
    const depth=(x:number,y:number)=>{
      hero.style.setProperty("--mx",String(clamp(x)));
      hero.style.setProperty("--my",String(clamp(y)));
    };
    function move(e:PointerEvent){
      if(reduced.matches)return;
      const x=e.clientX/innerWidth*2-1,y=e.clientY/innerHeight*2-1;
      if(active===0 && !tilt && e.pointerType==="touch" && e.isPrimary)depth(x,y);
      if(active===0 && e.pointerType==="mouse")depth(x,y);
      const el=e.target as HTMLElement;
      if(e.pointerType!=="mouse" || el.closest(".studio,.lab,.study-backdrop")){hide();return}
      pointer.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
      const action=el.closest(".device-btn")?"Play":el.closest(".contact a[href^='mailto']")?"Email":el.closest("a,button")?"link":"";
      pointer.dataset.mode=action;
      pointer.textContent=action==="link"?"":action;
      pointer.hidden=false;
    }
    function hide(){pointer.hidden=true}
    function end(e:PointerEvent){if(e.pointerType==="touch"&&!tilt)depth(0,0)}
    let base:number|undefined;
    function orient(e:DeviceOrientationEvent){
      if(reduced.matches||e.gamma===null||e.beta===null)return;
      base??=e.beta;
      depth(e.gamma/25,(e.beta-base)/25);
    }
    let prev=scrollY, time=performance.now(),timer=0;
    function kinetic(){
      hide();
      const now=performance.now();
      const amount=Math.min(1,Math.abs(scrollY-prev)/Math.max(16,now-time)/3);
      prev=scrollY; time=now;
      if(reduced.matches || active>3)return;
      root.style.setProperty("--speed",String(amount));
      clearTimeout(timer);
      timer=window.setTimeout(()=>root.style.setProperty("--speed","0"),95);
    }
    function secret(e:MouseEvent){
      if(active===0 && scrollY<3 && !e.ctrlKey && !e.metaKey)setNight(v=>!v);
    }
    function write(e:MouseEvent){
      if(reduced.matches || !(e.target as Element).closest("a[href^='mailto']"))return;
      contact.querySelector(".letter")?.animate([
        {transform:"translateY(0)"},{transform:"translateY(-54px) rotate(-4deg)",offset:.4},
        {transform:"translateY(48px)",offset:.74},{transform:"translateY(0)"}
      ],{duration:1000,easing:"ease-in-out"});
    }
    let sensorTimer=0;
    if(tilt&&active===0){
      window.addEventListener("deviceorientation",orient);
      sensorTimer=window.setTimeout(()=>{
        if(base===undefined){setTilt(false);setDenied(true)}
      },2500);
    }
    document.addEventListener("pointermove",move);
    document.addEventListener("pointerup",end);
    document.addEventListener("pointercancel",end);
    document.addEventListener("pointerdown",hide);
    document.documentElement.addEventListener("pointerleave",hide);
    window.addEventListener("scroll",kinetic,{passive:true});
    logo.addEventListener("click",secret);
    contact.addEventListener("click",write);
    return ()=>{
      clearTimeout(timer);
      root.style.removeProperty("--speed");
      hide();depth(0,0);
      window.removeEventListener("deviceorientation",orient);
      window.removeEventListener("scroll",kinetic);
      document.removeEventListener("pointermove",move);
      document.removeEventListener("pointerup",end);
      document.removeEventListener("pointercancel",end);
      clearTimeout(sensorTimer);
      document.removeEventListener("pointerdown",hide);
      document.documentElement.removeEventListener("pointerleave",hide);
      logo.removeEventListener("click",secret);
      contact.removeEventListener("click",write);
    };
  },[active,tilt]);
  return <>
    <span className="guide" hidden aria-hidden="true"/>
    <span hidden data-sky={night?"night":"day"} data-signing={active===4?"yes":"no"}/>
    {active===0 && "DeviceOrientationEvent" in window && <button className="tilt-switch" aria-pressed={tilt} disabled={denied} onClick={enable}>{denied?"Tilt unavailable":tilt?"Tilt on":"Enable tilt"}</button>}
  </>;
}

export function Signature(){
  return <svg className="ink-name" aria-hidden="true" viewBox="0 0 242 84" fill="none" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
    <path pathLength="1" d="M6 67Q36 18 56 9Q58 7 54 20L39 66M11 48Q42 37 72 37L60 57Q99 13 79 51Q74 63 98 40Q85 66 108 43L116 32Q110 43 128 34Q113 62 132 49L146 33Q130 60 151 47Q165 26 174 38Q153 30 151 51Q153 62 178 31Q201 -3 186 19L166 54Q181 49 205 18Q216 3 210 20L186 54Q214 25 207 44Q200 62 234 33M102 26l2 -2"/>
    <path pathLength="1" d="M44 72Q101 58 222 60Q184 62 147 69"/>
  </svg>;
}
