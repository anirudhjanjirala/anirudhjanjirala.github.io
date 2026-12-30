import { waveHeight } from "./portraitTransition";

const mix = (a:number,b:number,p:number) => a+(b-a)*p;
function ease(t:number,a:number,b:number) {
  const p=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return p*p*(3-2*p);
}

// Match the real SVG and browser bounds, including letterboxing on small screens.
export function createServiceTransition(scene:HTMLElement) {
  const overlay=scene.querySelector<SVGSVGElement>(".service-ink")!;
  const wave=scene.querySelector<SVGSVGElement>(".studio .mark")!;
  const browser=scene.querySelector<HTMLElement>(".studio .previewWindow")!;
  const curve=scene.querySelector<SVGPolylineElement>(".studio .wheat polyline")!;
  const bars=Array.from(overlay.querySelectorAll("line"));
  const path=overlay.querySelector("path")!;
  function draw(from:number,to:number,t:number) {
    const changing=t>0 && t<1;
    scene.classList.toggle("reading",changing);
    if(!changing)return;
    const bounds=scene.getBoundingClientRect();
    const app=browser.getBoundingClientRect();
    const matrix=wave.getScreenCTM()!;
    const chart=curve.getScreenCTM()!;
    const v=from===5 && to===7 ? t*2 : t;
    const audio=from===5 && v<=1;
    const p=audio?v:from===5?v-1:v;
    const opacity=audio?ease(p,0,.12)*(1-ease(p,.66,.94)):ease(p,.06,.32)*(1-ease(p,.8,1));
    overlay.style.opacity=String(opacity);
    const trace=ease(p,.26,.83);
    const points=curve.points;
    const baseline=app.top+app.height/2;
    const bottom=app.bottom;
    const commands:string[]=[];
    bars.forEach((bar,i)=>{
      const u=i/(bars.length-1);
      const offset=u*.21;
      const grow=ease(p,.04+offset,.5+offset);
      const xApp=app.left+(i+.5)*app.width/bars.length;
      const j=u*(points.numberOfItems-1);
      const a=points.getItem(Math.floor(j)), b=points.getItem(Math.ceil(j));
      const point=new DOMPoint(mix(a.x,b.x,j%1),mix(a.y,b.y,j%1)).matrixTransform(chart);
      const x=(audio?mix(matrix.e+(20+i*10)*matrix.a,xApp,grow):mix(xApp,point.x,trace))-bounds.left;
      const center=audio?mix(matrix.f+160*matrix.d,baseline,grow):mix(baseline,point.y,trace);
      const half=audio?mix(waveHeight(i)*matrix.d,app.height/2,grow):app.height/2*(1-ease(p,.12+offset,.52+offset));
      const top=audio?mix(center-half,bottom,ease(p,.52+offset,.76+offset)):center-half;
      bar.setAttribute("x1",String(x));
      bar.setAttribute("x2",String(x));
      bar.setAttribute("y1",String(top-bounds.top));
      bar.setAttribute("y2",String(center+half-bounds.top));
      bar.setAttribute("stroke-width",String(audio?mix(7*matrix.a,app.width/48,grow):mix(app.width/48,0,trace)));
      commands.push((i?"L":"M")+x+" "+(center-bounds.top));
    });
    path.setAttribute("d",commands.join(" "));
    path.style.opacity=audio?"0":String(ease(p,.35,.6));
    scene.style.setProperty("--voice",String(1-ease(v,0,.12)));
    scene.style.setProperty("--browser",String(audio?ease(p,.5,.8):1-ease(p,.12,.44)));
    scene.style.setProperty("--graph",String(audio?0:ease(p,.65,.96)));
  }
  return draw;
}
