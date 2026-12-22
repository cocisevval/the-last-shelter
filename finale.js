let endingFilm;
function reunion(panel,rank,number,tone){
 const main=panel.parentElement;
 const caption=document.createElement('div'),skip=document.createElement('button'),replay=document.createElement('button');
 caption.id='lastWords';skip.id='skipFilm';skip.textContent=english?'Skip':'Geç';
 replay.textContent=english?'Replay reunion':'Kavuşmayı tekrar izle';
 main.append(caption,skip);panel.append(replay);
 const film=endingFilm={rank,number,caption,tone};
 function start(){
  film.start=performance.now()/1000;film.last=-1;film.done=false;panel.hidden=true;
  main.classList.add('reunion');skip.hidden=caption.hidden=false;caption.textContent='';window.scrollTo(0,0)
 }
 film.stop=()=>{film.done=true;panel.hidden=false;caption.hidden=skip.hidden=true;main.classList.remove('reunion')};
 film.clear=()=>{film.stop();caption.remove();skip.remove();endingFilm=null};
 replay.onclick=start;skip.onclick=film.stop;start()
}
function forestHome(g,W,H,now,bunny,color,imgs){
 const f=endingFilm,t=now-f.start;
 if(t>=15&&!f.done)f.stop();
 const sin=Math.sin,cos=Math.cos,pi=Math.PI;
 function ease(a,b){let x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)}
 let zoom=ease(1,6),door=ease(4,5.6),meet=ease(5.6,8.7),hug=ease(8.6,9.6),sun=ease(9,14);
 if(!f.done){
 const cue=[0,1.4,2,2.6,3.3,5,6,7.7,8.8,9.5,10.2,11,12.7].filter(x=>x<=t).length-1;
 if(cue!==f.last){
 f.last=cue;const hz=[0,659,659,988,0,392,494,587,659,784,988,1175,784][cue];if(hz)f.tone(hz,1.8,.064);
 const lines=english?['Through the trees…','Three lights!','The Last Shelter!','Mum!','“I left the light on for you.”','Home. Together.']:['Ağaçların arasında…','Üç ışık!','Son Sığınak!','Anne!','“Işığı sizin için açık bıraktım.”','Evdeyiz. Hep birlikte.'];
 f.caption.textContent=lines[cue<1?0:cue<4?1:cue<6?2:cue<8?3:cue<12?4:5]
 }}
 const gold='#ffd37b',cream='#fff1ca',dark='#142538';
 function oval(x,y,rx,ry,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,r,0,2*pi);g.fill()}
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function path(c,...a){g.fillStyle=c;g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.fill()}
 function glow(x,y,r,c){let j=g.createRadialGradient(x,y,0,x,y,r);j.addColorStop(0,c);j.addColorStop(1,'transparent');oval(x,y,r,r,j)}
 g.save();
 let sky=g.createLinearGradient(0,0,0,H*.85);['#0c203c','#345174','#e78e75','#ffc588'].forEach((c,i)=>sky.addColorStop(i/3,c));rect(0,0,W,H,sky);
 rect(0,0,W,H,'rgba(255,184,121,'+sun*.24+')');
 for(let i=0;i<104;i++){let x=i*671%W,y=(i*i*213.4)%(.58*H);oval(x,y,1.2,1.2,cream)}
 glow(.74*W,H*.22,H*.32,'#ffe89b88');oval(.74*W,H*.22,H*.078,H*.078,cream);
 for(let layer=0;layer<3;layer++){
 let gap=H*(.048+layer*.023),c=['#3a465f','#223951','#132f3c'][layer];
 for(let i=-1;i<W/gap+5;i++){
 let x=i*gap-zoom*layer*gap,y=H*(.39+.09*layer+.11*sin(i*1.73+layer));
 for(let j=0;j<4;j++){let w=(.47+j*.22)*gap;path(c,x,y+j*gap*.77,x-w,y+(j+2)*gap,x+w,y+(j+2)*gap)}
 rect(x-gap,y+4*gap,gap*2,H,c)
 }}
 rect(0,H*.66,W,H,'#102e32');
 let portrait=W<H,scale=Math.min(W/690,H/540)*(.72+.37*zoom+.18*hug);
 let cx=W*.5,cy=H*(portrait?.60:.72);
 if(f.done){scale=Math.min(W/(portrait?645:1350),H/640);cx=W*(portrait?.5:.24);cy=portrait?Math.min(H*.29,innerHeight*.3):H*.67}
 g.translate(cx,cy);g.scale(scale,scale);
 let span=W/scale,ground=H/scale;
 oval(0,66,span,137,'#244743');path('#9a7653',-44,-46,44,-46,420,ground,-360,ground);
 for(let i=0;i<85;i++){
 let x=(i%2?1:-1)*(140+(i*83)%570),y=(i*47)%340-48;
 oval(x,y,4,17,'#407259',sin(i));if(i%3===0)oval(x,y-14,4,4,i%2?cream:gold)
 }
 // A round timber door beneath a mossy roof.
 rect(103,-265,37,110,'#734c42');rect(96,-271,52,14,'#b07954');
 for(let i=0;i<5;i++){let k=(i/5+t*.14)%1;oval(121+k*54,-280-105*k,8+k*12,10+13*k,'rgba(252,228,206,'+(.32-.32*k)+')')}
 oval(0,-59,296,185,'#456753');oval(0,-67,273,162,'#608252');
 oval(0,-71,237,138,'#3b2928');
 for(let i=0;i<21;i++){let y=-198+i*9,w=Math.sqrt(Math.max(0,1-((y+71)/138)**2))*229;rect(-w,y,2*w,8,i%2?'#895138':'#774636')}
 for(let i=0;i<40;i++){let a=pi*i/39;oval(264*cos(a),-52-166*sin(a),27,15+7*sin(i*7),i%2?'#2e5444':'#477045')}
 for(let side of [-1,1]){
 let x=154*side,y=-104;glow(x,y,90,'#ffae49ac');oval(x,y,39,39,'#462b27');oval(x,y,32,32,gold);
 rect(x-3,y-32,6,64,'#9c5131');rect(x-32,y-3,64,6,'#9c5131');
 oval(210*side,-18,71,28,'#213e34');
 for(let i=0;i<5;i++)oval(side*(175+i*18),-32+9*sin(i*3),5,5,i%2?gold:'#ed947d')
 }
 oval(0,-81,91,101,'#362427');oval(0,-81,81,93,'#cc9053');
 oval(0,-81,74,86,cream);glow(0,-83,155*door+1,'#ffce70da');
 g.save();g.translate(-74,-81);g.scale(1-.985*door,1);
 oval(74,0,74,86,'#31635b');oval(74,0,64,76,'#194b49');oval(125,6,6,6,gold);
 let shine=t>=4||[1.4,2,2.6].some(v=>t>=v&&t<v+.32);
 if(shine)glow(74,-22,115,'#ffe576');oval(74,-22,22,22,shine?cream:'#937353');oval(82,-29,18,18,'#194b49');g.restore();
 path('rgba(255,206,112,'+.35*door+')',-55,-9,55,-9,236,240,-236,240);
 for(let i=0;i<27;i++){
 let x=(i-13)*21,y=-207+Math.cos(x/50)*16+Math.abs(x)*.27;
 glow(x,y,18,'#ffbd59a0');oval(x,y,3,4,cream)}
 for(let i=0;i<Math.min(f.number,40);i++){
 let side=i%2?1:-1,k=Math.floor(i/2),x=side*(115+(k%5)*Math.min(37,Math.max(25,(span*(f.done&&!portrait?.235:.48)-136)/4))+210*(1-meet)),y=45+Math.floor(k/5)*31+sin(i+t*3)*4;
 g.drawImage(imgs[i%3],x-19,y-57,38,57);glow(x+13,y-20,26,'#ffd45a99');rect(x+10,y-24,7,10,gold)
 }
 let rise=5*sin(t*2),mx=52*meet;
 if(door>.06){
 g.save();g.translate(0,mx);g.scale(.53+.47*meet,.53+.47*meet);g.globalAlpha=Math.min(1,door*2);
 oval(0,0,77,12,'#39253055');
 for(let d of [-1,1]){oval(d*30,-162+rise,17,54,'#e7b28b',d*.25);oval(d*30,-162+rise,8,43,'#d67767',d*.25)}
 oval(0,-49,52,54,'#9b373b');oval(0,-103+rise,60,53,'#efc39b');
 for(let d of [-1,1]){
 oval(d*34,-91+rise,10,5,'#ed9582');
 g.beginPath();g.arc(d*22,-105+rise,7,0,pi);g.strokeStyle=dark;g.lineWidth=4;g.stroke()
 }
 oval(0,-94+rise,5,3,'#853d46');g.restore()}
 for(let d of [-1,1]){
 let x=d*(274-92*zoom-137*meet),y=84-Math.abs(sin(8*t))*27*(1-hug);
 oval(x,82,50,9,'#291a2255');
 if(d===-1)bunny(x,y,157,color,1,false,hug*.19);
 else {g.save();g.translate(x,y);g.rotate(-hug*.19);g.drawImage(imgs[2],-44,-132,88,132);oval(0,-40,21,5,'#c34341');g.restore()}
 if(hug>0)oval(d*(83-24*hug),33,14,34,'#efc39b',d*1.06*hug)
 }
 for(let i=0;i<52;i++){
 let x=sin(i*37.2)*span*.52+18*cos(t+i),y=135-(i*61+t*15)%410;
 if(Math.abs(x)<100&&y>-142)continue;
 glow(x,y,12,'#ffe48d72');oval(x,y,1.8,1.8,gold)
 }
 if(hug>0){let y=-174+sin(t*3)*4;glow(0,y,67,'#ffaf6a99');
 for(let d of [-1,1])oval(7*d*hug,y,9*hug,15*hug,'#ff8067',d*.65)}
 g.restore()
}

