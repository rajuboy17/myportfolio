// Loader
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),900));
document.getElementById('yr').textContent=new Date().getFullYear();

// Nav
const nav=document.getElementById('nav'),menu=document.getElementById('menu'),bar=document.getElementById('progress');
document.getElementById('burger').onclick=()=>menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>menu.classList.remove('open'));
addEventListener('scroll',()=>{
  nav.classList.toggle('solid',scrollY>40);
  bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
});

// Typing effect
const words=['MCA Student','Full-Stack Developer','Python & Java Learner','Problem Solver'];
let w=0,c=0,del=false;const el=document.getElementById('typed');
(function type(){
  const word=words[w];
  el.textContent=word.slice(0,del?--c:++c);
  let t=del?50:110;
  if(!del&&c===word.length){del=true;t=1400}
  else if(del&&c===0){del=false;w=(w+1)%words.length;t=300}
  setTimeout(type,t);
})();

// Reveal + counters + skill bars
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('show');
  e.target.querySelectorAll('.skill').forEach(s=>s.querySelector('i').style.width=s.dataset.l+'%');
  e.target.querySelectorAll('[data-n]').forEach(n=>{
    const to=+n.dataset.n;let v=0;
    const id=setInterval(()=>{v+=Math.ceil(to/40);if(v>=to){v=to;clearInterval(id)}n.textContent=v},35);
  });
  io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(r=>io.observe(r));

// 3D tilt on cards
document.querySelectorAll('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

// Contact form -> opens email client
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const n=fn.value,m=fm.value,em=fe.value;
  location.href=`mailto:rajuboy17092004@gmail.com?subject=${encodeURIComponent('Portfolio message from '+n)}&body=${encodeURIComponent(m+'\n\nFrom: '+n+' ('+em+')')}`;
});

// Particle background
const cv=document.getElementById('bg'),cx=cv.getContext('2d');let P=[],mx=-999,my=-999;
function size(){cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:Math.min(80,innerWidth/16)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
size();addEventListener('resize',size);
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function draw(){
  cx.clearRect(0,0,cv.width,cv.height);
  P.forEach((p,i)=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>cv.width)p.vx*=-1;if(p.y<0||p.y>cv.height)p.vy*=-1;
    cx.fillStyle='rgba(34,211,238,.6)';cx.beginPath();cx.arc(p.x,p.y,1.4,0,7);cx.fill();
    for(let j=i+1;j<P.length;j++){
      const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<120){cx.strokeStyle=`rgba(34,211,238,${.12*(1-d/120)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}
    }
    const dm=Math.hypot(p.x-mx,p.y-my);
    if(dm<160){cx.strokeStyle=`rgba(245,184,107,${.3*(1-dm/160)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mx,my);cx.stroke()}
  });
  requestAnimationFrame(draw);
})();
