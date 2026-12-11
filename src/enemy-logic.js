export const enemySpecs=[
  {x:17,y:0,minX:15.5,maxX:19.2,facing:1,hp:1,reward:3},
  {x:34,y:0,minX:32,maxX:36.8,facing:-1,hp:1,reward:3}
];
export const enemyRewardTotal=enemySpecs.reduce((n,e)=>n+e.reward,0);
export function moveEnemy(e,p,dt){
  const dx=p.x-e.x;
  const chasing=Math.abs(dx)<3.2&&Math.abs(p.y-e.y)<.9;
  if(chasing&&Math.abs(dx)>.1)e.facing=Math.sign(dx);
  const oldX=e.x;
  e.x=Math.max(e.minX,Math.min(e.maxX,e.x+e.facing*(chasing?1.85:1.15)*dt));
  if(!chasing&&(e.x<=e.minX||e.x>=e.maxX))e.facing=e.x<=e.minX?1:-1;
  return Math.abs(e.x-oldX)/dt;
}
export function contactEnemy(e,p){
  return e.hp>0&&Math.abs(e.x-p.x)<.83&&p.y-e.y<.74&&p.y-e.y>-.65;
}
export function newHealth(){return {hearts:3,invulnerable:0,knockback:0};}
export function tickHealth(h,dt){
  h.invulnerable=Math.max(0,h.invulnerable-dt);
  h.knockback=Math.max(0,h.knockback-dt);
}
export function takeDamage(h,p,e){
  if(h.invulnerable>0||h.hearts<=0)return false;
  h.hearts--;h.invulnerable=1.2;h.knockback=.22;
  p.vx=(Math.sign(p.x-e.x)||-p.facing)*5.5;p.vy=4.6;
  p.grounded=false;p.coyote=0;p.buffer=0;
  return true;
}
