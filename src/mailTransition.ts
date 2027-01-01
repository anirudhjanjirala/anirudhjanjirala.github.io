type Point = [number, number];
const mix = (a:number, b:number, p:number) => a + (b-a)*p;
function progress(t:number, start:number, end:number) {
  const p = Math.min(1, Math.max(0,(t-start)/(end-start)));
  return p*p*(3-2*p);
}

// Use the same vertices as the envelope SVG, in its own viewBox coordinates.
const outline: Point[] = [[20,114],[180,6],[340,114],[340,282],[20,282],[20,114]];
const seams: Point[] = [[20,282],[180,178],[340,282],[340,114],[183,208],[20,114]];

// Settle the live waveform into one stroke, then bend it into the flap.
function voiceFold(ctx:CanvasRenderingContext2D, wave:SVGSVGElement, dest:DOMMatrix, t:number) {
  const m = wave.getScreenCTM();
  if (!m) return;
  const travel = progress(t,.08,.57);
  const bend = progress(t,.23,.59);
  const join = progress(t,.15,.33);
  const bars = wave.querySelectorAll("line");
  const weight = Math.hypot(m.a,m.b);
  ctx.strokeStyle = "#e3421b";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalAlpha = 1-progress(t,.6,.75);
  const crease = new Path2D();
  bars.forEach((bar,i)=>{
    const u = i/(bars.length-1);
    const v = 1-Math.abs(2*u-1);
    const start = new DOMPoint(bar.x1.baseVal.value,160).matrixTransform(m);
    const end = new DOMPoint(20+320*u+3*bend*v,114+94*bend*v).matrixTransform(dest);
    const x = mix(start.x,end.x,travel), y = mix(start.y,end.y,travel);
    if (!i) crease.moveTo(x,y);
    else crease.lineTo(x,y);
    if (join < 1) {
      const half = bar.getBoundingClientRect().height/2 *
        (1-progress(t,.02+.08*v,.19+.13*v));
      ctx.beginPath();
      ctx.moveTo(x,y-half);
      ctx.lineTo(x,y+half);
      ctx.lineWidth = mix(7*weight,2,join);
      ctx.stroke();
    }
  });
  if (!join) return;
  ctx.lineWidth = join * Math.max(2,weight*3);
  ctx.stroke(crease);
  // Extend the two ends around the bottom corners until they meet.
  const edge = progress(t,.425,.66);
  if (!edge) return;
  ctx.transform(dest.a,dest.b,dest.c,dest.d,dest.e,dest.f);
  ctx.lineWidth /= Math.hypot(dest.a,dest.b);
  ctx.beginPath();
  for (const side of [20,340]) {
    ctx.moveTo(side,114);
    ctx.lineTo(side,mix(114,282,Math.min(1,edge*2)));
    if (edge>.5) ctx.lineTo(mix(side,180,edge*2-1),282);
  }
  ctx.stroke();
}

function trace(ctx:CanvasRenderingContext2D, chart:SVGSVGElement, dest:DOMMatrix, t:number) {
  const start = chart.getScreenCTM();
  if (!start) return;
  const arc = Math.min(85,innerHeight*.09);
  chart.querySelectorAll("polyline").forEach((line,k) => {
    const path = k ? seams : outline;
    const points = Array.from(line.points, point => point.matrixTransform(start));
    const accent = k ? "#e3421b" : "#1d1c19";
    // Slightly delayed strokes form a moving trail behind each plotted series.
    for (let layer=6;layer>=0;layer--) {
      ctx.beginPath();
      points.forEach((point,i)=>{
        const u = i/(points.length-1);
        const segment = u*(path.length-1);
        const j = Math.min(path.length-2,Math.floor(segment));
        const end = new DOMPoint(
          mix(path[j][0],path[j+1][0],segment-j),
          mix(path[j][1],path[j+1][1],segment-j)
        ).matrixTransform(dest);
        const p = progress(t,.035+.14*u+.018*layer,.46+.14*u+.018*layer);
        const swing = Math.sin(p*Math.PI);
        const x = mix(point.x,end.x,p) + swing*(k ? 1 : -1)*arc*.33;
        const y = mix(point.y,end.y,p) + swing*arc*(k ? 1 : -1)*(.8+.25*Math.sin(6*u));
        if (!i) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
      });
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = accent;
      ctx.lineWidth = layer ? 1 : Math.max(1.5, 3*start.a);
      ctx.globalAlpha = (1-progress(t,.61,.765))*(layer ? .16*Math.sin(Math.PI*progress(t,.035,.7)) : 1);
      const dash = k ? 1-progress(t,.11,.55) : 0;
      ctx.setLineDash(dash > .01 ? [6*start.a,4*start.a*dash] : []);
      ctx.stroke();
    }
  });
}

// Capture the complete preview once per transition so the frame, toolbar and
// cropped viewport share the same creases and move together in both directions.
function captureWindow(img:HTMLImageElement, r:DOMRect, ratio:number) {
  const sheet=document.createElement("canvas");
  sheet.width=Math.round(r.width*ratio);
  sheet.height=Math.round(r.height*ratio);
  const ctx=sheet.getContext("2d")!;
  ctx.scale(sheet.width/r.width,sheet.height/r.height);
  const caption=img.parentElement!.querySelector("figcaption")!;
  const dots=caption.querySelector("span")!;
  const style=getComputedStyle(caption);
  const box=img.getBoundingClientRect();
  ctx.beginPath();
  ctx.roundRect(.5,.5,r.width-1,r.height-1,12);
  ctx.fillStyle="white";
  ctx.fill();
  ctx.clip();
  ctx.drawImage(img,box.left-r.left,box.top-r.top,box.width,box.height);
  ctx.font=style.fontWeight+" "+style.fontSize+" "+style.fontFamily;
  ctx.textBaseline="middle";
  ctx.fillStyle=style.color;
  const controls=dots.getBoundingClientRect();
  const y=controls.top-r.top+controls.height/2;
  ctx.fillText(dots.textContent||"",controls.left-r.left,y);
  ctx.fillText(caption.lastChild?.textContent?.trim()||"",controls.right-r.left+parseFloat(style.columnGap),y);
  ctx.strokeStyle="#14152233";
  ctx.lineWidth=2;
  ctx.stroke();
  return sheet;
}

function fold(ctx:CanvasRenderingContext2D, sheet:HTMLCanvasElement, r:DOMRect, dest:DOMMatrix, t:number) {
  const p = progress(t,.095,.57);
  const end = new DOMPoint(180,198).matrixTransform(dest);
  const scale = Math.hypot(dest.a,dest.b);
  const w = mix(r.width/2,320*scale,p);
  const h = mix(r.height,168*scale,p);
  const lift = Math.sin(p*Math.PI);
  ctx.translate(mix(r.x+r.width/2,end.x,p),mix(r.y+r.height/2,end.y,p)-lift*Math.min(54,innerHeight*.055));
  ctx.rotate(Math.atan2(dest.b,dest.a)*p - lift*.18);
  ctx.globalAlpha = 1-progress(t,.61,.72);
  ctx.fillStyle = "#fffdf8";
  if(t>.38) ctx.fillRect(-w/2,-h/2,w,h);
  ctx.save();
  ctx.globalAlpha *= 1-progress(t,.4,.48);
  ctx.drawImage(sheet,sheet.width/4,0,sheet.width/2,sheet.height,-w/2,-h/2,w,h);
  ctx.restore();
  // Each side pivots about the edge of the middle panel. Once it passes
  // 90 degrees the back of the sheet becomes the vermilion envelope.
  for (const side of [-1,1]) {
    const delay = side===1 ? .085 : 0;
    const angle = Math.PI*progress(t,.035+delay,.42+delay);
    const sweep = Math.cos(angle);
    const height = h;
    ctx.save();
    ctx.translate(side*w/2,0);
    if (sweep > 0) {
      const width = w/2*sweep+.45;
      ctx.drawImage(sheet,side<0?0:sheet.width*.75,0,sheet.width/4,sheet.height,
        side<0?-width:0,-height/2,width,height);
      ctx.fillStyle = `rgba(37,21,10,${.26*Math.sin(angle)})`;
      ctx.fillRect(side<0?-width:0,-height/2,width,height);
    } else {
      const x = side*w/2*sweep;
      const crease = progress(t,.48,.64);
      ctx.beginPath();
      ctx.moveTo(0,-h/2);
      ctx.lineTo(x,mix(-height/2,h*.06,crease));
      ctx.lineTo(x,height/2);
      ctx.lineTo(0,h/2);
      ctx.closePath();
      ctx.fillStyle = side<0 ? "#e3421b" : "#f45a30";
      ctx.fill();
    }
    ctx.restore();
  }
  const flap = progress(t,.35,.59);
  ctx.fillStyle="#ff6943";
  ctx.beginPath();
  ctx.moveTo(-w/2,h/2);
  ctx.lineTo(0,h*(.5-.62*flap));
  ctx.lineTo(w/2,h/2);
  ctx.fill();
}

export function createMailTransition(scene:HTMLElement, envelope:HTMLElement) {
  const canvas = scene.querySelector<HTMLCanvasElement>(".mail-transition")!;
  const context = canvas.getContext("2d");
  const svg = envelope.querySelector("svg")!;
  let sheet:HTMLCanvasElement|undefined;
  function reset() {
    sheet=undefined;
    if (canvas.hidden) return;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
    scene.classList.remove("forming-mail");
  }
  function draw(t:number, studio:HTMLElement) {
    const img = studio.querySelector<HTMLImageElement>(".previewWindow img");
    const chart = studio.querySelector<SVGSVGElement>(".wheat");
    const wave = studio.querySelector<SVGSVGElement>(".mark");
    if (!context || (!wave && !chart && !img?.naturalWidth)) {
      reset();
      return false;
    }
    scene.classList.add("forming-mail");
    envelope.style.transform = "";
    canvas.hidden = false;
    const bounds = scene.getBoundingClientRect();
    const dest = svg.getScreenCTM();
    if (!dest) { reset(); return false; }
    const ratio = Math.min(2,devicePixelRatio);
    const w = Math.round(bounds.width*ratio), h = Math.round(bounds.height*ratio);
    if (canvas.width!==w || canvas.height!==h) {
      canvas.width=w;
      canvas.height=h;
    }
    context.save();
    context.setTransform(ratio,0,0,ratio,0,0);
    context.clearRect(0,0,bounds.width,bounds.height);
    context.translate(-bounds.x,-bounds.y);
    if (wave && t < .75) voiceFold(context,wave,dest,t);
    else if (chart && t < .765) trace(context,chart,dest,t);
    else if (img && t < .72) {
      const frame=img.parentElement!.getBoundingClientRect();
      if(frame.width>1 && frame.height>1){
        if(!sheet || sheet.width!==Math.round(frame.width*ratio) || sheet.height!==Math.round(frame.height*ratio))
          sheet=captureWindow(img,frame,ratio);
        fold(context,sheet,frame,dest,t);
      }
    }
    context.restore();
    return wave ? "voice" : chart ? "chart" : "paper";
  }
  return {draw,reset};
}
