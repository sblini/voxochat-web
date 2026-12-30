// The gift battle on the Games page. The effects are the app's own (battle_fx.dart, decision 0101), drawn on a canvas:
// red burns, blue freezes. The crowd, its gifts and the score are made up; a visitor can join in.
const T=['Spark','Flame','Blaze','Inferno','Supernova'],FROM=[0,8000,30000,90000,250000];
const RED=[['#FFE2B8','#FF7A3A','#E8281A','#6A0A10'],['#FFF3C8','#FFA62E','#F4570C','#7A1A04'],['#FFFFE2','#FFDC40','#FF9C00','#8A3A00'],['#FFF0FF','#FF74D8','#E01F96','#560A5A']];
const BLUE=[['#DFF0FF','#62ADFF','#2563EB','#0B2270'],['#E8FFFF','#45E8FF','#0AA2DC','#063B72'],['#F0FFF6','#4DFFC4','#0CC48C','#045440'],['#F7EEFF','#BE90FF','#7C3AED','#28096C']];
const RAIN=Array.from({length:24},(_,i)=>{const h=i*15;return['#FFFFFF',`hsl(${h} 100% 68%)`,`hsl(${(h+40)%360} 95% 54%)`,`hsl(${(h+80)%360} 90% 22%)`]});
export const HEAT=T.map((t,i)=>[t,FROM[i]]);
export const heatOf=p=>FROM.findLastIndex(f=>p>=f);
/** Four colours from the hottest to the darkest; Supernova runs through the rainbow. Side 0 is red, 1 is blue. */
export const ramp=(side,heat,t=0)=>heat>3?RAIN[((t*90+(side?180:0))%360/15|0)%24]:(side?BLUE:RED)[heat];
const GOLD=RED[2],{PI,sin,cos,min,max,hypot,atan2,random,exp}=Math,rnd=(a,b)=>a+random()*(b-a),any=l=>l[random()*l.length|0];

/* one white flame, ice shard and spark, kept in every colour they are needed in */
const SIZE={f:[64,80],i:[24,64],s:[8,64]},made=new Map;
const sprite=(k,c)=>{const id=k+c;let s=made.get(id);if(s)return s;const[w,h]=SIZE[k];s=document.createElement('canvas');s.width=w;s.height=h;const x=s.getContext('2d');
 if(k==='f'){x.scale(1,1.25);const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffbb');g.addColorStop(.55,'#ffffff44');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,64,64);x.setTransform(1,0,0,1,0,0)}
 else{x.fillStyle='#fff';x.beginPath();if(k==='i'){x.moveTo(12,0);x.lineTo(24,32);x.lineTo(12,64);x.lineTo(0,32)}else x.roundRect(1,0,6,64,3);x.fill()}
 x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,w,h);if(made.size>600)made.clear();made.set(id,s);return s};

export class Fx{
 constructor(canvas,say=x=>x){this.cv=canvas;this.x=canvas.getContext('2d');this.say=say;this.t=0;this.bits=[];this.comets=[];this.rings=[];this.pops=[];this.words=[];this.bolts=[];this.boltAt=0;this.share=.5;this.flash=0;this.shake=0;this.pts=[0,0];this.pics={};this.font=getComputedStyle(document.body).fontFamily}
 /** Where things are, in pixels from the stage's corner; [pad] is how far flames may reach outside it. */
 place(w,h,pad,red,blue,bar){this.phone=w<620;this.k=this.phone?.6:1;this.most=this.phone?600:1400;this.w=w;this.h=h;this.pad=pad;this.side=[red,blue];this.bar=bar;
  const d=this.d=min(devicePixelRatio||1,this.phone?2:1.5);this.cv.width=(w+pad*2)*d;this.cv.height=(h+pad*2)*d}
 heat(s){return heatOf(this.pts[s])}
 ramp(s){return ramp(s,this.heat(s),this.t)}
 get lead(){return this.pts[0]>=this.pts[1]?0:1}
 get quiet(){return!(this.bits.length||this.comets.length||this.rings.length||this.pops.length||this.words.length||this.flash>.01)}
 add(k,x,y,vx,vy,life,size,c,g=0,a=0,spin=0){if(this.bits.length<this.most)this.bits.push({k,x,y,vx,vy,life,size,c,g,a,spin,age:0})}
 flame(x,y,c,o={}){const k=this.k;this.add('f',x,y,o.vx??rnd(-14,14),o.vy??rnd(-120,-50)*k,o.life??rnd(.4,.9),o.size??rnd(12,28)*k,c,0,rnd(0,6))}
 spark(x,y,c,speed){const a=rnd(0,PI*2),s=rnd(.3,1)*speed*this.k;this.add('s',x,y,cos(a)*s,sin(a)*s-60*this.k,rnd(.4,1),rnd(2,4.5)*this.k,c,320*this.k)}
 /** Fire for red; for blue, frost with flying ice. */
 puff(s,x,y,c,o={}){const k=this.k;if(s&&random()<.4)this.add('i',x,y,(o.vx||0)*.5+rnd(-40,40)*k,(o.vy||0)*.3+rnd(-40,12)*k,rnd(.5,1.2),rnd(5,13)*k,c,40,rnd(0,6),rnd(-4,4));else this.flame(x,y,c,o)}
 burst(s,x,y,c,p){const n=[26,60,150][p-1]*(this.phone?.5:1);for(let i=0;i<n;i++){this.spark(x,y,c,[260,430,680][p-1]);if(i&1)continue;const a=rnd(0,PI*2),v=rnd(40,[120,220,360][p-1])*this.k;this.puff(s,x,y,c,{vx:cos(a)*v,vy:sin(a)*v,size:rnd(16,[30,46,74][p-1])*this.k})}}
 ring(x,y,r,c,age=0){this.rings.push({x,y,r,c,age})}
 word(text,y,size,top,bottom,life,o={}){if(this.words.length>4)this.words.shift();this.words.push({text,x:o.x??this.w/2,y:o.x?y:this.h*y,size:size*(this.phone?.62:1),top,bottom,life,wide:o.wide??this.w*.9,age:0})}
 mid(s){const r=this.side[s];return[r.x+r.w/2,r.y+r.h/2]}
 aim(s){const r=this.side[s];return[r.x+r.w/2,r.y+r.h*.46]}
 /** The new score: says who takes the lead and which side got hotter. */
 score(pts,names){const was=this.pts,old=[0,1].map(s=>heatOf(was[s])),a=Math.sign(was[0]-was[1]);this.pts=pts;const b=Math.sign(pts[0]-pts[1]);
  if(b&&b!==a){const c=this.ramp(this.lead);this.word(this.say(names[this.lead]+' takes the lead!'),.84,34,c[0],c[1],1.6);this.ring(this.w/2,this.h/2,300*this.k,c[1]);this.shake=max(this.shake,7*this.k)}
  for(const s of[0,1])if(this.heat(s)>old[s]){const c=this.ramp(s),[x,y]=this.mid(s);this.word(this.say(T[this.heat(s)]).toUpperCase()+'!',.24,56,c[0],c[1],1.6);this.ring(x,y,260*this.k,c[1]);this.burst(s,x,y,c,2);this.shake=max(this.shake,10*this.k)}}
 /** A gift flies to its player; [hit] runs when it lands. */
 gift(s,id,price,from,hit){const c={s,id,price,p:price>=18000?3:price>=3500?2:1,from,t:0,x:from[0],y:from[1],hit};if(this.comets.length<8)this.comets.push(c);else this.land(c,true)}
 land(f,small){f.hit();const[x,y]=this.aim(f.s),c=this.ramp(f.s),p=f.p,k=this.k;this.burst(f.s,x,y,c,small?1:p);if(small)return;
  for(let i=0;i<p;i++)this.ring(x,y,[90,170,320][p-1]*k,c[1],-i*.1);this.shake=max(this.shake,[3,8,18][p-1]*k);this.flash=max(this.flash,[0,.18,.42][p-1]);this.flashC=c[1];
  const size=[64,104,170][p-1]*(this.phone?.6:1);this.pops.push({id:f.id,x,y,size,life:p>2?1.6:1,age:0});
  this.word(this.say('+'+f.price.toLocaleString('en-US')),y+size*.62,[24,32,46][p-1],'#FFFFFF',c[1],1.4,{x,wide:this.side[f.s].w*.94})}
 count(n){this.word(''+n,.26,n<4?130:96,'#FFFFFF',n<4?'#FF3030':'#FFB040',.85);this.shake=max(this.shake,(12-n)*.7*this.k)}
 won(s){const r=this.side[s],[x,y]=this.mid(s);this.winner=s;this.word(this.say('WINNER'),r.y+r.h*.72,58,'#FFFBE0','#FFB400',6,{x,wide:r.w*.9});for(let i=0;i<3;i++)this.ring(x,y,(240+i*110)*this.k,'#FFC62E',-i*.12);this.flash=.5;this.flashC='#FFB400';this.shake=max(this.shake,14*this.k)}
 rate(perSecond,dt){const v=perSecond*dt*(this.last?1.7:1)*(this.phone?.5:1);return v<=0?0:(v|0)+(random()<v%1?1:0)}
 step(dt){dt=min(dt,.05);this.t+=dt;const all=this.pts[0]+this.pts[1],want=all?min(.96,max(.04,this.pts[0]/all)):.5;this.share+=(want-this.share)*min(1,dt*5);
  if(this.running)this.burn(dt);if(this.winner!=null)this.party(dt);
  for(const f of this.comets){f.t+=dt/(f.p===3?1:.7);const e=min(1,f.t),q=e*e*(3-2*e),[tx,ty]=this.aim(f.s),mx=(f.from[0]+tx)/2,my=min(f.from[1],ty)-90*this.k;f.x=f.from[0]*(1-q)**2+mx*2*(1-q)*q+tx*q*q;f.y=f.from[1]*(1-q)**2+my*2*(1-q)*q+ty*q*q;const c=this.ramp(f.s);
   for(let i=0;i<2+f.p*(this.phone?1:2);i++)this.puff(f.s,f.x+rnd(-9,9),f.y+rnd(-9,9),c,{vy:rnd(-30,30),size:rnd(12,18+f.p*10)*this.k});if(f.t>=1)this.land(f)}
  this.comets=this.comets.filter(f=>f.t<1);
  for(const b of this.bits){b.age+=dt;b.vy+=b.g*dt;b.x+=b.vx*dt+(b.k==='f'?sin(this.t*7+b.a)*14*dt:0);b.y+=b.vy*dt}this.bits=this.bits.filter(b=>b.age<b.life);
  const old=(l,life)=>l.filter(o=>(o.age+=dt)<(life??o.life));this.rings=old(this.rings,.7);this.pops=old(this.pops);this.words=old(this.words);
  this.shake*=exp(-dt*6);this.flash*=exp(-dt*5)}
 burn(dt){const[R,B]=this.side,bar=this.bar,k=this.k,L=this.lead,x=bar.x+bar.w*this.share,seam=(R.x+R.w+B.x)/2;
  for(const s of[0,1]){const c=this.ramp(s),h=this.heat(s),leads=s===L,a=s?x:bar.x,b=s?bar.x+bar.w:x,up=leads?1+h*.22:.45,d=s?-1:1;
   for(let i=this.rate((b-a)*(leads?1.5:.7)*(1+h*.15),dt);i>0;i--)this.puff(s,rnd(a,b),bar.y+rnd(0,bar.h*.6),c,{vy:rnd(-120,-45)*up*k,size:rnd(9,23)*k*(.7+up*.3),life:rnd(.25,.7)});
   for(let i=this.rate(140,dt);i>0;i--)this.puff(s,seam-d*rnd(4,22)*k,rnd(R.y,R.y+R.h),c,{vx:d*rnd(10,60)*k,vy:rnd(-90,-20)*k,size:rnd(11,28)*k,life:rnd(.3,.7)})}
  const c=this.ramp(L),push=L?-1:1,r=this.side[L],edge=L?r.x+r.w:r.x;
  for(let i=this.rate(80,dt);i>0;i--){this.spark(x,bar.y+bar.h/2,c,300);this.flame(x,bar.y+bar.h/2,c,{vx:push*rnd(30,170)*k,vy:rnd(-60,20),life:rnd(.2,.5)})}
  for(let i=this.rate(26,dt);i>0;i--)this.spark(seam,rnd(R.y,R.y+R.h),this.ramp(random()<.5?0:1),340);
  for(let i=this.rate(130,dt);i>0;i--)this.puff(L,edge+rnd(-4,4),rnd(r.y,r.y+r.h),c,{size:rnd(9,22)*k});
  if(this.t<this.boltAt)return;this.boltAt=this.t+.16;
  this.bolts=[0,1].map(()=>{const s=random()<.5?0:1,y=rnd(R.y,R.y+R.h),d=s?1:-1,cam=this.side[s];let p=[[seam,y],[seam+d*cam.w*rnd(.2,.55),min(cam.y+cam.h,max(cam.y,y+rnd(-70,70)*k))]],w=26*k;
   for(let i=0;i<4;i++){const n=[p[0]];for(let j=1;j<p.length;j++)n.push([(p[j-1][0]+p[j][0])/2+rnd(-w,w),(p[j-1][1]+p[j][1])/2+rnd(-w,w)*.4],p[j]);p=n;w*=.55}return[s,p]})}
 party(dt){const r=this.side[this.winner];for(let i=this.rate(this.phone?160:300,dt);i>0;i--)this.flame(rnd(r.x,r.x+r.w),r.y+r.h,GOLD,{vy:rnd(-220,-90)*this.k,size:rnd(14,34)*this.k});
  if(random()<dt*2.4){const x=rnd(r.x,r.x+r.w),y=rnd(r.y,r.y+r.h*.6),c=any(RAIN);for(let i=0;i<(this.phone?24:46);i++)this.spark(x,y,c,380);this.ring(x,y,80*this.k,c[1])}}
 line(p,w,c,a){const x=this.x;x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}
 pic(id,x,y,size,a){const i=this.pics[id]||=Object.assign(new Image,{src:`/m/gift/${id}.webp`});if(!i.naturalWidth)return;this.x.globalAlpha=max(0,min(1,a));this.x.drawImage(i,x-size/2,y-size/2,size,size)}
 draw(){const x=this.x,d=this.d,o=this.pad,k=this.k;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,this.cv.width,this.cv.height);const base=()=>x.setTransform(d,0,0,d,o*d,o*d);base();x.lineCap=x.lineJoin='round';x.globalCompositeOperation='lighter';
  if(this.running){const[R,B]=this.side,seam=(R.x+R.w+B.x)/2,c=[this.ramp(0),this.ramp(1)],wave=n=>Array.from({length:19},(_,i)=>[seam+sin(i/2+this.t*(6+n))*5*k*(1+n*.3)+sin(i*1.28-this.t*11)*3*k,R.y+R.h*i/18]),w=[wave(0),wave(1)],pulse=.8+.2*sin(this.t*9);
   for(const[wd,n,a]of[[26*k,2,.35*pulse],[10*k,1,.6]])for(const s of[0,1])this.line(w[s],wd,c[s][n],a);for(const s of[0,1])this.line(w[s],2.4*k,'#fff',.95);
   for(const[s,p]of this.bolts){this.line(p,9*k,c[s][2],.4);this.line(p,3.4*k,c[s][1],.8);this.line(p,1.3*k,'#fff',1)}}
  for(const b of this.bits){const q=b.age/b.life;if(b.k==='f'){const z=b.size*(q<.2?.6+q*2:1.15-q*.9)/32,w=64*z,h=80*z;x.globalAlpha=min(1,(1-q)*1.2)*(b.c===GOLD?.27:.38);x.drawImage(sprite('f',b.c[q<.1?0:q<.42?1:q<.8?2:3]),b.x-w/2,b.y-h/2,w,h);continue}
   const ice=b.k==='i',z=ice?b.size/32:max(hypot(b.vx,b.vy)*.03,b.size*4)/64,a=ice?b.a+b.spin*b.age:atan2(b.vy,b.vx)+PI/2,[w,h]=SIZE[b.k],cc=cos(a)*z*d,ss=sin(a)*z*d;x.globalAlpha=ice?(1-q)*.85:1-q;x.setTransform(cc,ss,-ss,cc,(b.x+o)*d,(b.y+o)*d);x.drawImage(sprite(b.k,b.c[q<(ice?.5:.4)?0:1]),-w/2,-h/2);base()}
  x.globalCompositeOperation='source-over';for(const f of this.comets)this.pic(f.id,f.x,f.y,(38+f.p*18)*(this.phone?.75:1),1);
  x.globalCompositeOperation='lighter';for(const r of this.rings)if(r.age>=0){const q=r.age/.7;x.globalAlpha=1-q;x.strokeStyle=r.c;x.lineWidth=14*(1-q)*k+1;x.beginPath();x.arc(r.x,r.y,r.r*(1-(1-q)**3),0,PI*2);x.stroke()}
  if(this.flash>.01){const g=x.createRadialGradient(this.w/2,this.h/2,0,this.w/2,this.h/2,this.w*.6);g.addColorStop(0,this.flashC);g.addColorStop(1,'transparent');x.globalAlpha=this.flash;x.fillStyle=g;x.fillRect(-o,-o,this.w+o*2,this.h+o*2)}
  x.globalCompositeOperation='source-over';
  for(const p of this.pops){const q=p.age/p.life;this.pic(p.id,p.x,p.y,p.size*(q<.14?q/.14*1.25:q<.24?1.25-(q-.14)*2.5:1),q>.72?(1-q)/.28:1)}
  x.textAlign='center';x.textBaseline='middle';for(const w of this.words){const q=w.age/w.life;x.direction=/[\u0600-\u06ff]/.test(w.text)?'rtl':'ltr';x.font=`800 ${w.size}px ${this.font}`;const z=min(1,w.wide/(x.measureText(w.text).width+w.size*.2))*(w.age<.18?1+(1-w.age/.18)*(k<.8?.6:1.4):1);x.save();x.globalAlpha=w.age<.1?w.age/.1:q>.75?(1-q)/.25:1;x.translate(w.x,w.y-(q>.6?(q-.6)*40*k:0));x.scale(z,z);
   x.lineWidth=w.size*.2;x.strokeStyle='#0A0512';x.strokeText(w.text,0,0);const g=x.createLinearGradient(0,-w.size*.35,0,w.size*.4);g.addColorStop(0,w.top);g.addColorStop(1,w.bottom);x.fillStyle=g;x.fillText(w.text,0,0);x.restore()}
  x.globalAlpha=1}
}

/* ---------- the demo ---------- */
const WHO=['Nina','Marco'],LONG=25;
// The crowd's gifts: [second, side, gift]. Each side gets hotter, and the lead changes hands until the end.
const SHOW=[[1,0,'crown'],[2.4,1,'castle'],[3.6,0,'heart'],[4.4,0,'phoenix'],[5.8,1,'phoenix'],[7.2,0,'dragon'],[8.5,1,'teddy'],[9.4,1,'universe'],[11,0,'universe'],[12.2,0,'crown'],[13.4,1,'dragon'],[15.2,0,'alpha'],[16.6,1,'rose'],[17.6,1,'alpha'],[19.4,0,'dragon'],[20.8,1,'universe'],[22.6,0,'universe']];
const CROWD=[['Marcus',1],['Ivy',4],['Dan',11],['Ruby',9],['Omar',5],['Nova',13],['Theo',7],['Layla',12],['Sam',8],['Victor',3],['Ken',10],['Nate',6],['Walter',2]];
// What fans shout: for red, for blue, for either.
const CHEER=[["go Nina!","one more for red","that spin though"],["Marco has this","blue team, now!","what a move!"],["this is so close","I can't look away"]],FAN=s=>any(CROWD.filter((_,k)=>k%2===s)),shout=()=>{const s=random()*3|0;return[FAN(s>1?random()*2|0:s),any(CHEER[s])]};

export const battle=(root,{gifts,say,calm,n})=>{
 const $=s=>root.querySelector(s);$('.bw').dir=document.documentElement.dir||'ltr';const price=id=>gifts.find(g=>g.i===id).p,name=id=>gifts.find(g=>g.i===id).t,stage=$('.bs'),cams=[...root.querySelectorAll('.bp')],clips=[...root.querySelectorAll('.bp video')],feed=$('.bf'),clk=$('.bk'),fill=$('.bl i'),line=$('.bl'),status=$('.bw'),fx=new Fx($('canvas'),say);
 let pts,shown=[0,0],top,left,over,done,seen=false,before=0,said=0,raf=0;
 const pic=([p,k])=>k?`<i class="pic" style="background-image:url(/m/people/c${k}.webp)"></i>`:'<i class="pic you">★</i>';
 const tell=(w,text,gift)=>{feed.insertAdjacentHTML('beforeend',`<p>${pic(w)}<span><b${w[1]?' data-raw':''}>${w[0]}</b><span>${text}</span></span>${gift?`<img src="/m/gift/${gift}.webp" alt="">`:''}</p>`);while(feed.children.length>9)feed.firstChild.remove()};
 const paint=()=>{const t=pts[0]+pts[1],share=t?min(.96,max(.04,pts[0]/t)):.5;fill.style.width=share*100+'%';
  cams.forEach((c,s)=>{const h=heatOf(pts[s]),r=ramp(s,h,fx.t),chip=c.querySelector('.bn');chip.style.color=r[1];chip.querySelector('small').textContent=T[h];const g=h>3?[0,.9,1.8,2.7,3.6].map(x=>ramp(s,4,x)[1]):[r[2],r[1]];(s?line:fill).style.background=`linear-gradient(90deg,${s?g.reverse():g})`;
   c.querySelector('.bt').innerHTML=Object.values(top[s]).sort((a,b)=>b.c-a.c).slice(0,3).map(x=>pic(x.w)).join('')})};
 const send=(s,id,w,from)=>{if(over)return;const p=price(id),land=()=>{if(over)return;const q=[...pts];q[s]+=p;if(calm)fx.pts=q;else fx.score(q,WHO);pts=q;const o=top[s][w[0]]||={w,c:0};o.c+=p;paint();tell(w,`${name(id)} for ${WHO[s]}`,id)};
  if(calm){land();return}const r=stage.getBoundingClientRect(),at=from?[from.left+from.width/2-r.left,from.top+from.height/2-r.top]:[r.width/2+rnd(-60,60),r.height+fx.pad];fx.gift(s,id,p,at,land)};
 const start=()=>{pts=[4098,2598];top=[{Omar:{w:CROWD[4],c:3999},Dan:{w:CROWD[2],c:99}},{Ruby:{w:CROWD[3],c:2499},Ivy:{w:CROWD[1],c:99}}];left=LONG;over=0;done=0;fx.pts=[...pts];fx.winner=null;fx.last=false;fx.running=!calm;fx.comets=[];status.textContent='';root.classList.remove('w0','w1');clock();paint()};
 const clock=()=>{const s=Math.ceil(left);clk.textContent=over?say('Final'):`0:${String(max(0,s)).padStart(2,'0')}`;clk.classList.toggle('hot',!over&&s<=10)};
 const end=()=>{over=7.5;fx.running=false;const w=pts[0]===pts[1]?-1:fx.lead;if(w>=0){root.classList.add('w'+w);if(!calm)fx.won(w)}status.textContent=w<0?"It's a draw!":WHO[w]+' wins!';clock()};
 const size=()=>{const r=stage.getBoundingClientRect(),box=e=>{const b=e.getBoundingClientRect();return{x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height}};fx.place(r.width,r.height,r.width<620?60:120,box(cams[0]),box(cams[1]),box(line))};
 const frame=now=>{raf=requestAnimationFrame(frame);const real=min(.5,(now-before)/1000),dt=min(.05,real);before=now;
  if(over){over-=real;if(over<=0)start()}else{const was=Math.ceil(left);left-=real;const t=LONG-left;while(SHOW[done]&&SHOW[done][0]<=t){const[,s,id]=SHOW[done++];send(s,id,FAN(s))}
   if((said+=real)>2.2){said=0;tell(...shout())}
   const s=Math.ceil(left);if(s!==was){clock();fx.last=s<=10;if(s<=10&&s>0)fx.count(s)}if(left<=0&&!fx.comets.length)end()}
  shown=shown.map((v,s)=>Math.abs(pts[s]-v)<2?pts[s]:v+(pts[s]-v)*min(1,dt*7));cams.forEach((c,s)=>{const b=c.querySelector('.bn b'),v=n(shown[s]);if(b.textContent!==v)b.textContent=v});if(heatOf(pts[0])>3||heatOf(pts[1])>3)paint();
  fx.step(dt);fx.draw();const j=fx.shake>.3?fx.shake:0;stage.style.transform=j?`translate(${rnd(-j,j)}px,${rnd(-j,j)}px)`:''};
 const go=()=>{const on=seen&&!document.hidden;if(calm)return;clips.forEach(v=>on?v.play().catch(()=>{}):v.pause());cancelAnimationFrame(raf);if(on){before=performance.now();raf=requestAnimationFrame(frame)}};
 start();shown=[...pts];cams.forEach((c,s)=>c.querySelector('.bn b').textContent=n(pts[s]));
 [[0,"go Nina!"],[7,"Marco has this"],[2,"that spin though"],[8,"I can't look away"],[1,"blue team, now!"],[4,"this is so close"]].forEach(([w,t])=>tell(CROWD[w],t));
 new ResizeObserver(size).observe(stage);new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;go()},{threshold:.2}).observe(stage);document.addEventListener('visibilitychange',go);
 root.addEventListener('click',e=>{const b=e.target.closest('[data-gift],[data-side]');if(!b)return;if(over)start();const s=+b.closest('[data-side]').dataset.side,id=b.dataset.gift||any(['crown','phoenix','dragon']);send(s,id,['You',0],b.dataset.gift?b.getBoundingClientRect():null);if(calm)cams.forEach((c,k)=>c.querySelector('.bn b').textContent=n(pts[k]))});
};

/** The five heats, each burning on its red half and freezing on its blue half. */
export const heats=(box,canvas)=>{const fx=new Fx(canvas);let raf=0,seen=false,before=0,spots=[];
 const size=()=>{const r=box.getBoundingClientRect();fx.place(r.width,r.height,40,{x:0,y:0,w:0,h:0},{x:0,y:0,w:0,h:0},{x:0,y:0,w:0,h:0});spots=[...box.children].filter(e=>e!==canvas).map(e=>{const b=e.getBoundingClientRect();return{x:b.left-r.left,y:b.top-r.top,w:b.width}})};
 const frame=now=>{raf=requestAnimationFrame(frame);const dt=min(.05,(now-before)/1000);before=now;spots.forEach((p,h)=>{for(const s of[0,1])for(let i=fx.rate(p.w*(.5+h*.16),dt);i>0;i--)fx.puff(s,p.x+p.w/2*s+rnd(4,p.w/2),p.y+rnd(0,8),ramp(s,h,fx.t),{vy:rnd(-110,-40)*(.6+h*.22),size:rnd(9,20+h*3)*fx.k,life:rnd(.3,.8)})});fx.step(dt);fx.draw()};
 const go=()=>{cancelAnimationFrame(raf);if(seen&&!document.hidden){before=performance.now();raf=requestAnimationFrame(frame)}};
 new ResizeObserver(size).observe(box);new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;go()}).observe(box);document.addEventListener('visibilitychange',go)};
