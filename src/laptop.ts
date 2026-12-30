import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mountLaptop(host:HTMLElement,side:number){
  const canvas=document.createElement("canvas");
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!gl)return;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1.25,30,155);
  const lid=new T.Group();
  scene.add(lid,new T.HemisphereLight(0xfffcf6,0x878991,1.65));
  const light=new T.DirectionalLight(0xffffff,2);
  light.position.set(-24,40,18);
  const softbox=new T.PointLight(0xe4efff,145);
  softbox.position.set(13,18,-6);
  scene.add(light,softbox);
  const metal=new T.MeshPhongMaterial({color:0xaaadb1,specular:0x777777,shininess:28});
  const dark=new T.MeshPhongMaterial({color:0x141518});
  const edge=new T.MeshPhongMaterial({color:0x6f7379});
  function block(parent:T.Object3D,w:number,h:number,d:number,r:number,x:number,y:number,z:number,m:T.Material){
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m);
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  // Dimensions in centimetres. The hinge runs along the rear of the chassis.
  block(scene,32,1.05,21,.49,0,-.55,0,metal);
  block(scene,31.62,.18,20.62,.085,0,-1,0,edge);
  block(scene,5,.18,.18,.08,0,-.13,10.43,edge);
  block(scene,26.6,.12,10.6,.055,0,0,-3.65,edge);
  block(scene,12.8,.09,7.6,.04,0,0,6,edge);
  block(scene,12.69,.1,7.48,.045,0,.005,6,metal);
  for(const s of [-1,1]){
    block(scene,5,.64,.85,.2,11*s,.25,-10,dark);
    for(const z of [-7,-5,3])block(scene,.08,.34,1.14,.04,s*15.99,-.51,z,dark);
  }
  const keys=new T.InstancedMesh(new RoundedBoxGeometry(1,.14,1,2,.065),dark,90);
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
  keys.count=count;scene.add(keys);
  function decal(parent:T.Object3D,texture:T.Texture,w:number,h:number,x:number,y:number,z:number){
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
    const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true}));
    obj.position.set(x,y,z);parent.add(obj);return obj;
  }
  decal(scene,new T.CanvasTexture(labels),26.6,10.6,0,.18,-3.65).rotation.x=-Math.PI/2;
  lid.position.set(0,.46,-10.38);
  block(lid,32,20.88,.45,.21,0,10.44,0,metal);
  block(lid,31.74,20.59,.08,.04,0,10.44,.21,dark);
  const img=host.querySelector("img")!;
  const texture=new T.Texture(img);
  texture.needsUpdate=true;
  texture.repeat.y=Math.min(1,img.naturalWidth/img.naturalHeight/1.57);
  texture.offset.y=1-texture.repeat.y;
  const display=decal(lid,texture,31.1,19.7,0,10.51,.29);
  block(lid,.19,.19,.06,.03,0,20.54,.26,edge);
  let disposed=false,last=-1;
  const stamp=document.createElement("canvas");stamp.width=440;stamp.height=320;
  const ink=stamp.getContext("2d")!;
  ink.scale(5,5);ink.fillStyle="#3e4146";
  ink.fill(new Path2D("M1 57 32 6h15l8 51H41l-1.4-10H22l-5.7 10H1Zm27-21h10.1l-1.8-14.5L28 36Z"),"evenodd");
  ink.fill(new Path2D("M69 21h14l-5 24c-2.1 10.1-8.3 15-18.5 15H49l-1.8-12H59c3 0 5-1.7 5.7-5.2L69 21Z"));
  ink.beginPath();ink.arc(78,10,7.5,0,Math.PI*2);ink.fill();
  const logo=new T.CanvasTexture(stamp);
  const badge=decal(lid,logo,4,2.9,0,10.44,-.28);
  badge.rotation.y=Math.PI;badge.rotation.z=Math.PI;
  function render(force=false){
    const p=Number(host.style.getPropertyValue("--sleep"));
    if(disposed || (!force && p===last))return;
    last=p;
    lid.rotation.x=T.MathUtils.degToRad(-13+p*103);
    display.material.color.setScalar(Math.max(.008,1-p*3));
    const angle=T.MathUtils.degToRad(22+24*p);
    const yaw=side*.34*(1-p);
    const target=new T.Vector3(0,7.3*(1-p),-1.7*(1-p));
    camera.position.setFromSphericalCoords(89,Math.PI/2-angle,yaw).add(target);
    camera.lookAt(target);
    renderer.render(scene,camera);
  }
  const resize=()=>{
    const width=Math.min(1800,Math.max(640,Math.round(host.clientWidth*2)));
    renderer.setSize(width,Math.round(width*.8),false);render(true);
  };
  resize();host.querySelector("button")!.append(canvas);host.classList.add("solid");
  const observer=new MutationObserver(()=>render());
  observer.observe(host,{attributes:true,attributeFilter:["style"]});
  const size=new ResizeObserver(resize);size.observe(host);
  return ()=>{
    disposed=true;observer.disconnect();size.disconnect();host.classList.remove("solid");canvas.remove();
    scene.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.map?.dispose();obj.material.dispose()}});
    keys.dispose();renderer.dispose();
  };
}
