/* KAJOL GLORY — floating ember particles behind the page (VIP red theme) */
(function(){
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var c=document.createElement("canvas");c.id="kj-embers";document.body.insertBefore(c,document.body.firstChild);
  var x=c.getContext("2d"),w,h,dpr=Math.min(window.devicePixelRatio||1,2),P=[];
  var N=window.innerWidth<600?28:60;
  function size(){w=c.width=innerWidth*dpr;h=c.height=innerHeight*dpr}
  function mk(init){return{x:Math.random()*w,y:init?Math.random()*h:h+10,r:(Math.random()*2.2+.6)*dpr,v:(Math.random()*.6+.25)*dpr,d:(Math.random()-.5)*.4*dpr,a:Math.random()*.6+.25,p:Math.random()*6.28}}
  size();for(var i=0;i<N;i++)P.push(mk(true));
  addEventListener("resize",size);
  function tick(t){
    x.clearRect(0,0,w,h);
    for(var i=0;i<P.length;i++){var p=P[i];
      p.y-=p.v;p.x+=p.d+Math.sin(t/900+p.p)*.35*dpr;
      if(p.y<-10){P[i]=mk(false);continue}
      var al=p.a*Math.min(1,p.y/(h*.35)),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
      g.addColorStop(0,"rgba(255,90,100,"+al*.8+")");g.addColorStop(.4,"rgba(255,42,69,"+al*.55+")");g.addColorStop(1,"rgba(255,42,69,0)");
      x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.283);x.fill()}
    if(!document.hidden)requestAnimationFrame(tick);else setTimeout(function(){requestAnimationFrame(tick)},500)}
  requestAnimationFrame(tick);
})();
