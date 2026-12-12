import * as T from 'three';
import {createInput} from './input.js';
import {createDino} from './dino.js';
import {createWorld} from './world.js';
import {createDust} from './particles.js';
import {createBite,nearestTarget} from './combat.js';
import {createEnemies} from './enemies.js';
import {createObjectives} from './objectives.js';
import {createLevelMarkers} from './level-markers.js';
import {newProgress,checkpointAt,spawnAtCheckpoint,updateExit,completionSummary} from './level-progress.js';
import {newHealth,tickHealth,takeDamage} from './enemy-logic.js';
import {getLevel,countRewards} from './levels.js';
import {mapHref,world,versionedHref} from './map-logic.js';
import {browserProgressStorage,loadProgress,saveProgress,recordCompletion,nodeStatus,completionCount} from './adventure-progress.js';
import {createBreakables} from './breakables.js';
import {newPlayer,step} from './physics.js';
import {sound,pauseMusic} from './audio.js';
import {worldSummary,worldMilestone} from './world-summary.js';
import pkg from '../package.json';
const game=document.querySelector('#game'), error=document.querySelector('#error');
function fail(e){error.hidden=false;error.textContent='Unable to run the game. WebGL 2 is required. Try another browser or enable hardware acceleration.\n'+(e?.message||e);}
try{start();}catch(e){console.error(e);fail(e);}
function start(){
  const level=getLevel(new URLSearchParams(location.search).get('level'));
  const enemyRewardTotal=countRewards(level.enemies);
  const zoneLabel=document.querySelector('#zone-name');
  let lastZone='';
  function showZone(x){if(!level.zones)return;const z=level.zones.findLast(s=>x>=s.x)?.name||level.zones[0].name;if(z!==lastZone){lastZone=z;zoneLabel.hidden=false;zoneLabel.textContent=z;}}
  const returnToMap=()=>location.assign(versionedHref(mapHref(location.pathname,level.id),pkg.version));
  document.querySelector('#back-map').addEventListener('click',()=>{if(confirm('Return to the world map? Your current level run will reset.'))returnToMap();});
  document.querySelector('#results-map').addEventListener('click',returnToMap);
  const worldButton=document.querySelector('#results-world');
  worldButton.addEventListener('click',()=>location.assign(versionedHref('?summary=1',pkg.version)));
  document.querySelector('#level-name').textContent=level.id+' · '+level.name;
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  game.prepend(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('Graphics context lost. Reload the page.');});
  const crystal=level.theme==='crystal',canopy=level.theme==='canopy';
  const sky=crystal?0x454862:canopy?0xf0cda0:0xa6d9dc;
  const scene=new T.Scene();scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,22,64);
  const camera=new T.PerspectiveCamera(45,1,.1,100);
  scene.add(new T.HemisphereLight(crystal?0xc5dcff:0xfff6dd,crystal?0x57546d:0x526e60,2.1));
  const light=new T.DirectionalLight(crystal?0xc8d7ff:canopy?0xffd39a:0xffe8bc,2.2);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-13,right:13,top:12,bottom:-12,near:.5,far:45});light.shadow.bias=-.0005;scene.add(light,light.target);
  const gems=createWorld(scene,level),dino=createDino(),dust=createDust(scene);scene.add(dino.root);
  const input=createInput(),p=newPlayer(level);let count=0,camX=p.x+1.5,camY=Math.max(1.5,p.y+1.2);showZone(p.x);
  const hint=document.querySelector('#hint'),gemLabel=document.querySelector('#gems'),fps=document.querySelector('#fps');
  document.querySelector('#version').textContent='v'+pkg.version;
  const originalHint=hint.innerHTML;
  const progress=newProgress(),markers=createLevelMarkers(scene,level);
  const checkpointLabel=document.querySelector('#checkpoint'),resultsPanel=document.querySelector('#results-panel');
  const resultStats=document.querySelector('#result-stats'),resultTitle=document.querySelector('#result-title');
  let paused=false;
  const pausePanel=document.querySelector('#pause-panel');
  function openPause(){if(paused)return;paused=true;input.setEnabled(false);jump=attack=false;acc=0;pauseMusic(true);pausePanel.hidden=false;document.querySelector('#resume-level').focus();}
  function resumePause(){if(pausePanel.hidden)return;pausePanel.hidden=true;input.setEnabled(true);jump=attack=false;acc=0;paused=false;pauseMusic(false);document.activeElement?.blur();}
  document.querySelector('#pause-level').addEventListener('click',openPause);
  document.querySelector('#resume-level').addEventListener('click',resumePause);
  document.querySelector('#pause-restart').addEventListener('click',()=>{if(confirm('Restart this level? Your best completed records will stay saved.'))reset();});
  document.querySelector('#pause-map').addEventListener('click',()=>{if(confirm('Return to world map? Your current level run will reset.'))returnToMap();});
  window.addEventListener('keydown',e=>{if(e.code==='Escape'&&!e.repeat){if(!pausePanel.hidden)resumePause();else if(!paused)openPause();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)openPause();});
  const health=newHealth(),healthLabel=document.querySelector('#health'),notice=document.querySelector('#notice');
  let noticeTime=0;
  const breakables=createBreakables(scene,collect,enemyRewardTotal,level);
  const enemies=createEnemies(scene,e=>breakables.releaseRewards(e),level);
  const objectives=createObjectives(scene,objectiveEvent,level);
  const eggLabel=document.querySelector('#eggs'),friendLabel=document.querySelector('#friends');
  const bite=createBite(p=>{
    sound('bite');
    const target=nearestTarget([...breakables.targets,...enemies.targets,...objectives.targets],p);
    if(!target)return;
    if(enemies.targets.includes(target))enemies.hit(target);else if(objectives.targets.includes(target))objectives.hit(target);else breakables.hitTarget(target);
  });
  const total=gems.length+breakables.total+enemyRewardTotal;
  function showHealth(){
    healthLabel.textContent='♥'.repeat(health.hearts)+'♡'.repeat(3-health.hearts);
    healthLabel.setAttribute('aria-label',health.hearts+' of 3 hearts');
  }
  function message(text){notice.textContent=text;noticeTime=1.8;notice.hidden=false;}
  showHealth();
  function moveToCheckpoint(){
    Object.assign(p,newPlayer(level),spawnAtCheckpoint(progress,level));
    input.clear();dino.reset();dust.clear();bite.reset();jump=attack=false;
    camX=p.x+1.5;camY=Math.max(1.5,p.y+1.2);
  }
  function respawnAfterDefeat(){
    moveToCheckpoint();Object.assign(health,newHealth());health.invulnerable=1.2;
    showHealth();message('Try again! Your progress is safe.');
  }
  function showObjectives(){
    const o=objectives.progress();
    eggLabel.textContent='🥚 '+o.eggs+' / '+objectives.eggTotal;
    friendLabel.textContent='🦕 '+o.friends+' / '+objectives.friendTotal;
    markers.update(progress.checkpoint,o.complete);
    if(o.complete&&count===total)hint.textContent='100% collected! Head to the exit.';
    else if(o.complete)hint.textContent='All friends and eggs safe! Head to the exit.';
    else if(count===total)hint.textContent='All amber collected! Find the remaining eggs and friends.';
  }
  function objectiveEvent(kind){
    sound(kind);showObjectives();
    const o=objectives.progress();
    message(o.complete?'All eggs and friends rescued!':kind==='egg'?'Egg recovered!':'Friend rescued!');
  }
  function collect(){sound('amber');count++;gemLabel.textContent='◆ '+count+' / '+total;showObjectives();}
  function showCheckpoint(){checkpointLabel.textContent=progress.checkpoint<0?'⚑ Start':'⚑ '+(progress.checkpoint+1)+'/'+level.checkpoints.length;markers.update(progress.checkpoint,objectives.progress().complete);}
  function finishLevel(){
    const s=completionSummary(objectives.progress(),count,total);
    const storage=browserProgressStorage(),before=loadProgress(storage);
    const after=recordCompletion(before,level.id,s);
    const saved=saveProgress(storage,after);
    const unlocked=world.nodes.find(n=>nodeStatus(before,n.levelId)==='locked'&&nodeStatus(after,n.levelId)!=='locked');
    const stats=worldSummary(after),milestone=saved?worldMilestone(before,after):null;
    worldButton.hidden=!saved||!stats.complete;
    worldButton.textContent=milestone?'Celebrate victory!':'World statistics';
    document.querySelector('#result-unlock').textContent=!saved?'Browser storage unavailable. Completion could not be retained on the map.':milestone==='champion'?'Golden Amber Champion! Every trail perfected.':milestone==='complete'?'Fernleaf Valley complete! All eggs and friends are safe.':unlocked?getLevel(unlocked.levelId).name+' unlocked!':stats.complete?'All trails completed!':'Completion record updated.';
    paused=true;input.setEnabled(false);bite.reset();jump=attack=false;acc=0;p.vx=0;pauseMusic(true);sound(milestone?'world':'complete');
    resultTitle.textContent=milestone==='champion'?'Golden Amber Champion!':milestone==='complete'?'World Complete!':s.perfect?'100% Complete!':'Level Complete!';
    resultStats.textContent='🥚 Eggs: '+s.eggs+' / '+objectives.eggTotal+'  ·  🦕 Friends: '+s.friends+' / '+objectives.friendTotal+'  ·  ◆ Amber: '+s.amber+' / '+s.total;
    resultsPanel.hidden=false;document.querySelector('#explore').focus();
  }
  document.querySelector('#explore').addEventListener('click',()=>{input.setEnabled(true);jump=attack=false;acc=0;paused=false;pauseMusic(false);resultsPanel.hidden=true;document.activeElement?.blur();hint.textContent=count===total?'100% complete! Exit again or replay.':'Level complete! Explore for remaining amber.';});
  document.querySelector('#replay').addEventListener('click',reset);
  showObjectives();showCheckpoint();
  gemLabel.textContent='◆ 0 / '+total;
  function reset(){paused=false;pausePanel.hidden=true;input.setEnabled(true);pauseMusic(false);document.activeElement?.blur();resultsPanel.hidden=true;Object.assign(progress,newProgress());Object.assign(p,newPlayer(level));input.clear();dino.reset();dust.clear();breakables.reset();enemies.reset();objectives.reset();bite.reset();Object.assign(health,newHealth());showHealth();notice.hidden=true;noticeTime=0;dino.root.visible=true;jump=false;attack=false;acc=0;count=0;camX=p.x+1.5;camY=Math.max(1.5,p.y+1.2);for(const g of gems){g.collected=false;g.mesh.visible=true;}gemLabel.textContent='◆ 0 / '+total;hint.innerHTML=originalHint;showObjectives();showCheckpoint();}
  document.querySelector('#reset').addEventListener('click',reset);
  function resize(){const w=Math.max(1,game.clientWidth),h=Math.max(1,game.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  window.addEventListener('resize',resize);resize();
  let last=performance.now(),acc=0,elapsed=0,frames=0,fpsTime=0,jump=false,attack=false;const fixed=1/120;
  function frame(now){
    requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;frames++;fpsTime+=dt;
    if(fpsTime>=.5){fps.textContent=Math.round(frames/fpsTime)+' FPS';frames=0;fpsTime=0;}
    if(paused){acc=0;return;}
    elapsed+=dt;acc+=dt;
    jump=input.takeJump()||jump;attack=input.takeAttack()||attack;
    while(acc>=fixed){
      const wasGrounded=p.grounded,oldVy=p.vy;
      tickHealth(health,fixed);
      const fell=step(p,input.axis(),jump,fixed,health.knockback>0,level);jump=false;acc-=fixed;
      if(fell){moveToCheckpoint();health.knockback=0;health.invulnerable=Math.max(health.invulnerable,1.2);message('Back to safety!');}
      else if(p.vy>oldVy+4&&!p.grounded){sound('jump');}
      else if(!wasGrounded&&p.grounded&&oldVy < -2){dino.land(-oldVy);dust.land(p.x,p.y,-oldVy);}
      enemies.update(p,fixed);
      bite.update(p,attack&&health.knockback===0,fixed);attack=false;
      const contact=enemies.contact(p);
      if(contact&&takeDamage(health,p,contact)){
        sound('damage');bite.reset();showHealth();
        if(health.hearts===0)respawnAfterDefeat();else message('Ouch!');
      }
      breakables.update(p,fixed,elapsed);objectives.update(p,fixed,elapsed);
      const nextCheckpoint=checkpointAt(p,progress,level);
      if(nextCheckpoint>=0){progress.checkpoint=nextCheckpoint;sound('checkpoint');showCheckpoint();message('Checkpoint reached!');}
    }
    showZone(p.x);dino.animate(p,elapsed,dt,bite.time);dust.update(dt);
    dino.root.visible=health.invulnerable<=0||Math.floor(health.invulnerable*14)%2===0;
    noticeTime=Math.max(0,noticeTime-dt);if(noticeTime===0)notice.hidden=true;
    for(const g of gems){if(g.collected)continue;g.mesh.rotation.y=elapsed*2.1;g.mesh.position.y=g.y+Math.sin(elapsed*3+g.x)*.11;if(Math.abs(p.x-g.x)<.72&&Math.abs(p.y+.7-g.mesh.position.y)<.8){g.collected=true;g.mesh.visible=false;collect();}}
    const exit=updateExit(progress,p,objectives.progress(),level);
    if(exit==='locked')message('Recover every egg and rescue every friend first!');
    if(exit==='complete')finishLevel();
    camX+=(p.x+1.5-camX)*(1-Math.exp(-6*dt));camY+=(Math.max(1.5,p.y+1.2)-camY)*(1-Math.exp(-4*dt));
    const distance=camera.aspect<1?13:10.5;camera.position.set(camX,camY+3.5,distance);camera.lookAt(camX,camY,0);
    light.position.set(camX-3,12,7);light.target.position.set(camX,0,0);renderer.render(scene,camera);
  }
  requestAnimationFrame(frame);
}
