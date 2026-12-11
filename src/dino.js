import * as T from 'three';
export function createDino(){
  const root=new T.Group(),body=new T.Group();root.add(body);
  const green=new T.MeshStandardMaterial({color:0x70b950,roughness:.85}),dark=new T.MeshStandardMaterial({color:0x3d873e}),cream=new T.MeshStandardMaterial({color:0xe9df94}),white=new T.MeshStandardMaterial({color:0xfffbea}),black=new T.MeshStandardMaterial({color:0x20252a});
  const sphere=new T.SphereGeometry(1,12,10);
  function ell(parent,mat,x,y,z,sx,sy,sz){const m=new T.Mesh(sphere,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;}
  ell(body,green,0,.82,0,.66,.45,.36);
  ell(body,cream,.16,.64,.02,.42,.27,.32);
  ell(body,green,.40,1.11,0,.25,.44,.27).rotation.z=-.32;
  const head=new T.Group();head.position.set(.59,1.38,0);body.add(head);
  ell(head,green,0,0,0,.49,.35,.31);
  ell(head,green,.34,-.09,0,.39,.22,.26);
  ell(head,cream,.30,-.22,0,.32,.09,.23);
  for(const z of [-.27,.27]){ell(head,white,.10,.09,z,.135,.15,.055);ell(head,black,.15,.09,z*1.12,.057,.083,.035);ell(head,black,.53,-.04,z*.68,.035,.026,.025);}
  const tail=new T.Group();tail.position.set(-.47,.82,0);body.add(tail);
  ell(tail,green,-.34,.04,0,.49,.17,.19).rotation.z=-.12;
  ell(tail,dark,-.77,.14,0,.34,.10,.11).rotation.z=-.27;
  const legs=[];
  for(const z of [-.24,.24]){
    const leg=new T.Group();leg.position.set(-.05,.71,z);body.add(leg);legs.push(leg);
    ell(leg,dark,0,-.16,0,.19,.29,.15);
    ell(leg,green,.02,-.43,0,.12,.24,.11);
    ell(leg,cream,.13,-.61,0,.22,.10,.14);
    ell(body,dark,.46,.74,z*1.1,.22,.085,.09).rotation.z=-.55;
  }
  for(let i=0;i<4;i++)ell(body,dark,-.36+i*.19,1.19,0,.08,.13,.085);
  return {root,animate(p,t){root.position.set(p.x,p.y,0);root.rotation.y=p.facing===1?0:Math.PI;const moving=Math.min(1,Math.abs(p.vx)/6.5);const stride=p.grounded?moving:0;body.position.y=p.grounded?Math.abs(Math.sin(t*13))*stride*.055:0;legs.forEach((l,i)=>l.rotation.z=p.grounded?Math.sin(t*13+i*Math.PI)*stride*.53:(i?-.28:.28));tail.rotation.y=Math.sin(t*5)*(.08+moving*.14);head.rotation.z=Math.sin(t*3)*.025;}};
}
