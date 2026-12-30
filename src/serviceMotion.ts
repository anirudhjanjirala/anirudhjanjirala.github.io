import { gsap } from "gsap";

const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
function ease(t:number,a:number,b:number) {
  const p=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return p*p*(3-2*p);
}

// All coordinates are read once per switch, including the live waveform phase.
export function serviceMotion(scene:HTMLElement) {
  const canvas=scene.querySelector<HTMLCanvasElement>(".service-motion")!;
  const ctx=canvas.getContext("2d");
  const wave=scene.querySelector<SVGSVGElement>(".studio .mark")!;
  const windowEl=scene.querySelector<HTMLElement>(".studio .previewWindow")!;
  const image=windowEl.querySelector("img")!;
  const dots=windowEl.querySelector("span")!;
  const chart=scene.querySelector<SVGSVGElement>(".studio .wheat")!;
  let tween:gsap.core.Tween|undefined;
  function reset() {
    tween?.kill();
    tween=undefined;
    canvas.hidden=true;
    scene.classList.remove("exchanging","holding-wave");
    scene.style.removeProperty("--arrival");
    if(canvas.width) canvas.width=canvas.height=0;
  }
  function start(previous:number,next:number) {
    // Animation paths use voice, browser, chart regardless of page order.
    const motionIds=[7,5,6];
    const from=motionIds[previous-5],to=motionIds[next-5];
    reset();
    if(!ctx || !image.naturalWidth) return;
    const box=scene.getBoundingClientRect();
    const app=windowEl.getBoundingClientRect();
    const screen=image.getBoundingClientRect();
    const controls=dots.getBoundingClientRect();
    const accent=getComputedStyle(scene).getPropertyValue("--accent").trim();
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(box.width*ratio);
    canvas.height=Math.round(box.height*ratio);
    ctx.setTransform(ratio,0,0,ratio,-box.left*ratio,-box.top*ratio);
    const weight=7*(wave.getScreenCTM()?.a ?? 1);
    if (to===5) scene.classList.add("holding-wave");
    const bars=Array.from(wave.querySelectorAll("line"),line=>line.getBoundingClientRect());
    const curves=Array.from(chart.querySelectorAll("polyline"),line=>{
      const matrix=line.getScreenCTM()!;
      return Array.from(line.points,point=>new DOMPoint(point.x,point.y).matrixTransform(matrix));
    });
    const low=Math.min(from,to), high=Math.max(from,to);
    const voice=low===5, forecast=high===7;
    const titleY=controls.top+controls.height/2;
    const radius=Math.max(2,controls.height*.19);
    function dot(x:number,y:number,r:number) {
      ctx!.beginPath();
      ctx!.arc(x,y,r,0,Math.PI*2);
      ctx!.fill();
    }
    function browser(p:number) {
      const width=app.width*p;
      const height=app.height*ease(p,.18,1);
      if(height<1) return;
      ctx!.save();
      ctx!.beginPath();
      ctx!.roundRect(app.left,app.top,width,height,Math.min(12,height/2));
      ctx!.clip();
      ctx!.fillStyle="white";
      ctx!.fillRect(app.left,app.top,width,height);
      ctx!.drawImage(image,screen.left,screen.top,screen.width,screen.height);
      ctx!.strokeStyle="#18222340";
      ctx!.stroke();
      ctx!.restore();
    }
    const state={t:0};
    const paint=()=>{
      const p=from<to?state.t:1-state.t;
      const arrival=to===5 ? 0 : ease(state.t,.73,1);
      scene.style.setProperty("--arrival",String(arrival));
      ctx.clearRect(box.left,box.top,box.width,box.height);
      ctx.globalAlpha=1-arrival;
      ctx.lineCap="round";
      if (!forecast) browser(ease(p,.25,.84));
      else if (!voice) browser(1-ease(p,.06,.49));
      if (voice) {
        // Gather each third of the voice into one browser control. A direct
        // jump to Forecasting instead resolves the bars onto the data series.
        ctx.strokeStyle=accent;
        bars.forEach((bar,i)=>{
          const group=Math.floor(i/13);
          const u=i/(bars.length-1);
          const series=curves[0];
          const target=series[Math.round(u*(series.length-1))];
          const q=ease(p,u*.13,.52+u*.13);
          const endX=forecast?target.x:controls.left+radius+group*(controls.width-2*radius)/2;
          const endY=forecast?target.y:titleY;
          const x=mix(bar.left,endX,q);
          const y=mix(bar.top+bar.height/2,endY,q)+Math.sin(q*Math.PI)*app.height*(group-1)*.19;
          const half=bar.height/2*(1-ease(p,.05,.46+u*.1));
          ctx.lineWidth=mix(weight,2*radius,q);
          ctx.globalAlpha=(1-arrival)*(1-.68*Math.sin(q*Math.PI));
          ctx.beginPath();ctx.moveTo(x,y-half);ctx.lineTo(x,y+half+.01);ctx.stroke();
        });
      }
      ctx.globalAlpha=1-arrival;
      if (forecast) {
        // Extract a grid of samples from the dashboard and interpolate each
        // one to its real chart coordinate before connecting the series.
        curves.forEach((series,k)=>{
          const path=new Path2D();
          ctx.fillStyle=ctx.strokeStyle=k?accent:"#21211e";
          series.forEach((point,i)=>{
            const u=i/(series.length-1);
            const q=ease(p,.11+u*.17,.62+u*.17);
            const x=voice?point.x:mix(screen.left+screen.width*(.17+(i%7)*.125),point.x,q);
            const y=voice?point.y:mix(screen.top+screen.height*(.18+Math.floor(i/7)*.19),point.y,q);
            const r=(voice?ease(p,.52,.66):ease(p,.04,.21))*(1-ease(p,.69,.94));
            dot(x,y,Math.max(0,r*(k?2.1:2.7)));
            if(i===0)path.moveTo(x,y);else if(u<=ease(p,.44+k*.08,.8+k*.08))path.lineTo(x,y);
          });
          ctx.lineWidth=2;
          ctx.setLineDash(k?[5,4]:[]);
          ctx.stroke(path);
          ctx.setLineDash([]);
        });
      }
    };
    scene.classList.add("exchanging");
    canvas.hidden=false;
    paint();
    tween=gsap.to(state,{t:1,duration:forecast ? .96 : .86,ease:"none",onUpdate:paint,onComplete:reset});
  }
  return {start,reset};
}
