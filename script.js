(function(){
  var env=document.getElementById('env'),intro=document.getElementById('intro'),done=false;
  var bgm=document.getElementById('bgm'),mb=document.getElementById('mute');
  bgm.volume=.6;
  function setBtn(){mb.classList.toggle('off',bgm.paused);mb.setAttribute('aria-label',bgm.paused?'Play music':'Mute music')}
  bgm.addEventListener('play',setBtn);bgm.addEventListener('pause',setBtn);
  mb.addEventListener('click',function(){if(bgm.paused){bgm.play().catch(function(){})}else{bgm.pause()}});
  var evs=['pointerdown','touchend','click','keydown','wheel'];
  function stopKick(){evs.forEach(function(e){document.removeEventListener(e,kick,true)})}
  function kick(e){if(e&&e.target&&mb.contains(e.target))return;bgm.play().then(stopKick).catch(function(){})}
  evs.forEach(function(e){document.addEventListener(e,kick,true)});
  bgm.play().then(stopKick).catch(function(){});
  function open(){
    if(done)return;done=true;env.classList.add('open');bgm.play().catch(function(){});
    document.getElementById('tap').style.visibility='hidden';
    setTimeout(function(){intro.classList.add('gone');window.scrollTo(0,0)},2600);
  }
  env.addEventListener('click',open);
  env.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  var target=new Date('2026-12-09T10:00:00+08:00').getTime();
  function tick(){
    var diff=target-Date.now(),n=document.getElementById('note');
    if(diff<=0){document.getElementById('count').style.display='none';n.textContent='The celebration is here!';return}
    var s=Math.floor(diff/1000);
    document.getElementById('d').textContent=Math.floor(s/86400);
    document.getElementById('h').textContent=Math.floor(s%86400/3600);
    document.getElementById('m').textContent=Math.floor(s%3600/60);
    document.getElementById('s').textContent=s%60;
    n.textContent=diff<86400000?(new Date(target).toDateString()===new Date().toDateString()?'It all begins today.':'It all begins tomorrow morning.'):'';
  }
  tick();setInterval(tick,1000);
})();

(function(){
  var c=document.getElementById('fx'),x=c.getContext('2d'),c2=document.getElementById('fx2'),x2=c2.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,2),P=[],G=[],t=0;
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c2.width=c.width;c2.height=c.height;x.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var cols=['#b3162b','#d4283f','#8c1022'];
  function petal(top){return{x:Math.random()*W,y:top?-30:Math.random()*H,s:11+Math.random()*14,v:.7+Math.random()*1.1,w:Math.random()*6,a:Math.random()*6.28,r:(Math.random()-.5)*.04,c:cols[Math.random()*3|0]}}
  var n=W<600?30:60,i;
  for(i=0;i<n;i++)P.push(petal(false));
  for(i=0;i<(W<600?90:170);i++)G.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3.2,p:Math.random()*6.28,s:.02+Math.random()*.05});
  function draw(){
    x.clearRect(0,0,W,H);
    G.forEach(function(g){g.p+=g.s;g.y-=.2;if(g.y<-10)g.y=H+10;x.globalAlpha=.2+.8*(Math.sin(g.p)+1)/2;x.fillStyle='#f6dd92';x.shadowColor='#ffd76a';x.shadowBlur=g.r*3;x.beginPath();if(g.r>2.2){var q=g.r*2.2,k=g.r*.35;x.moveTo(g.x,g.y-q);x.quadraticCurveTo(g.x+k,g.y-k,g.x+q,g.y);x.quadraticCurveTo(g.x+k,g.y+k,g.x,g.y+q);x.quadraticCurveTo(g.x-k,g.y+k,g.x-q,g.y);x.quadraticCurveTo(g.x-k,g.y-k,g.x,g.y-q)}else{x.arc(g.x,g.y,g.r,0,6.283)}x.fill();x.shadowBlur=0});
    x.globalAlpha=1;
    P.forEach(function(p,k){
      p.y+=p.v;p.x+=Math.sin(t*.02+p.w)*.5;p.a+=p.r;
      if(p.y>H+30)P[k]=petal(true);
      x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(t*.03+p.w)*.5+.6);
      x.fillStyle=p.c;x.beginPath();x.ellipse(0,0,p.s*.55,p.s,0,0,6.283);x.fill();x.restore();
    });
    x.globalAlpha=1;t++;
    x2.clearRect(0,0,c2.width,c2.height);x2.drawImage(c,0,0);
  }
  draw();
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){(function loop(){draw();requestAnimationFrame(loop)})()}
})();
