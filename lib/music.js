import { CFG } from './config';

// Jingle Bells (общественное достояние): мелодия + бас + бубенцы, синтез через Web Audio
const MEL=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[67,1],[67,1],[65,1],[62,1],[60,4]];
const BS='CCCCFFCGCCCCFFGC',R={C:36,F:41,G:43},B=.26; // B — длительность доли (меньше = быстрее)
let ac,master,cur,nb,loopT,playing=false;
const fq=m=>440*2**((m-69)/12);
function tone(m,t0,d){[[1,1],[2,.3],[3,.12],[4.2,.07]].forEach(([k,a])=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=fq(m+12)*k;v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(a*.45,t0+.008);v.gain.exponentialRampToValueAtTime(.0001,t0+d+.45);o.connect(v);v.connect(cur);o.start(t0);o.stop(t0+d+.5)})}
function bs(m,t0){const o=ac.createOscillator(),v=ac.createGain();o.type='triangle';o.frequency.value=fq(m);v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(.5,t0+.01);v.gain.exponentialRampToValueAtTime(.001,t0+B*1.8);o.connect(v);v.connect(cur);o.start(t0);o.stop(t0+B*2)}
function bell(t0,a){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=6500;v.gain.setValueAtTime(a,t0);v.gain.exponentialRampToValueAtTime(.001,t0+.06);s.connect(f);f.connect(v);v.connect(cur);s.start(t0);s.stop(t0+.08)}
function sched(){if(!playing)return;cur=ac.createGain();cur.connect(master);const s=ac.currentTime+.1;let t0=s;
MEL.forEach(([m,b])=>{tone(m,t0,b*B);t0+=b*B});
for(let i=0;i<16;i++){const r=R[BS[i]],b0=s+i*4*B;bs(r,b0);bs(r+7,b0+2*B)}
for(let k=0;k<128;k++)bell(s+k*B/2,k%2?.18:.4);
loopT=setTimeout(sched,(t0-ac.currentTime+.6)*1000)}
/** music(true) — включить, music(false) — выключить. Возвращает, играет ли музыка. */
let el;
export function music(on){
  // своя песня: файл лежит в public/music/, путь указан в CFG.song
  if(CFG.song){
    try{
      if(!el){el=new Audio(CFG.song);el.loop=true;el.volume=CFG.volume??.7}
      if(on){const r=el.play();if(r&&r.catch)r.catch(()=>{})}else el.pause();
    }catch(e){}
    return on;
  }
  try{
    if(on){
      if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.2;master.connect(ac.destination);nb=ac.createBuffer(1,Math.floor(ac.sampleRate*.1),ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
      ac.resume();if(!playing){playing=true;sched()}
    }else{playing=false;clearTimeout(loopT);if(cur)cur.disconnect()}
  }catch(e){}
  return playing;
}
