// Translates one piece of text: a line from the dictionary, a number, or a sentence with a number in it.
// Used when the pages are built, and again in the browser for the parts that change.
const norm=s=>s.replace(/\s+/g,' ').trim();
const num=(s,l)=>l==='fr'?s.replace(/(\d),(?=\d{3})/g,'$1\u202f').replace(/(\d)\.(\d)/g,'$1,$2').replace(/\$([\d\u202f,]+)/g,'$1\u00a0$$'):l==='es'?s.replace(/(\d),(?=\d{3})/g,'$1#').replace(/(\d)\.(\d)/g,'$1,$2').replace(/#/g,'.'):s;
const PAT={
 left:{fr:t=>`Encore ${t}`,ar:t=>`بقي ${t}`,es:t=>`Quedan ${t}`},
 sent:{fr:g=>`a offert à Maya : ${g}`,ar:g=>`أرسلت إلى Maya: ${g}`,es:g=>`has enviado a Maya: ${g}`},
 to:{fr:(g,p)=>`${g} pour ${p}`,ar:(g,p)=>`${g} إلى ${p}`,es:(g,p)=>`${g} para ${p}`},
 coins:{fr:c=>`${c} pièces`,ar:c=>`${c} عملة`,es:c=>`${c} monedas`},
 behind:{fr:', derrière tout le salon',ar:'، تظهر خلف الغرفة كلها',es:', detrás de toda la sala'},
 middle:{fr:', au centre du salon',ar:'، تظهر وسط الغرفة',es:', en el centro de la sala'},
 badge:{fr:(c,l,p)=>`Badge ${c}. Encore ${p} pour le niveau ${l}.`,ar:(c,l,p)=>`شارة ${c}. المستوى ${l} يحتاج إلى ${p} إضافية.`,es:(c,l,p)=>`Insignia ${c}. Te faltan ${p} para el nivel ${l}.`},
 from:{fr:c=>`Pour ${c} pièces de cadeaux`,ar:c=>`من هدايا بقيمة ${c} عملة`,es:c=>`De ${c} monedas en regalos`},
 per:{fr:(m,p,s)=>`pour ${m}, soit ${p} par mois${s?`, économie de ${s}\u00a0%`:''}`,ar:(m,p,s)=>`لمدة ${m}، أي ${p} شهريًا${s?`، وفّر ${s}%`:''}`,es:(m,p,s)=>`por ${m}, ${p} al mes${s?`, ahorras un ${s} %`:''}`},
 square:{fr:x=>`Case ${x}`,ar:x=>`المربع ${x}`,es:x=>`Casilla ${x}`}};
export const translator=(l,D)=>s=>{if(l==='en')return s;const k=norm(s);let m;if(!k)return s;
 const back=t=>s.replace(s.trim(),()=>t);
 if(D[k])return back(D[k]);
 if(/^[+$]?[\d,.]+%?$/.test(k))return back(num(k,l));
 if(m=k.match(/^(\d:\d\d) left$/))return back(PAT.left[l](m[1]));
 if(m=k.match(/^sent Maya (.+)$/))return back(PAT.sent[l](D[m[1]]||m[1]));
 if(m=k.match(/^(.+) for (Nina|Marco)$/))return back(PAT.to[l](D[m[1]]||m[1],m[2]));
 if(m=k.match(/^([\d,]+) coins(, .+)?$/))return back(PAT.coins[l](num(m[1],l))+(m[2]?(m[2].includes('behind')?PAT.behind:PAT.middle)[l]:''));
 if(m=k.match(/^(\w+) badge\. Level (\d+) is ([\d,]+) more\.$/))return back(PAT.badge[l](D[m[1]]||m[1],m[2],num(m[3],l)));
 if(m=k.match(/^From ([\d,]+) coins of gifts$/))return back(PAT.from[l](num(m[1],l)));
 if(m=k.match(/^for (\d+ months|1 year), (\$[\d.]+) a month(?:, save (\d+)%)?$/))return back(PAT.per[l](D[m[1]],l==='ar'?`\u2066${m[2]}\u2069`:num(m[2],l),m[3]));
 if(m=k.match(/^Square (\d.*)$/))return back(PAT.square[l](m[1]));
 return s};
