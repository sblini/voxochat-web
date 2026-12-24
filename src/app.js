// Everything that moves on the pages. Each block runs only on the page that has its elements.
import {translator} from './lib/translate.js';
import {WALLET} from './site.config.js';
const LANG=document.documentElement.lang;
const words={fr:()=>import('./i18n/fr.json'),ar:()=>import('./i18n/ar.json'),es:()=>import('./i18n/es.json')};
const say=translator(LANG,words[LANG]?(await words[LANG]()).default:{});

/* ---------- translate what this script draws (the rest is translated when the site is built) ---------- */
if(LANG!=='en'){
 const src=new WeakMap,skip='script,style,[data-raw]';
 const text=nd=>{if(!nd.parentElement||nd.parentElement.closest(skip))return;let o=src.get(nd);if(!o||nd.data!==o.out)o={en:nd.data};o.out=say(o.en);src.set(nd,o);if(nd.data!==o.out)nd.data=o.out};
 const attrs=e=>{if(e.closest(skip))return;const o=src.get(e)||{};for(const a of['aria-label','alt','title','data-l']){if(!e.hasAttribute(a))continue;const v=e.getAttribute(a);if(!o[a]||o[a].out!==v)o[a]={en:v};o[a].out=say(o[a].en);if(v!==o[a].out)e.setAttribute(a,o[a].out)}src.set(e,o)};
 const tree=r=>{if(r.nodeType===3)return text(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let q=r;while(q){q.nodeType===3?text(q):q.attributes.length&&attrs(q);q=w.nextNode()}};
 new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?text(m.target):m.addedNodes.forEach(tree))).observe(document.body,{childList:true,subtree:true,characterData:true});
}

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],n=x=>Math.round(x).toLocaleString('en-US');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const label=s=>{s=s.replace(/-/g,' ');return s[0].toUpperCase()+s.slice(1)};

/* ---------- top bar ---------- */
const lm=$('#lmenu'),lb=$('#lang'),langMenu=o=>{lm.hidden=!o;lb.setAttribute('aria-expanded',o)};
const closeMenus=()=>{$$('.dd').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)});langMenu(false)};
$$('.dd>button').forEach(b=>b.onclick=()=>{const d=b.parentNode,o=!d.classList.contains('open');closeMenus();d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
lb.onclick=()=>{const o=lm.hidden;closeMenus();langMenu(o)};
lm.onclick=e=>{const a=e.target.closest('a');if(a)try{localStorage.setItem('voxo-lang',a.lang)}catch(e){}};
document.addEventListener('click',e=>{if(!e.target.closest('.dd,.lang'))closeMenus()});
const sheet=$('#sheet'),shut=()=>{sheet.hidden=true;document.body.style.overflow=''};
$('#burger').onclick=()=>{sheet.hidden=false;document.body.style.overflow='hidden';$('#close').focus()};$('#close').onclick=shut;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){shut();closeMenus()}});
$('#theme').onclick=()=>{const r=document.documentElement,cur=r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),t=cur==='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('voxo-theme',t)}catch(e){}};
if(!calm)$$('video[data-auto]').forEach(v=>v.play().catch(()=>{}));
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));

/* ---------- stickers ---------- */
const PK={
vee:['Vee the fox','bye congrats crying good-morning good-night hello lol love-you sorry thank-you thumbs-up welcome'],
mochi:['Mochi the cat','bye crying dance hug hungry lol love ok pout shy sleepy wow'],
pip:['Pip the penguin','brb cold good-morning good-night hi no on-my-way party please sorry thank-you yes'],
boo:['Boo the ghost','boo bye hehe hi hug invisible love miss-you peekaboo scared sleepy spooky'],
words:['Balloon words','brb bye gg habibi hbd hello lol no omg shukran thanks wow yalla yes'],
hype:['Hype','applause confetti crown encore heart-fire hundred level-up lit mic-drop mvp rocket trophy'],
smiley:['Smiley','angry cool in-love kiss laughing party shocked thinking'],
mouse:['Mouse','angry cheese crying hello love sleepy'],
frog:['Frog','crying dancing happy sad sleeping'],
max:['Max the gym hero','curl flex groove kiss-bicep lift tired'],
strawberry:['Strawberry','cool crying dancing happy hello in-love jumping laughing mad sad sleeping surprised'],
romantic:['Romantic','beating-heart chocolate-box coffee-for-two cupid-arrow heart-balloons hearts-orbit kiss love-letter love-you ring-box rose shy-heart teddy-hug'],
music:['Music','boombox cassette dancing-notes drums equalizer guitar headphones microphone on-air piano trumpet vinyl'],
food:['Food','burger croissant donut fries hot-dog ice-cream kunafa pizza popcorn ramen shawarma sushi taco'],
'flags-middle-east':['Flags: Middle East','bahrain egypt iran iraq israel jordan kuwait lebanon oman palestine qatar saudi-arabia syria turkiye uae yemen'],
'flags-europe':['Flags: Europe','belgium czechia european-union france germany greece italy netherlands poland portugal romania spain sweden'],
'flags-america':['Flags: America','argentina brazil canada chile colombia cuba dominican-republic ecuador guatemala mexico peru uruguay usa venezuela'],
'flags-asia':['Flags: Asia','bangladesh china india indonesia japan kazakhstan malaysia nepal pakistan philippines singapore south-korea sri-lanka thailand uzbekistan vietnam']};
for(const k in PK)PK[k][1]=PK[k][1].split(' ');
const spr=id=>{const[p,s]=id.split('/'),l=PK[p][1],i=l.indexOf(s);return`background-image:url(/m/sheet/${p}.webp);background-size:${l.length*100}% 100%;background-position:${i/(l.length-1)*100}% 0`};
if($('#packs')){
$('#packs').innerHTML=Object.entries(PK).map(([k,[t,l]])=>`<div class="pack" id="k-${k}" style="scroll-margin-top:140px"><h3>${t}<small>${l.length} stickers</small></h3><div class="sg">${l.map(s=>`<button data-s="${k}/${s}" aria-label="${label(s)}"><span class="spr" style="${spr(k+'/'+s)}"></span></button>`).join('')}</div></div>`).join('');
$('#pch').innerHTML=Object.entries(PK).map(([k,[t]])=>`<button class="chip" data-k="${k}">${t}</button>`).join('');
$('#pch').onclick=e=>{const b=e.target.closest('button');if(b)$('#k-'+b.dataset.k).scrollIntoView({behavior:calm?'auto':'smooth'})};
const play=b=>{if(b.classList.contains('play')||b.dataset.w)return;b.dataset.w=1;const i=new Image;i.alt='';i.onload=()=>{if(!b.dataset.w)return;b.append(i);b.classList.add('play')};i.src=`/m/st/${b.dataset.s}.webp`},stop=b=>{delete b.dataset.w;b.classList.remove('play');$('img',b)?.remove()};
$$('.sg button').forEach(b=>{b.onpointerenter=e=>{if(e.pointerType==='mouse')play(b)};b.onpointerleave=e=>{if(e.pointerType==='mouse')stop(b)};b.onclick=()=>{$$('.sg .play').forEach(x=>x!==b&&stop(x));play(b)}});
}

/* ---------- gifts ---------- */
const G=`rose Rose 1|heart Heart 5|lollipop Lollipop 10|coffee Latte 15|butterfly Butterfly 20|clover Lucky_clover 30|cupcake Cupcake 50|balloons Balloons 99|teddy Teddy_bear 100|sunflower Sunflower 149|mic Golden_mic 199|luckycat Lucky_cat 249|icecream Ice_cream 299|rainbow Rainbow 349|perfume Perfume 399|guitar Neon_guitar 449|crane Paper_crane 499|lantern Lantern 699|diamond Diamond 999|blossom Cherry_blossom 1099|snowglobe Snow_globe 1299|champagne Champagne 1500|vinyl Vinyl_record 1799|disco Disco_ball 1999|robot Toy_robot 2199|ring Ring 2499|jellyfish Jellyfish 2799|koi Koi_pond 2999|cake Party_cake 3499|crown Crown 3999|hotair Hot_air_balloons 4499|fireworks Fireworks 4999|aurora Aurora 5999|chest Treasure_chest 6999|whale Whale 7999|ferris Ferris_wheel 8999|rocket Rocket 9999|yacht Yacht 10999|supercar Supercar 12999|castle Crystal_castle 14999|unicorn Unicorn 16999|phoenix Phoenix 19999|jet Jet_show 21999|dragon Jade_dragon 25999|island Paradise_island 27999|lion Golden_lion 29999|universe Universe 34999|bear The_Colossus 39999|alpha The_Alpha 44999`.split('|').map(x=>{const[i,t,p]=x.split(' ');return{i,t:t.replace(/_/g,' '),p:+p}});
const FILM=new Set('rose heart teddy crown whale supercar unicorn phoenix dragon lion bear alpha'.split(' '));
if($('#gg')){
const BANDS=[['All',0,1e9],['Up to 500',0,500],['500 to 3,500',501,3499],['Big gifts, 3,500 and up',3500,1e9]];
const grid=k=>{$('#gg').innerHTML=G.filter(g=>g.p>=BANDS[k][1]&&g.p<=BANDS[k][2]).map(g=>`<button data-g="${g.i}" class="${FILM.has(g.i)?'f':''}"><img src="/m/gift/${g.i}.webp" loading="lazy" alt="">${g.t}<small><i class="coin"></i>${n(g.p)}</small></button>`).join('')};
$('#gch').innerHTML=BANDS.map((b,i)=>`<button class="chip" data-i="${i}" aria-pressed="${!i}">${b[0]}</button>`).join('');grid(0);
$('#gch').onclick=e=>{const b=e.target.closest('button');if(b){press($('#gch'),b);grid(+b.dataset.i)}};
const show=$('#show');
$('#gg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=G.find(x=>x.i===b.dataset.g),v=g.i==='bear'||g.i==='alpha';
 $('#showm').innerHTML=v?`<video src="/m/film/${g.i}.mp4" poster="/m/film/${g.i}.jpg" muted autoplay loop playsinline></video>`:(FILM.has(g.i)?`<img src="/m/film/${g.i}.webp" alt="">`:`<img src="/m/gift/${g.i}.webp" loading="lazy" alt="">`);
 $('#showt').textContent=g.t;$('#showp').innerHTML=`<i class="coin"></i>${n(g.p)} coins`+(v?', plays behind the whole room':g.p>=3500?', takes the middle of the room':'');show.showModal()};
const hide=()=>show.close();show.onclose=()=>$('#showm').innerHTML='';$('#showc').onclick=hide;show.onclick=e=>{if(e.target===show)hide()};
$('#pk').innerHTML=[[70,1],[350,3.65],[700,7.25],[1400,14.49],[3500,36.2],[7000,72.39],[17500,180.99]].map(([c,p])=>`<div><b><i class="coin"></i>${n(c)}</b><span>$${p.toFixed(2)}</span></div>`).join('');
}

/* ---------- the sample room ---------- */
const CAST={Vee:['#F9C9A0','vee/hello'],Mochi:['#FFD0DF','mochi/dance'],Pip:['#BFE3FF','pip/hi'],Boo:['#CFC4FF','boo/hi']};
const av=p=>`<span class="spr" style="--c:${CAST[p][0]};${spr(CAST[p][1])}"></span>`;
const micS='<svg width="17" height="17" style="color:#22C55E"><use href="#mic"/></svg>';
const line=(p,t)=>`<div class="msg">${av(p)}<p><b>${p}</b>${t}</p></div>`;
const roomHTML=(name,sub,chat,vid)=>`<div class="room">${vid?'<video muted playsinline preload="metadata" poster="/m/film/alpha.jpg" src="/m/film/alpha.mp4"></video>':''}<div class="rh">${av('Vee')}<div><b>${name}</b><span>${sub}</span></div><span class="live">2 on mic</span></div><div class="rm"><div class="cams">${Object.entries(CAST).map(([k,[c,s]],i)=>`<div class="cam ${i<2?'talk':''}" style="--c:${c}"><img src="/m/st/${s}.webp" loading="lazy" alt=""><span>${k}</span></div>`).join('')}</div><div class="chat">${chat}</div><div class="box">Write a message</div></div><aside class="mem"><b>In this room<span>48 / 60</span></b><ul>${Object.keys(CAST).map((k,i)=>`<li>${av(k)}${k}${i<2?micS:''}</li>`).join('')}</ul></aside></div>`;
if($('[data-room=home]')){
$('[data-room=home]').innerHTML=roomHTML('Late night music','Room 20042, hosted by Vee',line('Pip','that high note though')+line('Boo','one more song please'),1);
}

if($('[data-room=rooms]')){
$('[data-room=rooms]').innerHTML=roomHTML('Friday karaoke','Room 20107, hosted by Vee',line('Mochi','who is next?')+line('Pip','me! hand is up')+line('Boo','saving my voice for later'),0);
$$('[data-room=rooms] .room').forEach(r=>{r.style.gridTemplateColumns='minmax(0,1fr)';$('.mem',r).remove();$('.cams',r).style.gridTemplateColumns='1fr 1fr';$('.rm',r).style.height='auto';$$('.cam',r).forEach(c=>c.style.aspectRatio='4/2.7')});
}

if($('#tray')){
const TR=['golden_star','heart','crown','phoenix','lion','alpha'],room=$('[data-room=home] .room'),chat=$('.chat',room),vid=$('video',room);let ft,bt;
$('#tray').innerHTML=TR.map(i=>{const g=G.find(x=>x.i===i)||{i,t:'Golden Star',p:1};return`<button data-g="${i}"><img src="/m/gift/${i}.webp" loading="lazy" alt="">${g.t}<small>${n(g.p)}</small></button>`}).join('');
let used=0;const send=i=>{used=1;const g=G.find(x=>x.i===i)||{t:'Golden Star',p:1};
 chat.insertAdjacentHTML('beforeend',`<div class="msg gift"><img src="/m/gift/${i}.webp" loading="lazy" alt=""><p><b>You</b>sent Vee ${g.t}</p></div>`);while(chat.children.length>5)chat.firstChild.remove();
 $$('.fly:not(.star)',room).forEach(x=>x.remove());clearTimeout(bt);room.classList.remove('big','shake');vid.pause();
 if(i==='alpha'){vid.currentTime=0;room.classList.add('big');if(!calm)vid.play().catch(()=>{});setTimeout(()=>room.classList.contains('big')&&room.classList.add('shake'),3150);bt=setTimeout(()=>room.classList.remove('big','shake'),9200);return}
 const f=new Image;f.alt='';f.className='fly';
 if(i==='golden_star'){f.classList.add('star');f.src='/m/gift/golden_star.webp';room.append(f);setTimeout(()=>f.remove(),1800);return}
 f.src=`/m/film/${i}.webp`;room.append(f);clearTimeout(ft);ft=setTimeout(()=>f.remove(),{heart:3200,crown:4400,phoenix:7000,lion:8000}[i])};
$('#tray').onclick=e=>{const b=e.target.closest('button');if(b)send(b.dataset.g)};
if(!calm)setTimeout(()=>{if(!used&&$('#tray'))send('alpha')},1400);
}

/* ---------- rooms, voice ---------- */
if($('#seats')){
$('#seats').innerHTML=[['Free',60,'#8E82A6','5%'],['Plus',140,'#855EF8','12%'],['Premium',450,'#06B6D4','37%'],['Signature',1200,'#D9A21B','78%']].map(([t,c,k,h])=>`<div><b>${n(c)}</b><i style="--c:${k};--h:${h}"></i>${t}</div>`).join('');
}

if($('#hold')){
const hold=$('#hold'),wave=$('#wave');wave.innerHTML=Array.from({length:17},(_,i)=>`<i style="animation-delay:-${(i*.137%.5).toFixed(2)}s;animation-duration:${.32+i%4*.09}s"></i>`).join('');
const talk=o=>{hold.classList.toggle('on',o);wave.classList.toggle('on',o);$('span',hold).textContent=o?"You're on the mic":'Hold to talk'};
hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);talk(true)};hold.onpointerup=hold.onpointercancel=()=>talk(false);hold.oncontextmenu=e=>e.preventDefault();
addEventListener('keydown',e=>{if((e.key==='Control'||(e.key===' '&&document.activeElement===hold))){if(e.key===' ')e.preventDefault();talk(true)}});addEventListener('keyup',e=>{if(e.key==='Control'||e.key===' ')talk(false)});addEventListener('blur',()=>talk(false));
const LC=[['#F9C9A0','vee/welcome'],['#FFD0DF','mochi/shy'],['#BFE3FF','pip/party'],['#CFC4FF','boo/hehe'],['#FFC2C2','strawberry/cool']];
const lay=k=>{const l=$('#lay');l.style.gridTemplateColumns=k<3?`repeat(${k},minmax(0,1fr))`:k===4?'1fr 1fr':'repeat(6,minmax(0,1fr))';l.style.gridTemplateRows=k>3?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)';l.innerHTML=LC.slice(0,k).map(([c,s],i)=>`<i style="--c:${c};${k===3?'grid-column:span 2':k===5?`grid-column:span ${i<2?3:2}`:''}"><img src="/m/st/${s}.webp" loading="lazy" alt=""></i>`).join('')};
$('#laych').innerHTML=[1,2,3,4,5].map(i=>`<button class="chip" aria-pressed="${i===3}">${i} camera${i>1?'s':''}</button>`).join('');lay(3);
$('#laych').onclick=e=>{const b=e.target.closest('button');if(b){press($('#laych'),b);lay($$('button',$('#laych')).indexOf(b)+1)}};
}

/* ---------- battle and XO ---------- */
if($('#tug')){
const S={r:0,b:0,t:20,on:0,tm:0};const bg=[['rose',1],['crown',3999],['teddy',100],['phoenix',19999],['lion',29999],['ring',2499],['rocket',9999]];
const paint=()=>{$('#sr').textContent=n(S.r);$('#sb').textContent=n(S.b);const a=Math.sqrt(S.r+50),b=Math.sqrt(S.b+50);$('#tug').style.width=Math.min(92,Math.max(8,a/(a+b)*100))+'%'};
const hit=s=>{if(!S.on){S.r=S.b=0;S.t=20;S.on=1;S.tm=setInterval(()=>{S.t--;$('#clk').textContent=`0:${String(S.t).padStart(2,'0')} left`;if(S.t<=0){clearInterval(S.tm);S.on=0;$('#clk').textContent=(S.r===S.b?"It's a draw.":(S.r>S.b?'Vee':'Pip')+' wins!')+' Send a gift to play again.'}},1000)}
 const g=bg[Math.random()*bg.length|0],p=s==='r'?$('#pr'):$('#pb');S[s]+=g[1];paint();p.classList.add('hit');setTimeout(()=>p.classList.remove('hit'),200);const i=new Image;i.src=`/m/gift/${g[0]}.webp`;i.alt='';i.className='fg';i.style.left=20+Math.random()*45+'%';p.append(i);setTimeout(()=>i.remove(),900)};
$('#gr').onclick=()=>hit('r');$('#gb').onclick=()=>hit('b');S.r=4098;S.b=2598;paint();
$('#heat').innerHTML=[['Spark','From the start','#6B4E9B',110],['Flame','8,000 coins','#C2570C',150],['Blaze','30,000 coins','#C8321F',190],['Inferno','90,000 coins','#A8123F',235],['Supernova','250,000 coins','linear-gradient(60deg,#C81E4A,#B45309 30%,#15803D 55%,#1D4ED8 78%,#7C3AED)',285]].map(([t,c,k,h],i)=>`<div style="--c:${k};--h:${h}px;--h2:${60+i*10}%"><b>${t}</b><span>${c}</span></div>`).join('');
let xb=Array(9).fill(''),xt='X';const xo=$('#xo'),W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const dxo=()=>{xo.innerHTML=xb.map((c,i)=>`<button class="${c}" aria-label="Square ${i+1}${c?', '+c:''}">${c}</button>`).join('')};dxo();
xo.onclick=e=>{const i=$$('button',xo).indexOf(e.target.closest('button'));if(i<0)return;const over=()=>W.find(w=>xb[w[0]]&&w.every(k=>xb[k]===xb[w[0]]))||xb.every(Boolean);if(over()){xb=Array(9).fill('');xt='X';dxo();$('#xot').textContent='Red starts. Tap a square.';return}if(xb[i])return;xb[i]=xt;xt=xt==='X'?'O':'X';dxo();const w=W.find(w=>xb[w[0]]&&w.every(k=>xb[k]===xb[w[0]]));$('#xot').textContent=w?(xb[w[0]]==='X'?'Red':'Blue')+' wins. Tap to play again.':xb.every(Boolean)?'A draw. Tap to play again.':(xt==='X'?'Red':'Blue')+"'s move."};
}

/* ---------- reels ---------- */
if($('#rl')){
const ico={h:'<path d="M12 21S3 14.500 3 8.500A4.800 4.800 0 0112 6a4.800 4.800 0 019 2.500C21 14.500 12 21 12 21z" fill="currentColor"/>',c:'<path d="M4 5h16v11H9l-5 4z" fill="currentColor"/>',s:'<path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 0-7 4-11 11-11z" fill="currentColor"/>'};
$('#rl').innerHTML=[['#111','bear','Vee','The Colossus just walked into my room','12.4K','318'],['#FF8FB1','mochi/dance','Mochi','Friday mood #dance','8,210','144'],['#0F766E','pip/party','Pip','Room birthday, thank you all','3,902','97'],['#4338CA','boo/invisible','Boo','Now you see me #magic','21K','640']].map(([c,m,p,t,l,k])=>`<article style="--c:${c}">${m==='bear'?'<video data-auto muted loop playsinline poster="/m/film/bear.jpg" src="/m/film/bear.mp4"></video>':`<img src="/m/st/${m}.webp" loading="lazy" alt="">`}<div class="cap"><b>${p}</b>${t}</div><div class="act"><button aria-label="Like" data-like><svg viewBox="0 0 24 24">${ico.h}</svg></button>${l}<button aria-label="Comments" tabindex="-1"><svg viewBox="0 0 24 24">${ico.c}</svg></button>${k}<button aria-label="Share" tabindex="-1"><svg viewBox="0 0 24 24">${ico.s}</svg></button>Share</div></article>`).join('');
$('#rl').onclick=e=>e.target.closest('[data-like]')?.classList.toggle('on');
$('#posts').innerHTML=[['#FFD9A0','food/pizza'],['#C7E8FF','pip/on-my-way'],['#FFC9D9','romantic/rose'],['#D9CCFF','boo/spooky'],['#BDEBD3','music/guitar'],['#FFE79A','vee/good-morning'],['#F9C4B0','food/ramen'],['#C9D4FF','mochi/hungry'],['#FFD0EE','romantic/heart-balloons']].map(([c,s])=>`<i style="--c:${c}"><img src="/m/st/${s}.webp" loading="lazy" alt=""></i>`).join('');
$('#stor').innerHTML=[['Vee','#F9C9A0','vee/good-morning'],['Mochi','#FFD0DF','mochi/hungry'],['Pip','#BFE3FF','pip/cold'],['Boo','#CFC4FF','boo/peekaboo'],['Berry','#FFC2C2','strawberry/cool']].map(([t,c,s])=>`<div><span class="spr" style="--c:${c};${spr(s)}"></span>${t}</div>`).join('');
}

/* ---------- levels: the app's own gems ---------- */
const LV=[['Lavender','#8B5CF6','#6D28D9'],['Bronze','#CD7F4A','#8A4B22'],['Silver','#9AA7BD','#5B677D'],['Gold','#E0A526','#9A6A08'],['Diamond','#22B8D6','#0E6F94'],['Emerald','#12B981','#056B4C'],['Ruby','#EF4468','#9B1239'],['Sapphire','#4F7CFF','#1E3A9E'],['Crown','#F0B429','#7C3AED']];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),wh='#FFFFFF';
const poly=(p,c)=>`<polygon points="${p.map(q=>q.join()).join(' ')}" fill="${c}" stroke="${c}" stroke-width=".8"/>`,rim=p=>`<polygon points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="#120B22" stroke-width="9" stroke-linejoin="round"/>`;
const flame=(m,l)=>{const h=mix(m,wh,.42),T=[54,2],N=[41,40],H=[52,60],U=[50,78],a=[72,28],b=[86,60],c=[73,86],F=[50,98],d=[30,26],e=[14,60],f=[26,86];return rim([T,a,b,c,F,f,e,d,N])+[[[T,N,H],mix(h,wh,.5)],[[T,H,a],h],[[a,H,b],m],[[b,H,U,c],mix(m,l,.6)],[[c,U,F],l],[[d,N,e],mix(h,wh,.25)],[[N,H,U,e],mix(h,m,.4)],[[e,U,f],m],[[f,U,F],mix(m,l,.5)],[[H,[62,76],U,[50,92],[38,76]],'#FFE48A'],[[H,U,[38,76]],wh]].map(x=>poly(...x)).join('')};
const star=(m,l)=>{const h=mix(m,wh,.42),st=Math.PI/5,C=[50,53],at=(i,p,v)=>{const r=i%2===0?p:v;return[+(50+Math.sin(i*st)*r).toFixed(1),+(53-Math.cos(i*st)*r).toFixed(1)]},ten=[...Array(10).keys()],lit=(p,b)=>{const v=(Math.cos(p*2*st+st)+1)/2+b,k=x=>Math.min(1,Math.max(0,x));return v>.5?mix(m,mix(h,wh,.5),k((v-.5)*2)):mix(l,m,k(v*2))};let o=rim(ten.map(i=>at(i,49,23)));for(let p=0;p<5;p++){const q=at(p*2,49,23);o+=poly([q,at(p*2-1,49,23),C],lit(p,.2))+poly([q,C,at(p*2+1,49,23)],lit(p,-.2))}return o+poly(ten.map(i=>at(i,21,10)),'#FFE48A')+poly([...[0,-1,-2,-3].map(i=>at(i,21,10)),C],wh)};
const badge=(k,L,g)=>{const c=LV[Math.min(8,L/50|0)],bgc=c[0]==='Crown'?'linear-gradient(90deg,#F0B429,#E0447C,#7C3AED)':`linear-gradient(90deg,${c[1]},${c[2]})`;return`<span class="gem" style="--g:${g}px;background:${bgc}"><svg viewBox="-6 -4 112 112">${(k?star:flame)(c[1],c[2])}</svg>${L}</span>`};
if($('#lad')){
let kind=0;const ls=$('#ls'),lev=()=>{const L=+ls.value,p=L*L*100,c=LV[Math.min(8,L/50|0)][0];$('#lb').innerHTML=badge(kind,L,58);$('#lo').textContent=n(p);$('#lt').textContent=kind?"coins' worth of gifts received":'coins gifted in total';$('#ln').textContent=L===500?'The top of the ladder.':`${c} badge. Level ${L+1} is ${n((2*L+1)*100)} more.`};
ls.oninput=lev;$('#lk').onclick=e=>{const b=e.target.closest('button');if(b){press($('#lk'),b);kind=+b.dataset.k;lev()}};lev();
$('#lad').innerHTML=LV.map((c,i)=>{const L=i*50||1;return`<li><span>${badge(i%2,L,28)}</span><span class="tr"><i style="width:${32+i*8.500}%;background:${i===8?'linear-gradient(90deg,#B47A06,#C22F67,#7C3AED)':`linear-gradient(90deg,${mix(c[2],c[1],.25)},${c[2]})`}">${c[0]}</i></span><span>${n(L*L*100)}</span></li>`}).join('')+`<li><span>${badge(0,500,28)}</span><span class="tr"><i style="width:100%;background:linear-gradient(90deg,#B47A06,#C22F67,#7C3AED)">The top</i></span><span>25,000,000</span></li>`;
$('#g0').innerHTML=[12,137,265].map(L=>badge(0,L,36)).join(' ');$('#g1').innerHTML=[34,188,420].map(L=>badge(1,L,36)).join(' ');
}

/* ---------- earn ---------- */
const bars=(el,c)=>{el.innerHTML=[['The people who received them',.5,'#06B6D4'],['The room owner',.05,'#FFC940']].map(([t,p,k])=>`<div><p><span>${t}</span><span><i class="dia"></i>${n(c*p)}</span></p><div class="t"><i style="width:${p*100}%;--c:${k}"></i></div></div>`).join('')+'<p class="muted">The rest runs Voxo: servers, safety and support.</p>'};
$$('[data-bars]').forEach(e=>{const c=+e.dataset.bars;bars(e,c);e.insertAdjacentHTML('afterbegin',`<h3>From ${n(c)} coins of gifts</h3>`)});
if($('#es')){
const es=$('#es'),er=()=>{const v=1000*Math.pow(1000,es.value/100),s=Math.pow(10,Math.floor(Math.log10(v))-1),c=Math.round(v/s)*s;$('#ev').textContent=n(c);bars($('#eb'),c)};es.oninput=er;er();
}

/* ---------- plans ---------- */
if($('#tiers')){
const SC=[['Royal gold','#9F7409','#C99A1E','#9C7617'],['Rose gold','#B16756','#AE6871','#AF6949'],['Blossom','#A34CFB','#E82183','#CF17EB'],['Lavender dream','#855EF8','#A34CFB','#8C5DF6'],['Ocean','#04889F','#2675F5','#0B83B9'],['Emerald','#0F8A7D','#188D43','#0C8D62']];let sc=0;
const PL=[['Free','',null,['Watch 2 cameras at once','Rooms, voice, chat and reels','All stickers']],['Plus','#6741D9',[[1,4.99,0],[6,24.99,17],[12,44.99,25]],['Watch 4 cameras at once','Name with a violet glow','Badge and photo ring']],['Premium','#0B7285',[[3,29.99,0],[6,54.99,8],[12,99.99,17]],['Watch every camera','Name in Voxo blue','Your room messages stand out','Badge and photo ring']],['Signature','#7A5605',[[3,149.99,0],[6,269.99,10],[12,479.99,20]],['Watch every camera','Shimmering name in your colour','A line announces you when you enter','Crown badge and glowing frame']]],sel=[0,0,0,0];
const buy=WALLET?`<a class="btn" href="${WALLET}/#plans">Log in to buy</a>`:'';
const mo=m=>m===12?'1 year':m===1?'1 month':m+' months',usd=x=>'$'+x.toFixed(2);
const tiers=()=>{const nm=esc($('#nick').value.trim()||'Your name'),c=SC[sc];$('#tiers').innerHTML=PL.map(([t,k,p,f],i)=>{const s=p?.[sel[i]],st=i===3?`class="nm" data-raw><span class="shim" style="--a:${c[1]};--b:${c[2]};--d:${c[3]}">${nm}</span>`:`class="nm" data-raw style="${i===1?'--nc:#855EF8;text-shadow:0 0 14px rgba(133,94,248,.7)':i===2?'--nc:#06B6D4':''}">${nm}`;return`<div class="tier ${i?'f':''}" style="--c:${k}"><h3>${t}</h3><div ${st}</div><div class="pr">${s?usd(s[1]):'$0'}</div><p>${s?(s[0]>1?`for ${mo(s[0])}, ${usd(s[1]/s[0])} a month`:'for 1 month')+(s[2]?`, save ${s[2]}%`:''):'for as long as you like'}</p>${p?`<div class="chips" data-i="${i}">${p.map((x,j)=>`<button class="chip" style="padding:0 12px;font-size:14px;${j===sel[i]?'background:#fff;color:#1B1030;border-color:#fff':'background:transparent;border-color:rgba(255,255,255,.45)'}" aria-pressed="${j===sel[i]}">${mo(x[0])}</button>`).join('')}</div>`:''}<ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul>${p?buy:''}</div>`}).join('')};
$('#tiers').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const w=b.parentNode,i=+w.dataset.i,j=[...w.children].indexOf(b);sel[i]=j;tiers();$(`#tiers [data-i="${i}"]`).children[j].focus()};
$('#nick').oninput=tiers;$('#sw').innerHTML=SC.map((c,i)=>`<button class="sw" aria-label="${c[0]}" title="${c[0]}" aria-pressed="${!i}" style="background:linear-gradient(135deg,${c[1]},${c[2]})"></button>`).join('');$('#sw').onclick=e=>{const b=e.target.closest('button');if(b){press($('#sw'),b);sc=[...$('#sw').children].indexOf(b);tiers()}};tiers();
const cell=(v,h)=>`<td data-l="${h}" class="${v==='Yes'?'y':v==='No'?'n':''}">${v}</td>`,table=(el,H,R)=>el.innerHTML=`<thead><tr><th></th>${H.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map((v,i)=>cell(v,H[i])).join('')}</tr>`).join('')}</tbody>`,TT=['Free','Plus','Premium','Signature'];
table($('#tme'),TT,[['Cameras you can watch','2','4','Every one','Every one'],['Your name','Plain','Violet glow','Voxo blue','Shimmering, 6 colours'],['Badge after your name','No','Yes','Yes','Yes'],['Ring around your photo','No','Yes','Yes','Yes'],['Messages stand out in rooms','No','No','Yes','Yes'],['Entrance line when you join','No','No','No','Yes']]);
$('#rtiers').innerHTML=[['Free','','$0','every room starts here',['60 people','Stereo voice','Cameras in 720p']],['Plus','#6741D9','$9.99','for 1 month, or $89.99 for 1 year',['140 people','Better sound with loss protection','Cameras in Full HD','Purple frame']],['Premium','#0B7285','$69.99','for 3 months',['450 people','Listed above Plus rooms','Sharper Full HD cameras','Post on the Home page']],['Signature','#7A5605','$179.99','for 3 months',['1,200 people','Listed first in its category','Our sharpest cameras','Post on the Home page','Moving gold frame']]].map(([t,k,p,d,f])=>`<div class="tier ${k?'f':''}" style="--c:${k}"><h3>${t}</h3><div class="pr" style="margin-top:14px">${p}</div><p>${d}</p><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul>${k?buy:''}</div>`).join('');
table($('#troom'),TT,[['People in the room','60','140','450','1,200'],['Voice quality','64 kbps','128 kbps','128 kbps','128 kbps'],['Loss protection for weak connections','No','Yes','Yes','Yes'],['Camera quality','720p','1080p','1080p, sharper','1080p, sharpest'],['Cameras live at once','20','20','20','20'],['Frame in the room list','None','Purple','Voxo blue','Moving gold'],['Place in the room list','Normal','Above free','Above Plus','First'],['Post on the Home page','No','No','Yes','Yes'],['Staff you can appoint','50','50','50','50']]);
$('#pt').onclick=e=>{const b=e.target.closest('button');if(!b)return;press($('#pt'),b);const r=b.dataset.t==='room';$('#pme').hidden=r;$('#proom').hidden=!r};
}

/* ---------- help ---------- */
if($('#q'))$('#q').oninput=e=>{const v=e.target.value.trim().toLowerCase();let any=0;$$('#fq section').forEach(s=>{let c=0;$$('details',s).forEach(d=>{const m=d.textContent.toLowerCase().includes(v);d.hidden=!m;c+=m});s.hidden=!c;any+=c});$('#none').hidden=!!any};
$$('[data-spr]').forEach(e=>e.style.cssText+=spr(e.dataset.spr));
