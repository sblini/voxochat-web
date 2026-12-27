// The sample room: drawn like the room in the app (PC, and phones below 620 px).
// The people are models from Pexels (free licence, see README); their names and messages are made up.
export const PEOPLE={
 Maya:{pos:'62% 18%',f:'62% 22%',z:2.1,role:'owner',likes:1240},
 Leo:{pos:'46% 10%',f:'45% 12%',z:2.4,role:'admin',likes:312},
 Elena:{pos:'55% 35%',f:'54% 38%',z:1.9,house:1,likes:86},
 Adam:{pos:'42% 30%',f:'48% 32%',z:1.9},
 Mina:{pos:'52% 30%',f:'48% 30%',z:1.9}
};
// The rest of the room: [name, picture number (none: the app's letter picture), role, regular]
const CROWD=[['Marcus',1,'super'],['Ivy',4,'admin',1],['Dan',11,'admin'],['Ruby',9,'',1],['Omar',5],['Nova',13],['Theo',7],['Kai'],['Layla',12],['Sam',8,'',1],['Victor',3],['Jade'],['Ken',10],['Nate',6],['Priya'],['Walter',2],['Zoe'],['Luna','','',1],['Mateo'],['Chloe'],['Rami'],['Ella'],['Finn'],['Sofia','','',1],['Hugo'],['Amira'],['Oscar'],['Lily'],['Diego'],['Hana'],['Jonas'],['Stella'],['Bilal'],['Freya'],['Tom'],['Nadia','','',1],['Alex'],['Carmen'],['Yusuf'],['Grace'],['Pedro'],['Alice'],['Karim'],['Vera'],['Ben'],['Salma'],['Eric'],['Julia'],['Tariq'],['Megan'],['Lucas'],['Dina']];
const REST=Object.fromEntries(CROWD.map(([n,pic,role,house])=>[n,{pic,role,house}]));
const CHAT=[['Nova','love this song'],['Theo','hello from Toronto'],['Ruby','I could listen all night'],['Omar','the guitar sounds so good'],['Zoe','good evening everyone'],['Priya','first time here, what a nice room'],['Sam','clapping from my kitchen'],['Ken','can you play something slow next?'],['Layla','wow, that was beautiful'],['Mina','who is next?'],['Luna','sing it again!'],['Marcus','welcome, everybody']];
const GRAD=[['#A78BFA','#6D28D9'],['#818CF8','#4338CA'],['#F472B6','#9D174D'],['#38BDF8','#1D4ED8'],['#2DD4BF','#0F766E'],['#FBBF24','#B45309'],['#C084FC','#7E22CE'],['#FB7185','#BE123C']];
const IN=Object.keys(PEOPLE).length+CROWD.length;
const TALK=['Maya','Leo'];
const P={
 mic:'M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5-3c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92z',
 cam:'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.500l4 4v-11z',
 snd:'M3 9v6h4l5 5V4L7 9zm13.500 3A4.500 4.500 0 0014 7.970v8.050A4.500 4.500 0 0016.500 12zM14 3.230v2.060a7 7 0 010 13.420v2.060a9 9 0 000-17.540z',
 hand:'M23 5.500V20c0 2.200-1.800 4-4 4h-7.300c-1.080 0-2.100-.430-2.850-1.190L1 14.830s1.260-1.230 1.300-1.250c.220-.190.490-.290.790-.290.220 0 .420.060.600.160.040.010 4.310 2.460 4.310 2.460V4a1.500 1.500 0 013 0v7h1V1.500a1.500 1.500 0 013 0V11h1V2.500a1.500 1.500 0 013 0V11h1V5.500a1.500 1.500 0 013 0z',
 heart:'M12 21.350l-1.450-1.320C5.400 15.360 2 12.280 2 8.500 2 5.420 4.420 3 7.500 3c1.740 0 3.410.810 4.500 2.090C13.090 3.810 14.760 3 16.500 3 19.580 3 22 5.420 22 8.500c0 3.780-3.400 6.860-8.550 11.540z',
 send:'M2 21l21-9L2 3v7l15 2-15 2z',
 big:'M21 11V3h-8l3.290 3.290-10 10L3 13v8h8l-3.290-3.290 10-10z',
 flag:'M12.360 6l.400 2H18v6h-3.360l-.400-2H7V6zM14 4H5v17h2v-7h5.600l.400 2h7V6h-5.600z',
 x:'M19 6.410L17.590 5 12 10.590 6.410 5 5 6.410 10.590 12 5 17.590 6.410 19 12 13.410 17.590 19 19 17.590 13.410 12z',
 all:'M16 11a3 3 0 100-6 3 3 0 000 6zm-8 0a3 3 0 100-6 3 3 0 000 6zm0 2c-2.330 0-7 1.170-7 3.500V19h14v-2.500c0-2.330-4.670-3.500-7-3.500zm8 0c-.290 0-.620.020-.970.050 1.160.840 1.970 1.970 1.970 3.450V19h6v-2.500c0-2.330-4.670-3.500-7-3.500z',
 add:'M15 12a4 4 0 100-8 4 4 0 000 8zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2zm9 4c-2.670 0-8 1.340-8 4v2h16v-2c0-2.660-5.330-4-8-4z',
 star:'M22 9.240l-7.190-.620L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21 12 17.270 18.180 21l-1.630-7.030zM12 15.400l-3.760 2.270 1-4.280-3.320-2.880 4.380-.380L12 6.100l1.710 4.040 4.380.380-3.320 2.880 1 4.280z',
 dots:'M6 10a2 2 0 100 4 2 2 0 000-4zm12 0a2 2 0 100 4 2 2 0 000-4zm-6 0a2 2 0 100 4 2 2 0 000-4z',
 out:'M17 7l-1.410 1.410L18.170 11H8v2h10.170l-2.580 2.580L17 17l5-5zM4 5h8V3H4a2 2 0 00-2 2v14a2 2 0 002 2h8v-2H4z',
 face:'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm3.500-9a1.500 1.500 0 100-3 1.500 1.500 0 000 3zm-7 0a1.500 1.500 0 100-3 1.500 1.500 0 000 3zm3.500 6.500c2.330 0 4.310-1.460 5.110-3.500H6.890c.800 2.040 2.780 3.500 5.110 3.500z',
 stk:'M5 3h14a2 2 0 012 2v9l-7 7H5a2 2 0 01-2-2V5a2 2 0 012-2zm0 2v14h8v-3a3 3 0 013-3h3V5zm3.500 5.500a1.300 1.300 0 100-2.600 1.300 1.300 0 000 2.600zm6 0a1.300 1.300 0 100-2.600 1.300 1.300 0 000 2.600zM7.500 12.500c.800 1.800 2.300 2.700 4 2.700v-1.700c-1 0-1.900-.400-2.400-1.400z',
 note:'M12 3v10.550A4 4 0 1014 17V7h4V3z',
 house:'M12 3L2 12h3v8h5v-6h4v6h5v-8h3z',
 crown:'M3 18l-1-11 6 4 4-7 4 7 6-4-1 11z',
 police:'M12 1l9 4v6c0 5.500-3.800 10.700-9 12-5.200-1.300-9-6.500-9-12V5zm0 5l-1.500 3.200-3.500.400 2.600 2.400-.700 3.500 3.100-1.800 3.100 1.800-.700-3.500 2.600-2.400-3.500-.400z',
 shield:'M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5zm-1.200 13.600l6-6-1.400-1.400-4.600 4.600-2.100-2.100-1.400 1.400z',
 back:'M20 11H7.830l5.590-5.590L12 4l-8 8 8 8 1.410-1.410L7.830 13H20z',
 down:'M7.410 8.590L12 13.170l4.590-4.580L18 10l-6 6-6-6z'
};
const i=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${P[k]}"/></svg>`;
const box='<svg class="gb" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v9a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill="#F59E0B"/><rect x="2" y="7" width="20" height="5" rx="1.500" fill="#FBBF24"/><path d="M10 7h4v15h-4z" fill="#DC2626"/><path d="M12 7C9 7 6.500 5.800 6.500 3.900 6.500 2.400 8.300 1.700 9.700 2.700 11 3.600 12 7 12 7zm0 0c3 0 5.500-1.200 5.500-3.100 0-1.500-1.800-2.200-3.200-1.200C13 3.600 12 7 12 7z" fill="#EF4444"/></svg>';
const short=k=>k<1000?k:(k/1000).toFixed(1).replace('.0','')+'K';
const of=p=>PEOPLE[p]||REST[p];
const role=p=>{const r=of(p).role;return r==='owner'?`<u class="ro ow">${i('crown')}</u>`:r==='super'?`<u class="ro su">${i('police')}</u>`:r==='admin'?`<u class="ro ad">${i('shield')}</u>`:''};
const home=p=>of(p).house?`<span class="hs" title="Regular here">${i('house')}</span>`:'';
const FILE=(p,e)=>`/m/people/${p.toLowerCase()}.${e}`;
const PX=[11579595,7397453,'39977028/pexels-photo-39977028/free-photo-of-portrait-of-a-bearded-man-in-casual-attire','35367077/pexels-photo-35367077/free-photo-of-portrait-of-smiling-woman-in-fedora-hat',3156341,7562076,'33970123/pexels-photo-33970123/free-photo-of-portrait-of-a-smiling-man-in-lao-cai-vietnam',7665704,3042160,'33858782/pexels-photo-33858782/free-photo-of-portrait-of-smiling-man-in-lao-cai-vietnam',9159678,'37272329/pexels-photo-37272329/free-photo-of-portrait-of-confident-female-doctor-with-hijab.png',5025111];
const PIC=k=>{const x=PX[k-1];return`background-size:cover;background-image:url('https://images.pexels.com/photos/${typeof x==='number'?x+'/pexels-photo-'+x+'.jpeg':x.endsWith('.png')?x:x+'.jpeg'}?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop')`}; // PREVIEW ONLY
const look=p=>{const o=PEOPLE[p];if(o)return`<i style="background-image:url('${FILE(p,'webp')}');background-size:auto ${o.z*100}%;background-position:${o.f}"></i>`;
 if(REST[p].pic)return`<i style="${PIC(REST[p].pic)}"></i>`;const g=GRAD[(p.charCodeAt(0)+p.charCodeAt(1)*3+p.length)%8];return`<i class="lt" data-raw style="background-image:linear-gradient(135deg,${g})">${p[0]}</i>`};
export const face=(p,on=1)=>`<span class="ph">${look(p)}${on?'<s></s>':''}${role(p)}</span>`;
export const says=(p,t)=>`<div class="msg">${face(p,0)}<p><b><span data-raw>${p}</span>${home(p)}</b>${t}</p></div>`;
const tile=p=>`<div class="cam" data-p="${p}"><video muted loop playsinline preload="none" poster="${FILE(p,'webp')}" src="${FILE(p,'mp4')}" style="object-position:${PEOPLE[p].pos}"></video><i class="tb">${i('big')}${i('flag','pc')}${i('x')}</i><span class="nm">${role(p)}<em></em><b data-raw>${p}</b></span>${PEOPLE[p].likes?`<span class="lk">${i('heart')}<b data-raw>${short(PEOPLE[p].likes)}</b></span>`:''}</div>`;
const who=(p,mic)=>`<li>${face(p)}<b data-raw>${p}</b>${home(p)}<span class="st">${i('cam','red')}${mic?i('mic','grn'):''}</span></li>`;
const NAMES=Object.keys(PEOPLE);
const row=p=>`<li>${face(p)}<b data-raw>${p}</b>${home(p)}</li>`;

export const roomHTML=({name,kind,about,chat,film})=>`<div class="room">${film?'<video class="film" muted playsinline preload="metadata" poster="/m/film/alpha.jpg" src="/m/film/alpha.mp4"></video>':''}
<div class="rl"><div class="rh"><i class="bk">${i('back')}</i><span class="rp">${i('note')}</span><div class="rt"><b>${name}</b><span>${kind}</span><span class="pc">${about}</span></div><div class="ri">${i('star','pc')}${i('add','pc')}<span class="ph1">${i('all')}<b data-raw>${IN}</b></span>${i('dots')}<span class="lv pc">${i('out')}<span>Leave</span></span></div>
<div class="rc pc"><span class="cb on">${i('mic')}<span>Take mic</span><s>${i('down')}</s></span><span class="cb">${i('hand')}<span>Raise hand</span></span><span class="cb">${i('cam')}<span>Start camera</span></span><span class="cb">${i('snd')}<span>Sound</span><s>${i('down')}</s></span></div></div>
<div class="ms">${TALK.map(p=>`<span>${face(p,0)}<b data-raw>${p}</b>${i('mic','grn')}</span>`).join('')}</div>
<div class="cp"><div class="ch pc">${i('cam')}<b>Cameras</b><span>Layout</span><div class="ly">${NAMES.map((_,k)=>`<button data-raw aria-label="${k+1} camera${k?'s':''}" aria-pressed="${k===2}">${k+1}</button>`).join('')}</div></div><div class="cams" data-n="3"></div></div>
<div class="chat">${chat}</div><div class="up" aria-hidden="true"></div>
<div class="pi">${i('snd')}${i('cam')}${box}<button class="hb" aria-label="Send a heart">${i('heart')}</button><span class="hd">${i('hand')}</span></div>
<div class="rb">${i('face','pc')}${i('stk','pc')}<i class="pc">${box}</i><div class="box"><span class="pc">Write a message</span><span class="mo">Message</span></div><button class="hb pc" aria-label="Send a heart">${i('heart')}</button><span class="go pc">${i('send')}</span><span class="mk">${i('mic')}</span></div></div>
<aside class="mem"><b class="mt">Users<span>${i('all')}<b data-raw dir="ltr">${IN} / 60</b></span></b><i class="fu"></i>
<ul class="gr mi"><li class="gh">${i('mic')}On mic<b data-raw>2</b></li>${TALK.map(p=>who(p,1)).join('')}</ul>
<ul class="gr ca"><li class="gh">${i('cam')}On camera<b data-raw>3</b></li>${NAMES.filter(p=>!TALK.includes(p)).map(p=>who(p,0)).join('')}</ul>
<b class="al">In the room</b><ul class="gr al" tabindex="0" aria-label="In the room">${CROWD.map(c=>row(c[0])).join('')}</ul></aside></div>`;

/** One camera of the voice page: a still picture with a name. */
export const still=p=>`<span class="stl" style="background-image:url('${FILE(p,'webp')}');background-position:${PEOPLE[p].pos}"></span><span class="nm">${role(p)}<em></em><b data-raw>${p}</b></span>`;
export const ALL=NAMES;

/** Brings a drawn room to life: the layout buttons, the hearts, the clips (only while on screen). */
export const liven=(room,calm)=>{
 const cams=room.querySelector('.cams'),up=room.querySelector('.up');let seen=false;
 const roll=()=>cams.querySelectorAll('video').forEach(v=>seen&&!calm&&!document.hidden&&!room.classList.contains('big')?v.play().catch(()=>{}):v.pause());
 const show=k=>{cams.dataset.n=k;cams.innerHTML=NAMES.slice(0,k).map(tile).join('');room.querySelectorAll('.ly button').forEach((b,x)=>b.setAttribute('aria-pressed',x===k-1));roll()};
 room.querySelector('.ly').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.textContent)};
 const float=k=>{const s=document.createElement('span');s.textContent=k;s.style.cssText=`inset-inline-end:${8+Math.random()*60}px;--d:${Math.random()*44-22}px;font-size:${22+Math.random()*10}px`;up.append(s);setTimeout(()=>s.remove(),3000)};
 room.querySelectorAll('.hb').forEach(b=>b.onclick=()=>float('❤️'));
 if(!calm)setInterval(()=>{if(seen&&!document.hidden){const k=['❤️','👏','🔥','😂'][Math.random()*4|0];float(k);if(Math.random()>.4)setTimeout(()=>float(k),260)}},2600);
 const chat=room.querySelector('.chat');let k=0;
 if(!calm)setInterval(()=>{if(!seen||document.hidden)return;const c=CHAT[k++%CHAT.length];chat.insertAdjacentHTML('beforeend',says(...c));while(chat.children.length>8)chat.firstChild.remove()},3200);
 new IntersectionObserver(l=>{seen=l[0].isIntersecting;roll()},{rootMargin:'80px'}).observe(room);
 document.addEventListener('visibilitychange',roll);new MutationObserver(roll).observe(room,{attributes:true,attributeFilter:['class']});
 show(3);
};
