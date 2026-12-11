import * as T from 'three';
import {nearestTarget} from './combat.js';
import {defaultLevel,countRewards,rewardLane} from './levels.js';
export function createBreakables(scene,onCollect,extraRewards=0,level=defaultLevel){
  const objectSpecs=level.breakables,rewardTotal=countRewards(objectSpecs);
  const wood=new T.MeshStandardMaterial({color:0xaf713f,roughness:1});
  const trim=new T.MeshStandardMaterial({color:0x704324,roughness:1});
  const clay=new T.MeshStandardMaterial({color:0xc46e48,roughness:.85});
  const rim=new T.MeshStandardMaterial({color:0x874632,roughness:.9});
  const stone=new T.MeshStandardMaterial({color:0x78848b,roughness:1,flatShading:true});
  const amber=new T.MeshStandardMaterial({color:0xffbd28,emissive:0x8d4200,emissiveIntensity:.24,roughness:.35,metalness:.15});
  const cube=new T.BoxGeometry(1,1,1), shard=new T.IcosahedronGeometry(1,0), gemGeo=new T.OctahedronGeometry(.26);
  const potGeo=new T.LatheGeometry([new T.Vector2(0,0),new T.Vector2(.27,0),new T.Vector2(.44,.23),new T.Vector2(.46,.55),new T.Vector2(.34,.77),new T.Vector2(.26,.83),new T.Vector2(.24,.79),new T.Vector2(.23,.62),new T.Vector2(.18,.12),new T.Vector2(0,.12)],12);
  const rimGeo=new T.TorusGeometry(.28,.065,6,12);
  function part(parent,geo,mat,x,y,z,sx=1,sy=1,sz=1){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  const objects=objectSpecs.map(spec=>{
    const group=new T.Group();group.position.set(spec.x,spec.y,0);scene.add(group);
    const model=new T.Group();group.add(model);
    let material=stone;
    if(spec.type==='crate'){
      material=wood;part(model,cube,wood,0,.48,0,.9,.96,.8);
      for(const z of [-.425,.425]){
        for(const x of [-.35,.35])part(model,cube,trim,x,.48,z,.10,.96,.05);
        for(const y of [.10,.86])part(model,cube,trim,0,y,z,.66,.10,.05);
        part(model,cube,trim,0,.48,z,.10,.72,.05).rotation.z=.78;
      }
    }else if(spec.type==='pot'){
      material=clay;part(model,potGeo,clay,0,0,0);
      part(model,rimGeo,rim,0,.82,0).rotation.x=Math.PI/2;
    }else{
      part(model,shard,stone,0,.43,0,.61,.51,.49).rotation.z=.16;
      part(model,shard,stone,-.24,.22,.17,.37,.29,.30).rotation.z=.44;
    }
    return {...spec,maxHp:spec.hp,group,model,material,shake:0};
  });
  const rewards=Array.from({length:rewardTotal+extraRewards},()=>{
    const mesh=new T.Mesh(gemGeo,amber);mesh.visible=false;scene.add(mesh);
    return {mesh,active:false,x:0,y:0,vx:0,vy:0,age:0,settled:false,minX:0,maxX:0,homeX:0};
  });
  const debris=Array.from({length:36},()=>{
    const mesh=new T.Mesh(shard,stone);mesh.visible=false;scene.add(mesh);
    return {mesh,life:0,vx:0,vy:0,vz:0};
  });
  let nextReward=0,nextDebris=0;
  function scatter(o){
    for(let i=0;i<6;i++){
      const d=debris[nextDebris++%debris.length];
      d.life=.75+Math.random()*.45;d.mesh.material=o.material;
      d.mesh.position.set(o.x,o.y+.48,0);d.mesh.scale.setScalar(.12+Math.random()*.13);
      d.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
      d.vx=(Math.random()-.5)*5;d.vy=2+Math.random()*3;d.vz=(Math.random()-.5)*3;
      d.mesh.visible=true;
    }
    releaseRewards(o);
  }
  function releaseRewards(o){
    for(let i=0;i<o.reward;i++){
      const g=rewards[nextReward++];if(!g)throw Error('Amber pool exhausted');
      g.active=true;g.x=g.homeX=o.x+(i-(o.reward-1)/2)*.12;g.y=o.y+.72;g.age=0;
      g.vx=(i-(o.reward-1)/2)*1.9+(Math.random()-.5)*.35;g.vy=3.3+Math.random()*1.3;
      g.settled=false;const lane=rewardLane(level,o.x);g.minX=lane.minX;g.maxX=lane.maxX;
      g.mesh.position.set(g.x,g.y,0);g.mesh.visible=true;
    }
  }
  function hitTarget(o){
    if(!o||o.hp<=0)return;
    o.hp--;o.shake=.19;
    if(o.hp===0){o.group.visible=false;scatter(o);}
  }
  function reset(){
    nextReward=nextDebris=0;
    for(const o of objects){o.hp=o.maxHp;o.shake=0;o.group.visible=true;o.model.rotation.z=0;o.model.position.x=0;o.model.scale.set(1,1,1);}
    for(const g of rewards){g.active=false;g.mesh.visible=false;}
    for(const d of debris){d.life=0;d.mesh.visible=false;}
  }
  function update(p,dt,t){
    for(const o of objects){
      if(o.hp<=0)continue;
      o.shake=Math.max(0,o.shake-dt);
      o.model.rotation.z=Math.sin(o.shake*85)*o.shake*.6;
      o.model.position.x=Math.sin(o.shake*100)*o.shake*.4;
      o.model.scale.setScalar(o.hp<o.maxHp?.90:1);
    }
    for(const d of debris){
      if(d.life<=0)continue;d.life-=dt;
      if(d.life<=0){d.mesh.visible=false;continue;}
      d.vy-=16*dt;d.mesh.position.x+=d.vx*dt;d.mesh.position.y+=d.vy*dt;d.mesh.position.z+=d.vz*dt;
      if(d.mesh.position.y<.10){d.mesh.position.y=.10;d.vy=Math.max(0,-d.vy*.24);d.vx*=.7;d.vz*=.7;}
      d.mesh.rotation.x+=dt*6;d.mesh.rotation.z+=dt*4;
      if(d.life<.22)d.mesh.scale.multiplyScalar(Math.exp(-8*dt));
    }
    for(const g of rewards){
      if(!g.active)continue;g.age+=dt;
      const dx=p.x-g.x,dy=p.y+.65-g.y,dist=Math.hypot(dx,dy);
      if(g.age>=.28&&dist<1.85&&p.y>=-.1){
        if(dist<.38){g.active=false;g.mesh.visible=false;onCollect();continue;}
        const move=Math.min(dist,Math.max(3,dist*5)*dt);
        g.x+=dx/dist*move;g.y+=dy/dist*move;g.vx=g.vy=0;g.settled=false;
      }else if(!g.settled){
        g.vy-=17*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;
        if(g.x<g.minX||g.x>g.maxX){g.x=T.MathUtils.clamp(g.x,g.minX,g.maxX);g.vx*=-.4;}
        if(g.y<=.29){g.y=.29;if(Math.abs(g.vy)<1.1){g.vy=g.vx=0;g.settled=true;}else{g.vy=-g.vy*.43;g.vx*=.65;}}
      }else g.y=.39+Math.sin(t*3+g.homeX)*.075;
      // A reward never falls off the test course, even after an interrupted pickup.
      g.x=T.MathUtils.clamp(g.x,g.minX,g.maxX);
      g.mesh.position.set(g.x,g.y,0);g.mesh.rotation.y=t*2.6+g.homeX;
    }
  }
  return {targets:objects,hit:p=>hitTarget(nearestTarget(objects,p)),hitTarget,releaseRewards,reset,update,total:rewardTotal};
}
