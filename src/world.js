import * as T from 'three';
import {defaultLevel} from './levels.js';
export function createWorld(scene,level=defaultLevel){
  const platforms=level.platforms;
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:1});
  const grass=mat(0x7ebc4c),soil=mat(0xa77a49),rock=mat(0x71847c),bark=mat(0x79513c),leaf=mat(0x3d9056),leaf2=mat(0x65ad62);
  function mesh(g,m,x,y,z,shadow=false){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;scene.add(o);return o;}
  // Merge touching ground segments for rendering only. Physics keeps its original platform list.
  const surfaces=[];
  for(const p of [...platforms].sort((a,b)=>a.top-b.top||a.x-b.x)){
    const prev=surfaces[surfaces.length-1];
    if(prev&&prev.top===p.top&&Math.abs(prev.x+prev.w/2-(p.x-p.w/2))<1e-6){
      const left=prev.x-prev.w/2,right=p.x+p.w/2;prev.x=(left+right)/2;prev.w=right-left;
    }else surfaces.push({...p});
  }
  // Stack the grass cap above the soil instead of sharing an exposed top plane.
  // The top remains exactly at the collision height; only the internal boundary is shared.
  for(const p of surfaces){
    const h=p.top===0?2:.42, cap=.13, soilHeight=h-cap;
    mesh(new T.BoxGeometry(p.w,soilHeight,3.5),soil,p.x,p.top-cap-soilHeight/2,0,true);
    mesh(new T.BoxGeometry(p.w,cap,3.6),grass,p.x,p.top-cap/2,0,true);
  }
  let seed=level.seed;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
  const ico=new T.IcosahedronGeometry(1,0),cone=new T.ConeGeometry(1,1,7);
  const extended=level.theme==='ruins',extra=extended?Math.ceil((level.bounds.maxX-46)/3.2):0;
  for(let i=0;i<27+extra;i++){const x=-19+i*3.2+(rand()-.5)*1.4,z=-4-rand()*5,h=2.5+rand()*2;
    const trunk=mesh(new T.CylinderGeometry(.12,.25,h,7),bark,x,h/2-.25,z);trunk.rotation.z=(rand()-.5)*.12;
    for(let j=0;j<3;j++){const o=mesh(ico,j%2?leaf2:leaf,x+(j-1)*.58,h-.25+rand()*.5,z);o.scale.set(1.45,1.05,1.2);}
  }
  const far=mat(0x81b5a1);
  for(let i=0;i<18+(extended?Math.ceil((level.bounds.maxX-46)/5):0);i++){const h=7+rand()*8;const o=mesh(cone,far,-28+i*5,h/2-2,-17-rand()*8);o.scale.set(5+rand()*4,h,4);}
  for(let i=0;i<24+(extended?Math.ceil((level.bounds.maxX-46)/2.1):0);i++){const x=-8+i*2.1;const o=mesh(ico,rock,x,.12,-1.2);o.scale.set(.25+rand()*.45,.2+rand()*.25,.3);}
  // Scenery only: no collision or new physics rules.
  if(extended){
    const waterMat=new T.MeshStandardMaterial({color:0x49a5bb,roughness:.38,metalness:.08});
    const foam=mat(0xa5dcda),moss=mat(0x618a50),ruin=mat(0x9ca78f),darkStone=mat(0x65786f);
    const box=new T.BoxGeometry(1,1,1);
    function block(m,x,y,z,sx,sy,sz){const o=mesh(box,m,x,y,z);o.scale.set(sx,sy,sz);return o;}
    for(const w of level.water){block(waterMat,w.x,-2.08,0,w.w+.35,.15,9);for(let i=0;i<3;i++)block(foam,w.x+(i-1)*w.w*.22,-1.99,-2+i*1.6,w.w*.18,.02,.10);}
    for(const x of [60,72,90,101]){
      block(darkStone,x,.14,-3,4,.28,1.2);
      for(const side of [-1,1]){for(let i=0;i<3;i++)block(ruin,x+side*1.45,.48+i*.68,-3,.68,.61,.78);block(moss,x+side*1.45,2.18,-3,.84,.19,.9);}
      if(x===72||x===101){block(ruin,x,2.35,-3,3.75,.42,1);block(moss,x,2.65,-3,3.85,.15,1.06);}
      else{const fallen=block(ruin,x+.15,.42,-3.1,1.5,.52,.64);fallen.rotation.z=.18;}
    }
  }
  const gems=[];const gemMaterial=new T.MeshStandardMaterial({color:0xffbd28,emissive:0x8d4200,emissiveIntensity:.24,roughness:.35,metalness:.15});
  for(const [x,y] of level.gems){const o=mesh(new T.OctahedronGeometry(.32),gemMaterial,x,y+.66,0);gems.push({mesh:o,x,y:y+.66,collected:false});}
  return gems;
}
