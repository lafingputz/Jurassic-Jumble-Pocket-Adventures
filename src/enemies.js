import * as T from 'three';
import {moveEnemy,contactEnemy} from './enemy-logic.js';
import {defaultLevel} from './levels.js';
export function createEnemies(scene,onDefeat,level=defaultLevel){
  const enemySpecs=level.enemies;
  const shell=new T.MeshStandardMaterial({color:0xa74830,roughness:.68});
  const stripe=new T.MeshStandardMaterial({color:0x6b382b,roughness:.85});
  const cream=new T.MeshStandardMaterial({color:0xffdf9c,roughness:.8});
  const eye=new T.MeshStandardMaterial({color:0x201c19});
  const geo=new T.SphereGeometry(1,12,8);
  const legGeo=new T.CylinderGeometry(.035,.055,.30,6);
  function ell(group,mat,x,y,z,sx,sy,sz){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;group.add(m);return m;
  }
  const enemies=enemySpecs.map(spec=>{
    const root=new T.Group(),model=new T.Group();root.add(model);scene.add(root);
    ell(model,shell,-.12,.45,0,.55,.39,.36);
    ell(model,stripe,.31,.38,0,.29,.25,.27);
    for(const z of [-.23,.23]){
      ell(model,cream,.44,.47,z,.10,.11,.045);
      ell(model,eye,.48,.47,z*1.15,.045,.06,.03);
      const antenna=new T.Mesh(legGeo,stripe);antenna.position.set(.43,.67,z*.65);antenna.rotation.z=-.5;model.add(antenna);
      ell(model,cream,.54,.81,z*.65,.045,.045,.045);
    }
    for(let i=0;i<3;i++)ell(model,stripe,-.40+i*.22,.75-i*.015,0,.045,.08,.28);
    const legs=[];
    for(const z of [-1,1])for(let i=0;i<3;i++){
      const pivot=new T.Group();pivot.position.set(-.39+i*.26,.31,z*.25);model.add(pivot);
      const m=new T.Mesh(legGeo,stripe);m.position.set(0,-.13,z*.10);m.rotation.x=-z*.57;m.castShadow=true;pivot.add(m);legs.push(pivot);
    }
    root.position.set(spec.x,spec.y,0);root.rotation.y=spec.facing===1?0:Math.PI;
    return {...spec,maxHp:spec.hp,spawn:spec.x,initialFacing:spec.facing,root,model,legs,death:0,phase:0};
  });
  function hit(e){
    if(e.hp<=0)return;
    e.hp--;if(e.hp===0){e.death=.38;onDefeat(e);}
  }
  function reset(){
    for(const e of enemies){e.hp=e.maxHp;e.x=e.spawn;e.facing=e.initialFacing;e.death=e.phase=0;
      e.root.visible=true;e.root.position.set(e.x,e.y,0);e.root.rotation.y=e.facing===1?0:Math.PI;
      e.model.position.set(0,0,0);e.model.rotation.set(0,0,0);e.model.scale.setScalar(1);e.legs.forEach(l=>l.rotation.z=0);}
  }
  function update(p,dt){
    for(const e of enemies){
      if(e.hp<=0){
        if(e.death>0){e.death=Math.max(0,e.death-dt);const progress=1-e.death/.38;
          e.model.scale.setScalar(Math.max(.02,1-progress));e.model.rotation.z=-progress*.8;e.model.position.y=Math.sin(Math.PI*progress)*.35;
          if(e.death===0)e.root.visible=false;}
        continue;
      }
      const speed=moveEnemy(e,p,dt);e.phase+=dt*speed*8;
      e.root.position.x=e.x;e.root.rotation.y=e.facing===1?0:Math.PI;
      e.legs.forEach((l,i)=>l.rotation.z=Math.sin(e.phase+i*Math.PI)*.34*Math.min(1,speed));
      e.model.position.y=Math.abs(Math.sin(e.phase))*Math.min(1,speed)*.035;
    }
  }
  return {targets:enemies,hit,reset,update,contact:p=>enemies.find(e=>contactEnemy(e,p))||null};
}
