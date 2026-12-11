import * as T from 'three';
// Fixed pool: no per-frame mesh or material allocation.
export function createDust(scene){
  const geometry=new T.IcosahedronGeometry(1,0);
  const material=new T.MeshStandardMaterial({color:0xd3b58b,roughness:1});
  const pool=Array.from({length:16},()=>{
    const mesh=new T.Mesh(geometry,material);mesh.visible=false;scene.add(mesh);
    return {mesh,life:0,max:0,vx:0,vy:0,vz:0,size:0};
  });
  let next=0;
  return {clear(){for(const p of pool){p.life=0;p.mesh.visible=false;}},land(x,y,speed){
    const count=speed>6?8:4;
    for(let i=0;i<count;i++){
      const p=pool[next++%pool.length],side=i%2?1:-1;
      p.max=p.life=.27+Math.random()*.17;
      p.size=.09+Math.random()*.08;
      p.vx=side*(.8+Math.random()*1.7);p.vy=.5+Math.random()*.9;p.vz=(Math.random()-.5)*1.6;
      p.mesh.position.set(x+side*.18,y+.08,(Math.random()-.5)*.55);
      p.mesh.scale.setScalar(p.size);p.mesh.visible=true;
    }
  },update(dt){
    for(const p of pool){if(p.life<=0)continue;p.life-=dt;if(p.life<=0){p.mesh.visible=false;continue;}
      p.mesh.position.x+=p.vx*dt;p.mesh.position.y+=p.vy*dt;p.mesh.position.z+=p.vz*dt;
      p.vx*=Math.exp(-3*dt);p.vy*=Math.exp(-4*dt);p.mesh.scale.setScalar(p.size*Math.sqrt(p.life/p.max));
    }
  }};
}
