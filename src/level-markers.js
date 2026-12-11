import * as T from 'three';
import {defaultLevel} from './levels.js';
export function createLevelMarkers(scene,level=defaultLevel){
  const checkpointSpecs=level.checkpoints,exitSpec=level.exit;
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.9});
  const wood=mat(0x91643f),stone=mat(0x819287),locked=mat(0xa9684a),ready=mat(0x79d56e),idle=mat(0xe0c57b);
  const box=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,12,8);
  function part(parent,g,m,x,y,z,sx,sy,sz){
    const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;parent.add(mesh);return mesh;
  }
  const checkpoints=checkpointSpecs.map(c=>{
    const root=new T.Group();root.position.set(c.x,c.y,-.85);scene.add(root);
    part(root,box,stone,0,.09,0,.62,.18,.56);
    part(root,box,wood,0,.88,0,.12,1.6,.12);
    const flag=part(root,box,idle,.30,1.42,0,.58,.38,.06);
    const light=part(root,sphere,idle,0,1.77,0,.11,.11,.11);
    return {flag,light};
  });
  const gate=new T.Group();gate.position.set(exitSpec.x,exitSpec.y,-.15);scene.add(gate);
  for(const x of [-.77,.77]){
    part(gate,box,stone,x,1.02,-.33,.34,2.04,.55);
    part(gate,box,wood,x,2.08,-.33,.44,.22,.65);
  }
  part(gate,box,stone,0,2.30,-.33,1.93,.29,.55);
  const sign=part(gate,box,locked,0,2.37,.01,.85,.33,.08);
  const door=new T.Group();gate.add(door);
  for(const x of [-.42,-.14,.14,.42])part(door,box,wood,x,.89,-.48,.22,1.78,.14);
  part(door,box,stone,0,.88,-.39,1.15,.16,.14);
  return {update(index,open){
    checkpoints.forEach((c,i)=>{c.flag.material=i<=index?ready:idle;c.light.material=i<=index?ready:idle;});
    door.visible=!open;sign.material=open?ready:locked;
  }};
}
