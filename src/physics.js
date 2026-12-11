export const platforms=[
  {x:0,w:18,top:0},{x:18,w:18,top:0},{x:38,w:17,top:0},
  {x:5,w:3.4,top:1.55},{x:10,w:3.6,top:2.7},{x:15,w:3.5,top:1.55},
  {x:23,w:4,top:1.6},{x:29,w:3,top:1.1},{x:38,w:4,top:1.6}
];
export function newPlayer(){return {x:-5,y:0,vx:0,vy:0,grounded:true,facing:1,coyote:0.10,buffer:0};}
export function step(p,axis,jump,dt,knockback=false){
  if(knockback){axis=0;jump=false;p.buffer=0;}
  if(jump)p.buffer=.13;else p.buffer=Math.max(0,p.buffer-dt);
  p.coyote=p.grounded?.10:Math.max(0,p.coyote-dt);
  if(p.buffer>0&&p.coyote>0){p.vy=9.0;p.grounded=false;p.coyote=0;p.buffer=0;}
  const desired=axis*6.5;const delta=desired-p.vx;const accel=(axis?37:48)*dt;
  if(!knockback)p.vx+=Math.sign(delta)*Math.min(Math.abs(delta),accel);
  if(axis)p.facing=Math.sign(axis);
  p.x=Math.max(-8,Math.min(46,p.x+p.vx*dt));
  const oldY=p.y;p.vy-=23*dt;p.y+=p.vy*dt;p.grounded=false;
  if(p.vy<=0){
    let landing=-Infinity;
    for(const b of platforms)if(Math.abs(p.x-b.x)<b.w/2+.25&&oldY>=b.top-.001&&p.y<=b.top)landing=Math.max(landing,b.top);
    if(landing>-Infinity){p.y=landing;p.vy=0;p.grounded=true;}
  }
  if(p.y < -8){Object.assign(p,newPlayer());return true;}
  return false;
}
