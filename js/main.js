const cur=document.getElementById('cursor'),curR=document.getElementById('cursorRing');
if(cur&&curR){
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=(mx-4)+'px';cur.style.top=(my-4)+'px';});
  (function a(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;curR.style.left=(rx-18)+'px';curR.style.top=(ry-18)+'px';requestAnimationFrame(a);})();
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.style.transform='scale(2.5)';curR.style.transform='scale(1.5)';curR.style.borderColor='rgba(200,169,110,.7)';});
    el.addEventListener('mouseleave',()=>{cur.style.transform='scale(1)';curR.style.transform='scale(1)';curR.style.borderColor='rgba(200,169,110,.4)';});
  });
}
const revEls=document.querySelectorAll('.reveal');
const io=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.07,rootMargin:'0px 0px -24px 0px'});
revEls.forEach(el=>io.observe(el));
const secs=document.querySelectorAll('section[id]'),navAs=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let c='';secs.forEach(s=>{if(window.scrollY>=s.offsetTop-130)c=s.id;});
  navAs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+c));
  document.getElementById('nav').style.background=window.scrollY>60?'rgba(13,13,18,.98)':'';
},{passive:true});