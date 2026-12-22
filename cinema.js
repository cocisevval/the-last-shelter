const lines=[["Çın’ın yatağından bir ses geldi…","Yorganın altında kurmalı bir kuş!","“Kırmızı ipliği izle.”","Çın bana bir iz bırakmış.","A ticking sound in Çın’s bed…","A clockwork bird under his blanket!","“Follow the red thread.”","Çın left me a trail."],["Dikenlerde kırmızı bir ip…","Annemin atkısı burada ne arıyor?","Böğürtlen suyu kâğıda damladı.","Bir yol belirdi. Dereye gidiyor!","Red thread caught on thorns…","What’s Mum’s scarf doing here?","Berry juice dripped on the paper.","A path! It leads to the river."],["Akıntı mektupları sürüklüyor!","Nil, şu zarfı yakala!","Mürekkep hâlâ okunuyor.","“İskelede üçüncü tahtayı kaldır.”","Letters are floating away!","Nil, catch that envelope!","The ink is still legible.","“Lift the third plank on the pier.”"],["İskele ayaklarımın altında inledi.","Tahtanın altında bir pusula var.","Kapağında bir yarasa resmi…","Bir dakika. Kim hapşırdı?","The pier groaned beneath me.","A compass beneath the plank!","A bat etched on its lid…","Wait. Who sneezed?"],["“Ben Pera. Yukarı bak!”","Beyaz benekli bir yarasa…","Vadiden bir ıslık yükseldi.","“Bu bizim yardım işaretimiz!”","“I’m Pera. Look up!”","A bat with a white spot…","A whistle rose from the valley.","“That’s our distress call!”"],["Islık, kazan dairesinden geliyor.","Boru çatlamış!","Biri köprüyü kesmiş.","Ama önce yavruları saymış. Neden?","It’s coming from the boiler room.","The pipe is cracked!","Someone cut the bridge.","But they counted the kits first. Why?"],["Buzda bir pati izi…","Çın’ın sol patisi böyle içe basar!","İzler geri dönüyor.","“Beni takip et.” Gizli işaretimiz!","A paw print in the ice…","Çın’s left paw turns in like that!","The tracks circle back.","“Follow me.” Our secret sign!"],["Değirmen tersine dönüyor.","Pera, değirmenciyi uyandır!","“Nöbetçiyi mi arıyorsunuz?”","“Dünden beri kayıp.”","The mill is spinning backwards.","Pera, wake the miller!","“Looking for the guard?”","“Missing since yesterday.”"],["Kulübede kimse yok.","Üç fener. Biri sır saklıyor.","Işık, kâğıdın içinden geçti.","Sığınağa giden gizli bir tünel!","The cabin is empty.","Three lanterns. One holds a secret.","Light shone through the paper.","A hidden tunnel to the shelter!"],["Pera cama çarptı. Dışarısı kapkara.","Gece değil bu. Orman yanıyor!","Duman yolun üstünden çekildi.","Çın’ın zili! Az önce buradaymış.","Pera hit the window. Pitch black.","That’s smoke. The forest is burning!","The smoke cleared.","Çın’s bell! He was just here."],["Korkunca üç kez çalardı.","Bir… iki… üç…","Dumandan bir ses geldi.","“Nöbetçi benim. Okları ben çevirdim.”","Three rings when he was scared.","One… two… three…","A voice came through the smoke.","“I’m the guard. I turned the signs.”"],["Rüzgâr yön değiştirmiş.","Oklar şimdi yangını gösteriyor!","Son vidayı da sıktık.","Artık yol istasyona çıkıyor.","The wind changed direction.","The signs point into the fire!","We tightened the last screw.","Now the path leads to the station."],["Saat durmuş. Raylar titriyor.","Tren geliyor. Sürücü yok!","Fren tuttu. Kapılar açıldı.","On iki çift göz… Çın nerede?","Clock stopped. Rails shaking.","A runaway train. No driver!","The brakes held. Doors slid open.","Twelve pairs of eyes… Where’s Çın?"],["“Bir yavru eksikti.”","“Çın onu aramaya döndü.”","Tünelde iki ayrı iz var.","Biri küçücük. Diğeri Çın’ın!","“One kit was missing.”","“Çın went back to find her.”","Two sets of tracks in the tunnel.","One tiny. One unmistakably his!"],["İzler bir direkte bitti.","Annemin atkısı bayrak olmuş.","Direkten aşağı bir tel uzanıyor.","Çın geçide gitmiş!","The tracks end at a pole.","Mum’s scarf is flying like a flag.","A cable runs down from the pole.","Çın went to the crossing!"],["Fırtına geçidi sallıyor.","İki kıyıyı tek bir tel bağlıyor.","Közlerin arasına dikkatle bak…","Telin ucunda biri var!","The storm shakes the crossing.","One cable joins the banks.","Look through the sparks…","Someone’s on the wire!"],["Çın! Yavru sırtında!","Düğüm çözülüyor. “Bana atla!”","“Yakaladım seni!”","Sarılınca zil üç kez çaldı.","Çın! The kit’s on his back!","The knot is slipping. “Jump!”","“I’ve got you!”","Three rings as we hugged."],["Yavru güvende. Çın titriyor.","“Annem neden köprüyü kesti?”","Küllerin altında bir kutu…","Annemin adı ve üç rakam yuvası.","The kit is safe. Çın is shaking.","“Why did Mum cut the bridge?”","A box beneath the ashes…","Mum’s name and three dials."],["Doğum günlerimiz işe yaramadı.","Pera kilide yaklaştı.","Kilit açıldı. Karşıya bak!","Üç ışık. Annem hayatta!","Our birthdays didn’t work.","Pera leaned towards the lock.","It clicked open. Look across!","Three flashes. Mum’s alive!"],["Tahtaları tele geçiriyoruz.","“Anne, çek! Biraz daha!”","Son tahta da yerine oturdu.","“Ben de korktum. O yüzden üç kez…”","We’re sliding planks onto the wire.","“Pull, Mum! A little further!”","The last plank slid into place.","“I was scared too. That’s why I rang…”"]];
let reel;
function cinema(panel,n,won,story,tip,task){
 const el=document.createElement('div'),l=(tr,en)=>english?en:tr;
 const copy=panel.querySelector('p'),caption=document.createElement('p');
 caption.className='caption';el.className='reel';copy.replaceWith(el);
 const detail=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent=l('Tam metin','Full story');detail.append(summary);
 const words=document.createElement('p');words.textContent=story;detail.append(words);
 let info=document.createElement('div');info.className='objective';
 if(won) info.innerHTML=copy.innerHTML.split('<br><br>').slice(1).join(' · ').replaceAll('<br>',' · ');
 else info.innerHTML=tip+'<br><b>+100 · '+task+'</b>';
 const again=document.createElement('button');again.textContent='↻';again.setAttribute('aria-label',l('Tekrar izle','Replay'));
 let foot=document.createElement('div');foot.className='filmbar';foot.append(detail,again);
 el.append(caption,info,foot);
 reel={n,won,caption,start:performance.now()/1000};
 again.onclick=()=>{detail.open=false;reel.start=performance.now()/1000};
}
function animateScene(g,t,W,H,portrait,bunny,box,circle,glow,color){
 const {n,won,caption,start}=reel,sec=Math.max(0,t-start),a=Math.min(1,sec/2.7),b=Math.min(1,Math.max(0,(sec-2.7)/2.3)),p=a*a*(3-2*a),q=b*b*(3-2*b);
 let word=lines[n-1][(english?4:0)+(won?2:0)+(sec>=2.7?1:0)];
 if(caption.textContent!==word)caption.textContent=word;
 let s=Math.min((portrait?W*.97:W*.45)/460,(portrait?Math.min(innerHeight*.28,H*.28):innerHeight*.58)/254);
 g.save();g.translate(portrait?W*.5:W*.245,portrait?Math.min(innerHeight*.337,H*.337):Math.min(H*.82,innerHeight*.84));g.scale(s,s);
 const sin=Math.sin,cos=Math.cos,F='#ffcf67',ink='#122733',red='#eb4d50',cream='#fff0c4',sea='#68e2cb';
 function poly(c,...pts){g.fillStyle=c;g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill()}
 function line(c,w,...pts){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.stroke()}
 function at(x,y,r,f){g.save();g.translate(x,y);g.rotate(r);f();g.restore()}
 function text(v,x,y,k=20){g.font='bold '+k+'px Georgia';g.textAlign='center';g.fillStyle=ink;g.fillText(v,x,y)}
 function mail(x,y,r){at(x,y,r,()=>{box(-36,-22,72,44,cream);poly('#ecae68',-36,-22,0,9,36,-22);circle(0,1,7,red)})}
 function lamp(x,y,on){if(on)glow(x,y,93,'#ffbd47ed');line(ink,6,x-8,y-19,x,y-30,x+8,y-19);box(x-15,y-19,30,41,ink);box(x-11,y-14,22,30,on?F:'#658385');if(on)circle(x,y,7,'#fffac3')}
 function bat(x,y){for(let i of [-1,1]){let h=sin(11*t)*22;poly('#453558',x,y,x+48*i,y-24+h,x+34*i,y+6+h,x+20*i,y+4,x+7*i,y+20);poly(ink,x,y,x+13*i,y-21,x+12*i,y+4)}circle(x,y,15,ink);circle(x,y-7,4,cream);for(let i of [-1,1])circle(x+6*i,y+2,2,F)}
 function bell(x,y){at(x,y,sec<3?sin(sec*6)*.38:0,()=>{glow(0,0,70,'#ffbe4c88');circle(0,-24,8,F);circle(0,18,8,'#d68631');circle(0,-6,21,F);poly(F,-21,-8,-29,18,29,18,21,-8);line('#fff4b2',4,-22,12,22,12)})}
 function kit(x,y,h=78){if(h===34)bunny(x,y,34,0,-1);if(h>34){g.save();g.translate(x,y);g.scale(h/34,h/34);bunny(0,0,34,0,-1);g.restore()}}
 let cross=[16,17,20].includes(n);
 if(!cross)box(-W/s,0,W*2/s,H/s,'#071921');
 else {box(-W/s,0,W/s-85,H/s,'#071921');box(142,0,W/s,H/s,'#071921');line(cream,3,-95,-4,155,-4)}
 glow(-139,-53,125,'#ffc34e77');
 bunny(-150+22*p,-3-5*Math.abs(sin(5*t))*(1-p),152,color);
 let u=won?q:p;
 if(n===1){
 let x=135-100*p,y=-46-105*p+6*sin(6*t);
 for(let i=0;i<6;i++)poly('#abfaff99',58+i*25,0,72+i*25,-12-i%3*7,80+i*25,0);
 if(!won)poly('#498993',40,0,64,-46,107,-48,133,-60+15*sin(17*t)*(1-p),182,-42,208,0);
 if(won||b>0)line(red,4,x,y+17,80,-52,165,-24,217,-45+10*sin(4*t));
 at(x,y,0,()=>{glow(0,0,95,'#ffcb5e99');poly(F,14,0,49,-8,26,11);circle(0,0,22,'#d68d40');circle(-16,-15,15,F);circle(-21,-18,4,ink);poly('#ff9445',-29,-16,-44,-10,-27,-7);poly(cream,-3,2,34,-34+sin(16*t)*24,22,4,5,12);line(F,3,8,-16,8,-30);circle(8,-33,6,F);circle(8,-33,3,ink)});
 mail(x-49-22*q,y+10+42*q,-.15+q*.25)
 }
 if(n===2||n===15){
 line('#805339',10,114,0,114,-190);if(n===2)line('#865439',6,114,-99,172,-154);
 for(let i=0;i<74;i++){let y=-170+11*sin(i*.09+t*5);box(113-i*1.55,y,3,25,red)}
 if(n===2){mail(22,-38,.1);for(let i=0;i<7;i++)circle(105+i*8,-128+i%2*8,8,'#924b91');if(won)for(let i=0;i<6;i++)circle(6+i*7,-42-(1-p)*97+i%2*3,3,'#6d3675')}
 else line(cream,3,114,-145,190,-145+135*u)
 }
 if(n===3){for(let j=0;j<4;j++)for(let i=0;i<15;i++)line('#4aa7bd',4,-80+i*20,-12-j*9+sin(i+t*3)*4,-59+i*20,-12-j*9+sin(i+1+t*3)*4);
 mail(181-217*p,-47-78*q+sin(t*4)*7,.25-.4*p);if(won&&q>.5)text('III',-36,-123)}
 if(n===4||n===8){
 if(n===4)for(let i=0;i<5;i++)box(-56+i*55,-18-(i===2?88*p:0),50,17,'#d59254');
 at(76,-55-48*p,0,()=>{circle(0,0,51,'#ab6530');circle(0,0,44,cream);for(let i=0;i<12;i++)circle(36*sin(i*.524),36*cos(i*.524),2,ink);at(0,0,-5*p+t*(n===8?-1:0),()=>{poly(red,-6,0,0,-34,6,0);poly(ink,-6,0,0,32,6,0)})});
 if(won||n===8)bat(-33,-220+75*p+6*sin(t*5))
 }
 if(n===5||n===6||n===11){
 if(n===5)bat(154-126*p,-164+35*p+9*sin(t*4));
 if(n===6){line('#a16b45',25,160,-5,160,-117,60,-117);line('#f9b366',6,102,-130,86,-114,100,-100);for(let i=0;i<7;i++){let f=(t*.6+i/7)%1;circle(92+sin(i)*f*25,-130-f*92,6+12*f,'#dceae855')}}
 if(n===11)bell(58,-94);
 for(let i=0;i<3;i++){let f=(sec*.8+i/3)%1;g.globalAlpha=1-f;g.beginPath();g.arc(n===11?58:144,-94,28+75*f,0,7);g.strokeStyle=cream;g.lineWidth=3;g.stroke();g.globalAlpha=1}
 }
 if(n===7||n===14){poly('#8ccecc',-95,0,110,-146,202,-146,190,0);for(let i=0;i<12*(p+q)/2;i++){let x=-40+17*i,y=-12-i*11+i%2*10;at(x,y,i%2?.55:-.33,()=>{circle(0,0,7,ink);for(let j=-1;j<=1;j++)circle(j*6,-10,3,ink)});if(n===14)circle(x+57,y,4,ink)}}
 if(n===9||n===10){if(n===9)for(let i=0;i<3;i++)lamp(6+i*67,-45,sec>i*.65);
 if(n===10||won){at(56,-142,.08,()=>{g.scale(.1+.9*p,.1+.9*p);box(-82,-47,164,94,cream);for(let i=0;i<18;i++)circle(-68+8*i,20*sin(i*.31),2,red);text('×',67,-9,26)})}
 if(n===10&&won)bell(76,-54)}
 if(n===12){line('#815437',12,68,0,68,-166);at(68,-128,Math.PI*(1-(won?p:0)),()=>{poly(F,-78,-20,47,-20,47,-36,89,0,47,36,47,20,-78,20);circle(0,0,5,ink)})}
 if(n===13){at(64+348*(1-p),-36,0,()=>{for(let i of [-64,0,64]){circle(i,12,23,ink);circle(i,12,11,'#be8454')}box(-104,-95,208,95,'#953f38');box(-113,-101,226,10,ink);for(let i=0;i<6;i++){box(-94+i*32,-81,27,60,ink);if(won)for(let j=0;j<2;j++)for(let k of [-1,1])circle(-81+i*32+k*5,-68+j*30,3,F)}lamp(-106,-32,true)})}
 if(n>=16&&n!==19&&n!==18){
 let x=n===20?177:158-(n===17?222:88)*p;
 if(n===20){for(let i=0;i<10;i++)if(i<10*(won?1:p))box(-91+i*24,-10,21,15,'#da9c58');lamp(129,-82,true)}
 if(n!==16||won){let y=-10-(n===17?92*sin(p*Math.PI):0);kit(x,y,n===20?151:109);if(n===17)kit(x+23-49*q,y-49,45)}
 if(won&&n===20){kit(121-176*q,-9,91);for(let i=0;i<8;i++)kit(-78+i*26,-8,34)}
 }
 if(n===18||n===19){kit(-34,-3,88);box(22,-76,137,74,'#9f5237');at(22,-76,n===19&&won?-p:0,()=>box(0,-21,137,21,'#de9855'));for(let i=0;i<3;i++){box(40+i*35,-59,28,42,F);text(p===1?'◆':String(Math.floor((1-p)*19+i+1)%10),54+i*35,-31)}if(n===19)lamp(173,-163,won&&sec%1<.56)}
 if([10,16,17,18].includes(n))for(let i=0;i<42;i++)circle((i*59+sin(t+i)*25)%445-215,-(t*53+i*43)%221,1+i%3,'#ffbb60aa');
 const base=portrait?Math.min(innerHeight*.337,H*.337):Math.min(H*.82,innerHeight*.84);
 const cx=(portrait?W*.5:W*.245)+(-150+22*p)*s;
 for(let j=0;j<8;j++){
 const x=62+Math.cos(t*.72+j*5)*95,y=-115+Math.sin(t+j*4)*87,k=2+2*Math.sin(t*3+j);
 poly('#ffe89d',x-k,y,x-1,y-1,x,y-k*1.7,x+1,y-1,x+k,y,x+1,y+1,x,y+k*1.7,x-1,y+1)
 }
 g.restore();
 say(word,cx,Math.max(126,base-151*s),W,0)
}
const trailTalk=[
["Çın, neredesin?","Cam! Atlamalıyım.","Kırmızı bir iz!","Çın, where are you?","Glass! Jump!","A red trail!"],
["Annemin atkısı!","Dikenlere dikkat!","Dereye doğru!","Mum’s scarf!","Thorns ahead!","To the stream!"],
["Nil, bekle!","Mektup kaçıyor!","İskeleye!","Wait, Nil!","The letter!","To the pier!"],
["Bir… iki…","Üçüncü tahta!","Kim var orada?","One… two…","The third plank!","Who’s there?"],
["Pera, sen misin?","Islık mı bu?","Yardım istiyorlar!","Pera, is that you?","A whistle?","They need help!"],
["Boru çatlamış!","Buhar çok sıcak!","Köprü nerede?","Cracked pipe!","Hot steam!","Where’s the bridge?"],
["Buz kayıyor!","Bu iz tanıdık…","Çın buradaydı!","Slippery ice!","I know these tracks…","Çın was here!"],
["Ters dönüyor!","Pera, uyandır!","Nöbetçi kayıp mı?","Backwards!","Pera, wake him!","The guard’s missing?"],
["Üç fener…","Biri titriyor!","Harita mı bu?","Three lamps…","One flickers!","A map?"],
["Duman kokusu!","Alevler yaklaşıyor!","Bir şey parlıyor!","I smell smoke!","Fire’s closing in!","Something shiny!"],
["Çın’ın zili!","Üç kez çal…","Biri cevap verdi!","Çın’s bell!","Ring three times…","Someone answered!"],
["Rüzgâr döndü!","Oklar yanlış!","İstasyona!","Wind shifted!","Wrong way!","To the station!"],
["Raylar titriyor!","Sürücü yok!","Frene yetiş!","Rails shaking!","No driver!","The brake!"],
["On iki yavru…","Biri eksik!","Tünelde iz var!","Twelve kits…","One missing!","Tracks inside!"],
["Kızıl bayrak!","Yine o atkı!","Teli izleyelim!","Red flag!","That scarf again!","Follow the wire!"],
["Fırtına geliyor!","Tel sallanıyor!","Birini görüyorum!","Storm ahead!","The wire’s swaying!","I see someone!"],
["Çın! Dayan!","Düğüm çözülüyor!","Bana atla!","Hold on, Çın!","Knot’s slipping!","Jump to me!"],
["Güvendesin.","Annem nerede?","Küllerde bir kutu!","You’re safe.","Where’s Mum?","A box in the ash!"],
["Üç rakam…","Tarih değil!","Pera, ışığa bak!","Three digits…","Not a date!","Pera, a light!"],
["Anne, bizi duy!","Bir tahta daha!","Eve dönüyoruz!","Mum, hear us!","One more plank!","We’re going home!"]];
const speech=document.createElement('div');
speech.id='speech';speech.hidden=true;document.querySelector('main').append(speech);
let spoken='',beatAt=0,lastMark=-1;
function say(words,x,y,W,top){
 if(!words){speech.hidden=true;return}
 if(speech.hidden||speech.textContent!==words){
 speech.hidden=false;speech.textContent=words;
 speech.animate([{opacity:0,scale:'.82'},{opacity:1,scale:'1'}],{duration:190})
 }
 const w=speech.offsetWidth,h=speech.offsetHeight;
 const left=Math.max(7,Math.min(W-w-7,x-w*.35));
 let above=y-h-12;
 if(above<top){speech.hidden=true;return}
 speech.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(above)+'px,0)';
 speech.style.setProperty('--pin',Math.max(15,Math.min(w-15,x-left))+'px')
}
function travel(g,n,x,y,W,H,progress,time,low,scale,cam,oy){
 let mark=progress<.08?-1:progress<.4?0:progress<.74?1:2;
 if(mark>lastMark){lastMark=mark;beatAt=time;spoken=trailTalk[n-1][mark+(english?3:0)]}
 let px=(x-cam)*scale,py=oy+(y-(low?40:72))*scale;
 say(mark>=0&&time-beatAt<2.6?spoken:'',px,py,W,Math.max(66,H*.12+6));
 if(mark>=0&&time-beatAt<1.1){
 g.save();g.fillStyle='#ffdc86';
 for(let i=0;i<7;i++){let f=(time-beatAt+i/7)%1;g.globalAlpha=1-f;g.beginPath();g.arc(px-12-i*6,py+25-f*27,2.4*(1-f),0,7);g.fill()}
 g.restore()}
}
