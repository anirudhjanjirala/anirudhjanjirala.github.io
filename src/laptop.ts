import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";

import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mountLaptop(host:HTMLElement,side:number){
  const canvas=document.createElement("canvas");
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!gl)return;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1.25,30,155);
  const lid=new T.Group();
  const compact=host.clientWidth<420;
  const room=new RoomEnvironment();
  const pmrem=new T.PMREMGenerator(renderer);
  const studio=pmrem.fromScene(room,.025,.1,100,{size:compact?64:128});
  room.dispose();pmrem.dispose();
  scene.environment=studio.texture;
  scene.environmentIntensity=.78;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  const light=new T.DirectionalLight(0xfff6e8,1.65);
  light.position.set(-15,45,18);
  light.castShadow=true;
  Object.assign(light.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:95});
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.mapSize.setScalar(compact?512:1024);
  light.shadow.normalBias=.035;
  light.shadow.radius=4;
  scene.add(lid,light);

  // Pack cavity occlusion, satin roughness and micro-grain into RGB.
  const n=512, pixels=new Uint8Array(n*n*4);
  const cavity=(x:number,z:number,w:number,h:number)=>
    Math.exp(-3*Math.hypot(Math.max(0,Math.abs(x)-w),Math.max(0,Math.abs(z)-h)));
  let seed=21;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=(x/n-.5)*32,v=(.5-y/n)*21,i=4*(y*n+x);
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const grain=seed/4294967296-.5;
    pixels[i]=255-105*cavity(u,v+3.65,13.3,5.3)-65*cavity(u,v-6,6.4,3.8)-42*cavity(u,v+10,15,.25);
    pixels[i+1]=192+grain*49+6*Math.sin(y*4);
    pixels[i+2]=128+grain*78;
    pixels[i+3]=255;
  }
  const surface=new T.DataTexture(pixels,n,n);
  surface.generateMipmaps=true;surface.minFilter=T.LinearMipmapLinearFilter;
  surface.magFilter=T.LinearFilter;surface.needsUpdate=true;
  const metal=new T.MeshStandardMaterial({color:0xb2b6bc,metalness:.82,roughness:.57,roughnessMap:surface});
  const grainMap=new T.DataTexture(Uint8Array.from({length:n*n},(_,i)=>pixels[4*i+2]),n,n,T.RedFormat);
  grainMap.generateMipmaps=true;grainMap.minFilter=T.LinearMipmapLinearFilter;
  grainMap.magFilter=T.LinearFilter;grainMap.needsUpdate=true;
  metal.bumpMap=grainMap;metal.bumpScale=.003;
  const chassis=metal.clone();chassis.aoMap=surface;
  const dark=new T.MeshStandardMaterial({color:0x121316,roughness:.65,metalness:.14});
  const edge=new T.MeshStandardMaterial({color:0x676b71,roughness:.38,metalness:.72});
  // A soft contact shadow follows the rounded footprint of the chassis.
  const floor=new T.Mesh(new T.PlaneGeometry(46,34),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{strength:{value:1}},
    vertexShader:`varying vec2 xy;
      void main(){xy=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 xy;uniform float strength;
      void main(){
        vec2 d=abs(xy)-vec2(15.3,9.8);
        float r=max(0.,length(max(d,0.))-.55);
        gl_FragColor=vec4(.09,.08,.07,strength*(.30*exp(-r*1.85)+.13*exp(-r*.56)));
      }`
  }));
  floor.rotation.x=-Math.PI/2;floor.position.y=-1.11;
  scene.add(floor);
  const mirror=new Reflector(new T.PlaneGeometry(80,80),{
    textureWidth:compact?256:512,textureHeight:compact?204:410,multisample:0,
    shader:{
      uniforms:{tDiffuse:{value:null},textureMatrix:{value:new T.Matrix4()},color:{value:null}},
      vertexShader:`uniform mat4 textureMatrix; varying vec4 projected; varying vec2 plane;
        void main(){plane=position.xy;projected=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform sampler2D tDiffuse; varying vec4 projected; varying vec2 plane;
        void main(){
          vec2 uv=projected.xy/projected.w;
          vec4 col=texture2D(tDiffuse,uv)*.36;
          for(int i=1;i<=4;i++){
            vec2 d=vec2(0.,float(i)*.002);
            col+=.08*(texture2D(tDiffuse,uv+d)+texture2D(tDiffuse,uv-d));
          }
          float fade=1.-smoothstep(0.,3.8,length(max(abs(plane)-vec2(15.7,10.2),0.)));
          gl_FragColor=vec4(col.rgb,.085*fade*col.a);
          #include <colorspace_fragment>
        }`
    }
  });
  mirror.rotation.x=-Math.PI/2;mirror.position.y=-1.1;
  const mirrorMat=mirror.material as T.ShaderMaterial;
  mirrorMat.transparent=true;mirrorMat.depthWrite=false;
  scene.add(mirror);
  function block(parent:T.Object3D,w:number,h:number,d:number,r:number,x:number,y:number,z:number,m:T.Material){
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,w>20?10:5,r),m);
    mesh.castShadow=true;mesh.receiveShadow=true;
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  // Dimensions in centimetres. The hinge runs along the rear of the chassis.
  // The plan radius and the bevel have independent dimensions.
  function shell(parent:T.Object3D,w:number,h:number,depth:number,bevel:number,material:T.Material){
    const x=w/2-bevel,y=h/2-bevel,r=1.05-bevel;
    const outline=new T.Shape();
    outline.moveTo(-x+r,-y);
    outline.lineTo(x-r,-y);outline.absarc(x-r,-y+r,r,-Math.PI/2,0,false);
    outline.lineTo(x,y-r);outline.absarc(x-r,y-r,r,0,Math.PI/2,false);
    outline.lineTo(-x+r,y);outline.absarc(-x+r,y-r,r,Math.PI/2,Math.PI,false);
    outline.lineTo(-x,-y+r);outline.absarc(-x+r,-y+r,r,Math.PI,1.5*Math.PI,false);
    const geo=new T.ExtrudeGeometry(outline,{depth:depth-2*bevel,curveSegments:16,bevelSegments:8,bevelSize:bevel,bevelThickness:bevel});
    geo.center();
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++)geo.attributes.uv.setXY(i,pos.getX(i)/w+.5,pos.getY(i)/h+.5);
    const part=new T.Mesh(geo,material);
    part.castShadow=part.receiveShadow=true;parent.add(part);
    return part;
  }
  const base=shell(scene,32,21,1.04,.19,chassis);
  base.rotation.x=-Math.PI/2;base.position.y=-.545;
  const underside=shell(scene,31.7,20.7,.15,.065,edge);
  underside.rotation.x=-Math.PI/2;underside.position.y=-1.03;
  block(scene,5.4,.16,.16,.075,0,-.19,10.44,edge);
  const barrel=new T.Mesh(new T.CylinderGeometry(.43,.43,29.8,64),dark);
  barrel.rotation.z=Math.PI/2;barrel.position.set(0,.16,-10.05);
  barrel.castShadow=true;scene.add(barrel);
  block(scene,26.6,.12,10.6,.055,0,0,-3.65,edge);
  block(scene,12.8,.09,7.6,.04,0,0,6,edge);
  block(scene,12.69,.1,7.48,.045,0,.005,6,metal);
  for(const s of [-1,1]){
    block(scene,2.4,.55,.88,.16,13*s,.16,-10.04,edge);
    for(const z of [-7,-5,3])block(scene,.08,.34,1.14,.04,s*15.99,-.51,z,dark);
  }
  const grille=new T.InstancedMesh(new T.CircleGeometry(.042,8),dark,600);
  const hole=new T.Object3D();hole.rotation.x=-Math.PI/2;
  let slot=0;
  for(const side of [-1,1])for(let i=0;i<50;i++)for(let j=0;j<6;j++){
    hole.position.set(side*(14.1+j*.18),-.019,-8.6+i*.2);
    hole.updateMatrix();grille.setMatrixAt(slot++,hole.matrix);
  }
  scene.add(grille);
  const keys=new T.InstancedMesh(new RoundedBoxGeometry(1,.14,1,5,.065),dark,90);
  const unit=new T.Object3D();
  let count=0;
  const labels=document.createElement("canvas");labels.width=1536;labels.height=600;
  const c=labels.getContext("2d")!;
  c.fillStyle="#ddd";c.font="28px Arial";c.textAlign="center";
  host.querySelectorAll(".keys div").forEach((row,j)=>{
    const widths=Array.from(row.children,(el,i)=>el.textContent===""?5:i===0&&j>1?1.6:1);
    const step=26.36/widths.reduce((a,b)=>a+b,0);
    let x=-13.18;
    widths.forEach((w,i)=>{
      const center=x+w*step/2;
      unit.position.set(center,.105,-8+j*1.73);
      unit.scale.set(w*step-.18,1,1.48);unit.updateMatrix();keys.setMatrixAt(count++,unit.matrix);
      c.fillText(row.children[i].textContent??"",768+center*1536/26.6,62+j*98);
      x+=w*step;
    });
  });
  keys.castShadow=true;keys.receiveShadow=true;keys.count=count;scene.add(keys);
  function decal(parent:T.Object3D,texture:T.Texture,w:number,h:number,x:number,y:number,z:number){
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
    const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true}));
    obj.position.set(x,y,z);parent.add(obj);return obj;
  }
  decal(scene,new T.CanvasTexture(labels),26.6,10.6,0,.18,-3.65).rotation.x=-Math.PI/2;
  lid.position.set(0,.46,-10.16);
  shell(lid,31.88,20.57,.42,.135,metal).position.y=10.285;
  const glass=new T.MeshStandardMaterial({color:0x08090b,roughness:.33,metalness:.32,envMapIntensity:.12});
  shell(lid,31.74,20.43,.075,.03,glass).position.set(0,10.285,.21);
  const img=host.querySelector("img")!;
  const panelImage=document.createElement("canvas");
  panelImage.width=img.naturalWidth;
  panelImage.height=img.naturalHeight;
  panelImage.getContext("2d")!.drawImage(img,0,0,panelImage.width,panelImage.height);
  const texture=new T.CanvasTexture(panelImage);
  texture.needsUpdate=true;
  // Match the active area to the inner radius of the glass. The complete
  // original screenshot remains available in the case study.
  const w=31.04,h=19.38,r=.69;
  const outline=new T.Shape();
  outline.moveTo(r,0);
  outline.absarc(w-r,r,r,-Math.PI/2,0,false);
  outline.absarc(w-r,h-r,r,0,Math.PI/2,false);
  outline.absarc(r,h-r,r,Math.PI/2,Math.PI,false);
  outline.absarc(r,r,r,Math.PI,Math.PI*1.5,false);
  const panel=new T.ShapeGeometry(outline,20);
  const uv=panel.attributes.uv;
  const crop=1;
  const fraction=crop*h/w*img.naturalWidth/img.naturalHeight;
  for(let i=0;i<uv.count;i++){
    uv.setXY(i,uv.getX(i)/w*crop,1-(1-uv.getY(i)/h)*fraction);
  }
  panel.center();
  texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
  const display=new T.Mesh(panel,new T.MeshBasicMaterial({map:texture}));
  display.position.set(0,10.29,.251);
  lid.add(display);
  block(lid,.19,.19,.06,.03,0,20.18,.26,edge);
  let disposed=false,last=-1;
  const stamp=document.createElement("canvas");stamp.width=440;stamp.height=320;
  const ink=stamp.getContext("2d")!;
  ink.scale(5,5);ink.fillStyle="#3e4146";
  ink.fill(new Path2D("M1 57 32 6h15l8 51H41l-1.4-10H22l-5.7 10H1Zm27-21h10.1l-1.8-14.5L28 36Z"),"evenodd");
  ink.fill(new Path2D("M69 21h14l-5 24c-2.1 10.1-8.3 15-18.5 15H49l-1.8-12H59c3 0 5-1.7 5.7-5.2L69 21Z"));
  ink.beginPath();ink.arc(78,10,7.5,0,Math.PI*2);ink.fill();
  const logo=new T.CanvasTexture(stamp);
  const badge=decal(lid,logo,4,2.9,0,10.285,-.24);
  badge.rotation.y=Math.PI;badge.rotation.z=Math.PI;
  function render(force=false){
    const p=Number(host.style.getPropertyValue("--sleep"));
    if(disposed || (!force && p===last))return;
    last=p;
    lid.rotation.x=T.MathUtils.degToRad(-13+p*103);
    display.material.color.setScalar(Math.max(.008,1-p*3));
    const angle=T.MathUtils.degToRad(19+27*p);
    const yaw=side*.245*(1-p);
    const target=new T.Vector3(0,7.3*(1-p),-1.7*(1-p));
    camera.position.setFromSphericalCoords(84+5*p,Math.PI/2-angle,yaw).add(target);
    camera.lookAt(target);
    floor.material.uniforms.strength.value=1-.13*p;
    camera.setViewOffset(1000,800,0,24,1000,800);
    renderer.render(scene,camera);
  }
  const resize=()=>{
    const width=Math.min(compact?1100:2048,Math.max(720,Math.round(host.clientWidth*2.8)));
    renderer.setSize(width,Math.round(width*.8),false);render(true);
  };
  resize();host.querySelector("button")!.append(canvas);host.classList.add("solid");
  const observer=new MutationObserver(()=>render());
  observer.observe(host,{attributes:true,attributeFilter:["style"]});
  const size=new ResizeObserver(resize);size.observe(host);
  return ()=>{
    disposed=true;observer.disconnect();size.disconnect();host.classList.remove("solid");canvas.remove();
    scene.remove(mirror);mirror.dispose();mirror.geometry.dispose();surface.dispose();studio.dispose();light.shadow.dispose();
    scene.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.map?.dispose();obj.material.dispose()}});
    grille.dispose();grainMap.dispose();keys.dispose();renderer.dispose();
  };
}
