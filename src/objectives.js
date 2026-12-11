import * as T from 'three';
import {eggInReach,objectiveProgress,freeFriend} from './objective-logic.js';
import {defaultLevel} from './levels.js';
export function createObjectives(scene,onEvent,level=defaultLevel){
  const eggSpecs=level.eggs,friendSpecs=level.friends;
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.85});
  const shell=mat(0xffedc8),spot=mat(0xad805b),wood=mat(0x986037),trim=mat(0x6e462d),white=mat(0xfff9df),black=mat(0x20252a),horn=mat(0xe8d2a6);
  const sphere=new T.SphereGeometry(1,12,10),box=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,8);
  function part(parent,geo,m,x,y,z,sx,sy,sz){
    const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
  }
  const ell=(parent,m,x,y,z,sx,sy,sz)=>part(parent,sphere,m,x,y,z,sx,sy,sz);
  const plank=(parent,m,x,y,z,sx,sy,sz)=>part(parent,box,m,x,y,z,sx,sy,sz);
  const eggs=eggSpecs.map((s,i)=>{
    const root=new T.Group();root.position.set(s.x,s.y+.49,0);scene.add(root);
    ell(root,shell,0,0,0,.32,.44,.32);
    for(const [az,lat,scale] of [[0,.20,.085],[1.7,-.27,.10],[3.1,.30,.075],[4.7,-.15,.09],[.7,-.50,.07],[3.9,.58,.065]]){
      const r=Math.cos(lat),x=.32*r*Math.cos(az),y=.44*Math.sin(lat),z=.32*r*Math.sin(az);
      const patch=ell(root,spot,x,y,z,scale,.024,scale*.8);
      patch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x/.32**2,y/.44**2,z/.32**2).normalize());
    }
    return {...s,root,collected:false,phase:i*1.5};
  });
  const friends=friendSpecs.map((s,i)=>{
    const root=new T.Group();root.position.set(s.x,s.y,0);scene.add(root);
    const cage=new T.Group(),baby=new T.Group();root.add(cage,baby);
    // Open wooden lattice, with distinct rail depths to avoid coplanar faces.
    for(const z of [-.55,.55]){
      for(const x of [-.65,.65])plank(cage,trim,x,.70,z,.115,1.4,.115);
      for(const y of [.08,1.33])plank(cage,wood,0,y,z,.118+1.3,.115,.105);
      for(const x of [-.40,-.13,.13,.40])plank(cage,wood,x,.70,z,.065,1.14,.075);
    }
    for(const x of [-.65,.65])for(const y of [.08,1.33])plank(cage,trim,x,y,0,.10,.11,1.0);
    for(const x of [-.43,0,.43])plank(cage,wood,x,1.39,0,.075,.075,1.08);
    const skin=mat(s.color);
    ell(baby,skin,-.12,.39,0,.41,.28,.27);
    ell(baby,skin,.24,.53,0,.29,.27,.24);
    ell(baby,skin,.43,.45,0,.23,.15,.20);
    ell(baby,skin,-.49,.38,0,.28,.10,.12).rotation.z=-.18;
    for(const z of [-.17,.17]){
      for(const x of [-.31,.16])ell(baby,skin,x,.15,z,.105,.16,.105);
      ell(baby,white,.30,.58,z*1.25,.084,.09,.036);
      ell(baby,black,.33,.58,z*1.42,.036,.052,.023);
      const spike=part(baby,cone,horn,.25,.79,z*.72,.10,.20,.10);spike.rotation.z=-.32;
    }
    if(i===1)ell(baby,skin,.03,.64,0,.18,.22,.26);
    baby.rotation.y=i===0?Math.PI:0;
    return {...s,root,cage,baby,hp:1,celebration:0,phase:i*1.8};
  });
  const chips=Array.from({length:16},()=>{
    const mesh=new T.Mesh(box,wood);mesh.visible=false;scene.add(mesh);
    return {mesh,life:0,vx:0,vy:0,vz:0};
  });
  let nextChip=0;
  function hit(friend){
    if(!freeFriend(friend))return;
    friend.cage.visible=false;
    for(let i=0;i<8;i++){
      const c=chips[nextChip++%chips.length];c.life=.65+Math.random()*.35;
      c.mesh.visible=true;c.mesh.position.set(friend.x+(Math.random()-.5)*.8,friend.y+.65,0);
      c.mesh.scale.set(.10,.23+Math.random()*.15,.10);
      c.mesh.rotation.set(Math.random(),Math.random(),Math.random());
      c.vx=(Math.random()-.5)*4;c.vy=2+Math.random()*3;c.vz=(Math.random()-.5)*2.5;
    }
    onEvent('friend');
  }
  function update(p,dt,t){
    for(const e of eggs){
      if(e.collected)continue;
      e.root.rotation.y=t*1.2+e.phase;
      e.root.position.y=e.y+.49+Math.sin(t*2.7+e.phase)*.05;
      if(eggInReach(e,p)){e.collected=true;e.root.visible=false;onEvent('egg');}
    }
    for(const f of friends){
      if(f.hp>0){f.baby.scale.set(1,1+.018*Math.sin(t*3+f.phase),1);continue;}
      if(!f.root.visible)continue;
      f.celebration+=dt;const progress=Math.min(1,f.celebration/1.05);
      f.baby.position.y=Math.abs(Math.sin(progress*Math.PI*2))*.32;
      f.baby.rotation.y=progress*Math.PI*2;
      f.baby.position.z=-progress*.85;
      const size=progress<.7?1:Math.max(.02,(1-progress)/.3);f.baby.scale.setScalar(size);
      if(progress>=1)f.root.visible=false;
    }
    for(const c of chips){if(c.life<=0)continue;c.life-=dt;
      if(c.life<=0){c.mesh.visible=false;continue;}
      c.vy-=15*dt;c.mesh.position.x+=c.vx*dt;c.mesh.position.y+=c.vy*dt;c.mesh.position.z+=c.vz*dt;
      if(c.mesh.position.y<.1){c.mesh.position.y=.1;c.vy=Math.max(0,-c.vy*.2);c.vx*=.75;}
      c.mesh.rotation.z+=dt*5;
    }
  }
  function reset(){
    nextChip=0;
    for(const e of eggs){e.collected=false;e.root.visible=true;}
    friends.forEach((f,i)=>{f.hp=1;f.celebration=0;f.root.visible=true;f.cage.visible=true;
      f.baby.position.set(0,0,0);f.baby.rotation.set(0,i===0?Math.PI:0,0);f.baby.scale.setScalar(1);});
    for(const c of chips){c.life=0;c.mesh.visible=false;}
  }
  return {targets:friends,hit,update,reset,progress:()=>objectiveProgress(eggs,friends),eggTotal:eggs.length,friendTotal:friends.length};
}
