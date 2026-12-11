import * as T from 'three';
export function createDino(){
  const root=new T.Group(),body=new T.Group();root.add(body);
  const green=new T.MeshStandardMaterial({color:0x70b950,roughness:.85}),dark=new T.MeshStandardMaterial({color:0x3d873e}),cream=new T.MeshStandardMaterial({color:0xe9df94}),white=new T.MeshStandardMaterial({color:0xfffbea}),black=new T.MeshStandardMaterial({color:0x20252a});
  const sphere=new T.SphereGeometry(1,12,10);
  function ell(parent,mat,x,y,z,sx,sy,sz){const m=new T.Mesh(sphere,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;}
  const torso=ell(body,green,0,.82,0,.66,.45,.36);
  const belly=ell(body,cream,.16,.64,.02,.42,.27,.32);
  const breathMeshes=[torso,belly];
  const restScales=breathMeshes.map(m=>m.scale.clone());
  function breathe(amount){
    breathMeshes.forEach((m,i)=>{
      const s=restScales[i];
      m.scale.set(s.x*(1+amount*.018),s.y*(1+amount*.045),s.z*(1+amount*.065));
    });
  }
  ell(body,green,.40,1.11,0,.25,.44,.27).rotation.z=-.32;
  const head=new T.Group();head.position.set(.59,1.38,0);body.add(head);
  ell(head,green,0,0,0,.49,.35,.31);
  ell(head,green,.34,-.09,0,.39,.22,.26);
  const jaw=new T.Group();jaw.position.set(.12,-.15,0);head.add(jaw);
  ell(jaw,cream,.18,-.07,0,.32,.09,.23);
  const mouth=ell(jaw,black,.20,-.008,0,.27,.035,.19);mouth.visible=false;
  const eyes=[];
  for(const z of [-.27,.27]){eyes.push(ell(head,white,.10,.09,z,.135,.15,.055),ell(head,black,.15,.09,z*1.12,.057,.083,.035));ell(head,black,.53,-.04,z*.68,.035,.026,.025);}
  const eyeScales=eyes.map(e=>e.scale.y);
  const tail=new T.Group();tail.position.set(-.47,.82,0);body.add(tail);
  ell(tail,green,-.34,.04,0,.49,.17,.19).rotation.z=-.12;
  ell(tail,dark,-.77,.14,0,.34,.10,.11).rotation.z=-.27;
  const legs=[],arms=[];
  for(const z of [-.24,.24]){
    const leg=new T.Group();leg.position.set(-.05,.71,z);body.add(leg);legs.push(leg);
    ell(leg,dark,0,-.16,0,.19,.29,.15);
    ell(leg,green,.02,-.43,0,.12,.24,.11);
    ell(leg,cream,.13,-.61,0,.22,.10,.14);
    const arm=new T.Group();arm.position.set(.35,.82,z*1.1);body.add(arm);arms.push(arm);ell(arm,dark,.11,-.08,0,.22,.085,.09).rotation.z=-.55;
  }
  for(let i=0;i<4;i++)ell(body,dark,-.36+i*.19,1.19,0,.08,.13,.085);
  let stride=0,phase=0,landing=0;
  const damp=(from,to,rate,dt)=>T.MathUtils.lerp(from,to,1-Math.exp(-rate*dt));
  function reset(){stride=0;phase=0;landing=0;breathe(0);body.scale.set(1,1,1);body.position.y=0;body.rotation.z=0;legs.forEach(l=>l.rotation.z=0);arms.forEach(a=>a.rotation.z=0);head.rotation.z=0;head.position.set(.59,1.38,0);jaw.rotation.z=0;mouth.visible=false;tail.rotation.set(0,0,0);}
  return {root,reset,land(speed){landing=Math.min(1,Math.max(0,speed/8));},animate(p,t,dt,biteTime=null){
    root.position.set(p.x,p.y,0);
    // Face the input direction immediately, as in the accepted movement build.
    root.rotation.y=p.facing===1?0:Math.PI;
    const moving=Math.min(1,Math.abs(p.vx)/6.5);
    stride=damp(stride,p.grounded?moving:0,16,dt);
    phase+=dt*(5+moving*9);
    landing=Math.max(0,landing-dt*5);
    const compression=landing*landing*.16;
    const air=p.grounded?0:T.MathUtils.clamp(p.vy/9,-1,1);
    const squashY=1-compression+(p.grounded?0:Math.max(0,air)*.045);
    body.scale.set(1+compression*.55,squashY,1+compression*.35);
    // Idle breathing expands only the torso and belly; feet and root do not rise.
    // Fade the breath during running, jumping and landing recovery.
    const idleWeight=p.grounded?(1-Math.max(moving,stride))*(1-landing):0;
    breathe((.5-.5*Math.cos(t*3))*idleWeight);
    body.position.y=p.grounded?Math.abs(Math.sin(phase))*stride*.045:0;
    body.rotation.z=damp(body.rotation.z,p.grounded?-stride*.045:air*.10,14,dt);
    legs.forEach((leg,i)=>{
      const pose=p.grounded?Math.sin(phase+i*Math.PI)*stride*.57:(p.vy>0?(i?-.48:.38):(i?-.13:.18));
      leg.rotation.z=damp(leg.rotation.z,pose,22,dt);
    });
    arms.forEach((arm,i)=>{
      const pose=p.grounded?Math.sin(phase+i*Math.PI+Math.PI)*stride*.26:(p.vy>0?.32:-.18);
      arm.rotation.z=damp(arm.rotation.z,pose,15,dt);
    });
    tail.rotation.y=Math.sin(t*(3+moving*3))*(.07+moving*.13);
    tail.rotation.z=damp(tail.rotation.z,p.grounded?-.04*stride:-air*.12,10,dt);
    head.rotation.z=damp(head.rotation.z,p.grounded?Math.sin(t*3)*.025-Math.sin(phase)*stride*.035:-air*.07,12,dt);
    // Local jaw hinge and head lunge; the actual damage event is in combat.js.
    let open=0,lunge=0;
    if(biteTime!==null){
      open=biteTime<.09?biteTime/.09:biteTime<.14?1-(biteTime-.09)/.05:0;
      lunge=biteTime<.14?biteTime/.14:Math.max(0,1-(biteTime-.14)/.22);
    }
    jaw.rotation.z=-.55*open;mouth.visible=open>.12;
    head.position.x=.59+.30*lunge;
    const blinkPhase=t%4.3;
    const blink=blinkPhase<.16?1-.90*Math.sin(Math.PI*blinkPhase/.16):1;
    eyes.forEach((e,i)=>e.scale.y=eyeScales[i]*blink);
  }};
}
