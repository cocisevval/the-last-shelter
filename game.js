function wardrobe(panel,route,look,go,submit){
 const t=(tr,en)=>english?en:tr;
 const make=(tag,label,parent=panel)=>{let e=document.createElement(tag);e.textContent=label;parent.append(e);return e};
 const btn=(label,fn,parent,cls='')=>{let b=make('button',label,parent);b.className=cls;b.onclick=fn;return b};
 panel.replaceChildren();
 make('small',t('AY IŞIĞI  /  20 BÖLÜM','MOONLIGHT  /  20 CHAPTERS'));
 make('h1',({home:t('Ormana dön','Into the woods'),login:t('Giriş yap','Sign in'),create:t('Profil oluştur','Create profile'),dress:t('Tavşanını özelleştir','Style your rabbit')})[route]);
 if(route==='home'){
 btn(t('Profil oluştur','Create profile'),()=>go('create'),panel,'gold');
 btn(t('Giriş yap','Sign in'),()=>go('login'));
 btn(t('Misafir olarak oyna','Play as guest'),()=>go('guest'));
 return
 }
 if(route==='create'){
 make('small',t('Tavşanını özelleştir','Style your rabbit'));
 const choices=english?[['Snow','Midnight','Cinnamon','Silver','Lavender'],['Classic','Forest cape','Berry coat','Ocean vest'],['None','Crown','Bow','Flower']]:[['Kar','Gece','Tarçın','Gümüş','Lavanta'],['Klasik','Orman pelerini','Vişne mont','Deniz yeleği'],['Yok','Taç','Fiyonk','Çiçek']];
 choices.forEach((list,i)=>{
 let row=make('div','');row.className='tailor';
 let label=(english?['Fur','Outfit','Accessory']:['Tüy rengi','Kıyafet','Aksesuar'])[i];
 function step(d){look[i]=(look[i]+d+list.length)%list.length;value.textContent=list[look[i]]}
 const prev=btn('−',()=>step(-1),row);
 let center=make('div','',row);make('small',label,center);let value=make('strong','',center);value.setAttribute('aria-live','polite');
 const next=btn('+',()=>step(1),row);step(0);
 prev.setAttribute('aria-label',label+t(' önceki',' previous'));next.setAttribute('aria-label',label+t(' sonraki',' next'))
 });
 }
 {
 let form=make('form','');for(let id of ['nick','pw']){
 let a=make('input','',form);a.id=id;a.type=id==='pw'?'password':'text';a.placeholder=id==='nick'?t('Takma ad','Nickname'):t('Oyuna özel şifre (en az 6 karakter)','Game password (6+ characters)');a.maxLength=id==='nick'?16:64;a.autocomplete='off';a.required=true
 }
 make('button',route==='login'?t('Giriş yap','Sign in'):t('Profil oluştur','Create profile'),form).className='gold';
 form.onsubmit=e=>{e.preventDefault();submit(route==='create')};
 make('div','').id='note';make('small',t('Profil sadece bu cihazda saklanır.','Profiles are saved only on this device.'))
 }
 btn(t('Ana menü','Main menu'),()=>go('home'),panel,'back');
}
function costume(g,look){
 function oval(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,r,0,7);g.fill()}
 function shape(c,...p){g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
 let [,coat,hat]=look;
 if(coat){
 let c=['','#268779','#bb3d5c','#3267a3'][coat];
 if(coat===1)shape('#196454',-44,246,-92,308,-50,301,0,278);
 shape(c,-46,244,46,244,coat===1?65:55,304,0,312,coat===1?-65:-55,304);
 shape('#fff2ca',-24,244,24,244,0,coat===3?286:263);
 oval(0,258,8,8,'#eaa343');oval(-2,255,3,3,'#fff2b7');
 if(coat===2)for(let y of [277,293])oval(0,y,4,4,'#ffdc89')
 }
 if(hat===1){shape('#f9ba43',-32,132,-42,96,-16,111,0,84,16,111,42,96,32,132);oval(0,118,6,8,'#c63f64');for(let x of [-42,0,42])oval(x,x?96:84,5,5,'#ffe890')}
 if(hat===2){for(let s of [-1,1])oval(45+s*16,127,19,14,'#e54263',s*.35);oval(45,127,9,10,'#ffa290')}
 if(hat===3){for(let i=0;i<6;i++)oval(-44+16*Math.cos(i*1.047),129+16*Math.sin(i*1.047),10,10,'#fff2bd');oval(-44,129,10,10,'#e79524')}
}
if(window.english){(()=>{
const tales=[["Shattered Moon","It wasn’t the fire bell that woke me. Something was ticking under my brother Çın’s blanket. I pulled it back and found a clockwork bird. In its beak was a card in Mum’s handwriting. “If you get lost, remember our trail game.” Outside, the moon lay in a hundred pieces on the broken bottles.","Jump over the glass. Jump again in mid-air to go higher.","I have a face but no eyes. Look at me and I borrow yours. In the dark we both disappear. What will help you read the card?","A window;A mirror;The moon","Some letters on the card run backwards.","In the mirror I read the back of the card. “Follow the red thread.” Çın had tied a knot around the bird’s foot."],["The Red Scarf","The thread led into the brambles. I knew Mum’s scarf at once. In winter we used to wrap it around all three of us. As I tugged at one loose end, a basket rose through the branches. Inside was a drawing of something full of holes.","Crouch and walk under low branches. Find both little rabbits.","Holes above, holes below, holes all the way through. Yet I can hold water until you squeeze me. What am I?","A sponge;A sieve;A fishing net","Water hides in all my little pockets.","I squeezed the sponge. Purple drops fell on the paper, drawing a path down to the river."],["River Mail","Nil, the otter who delivered our post, was laying wet envelopes on stones to dry. “Çın left me a letter. How do I know it’s for you?” She smoothed a whisker. “He said to give it to the one who knows the answer to your favourite riddle.”","Jump towards a rising log. A carrot restores 15 energy.","You carry me, yet other people say me more often than you do. Someone else can be given me and you still keep me. What am I?","Your secret;Your voice;Your name","What does Nil use to call you over?","Nil called my name. My ears shot up and she laughed. The letter contained one line. “Lift the third board on the pier.”"],["Under the Boards","The whole pier groaned when I touched the third board. Dad’s brass compass lay underneath. Its needle was spinning wildly. A magnet was stuck to the lid. Beneath it lay a tiny bag with pictures instead of numbers on its lock.","Cracked boards collapse. At a wide gap, jump again near the peak of your first leap.","I bring two banks together. My feet may get wet while everyone crossing me stays dry. I never take a step. Which picture am I?","A boat;A bridge;A boot","You can step onto me from both banks at once.","The bag held a bridge plan and a sketch of a bat with a white spot on one wing. Somebody sneezed above me."],["Silent Wings","The bat in the sketch was staring at me upside down. “I’m Pera. I took Çın to the mill. On the way back I saw someone cut the bridge rope.” I swallowed. “Who?” Pera looked away. “Someone in a red scarf.” Before I could ask why Mum would do that, my own voice came back from the hillside.","Wait for the wings to rise, then crouch and slip underneath.","I never speak first. Ask me a question and I answer with a question. I know every word you say without understanding a single one. What am I?","An echo;The wind;A shadow","Make a sound before you try to hear me.","“Çın!” I shouted. When the echo faded, two short whistles came back. Pera stiffened. “That’s our distress signal.”"],["Whistle Valley","We followed the whistles to an old boiler house. Steam was whistling through a cracked pipe. A trapped hedgehog pointed at a scrap of red wool caught on his spines. “The one who pulled me free dropped this. She told me to open a valve.”","Move when the steam clears. Collect the glowing sparks.","I coat windows in the cold and disappear in the heat. Even a huge chunk of me floats in water. What am I?","Smoke;Salt;Ice","I’m made of water, but I’m less dense.","I turned the valve marked with ice. The steam cleared. The hedgehog told me Mum had counted every baby before cutting the rope."],["Tracks That Turn Back","Ice still clung to the shady hillside. I’d know Çın’s crooked left paw anywhere. His tracks went from the bridge to the mill, then back towards the bridge. The returning prints were much deeper. My brother had been carrying something heavy.","Ice makes it harder to stop. Slow down before the edge.","The more of me you take, the more tracks you leave behind. You can’t take even one while sitting still. What am I?","Breaths;Steps;Photographs","A device that counts me can estimate how far you walked.","I counted the steps. Beside every seventh print Çın had drawn a windmill blade. Our secret sign for “follow me”."],["The Backwards Mill","The miller slept until Pera landed on his nose. “A rabbit? Yes, he took a reel of steel cable. Paid me with this funny clock.” The miller put it on the table. It had no minute hand. No hour hand either.","Delay your second jump when facing a headwind.","You can’t wind me up. I work in sunlight and stop when clouds roll in. My only hand falls on the ground. What am I?","A sundial;An hourglass;A wall clock","My hand is the shadow of a stick.","A key glinted at the tip of the shadow. It was engraved “Watchman’s cabin”. The miller hadn’t seen the watchman since yesterday."],["The Watchman’s Game","The cabin was empty. Three lanterns and a half-finished cup of tea stood on the table. A note on the wall read, “Çın, I hid the map in one lantern. Only one label tells the truth.” Pera reached for the red one. “Wait,” I said. “Let’s read all three.”","Chain different moves together. The flag halfway along marks your checkpoint.","Red says “The map is here.” Blue says “The map isn’t here.” Green says “The map isn’t in red.” If exactly one label is true, where is the map?","Red;Green;Blue","Red and green contradict each other. What does that tell you about blue?","We found the map in the blue lantern. One of red and green had to be true, so blue had to lie. A secret tunnel ran from the bridge to the shelter."],["Footsteps in the Smoke","As I unfolded the map, Pera flew into the window. What we’d mistaken for night was smoke rolling over the forest. We ran out the back. At the first fork both signs said “Safe trail”. The paint on one was still wet.","If the smoke catches you, you lose energy. Pause for a breather if you need one.","Feed me and I grow. I need air but have no lungs. Give me a drink and I go out. Which symbol on the map should you avoid?","Flame;River;Wind","Dry twigs are my food.","The flame on the map warned us away from the freshly painted sign. Beside the old trail lay Çın’s little bell."],["The Third Chime","When Çın was afraid, he rang his bell three times. It chimed twice as I slipped it into my pocket. The third chime wasn’t mine. I bent towards a hollow pine. A mouse with ash-grey whiskers was striking a copper pipe.","Track both little rabbits through the ashes. The smoke is faster now.","The mouse taps at equal intervals. Three taps take 4 seconds from first to last. How many seconds do five taps take from first to last?","6;8;10","There are only two gaps between three taps.","I waited eight seconds. On the fifth tap a hatch opened in the tree. “I’m the watchman,” said the mouse. “I changed the signs.”"],["The Wrong Arrows","The watchman had turned the signs when the smoke changed direction. “But someone keeps turning them back!” Pera squinted up at the post. A loose screw let the arrows spin in every gust. We all laughed. Then the mouse unfolded my map to draw a route to the station.","Keep your speed as you leave the ice and enter the wind.","All four signs on a post turned together. The north arrow now points east. Which label points to true north?","West;South;East","Every arrow moved a quarter turn clockwise. Which one started a quarter turn before north?","We followed the west arrow and spotted the station roof. The watchman went back to tighten the screw. “Nobody else is getting lost today.”"],["The Night Train","The station clock had stopped, but the rails were trembling. Mum’s voice crackled over the radio. “Uncouple the last carriage! There are…” Static swallowed the rest. A runaway freight train was hurtling downhill. Three levers stood in front of me.","Watch for openings between the wings and the steam.","One of three sidings is empty. A holds two more carriages than B. C has one fewer than A. Which siding must be empty?","C;A;B","Which siding has the fewest carriages? A count can’t be negative.","I switched the train onto empty siding B. The last carriage rolled to a stop. Twelve pairs of eyes stared out when I opened the door. None belonged to Çın."],["Passenger Thirteen","The little rabbits said Çın had put them on the train and gone back into the tunnel. “There were thirteen of us,” whispered the smallest. “My sister hates loud noises. She must have hidden.” Pera pointed at three alcoves. A bell hung outside each one.","Save your second jump for wide gaps.","One bell is cracked and lighter than the other two identical bells. How can you identify it with a single use of a balance scale?","Weigh two against one;Compare two and set one aside;Put all three on one side","A balanced scale gives you an answer too.","The scales balanced. The bell I’d set aside made a muffled sound. Two prints lay in the dust below it. A tiny paw and a familiar crooked left foot."],["The Last Flag","The tracks led to a flagpole at the tunnel exit. Mum’s scarf was wrapped like a bandage around a crack in the wood. A folded note fell out. Mum had written a riddle she once asked us as children. Neither of us slept that night until we solved it.","This is the last trail with a checkpoint. Save your energy.","A family portrait shows two mothers and two daughters. Only three people are in the picture. Nobody is hidden. Who are they?","Grandmother, mother and daughter;Two sisters and their mother;A mother and two unrelated neighbours","One person is both somebody’s daughter and somebody’s mother.","I held the paper to the light. Behind our family portrait I saw Grandma’s old flood crossing. At last I knew where Çın had taken the cable."],["Edge of the Storm","Grandma had built the crossing to carry babies to safety during floods. No one had used it in years. Now a new cable stretched to a rock across the water. Pera pulled at two cords. A note swung free. “The sluice opens in 45 minutes. Clock broken.”","No checkpoints. Three hits can end your run. Cracked ground collapses faster.","Two fuses each burn for 60 minutes at uneven rates. One starts burning at both ends, the other at one end. When the first is gone, how can you mark exactly 45 minutes from the start?","Cut the second in half;Do nothing;Light the other end of the second","The first lasts 30 minutes. How can you halve the time remaining on the other one?","The remaining thirty minutes burned away in fifteen. The gate opened on time. As water swept over the embers below, a figure appeared on the cable."],["Ember Rain","It was Çın! He was stranded on the cable with the missing baby on his back. The knot under his foot was slipping. Pera secured the line to a rock. Çın tossed me the empty reel. “Turn it! But make sure it’s the right way!” Gears meshed inside the lid.","The smoke speeds up. Jump early on short gaps and later on wide ones.","Four gears mesh in a straight row. The first spins clockwise. Which other gear spins the same way as the first?","Second;Third;Fourth","Each contact reverses direction. What happens after two reversals?","I turned the third gear. The cable tightened. Çın leapt ashore and hugged me so hard the bell in my pocket rang three times."],["Two Heartbeats","I took the baby in my arms. “Why did Mum cut the bridge?” Çın pointed to the burnt ropes. “The fire would have crossed on those ropes. She gave up the bridge to save the shelter. We’ll lay new boards on the cable.” Pera had found a stack of planks.","Watch your footing on the last moving platforms.","One of nine planks is heavier than the others. You have two weighings on a balance scale. How should you start to guarantee finding the heavy one?","Three against three;Four against four;One against one","The first weighing has three possible outcomes. Each must leave at most three suspects.","We found the heavy group, then the heavy plank. Inside it lay a box with Mum’s name and three slots for digits."],["The Moon Lock","Çın tried his birthday. I tried mine. Nothing. “You two think very highly of yourselves,” said Pera. She tapped the bottom of the box. In tiny letters Mum had written, “Find the code and you’ll find the light.”","Watch your energy. A number puzzle awaits you at the gate.","The code has three distinct digits. 682 has one correct digit in place. 614 has one correct digit out of place. 206 has two correct digits out of place. 738 has none. All counts are exact.","402;042;062","Six cannot be both in place and out of place in the same position. Without eight, you know the last digit.","042. Inside was a lens. Çın held it to his eye. “You’re enormous!” For the first time we laughed without fear. Across the water Mum’s lantern flashed three times."],["The Last Shelter","We threaded the planks onto the cable. Mum pulled and we pushed. Just as the last baby stepped onto the bridge, fog swallowed the light. I fitted the lens into the lantern. Three buttons lay beneath it. Çın took my paw. “Let’s solve this one together.”","This is the fastest chase. Approach the edge before each long jump.","Four lights start off. A toggles lights 1 and 2, B toggles 2 and 3, C toggles 3 and 4. Which buttons should you press once each to light only the two ends?","A and C;B and C;A, B and C","The middle lights must switch an even number of times and the ends an odd number.","Both ends lit up. The lens spread the light along the bridge. Mum ran to us. “Why did you flash your light three times?” I asked. She smiled. “We ring three times when we’re scared, remember? I was scared too.”"]].map((r,i)=>{r.splice(5,0,window.answers[i]);return r});
// Generated from Journey.cs
let stage, count, floorId, checkpoint, energy, points, rescued, flags, falls,lights,signal, hints, fallen, farthest;
 let x,y,vx,vy,time,shield,grace,buffer,wall,limit;
 let low,done,failed;
 let left=new Array(40).fill(0), top=new Array(40).fill(0), width=new Array(40).fill(0), sink=new Array(40).fill(0);
 let kind=new Array(40).fill(0), item=new Array(40).fill(0);
 // 1 cam, 2 dal, 3 hareketli, 4 çürük, 5 gece kuşu, 6 sıcak su, 7 buz, 8 rüzgâr
 function Start(n,bank){
    stage=n; count=6+Math.floor(n/2)+(n>15?3:0);
    time=0; energy=100; points=bank; flags=1; rescued=0; fallen=0;falls=0;lights=0; hints=0;
    done=false; failed=false; checkpoint=0; farthest=0; signal=0;
    let end=0;
    for(let i=0;i<count;i++){
        let pattern=(i*i*13+i*n*7+n*17+i*11+(n==20?50:0))%53;
        let wide=n>=4 && (i+n)%3==0;
        let gap=wide?215+n*2+pattern*.65:58+n*4+pattern*1.35;
        left[i]=end+(i==0?0:gap);
        width[i]=i==0||i==count-1?248:218-n*5+pattern;
        top[i]=303+((i*7+n*3+i*i)%9-4)*(7+n*.43);
        let k=0;
        if(i>0 && i<count-1){
            if(n<9) k=i%2==1?n:0;
            else if(n<=15) k=1+(i*3+n*5)%8;
            else k=1+(i*5+n*3+Math.floor(i/3))%8;
            if(i==Math.floor(count/2) && n<16) k=0;
        }
        kind[i]=k; sink[i]=0;
        item[i]=i==0||i==count-1?0:i==2||i==count-2?2:i%3==0?3:1;
        end=left[i]+width[i];
    }
    limit=end; Reset();
 }
 function Reset(){
    x=left[checkpoint]+42; y=top[checkpoint]; vx=0; vy=0; floorId=checkpoint;
    shield=1.3; grace=0; buffer=0; low=false; flags=1;wall=x-(stage>=16?470:740);
    for(let i=0;i<count;i++)sink[i]=0;
 }
 function Y(i){
    return top[i]+(kind[i]==3?(26+stage)*Math.sin(time*(1.6+stage*.065)+i):0);
 }
 function DangerY(i){
    return kind[i]==5?47+29*Math.sin(time*(2+stage*.08)+i):kind[i]==6?Math.max(0,Math.sin(time*(2+stage*.06)+i))*105:0;
 }
 function Hint(){
    if(hints!=0 || failed || (points<30&&energy<=15))return false;
    if(points>=30)points-=30;else energy-=15;
    hints=1;return true;
 }
 function Hit(fall){
    if(shield>0&&!fall)return;
    energy-=stage>=16?34:stage>8?25:20; signal=2; fallen++;
    if(energy<=0){energy=0;failed=true;return;}
    if(fall){falls++;Reset();}else{shield=.92;vx*=.55;}
 }
 function Tick(dt,dir,jump,crouch){
    if(done||failed)return;
    time+=dt;shield-=dt;buffer-=dt;grace-=dt;
    if(jump)buffer=.13;
    if(floorId>=0){grace=.10;flags=1;}
    low=crouch && floorId>=0;
    let ice=floorId>=0&&kind[floorId]==7;
    let speed=low?156:285;
    let target=dir*speed;
    let a=(ice?475:2600)*dt;
    vx+=Math.max(-a,Math.min(a,target-vx));
    if(buffer>0&&(grace>0||flags>0)){
        if(grace<=0)flags=0;
        vy=-652;buffer=0;grace=0;floorId=-1;low=false;signal=1;
    }
    let before=y;
    x=Math.max(12,Math.min(limit-8,x+vx*dt));
    vy+=1600*dt;y+=vy*dt;
    let prev=floorId;floorId=-1;
    for(let i=0;i<count;i++){
        if(sink[i]>0)sink[i]+=dt;
        if(x<left[i]-8||x>left[i]+width[i]+8)continue;
        let ground=Y(i);
        let k=kind[i];
        if(k==8)x-=dt*(44+stage*2);
        if(sink[i]>(stage>15?.65:1.05))continue;
        if(vy>=0 && (prev==i || (before<=ground+1&&y>=ground))){
            floorId=i;y=ground;vy=0;
            if(k==4 && sink[i]==0)sink[i]=dt;
            if(i>farthest){farthest=i;points+=10;}
            if(i==Math.floor(count/2)&&stage<16)checkpoint=i;
        }
        let d=Math.abs(x-left[i]-width[i]*.5);
        let h=ground-y;
        if(d<25&&h>=-4){
            let z=DangerY(i);
            if((k==1&&h<24)||(k==2&&h<74&&h+(low?27:58)>35)||
              (k==5&&h<z+10&&h+(low?27:58)>z-10)||(k==6&&z>4&&h<z))Hit(false);
            if(failed)return;
        }
        let height=k==2?15:k==1||k==5||k==6?105:45;
        if(item[i]!=0&&d<33&&Math.abs(h+(low?14:29)-height)<42){
            if(item[i]==2){rescued++;points+=50;}
            else if(item[i]==3)energy=Math.min(100,energy+15);
            else {points+=20;lights++;}
            signal=item[i]==2?4:3;item[i]=0;
        }
    }
    if(stage>=10)wall+=dt*(stage<16?74+stage*3:145+(stage-16)*10);
    if(y>475||(stage>=10&&x<=wall)){Hit(true);return;}
    if(floorId==count-1&&x>limit-125){done=true;points+=100+energy;signal=5;}
 }

const $=id=>document.getElementById(id),p=$('panel');
let level=0,mode='home',color=0,key='',profile,unlock=false,total=0,bank=0,face=1,miss=0,queued=false,on=true,ctx,beat=0,notice=0,ending=0;
const paths={home:'M3 11L12 3L21 11V21H15V14H9V21H3Z',moon:'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',pause:'M8 5V19M16 5V19',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q20 12 16 15M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',up:'M5 12L12 5L19 12M5 20L12 13L19 20',west:'M16 5L8 12L16 19',east:'M8 5L16 12L8 19',down:'M5 9L12 16L19 9',play:'M6 4L20 12L6 20Z',heart:'M12 21L3 12C-2 5 7 1 12 7C17 1 26 5 21 12Z',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',help:'M7 8A5 5 0 1 1 14 12Q12 13 12 15M12 20V19',bulb:'M9 18H15M10 21H14M9 15Q2 6 12 3Q22 6 15 15Z'};
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[n]+'"/></svg>'}
function ico(id,k,t){$(id).innerHTML=icon(k);$(id).ariaLabel=t;$(id).title=t}
for(let [id,t] of Object.entries({west:'Left',east:'Right',down:'Crouch',up:'Jump',sound:'Sound'}))ico(id,id,t);
function audioStart(){try{ctx??=new AudioContext();if(on&&ctx.state==='suspended')ctx.resume()}catch{}}
document.addEventListener('pointerdown',audioStart);document.addEventListener('keydown',audioStart);
function tone(f,len,v=.045,w='sine',pitch=f,delay=0){
 if(!on||!ctx||document.hidden)return;let a=ctx.currentTime+delay,o=ctx.createOscillator(),gain=ctx.createGain();o.type=w;o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(pitch,a+len);
 gain.gain.setValueAtTime(.0001,a);gain.gain.exponentialRampToValueAtTime(v,a+.025);gain.gain.exponentialRampToValueAtTime(.0001,a+len);o.connect(gain).connect(ctx.destination);o.start(a);o.stop(a+len+.01)
}
function fx(n){if(n===1)tone(265,.21,.04,'sine',625);if(n===2){tone(180,.4,.09,'triangle',39);tone(92,.32,.045,'sawtooth',40)}if(n>=3)[523,659,784,1047].slice(0,n-1).forEach((v,i)=>tone(v,.47,.058,'sine',v,i*.086))}
setInterval(()=>{
 if(!on||!ctx||mode==='pause'||document.hidden)return;
 let bright=['end','won'].includes(mode),dark=mode==='lost'||(!bright&&mode!=='home'&&(stage===5||stage>=10)), i=beat++%16;
 let notes=bright?[392,494,587,784,659,587,494,440]:dark?[110,116,0,165,110,0,104,0]:[293,440,587,659,554,440,370,330];
 if(dark&&i%4===0){tone(73,.36,.1,'sine',38);tone(64,.26,.08,'sine',34,.16)}
 if(i%4===0)tone(notes[i%8]/2,1.9,.055,'triangle');
 if((bright||i%2===0||stage>=16)&&notes[i%8])tone(notes[i%8],dark?1.4:.85,.035,dark?'triangle':'sine',notes[i%8]*(dark?.94:1));
 if(dark&&i===7)tone(330,2,.018,'sawtooth',90)
},255);
$('sound').onclick=()=>{on=!on;ico('sound',on?'sound':'mute',on?'Mute':'Unmute');if(ctx)on?ctx.resume():ctx.suspend()};
const keys=new Set();
function resetKeys(){keys.clear();queued=false}
function enter(m){
 if(endingFilm)endingFilm.clear();
 speech.hidden=true;mode=m;document.getElementById('lang').hidden=m!=='home';resetKeys();p.hidden=m==='run';$('pad').hidden=m!=='run';$('stamp').hidden=m!=='home';
 $('brand').hidden=m==='run';$('brand').innerHTML=icon('moon')+' The Last Shelter';$('hud').hidden=m!=='run';
 $('msg').textContent='';ico('pause',m==='run'?'pause':m==='home'?'help':'home',m==='run'?'Pause':m==='home'?'How to play':'Main menu');
 window.scrollTo(0,0);fit()
}
function message(txt){$('msg').textContent=txt;notice=performance.now()+2800}
function action(text,fn,gold=true){let b=document.createElement('button');b.innerHTML=text;b.className=gold?'gold':'';b.onclick=fn;p.append(b);return b}
function page(m,title,txt,tag){enter(m);p.innerHTML='<small>'+tag+'</small><h1>'+title+'</h1><p>'+txt+'</p>'}
$('pause').onclick=()=>{
 if(mode==='run')pause();
 else if(mode==='home'){page('help','Trail guide','Move with the arrow keys. Press Space to jump and press again in mid-air. Hold Down to crouch. On mobile, use the matching buttons. Turn your phone sideways for a wider view.<br><br>Baby rabbit +50 points, light +20 points, carrot +15 energy. Solve the riddle at the cabin. The number of rabbits you rescue changes the ending.','HOW TO PLAY');action('Got it',home)}
 else if(['help','end'].includes(mode)||confirm('Return to the main menu? Unsaved progress will be lost.'))home()
};
let look=[0,0,0];
function home(){
 level=0;key='';total=points=0;stage=0;profile=null;color=0;look=[0,0,0];enter('home');menu('home')
}
function menu(route){
 if(route==='guest'){look=[0,0,0];color=0;return begin()}
 if(route==='home'){look=[0,0,0];color=0;}
 window.scrollTo(0,0);
 wardrobe(p,route,look,menu,create=>{
 color=look[0];return auth(create)
 })
}
async function auth(create){
if(unlock)return;let name=$('nick').value.trim(),pass=$('pw').value,n=$('note');if(name.length<2||pass.length<6){n.textContent='Use at least 2 characters for your name and 6 for your password.';return}
unlock=true;try{
let id='ay1:'+name.toLocaleLowerCase('tr'),saved=JSON.parse(localStorage.getItem(id));
if(create&&saved){n.textContent='That name is taken.';return}if(!create&&!saved){n.textContent='No profile found on this device.';return}
let salt=saved?saved.salt:Array.from(crypto.getRandomValues(new Uint8Array(16)));
let raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);
let digest=Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:150000,salt:new Uint8Array(salt)},raw,256))).join('.');
if(saved&&saved.digest!==digest){n.textContent='Incorrect password.';return}
if(!n.isConnected)return;
let record=saved||{digest,salt,color,style:look.slice(),points:0,level:0};localStorage.setItem(id,JSON.stringify(record));if(record.version!==2){if(saved)localStorage.setItem(id+":classic",JSON.stringify(record));record.level=record.points=record.total=0;record.version=2;} total=record.total||0;profile=record;key=id;({color,points,level}=record);look=record.style||[color,0,0];begin()
}catch{n.textContent='Profiles are unavailable here. Choose Play now instead.'}finally{unlock=false}}



const canvas=document.querySelector("canvas"),g=canvas.getContext("2d"),main=document.querySelector('main');
let W,H,scale,ox,oy;
function fit(){
 W=main.clientWidth;H=main.clientHeight;
 let r=Math.min(2,devicePixelRatio);canvas.width=W*r;canvas.height=H*r;g.setTransform(r,0,0,r,0,0);
 scale=Math.min(W/620,H/440,2.4);oy=H*.53-216*scale;
}
new ResizeObserver(fit).observe(main);fit();
const imgs=Array.from({length:6},(_,i)=>{let im=new Image;im.src='r'+i+'.png';return im});
const palette=[['#102248','#427680','#f4ba7a'],['#171e46','#4b618f','#e28b82'],['#120e29','#342954','#af6278'],['#21172e','#9a4039','#ffc05d'],['#0f173b','#3b476f','#a697c3'],['#201025','#983b40','#ff9850'],['#182858','#5a8fa3','#ffce83']];
function circle(a,b,r,c){g.fillStyle=c;g.beginPath();g.arc(a,b,r,0,7);g.fill()}
function box(a,b,w,h,c){g.fillStyle=c;g.fillRect(a,b,w,h)}
function tri(a,b,w,h,c){g.fillStyle=c;g.beginPath();g.moveTo(a,b);g.lineTo(a-w,b+h);g.lineTo(a+w,b+h);g.fill()}
function glow(a,b,r,c){const q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');circle(a,b,r,q)}
function bunny(a,b,h,col,flip=1,squat=false,tilt=0){
 g.save();g.translate(a,b);g.scale(flip,1);g.rotate(tilt);
 let fur=h===34?0:look[0],sprite=imgs[(fur>2?0:fur)+(col>=5?3:0)];
 g.scale(h/360,h*(squat?.53:1)/360);g.translate(0,-360);
 if(fur===3)g.filter='grayscale(1) brightness(.78)';
 if(fur===4)g.filter='sepia(.7) saturate(3) hue-rotate(215deg) brightness(.86)';
 g.drawImage(sprite,-120,0,240,360);g.filter='none';
 if(h!==34)costume(g,look);g.restore()
}
function paint(t){
 if(mode==='end'&&endingFilm){forestHome(g,W,H,t,bunny,color,imgs);return}
 let run=['run','pause'].includes(mode),portrait=W<=740&&H>W,cam=run?Math.max(0,Math.min(x-W/scale*.21,limit-W/scale)):t*8;
 let n=mode==='home'?0:stage||1,cl=palette[mode==='end'?6:n<4?0:n<6?2:n===6?3:n<10?1:n<13?3:n<16?2:n<19?4:5];
 let horizon=run?oy+300*scale:portrait?H*.31:H*.73;
 let sky=g.createLinearGradient(0,0,0,horizon);cl.forEach((c,i)=>sky.addColorStop(i/2,c));box(0,0,W,H,sky);
 for(let i=0;i<95;i++)circle((i*137.6)%W,(i*i*31.413)%(horizon*.8),i%4===0?1.3:.65,'#fff7d8aa');
 let mx=W*(portrait?.7:.37),my=horizon*.39,mr=Math.min(W*.089,horizon*.215);
 glow(mx,my,mr*2.6,'#ffd59096');circle(mx,my,mr,'#fff2cd');circle(mx-mr*.38,my-mr*.19,mr*.15,'#f9deb7');circle(mx+mr*.29,my+mr*.28,mr*.23,'#f9dfb9');
 for(let k=0;k<3;k++){
 let c=['#27415b99','#122f43da','#081e2b'][k],step=32+15*k;
 for(let i=-2;i<W/step+3;i++){
 let dist=cam*(k+1)*.1,a=i*step-dist%step,seed=i+Math.floor(dist/step),b=horizon*(.61+k*.17)+Math.sin(seed*.51+k)*horizon*.09,h=(.45+.55*Math.abs(Math.sin(seed*89.1)))*horizon*(.22+k*.07);
 box(a,b,step+1,H,c);tri(a+step/2,b-h*.72,step*1.55,h*.84,c);
 for(let j=0;j<4;j++)tri(a,b-h+j*h*.19,step*(.22+j*.12),h*.48,c);
 }}
 if(n>=2&&n<=8){
  for(let j=0;j<32;j++){
    let by=horizon+16+j*9, ax=((j*193+t*11)%W);
    box(ax,by,15+15*(j%5),1.8,'#62b5ce55')
  }
 }
 if(n>=10&&n!==16&&n!==18&&mode!=='end'){
  for(let j=0;j<W;j+=24){let z=18+12*Math.sin(t*5+j);tri(j,horizon-z,21,z+24,'#e55d3b55');glow(j,horizon,48,'#ff88444a')}
 }
 if(!run){
 if(mode==='story'||mode==='won'){animateScene(g,t,W,H,portrait,bunny,box,circle,glow,color);return}
 let bx=W*(portrait?.44:.29),by=portrait?Math.min(H*.337,innerHeight*.33):H*.88;
 box(0,by,W,H,'#071921');for(let i=0;i<W;i+=5)tri(i,by-4-9*Math.abs(Math.cos(i)),4,17,'#071921');
 glow(bx,by-30,92,'#fbcb6b6b');bunny(bx,by-3-4*Math.sin(t*3),Math.min(172,portrait?innerHeight*.175:H*.31),color);
 }else{
 g.save();g.translate(-cam*scale,oy);g.scale(scale,scale);
 for(let i=0;i<count;i++){
 let a=left[i],b=Y(i),w=width[i],m=a+w/2,k=kind[i];if(a+w<cam||a>cam+W/scale||sink[i]>(stage>15?.65:1.05))continue;
 if(k===4)b+=Math.sin(sink[i]*45)*4;
 box(a,b,w,580,'#0b202b');box(a,b,w,17,'#284650');box(a,b,w,6,k===7?'#b1efff':k===4?'#db9063':'#8eb796');
 for(let j=0;j<w;j+=17){tri(a+j,b+23+Math.sin(j)*7,7,-17,'#284650');if(k===4)box(a+j,b,3,16,'#613929')}
 if(k===1)for(let j=-1;j<=1;j++){tri(m+j*15,b-25+j*5,9,25-j*5,'#e5f9ff');tri(m+j*15+3,b-18,5,18,'#69badd')}
 if(k===2){box(m-3,b-100,7,64,'#533628');box(m-34,b-56,68,18,'#9d6543');for(let j=-2;j<=2;j++)tri(m+j*12,b-32,5,-8,'#ffaf76')}
 if(k===3)for(let j of [-1,1])tri(m,b+33-8*j,6,7*j,'#c5efff');
 if(k===5){let z=b-DangerY(i);circle(m,z,11,'#160e22');for(let j of [-1,1]){tri(m+j*14,z-16*Math.sin(time*9),12,13,'#160e22');circle(m+j*4,z,2,'#ff9955')}}
 if(k===6){box(m-22,b-6,44,7,'#fc7147');for(let j=0;j<6;j++)circle(m+Math.sin(t*8+j)*11,b-DangerY(i)*j/6,10,'#ffbb8caa')}
 if(k===8)for(let j=0;j<5;j++)box(a+w-((t*105+j*27)%w),b-24-16*j,22,2,'#bcedf8');
 if(i===Math.floor(count/2)&&stage<16){box(a+16,b-88,3,88,'#ffeeac');box(a+19,b-88,32,18,checkpoint===i?'#73ebae':'#fbb051')}
 let cy=b-(k===2?15:[1,5,6].includes(k)?105:45)+3*Math.sin(t*4+i);
 if(item[i]){glow(m,cy,32,'#ffdc7aaa');if(item[i]===2)bunny(m,cy+14,34,0);else if(item[i]===3){tri(m,cy+13,8,-21,'#ff9046');circle(m,cy-11,5,'#8adc75')}else{circle(m,cy,7,'#ffe091');circle(m,cy,4,'#fff9d4')}}
 if(i===count-1){box(m,b-90,90,90,'#63382e');tri(m+45,b-145,67,60,'#351f27');box(m+20,b-60,32,60,'#ffcf7b');glow(m+35,b-36,80,'#ffad51aa')}
 }
 if(stage>=10){box(wall-1000,-500,1000,1400,'#411b28');for(let j=0;j<32;j++)circle(wall-25+10*Math.cos(j+t*7),j*23-135,34,'#ea6039ae')}
 if(shield<=0||Math.floor(time*12)%2===0) bunny(x,y-(floorId>=0&&Math.abs(vx)>40?Math.abs(Math.sin(time*16))*5:0),72,energy<=32?color+5:color,face,low,vy*.00025);
 g.restore();
 if(mode==="run")travel(g,stage,x,y,W,H,x/limit,time,low,scale,cam,oy);
 let u=Math.max(62,H*.12);box(W*.18,u,W*.64,3,'#ffffff40');box(W*.18,u,W*.64*x/limit,3,'#ffc96b');
 }
 for(let i=0;i<42;i++){
 let a=(i*99.41+Math.cos(i+t)*9+W)%W,b=(i*i*79.8+t*(n>=10?28:7))%H;
 if(n>=16&&n<19)box(a,b,1,13,'#caf4ff77');else{glow(a,b,8,'#ffbd5260');circle(a,b,1.35,'#ffe29f')}
 }
}
const tasks=['Take no damage','Find both baby rabbits','Collect the carrot','Cross without falling','Collect the first light','Finish with at least 80 energy','Finish in 15 seconds','Avoid falling','Find both baby rabbits','Finish in 19 seconds','Avoid all damage','Collect four lights','Find both baby rabbits','Finish in 22 seconds','Finish with full energy','Take at most one hit','Find both baby rabbits','Finish in 26 seconds','Unlock the gate without a hint','Finish without taking damage'];
function bonus(){
 
 return [fallen===0,rescued===2,item[3]===0,falls===0,item[1]===0,energy>=80,time<=15,falls===0,rescued===2,time<=19,fallen===0,lights>=4,rescued===2,time<=22,energy===100,fallen<=1,rescued===2,time<=26,hints===0,fallen===0][level]
}
function save(){
 if(key){try{localStorage.setItem(key,JSON.stringify({...profile,level,points,total,version:2}))}catch{alert('Could not save your progress.')}}
}
function tag(){return 'CHAPTER '+String(level+1).padStart(2,'0')+' / 20'}
function begin(){
 if(level>=20){finish();return}
 lastMark=-1;spoken="";bank=points;Start(level+1,bank);face=1;miss=0;
 const row=tales[level];
 page('story',row[0],row[1]+'<br><br><span class="tip">'+row[2]+'</span><br><br><small>BONUS GOAL · +100</small><br>'+tasks[level],tag());
 cinema(p,level+1,false,row[1],row[2],tasks[level]);
 action(icon('play')+'Start the trail',run)
}
function run(){enter('run');if(stage===1&&x<60)message('Move and double jump. Rescue the rabbits!')}
function pause(){
 page('pause','Take a breather',tales[level][2]+'<br><br>Energy '+energy+' · '+points+' points · '+rescued+'/2 rescued',tag());action('Continue',run);if(!hints){let b=action(icon('bulb')+'Gate hint · '+(points>=30?'30 points':'15 energy'),()=>{if(Hint()){b.remove();p.querySelector('p').textContent=tales[level][6]}else b.textContent='Not enough energy'},false)}else p.querySelector('p').innerHTML+='<br>'+tales[level][6];action('Restart trail',retry,false)
}
function retry(){points=bank;begin()}
function quiz(){
 const row=tales[level];page('quiz','The gate riddle',row[3],tag()+'  ·  '+points+' POINTS  ·  '+energy+' ENERGY');
 row[4].split(';').forEach((ans,i)=>{
 action(ans,()=>{
 if(i===Number(row[5])){
 let extra=bonus();points+=Math.max(10,80-20*miss)+(extra?100:0);total+=rescued;level++;save();fx(5);
 page('won',level===20?'The gate is open!':'The path is clear!',row[7]+'<br><br>'+(extra?'Bonus complete! +100 points<br>':'')+rescued+' rescued this time. Your group now has '+total+' little rabbits.<br><br>Chapter score: '+(points-bank)+' points.','CHAPTER '+level+' COMPLETE  ·  '+points+' POINTS');
 cinema(p,level,true,row[7]);
 action(level===20?'See the ending':'Next chapter',begin);return}
 fx(2);miss++;$('note').textContent='Still locked. Try again. Reward: '+Math.max(10,80-20*miss)+' points.'
 },false)});
 let hint=action(icon('bulb')+'Hint · '+(points>=30?'30 points':'15 energy'),()=>{
 if(!Hint())return;hint.remove();$('note').textContent='';p.querySelector('small').textContent=tag()+'  ·  '+points+' POINTS  ·  '+energy+' ENERGY';p.querySelector('p').innerHTML+='<br><br><span class="tip">'+row[6]+'</span>'
 });
 if(hints){hint.remove();p.querySelector('p').innerHTML+='<br><br>'+row[6]}
 p.insertAdjacentHTML('beforeend','<div id="note" role="status"></div>')
}
function finish(){
 stage=20;let idx=total>=30?2:total>=14?1:0;
 page('end',['The Last Watch','The Dawn Patrol','A Trail of Lights'][idx],['Mum hugged me. Before I closed the door, I looked back. I could still hear voices in the distance. I picked up the lantern. Tonight it was my turn to stand watch.','We ran into Mum’s arms. Each little rabbit we saved picked up a lantern. At dawn we set out together to find the missing families.','Mum counted us one by one at the door. The lanterns turned the forest into a map of stars. The next spring, the first sapling appeared on the path we had cleared together.'][idx],total+' / 40 RESCUED  ·  '+points+' POINTS');
 action('Play again',()=>{if(!key||confirm('Reset this profile’s progress?')){level=total=points=0;save();begin()}});action('Main menu',home,false)
 reunion(p,idx,total,tone);
}
let map={ArrowLeft:'west',KeyA:'west',ArrowRight:'east',KeyD:'east',ArrowDown:'down',KeyS:'down',Space:'up',KeyW:'up',ArrowUp:'up'};
function press(k){if(mode!=='run')return;keys.add(k);if(k==='up')queued=true}
for(let id of ['west','east','up','down']){
 let b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(id)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(id);b.oncontextmenu=e=>e.preventDefault()
}
window.onkeydown=e=>{if(e.code==='Escape'&&mode==='run')pause();if(map[e.code]&&mode==='run'){e.preventDefault();if(!e.repeat)press(map[e.code])}};
window.onkeyup=e=>keys.delete(map[e.code]);
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')pause()};window.onblur=resetKeys;
let prev=0,acc=0;
function frame(now){
 let dt=Math.min(.06,(now-prev)/1000);prev=now;
 if(mode==='run'){
 acc+=dt;
 while(acc>=1/120&&mode==='run'){
 let dir=Number(keys.has('east'))-Number(keys.has('west'));if(dir)face=dir;
 let cp=checkpoint;Tick(1/120,dir,queued,keys.has('down'));queued=false;acc-=1/120;
 if(signal){fx(signal);if(signal===2)message(kind[floorId]===1?'Broken glass hurts paws. Keep glass off the trail.':'You lost energy!');if(signal===4)message('Rabbit rescued! +50');signal=0}
 if(cp!==checkpoint)message('Checkpoint');
 if(done)quiz();else if(failed){page('lost','The lantern went out','Now you know the way. '+tales[level][2],tag());action('Try again',retry)}
 }
 let stat=energy+'-'+points+'-'+rescued;
 if($('hud').dataset.s!==stat){$('hud').dataset.s=stat;$('hud').innerHTML=icon('heart')+energy+icon('star')+points+' · '+rescued+'/2'}
 if(now>notice)$('msg').textContent=''
 }
 paint(now/1000);requestAnimationFrame(frame)
}
home();requestAnimationFrame(frame);
})();}else{(()=>{
// Generated from Journey.cs
let stage, count, floorId, checkpoint, energy, points, rescued, flags, falls,lights,signal, hints, fallen, farthest;
 let x,y,vx,vy,time,shield,grace,buffer,wall,limit;
 let low,done,failed;
 let left=new Array(40).fill(0), top=new Array(40).fill(0), width=new Array(40).fill(0), sink=new Array(40).fill(0);
 let kind=new Array(40).fill(0), item=new Array(40).fill(0);
 // 1 cam, 2 dal, 3 hareketli, 4 çürük, 5 gece kuşu, 6 sıcak su, 7 buz, 8 rüzgâr
 function Start(n,bank){
    stage=n; count=6+Math.floor(n/2)+(n>15?3:0);
    time=0; energy=100; points=bank; flags=1; rescued=0; fallen=0;falls=0;lights=0; hints=0;
    done=false; failed=false; checkpoint=0; farthest=0; signal=0;
    let end=0;
    for(let i=0;i<count;i++){
        let pattern=(i*i*13+i*n*7+n*17+i*11+(n==20?50:0))%53;
        let wide=n>=4 && (i+n)%3==0;
        let gap=wide?215+n*2+pattern*.65:58+n*4+pattern*1.35;
        left[i]=end+(i==0?0:gap);
        width[i]=i==0||i==count-1?248:218-n*5+pattern;
        top[i]=303+((i*7+n*3+i*i)%9-4)*(7+n*.43);
        let k=0;
        if(i>0 && i<count-1){
            if(n<9) k=i%2==1?n:0;
            else if(n<=15) k=1+(i*3+n*5)%8;
            else k=1+(i*5+n*3+Math.floor(i/3))%8;
            if(i==Math.floor(count/2) && n<16) k=0;
        }
        kind[i]=k; sink[i]=0;
        item[i]=i==0||i==count-1?0:i==2||i==count-2?2:i%3==0?3:1;
        end=left[i]+width[i];
    }
    limit=end; Reset();
 }
 function Reset(){
    x=left[checkpoint]+42; y=top[checkpoint]; vx=0; vy=0; floorId=checkpoint;
    shield=1.3; grace=0; buffer=0; low=false; flags=1;wall=x-(stage>=16?470:740);
    for(let i=0;i<count;i++)sink[i]=0;
 }
 function Y(i){
    return top[i]+(kind[i]==3?(26+stage)*Math.sin(time*(1.6+stage*.065)+i):0);
 }
 function DangerY(i){
    return kind[i]==5?47+29*Math.sin(time*(2+stage*.08)+i):kind[i]==6?Math.max(0,Math.sin(time*(2+stage*.06)+i))*105:0;
 }
 function Hint(){
    if(hints!=0 || failed || (points<30&&energy<=15))return false;
    if(points>=30)points-=30;else energy-=15;
    hints=1;return true;
 }
 function Hit(fall){
    if(shield>0&&!fall)return;
    energy-=stage>=16?34:stage>8?25:20; signal=2; fallen++;
    if(energy<=0){energy=0;failed=true;return;}
    if(fall){falls++;Reset();}else{shield=.92;vx*=.55;}
 }
 function Tick(dt,dir,jump,crouch){
    if(done||failed)return;
    time+=dt;shield-=dt;buffer-=dt;grace-=dt;
    if(jump)buffer=.13;
    if(floorId>=0){grace=.10;flags=1;}
    low=crouch && floorId>=0;
    let ice=floorId>=0&&kind[floorId]==7;
    let speed=low?156:285;
    let target=dir*speed;
    let a=(ice?475:2600)*dt;
    vx+=Math.max(-a,Math.min(a,target-vx));
    if(buffer>0&&(grace>0||flags>0)){
        if(grace<=0)flags=0;
        vy=-652;buffer=0;grace=0;floorId=-1;low=false;signal=1;
    }
    let before=y;
    x=Math.max(12,Math.min(limit-8,x+vx*dt));
    vy+=1600*dt;y+=vy*dt;
    let prev=floorId;floorId=-1;
    for(let i=0;i<count;i++){
        if(sink[i]>0)sink[i]+=dt;
        if(x<left[i]-8||x>left[i]+width[i]+8)continue;
        let ground=Y(i);
        let k=kind[i];
        if(k==8)x-=dt*(44+stage*2);
        if(sink[i]>(stage>15?.65:1.05))continue;
        if(vy>=0 && (prev==i || (before<=ground+1&&y>=ground))){
            floorId=i;y=ground;vy=0;
            if(k==4 && sink[i]==0)sink[i]=dt;
            if(i>farthest){farthest=i;points+=10;}
            if(i==Math.floor(count/2)&&stage<16)checkpoint=i;
        }
        let d=Math.abs(x-left[i]-width[i]*.5);
        let h=ground-y;
        if(d<25&&h>=-4){
            let z=DangerY(i);
            if((k==1&&h<24)||(k==2&&h<74&&h+(low?27:58)>35)||
              (k==5&&h<z+10&&h+(low?27:58)>z-10)||(k==6&&z>4&&h<z))Hit(false);
            if(failed)return;
        }
        let height=k==2?15:k==1||k==5||k==6?105:45;
        if(item[i]!=0&&d<33&&Math.abs(h+(low?14:29)-height)<42){
            if(item[i]==2){rescued++;points+=50;}
            else if(item[i]==3)energy=Math.min(100,energy+15);
            else {points+=20;lights++;}
            signal=item[i]==2?4:3;item[i]=0;
        }
    }
    if(stage>=10)wall+=dt*(stage<16?74+stage*3:145+(stage-16)*10);
    if(y>475||(stage>=10&&x<=wall)){Hit(true);return;}
    if(floorId==count-1&&x>limit-125){done=true;points+=100+energy;signal=5;}
 }

const $=id=>document.getElementById(id),p=$('panel');
let level=0,mode='home',color=0,key='',profile,unlock=false,total=0,bank=0,face=1,miss=0,queued=false,on=true,ctx,beat=0,notice=0,ending=0;
const paths={home:'M3 11L12 3L21 11V21H15V14H9V21H3Z',moon:'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',pause:'M8 5V19M16 5V19',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q20 12 16 15M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',up:'M5 12L12 5L19 12M5 20L12 13L19 20',west:'M16 5L8 12L16 19',east:'M8 5L16 12L8 19',down:'M5 9L12 16L19 9',play:'M6 4L20 12L6 20Z',heart:'M12 21L3 12C-2 5 7 1 12 7C17 1 26 5 21 12Z',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',help:'M7 8A5 5 0 1 1 14 12Q12 13 12 15M12 20V19',bulb:'M9 18H15M10 21H14M9 15Q2 6 12 3Q22 6 15 15Z'};
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[n]+'"/></svg>'}
function ico(id,k,t){$(id).innerHTML=icon(k);$(id).ariaLabel=t;$(id).title=t}
for(let [id,t] of Object.entries({west:'Sol',east:'Sağ',down:'Eğil',up:'Zıpla',sound:'Ses'}))ico(id,id,t);
function audioStart(){try{ctx??=new AudioContext();if(on&&ctx.state==='suspended')ctx.resume()}catch{}}
document.addEventListener('pointerdown',audioStart);document.addEventListener('keydown',audioStart);
function tone(f,len,v=.045,w='sine',pitch=f,delay=0){
 if(!on||!ctx||document.hidden)return;let a=ctx.currentTime+delay,o=ctx.createOscillator(),gain=ctx.createGain();o.type=w;o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(pitch,a+len);
 gain.gain.setValueAtTime(.0001,a);gain.gain.exponentialRampToValueAtTime(v,a+.025);gain.gain.exponentialRampToValueAtTime(.0001,a+len);o.connect(gain).connect(ctx.destination);o.start(a);o.stop(a+len+.01)
}
function fx(n){if(n===1)tone(265,.21,.04,'sine',625);if(n===2){tone(180,.4,.09,'triangle',39);tone(92,.32,.045,'sawtooth',40)}if(n>=3)[523,659,784,1047].slice(0,n-1).forEach((v,i)=>tone(v,.47,.058,'sine',v,i*.086))}
setInterval(()=>{
 if(!on||!ctx||mode==='pause'||document.hidden)return;
 let bright=['end','won'].includes(mode),dark=mode==='lost'||(!bright&&mode!=='home'&&(stage===5||stage>=10)), i=beat++%16;
 let notes=bright?[392,494,587,784,659,587,494,440]:dark?[110,116,0,165,110,0,104,0]:[293,440,587,659,554,440,370,330];
 if(dark&&i%4===0){tone(73,.36,.1,'sine',38);tone(64,.26,.08,'sine',34,.16)}
 if(i%4===0)tone(notes[i%8]/2,1.9,.055,'triangle');
 if((bright||i%2===0||stage>=16)&&notes[i%8])tone(notes[i%8],dark?1.4:.85,.035,dark?'triangle':'sine',notes[i%8]*(dark?.94:1));
 if(dark&&i===7)tone(330,2,.018,'sawtooth',90)
},255);
$('sound').onclick=()=>{on=!on;ico('sound',on?'sound':'mute',on?'Sessize al':'Sesi aç');if(ctx)on?ctx.resume():ctx.suspend()};
const keys=new Set();
function resetKeys(){keys.clear();queued=false}
function enter(m){
 if(endingFilm)endingFilm.clear();
 speech.hidden=true;mode=m;document.getElementById('lang').hidden=m!=='home';resetKeys();p.hidden=m==='run';$('pad').hidden=m!=='run';$('stamp').hidden=m!=='home';
 $('brand').hidden=m==='run';$('brand').innerHTML=icon('moon')+' Son Sığınak';$('hud').hidden=m!=='run';
 $('msg').textContent='';ico('pause',m==='run'?'pause':m==='home'?'help':'home',m==='run'?'Duraklat':m==='home'?'Nasıl oynanır?':'Ana menü');
 window.scrollTo(0,0);fit()
}
function message(txt){$('msg').textContent=txt;notice=performance.now()+2800}
function action(text,fn,gold=true){let b=document.createElement('button');b.innerHTML=text;b.className=gold?'gold':'';b.onclick=fn;p.append(b);return b}
function page(m,title,txt,tag){enter(m);p.innerHTML='<small>'+tag+'</small><h1>'+title+'</h1><p>'+txt+'</p>'}
$('pause').onclick=()=>{
 if(mode==='run')pause();
 else if(mode==='home'){page('help','Yol rehberi','Yön tuşlarıyla yürü. Boşlukla zıpla, havada tekrar bas. Eğilmek için aşağıyı basılı tut. Mobilde aynı simgeleri kullan. Ekranı yatay çevirirsen yolu daha geniş görürsün.<br><br>Yavru +50 puan, ışık +20 puan, havuç +15 enerji. Kulübede bilmeceyi çöz. Kurtardığın yavrular sonu değiştirir.','OYUN REHBERİ');action('Anladım',home)}
 else if(['help','end'].includes(mode)||confirm('Ana menüye dönülsün mü? Kayıtsız ilerleme kaybolur.'))home()
};
let look=[0,0,0];
function home(){
 level=0;key='';total=points=0;stage=0;profile=null;color=0;look=[0,0,0];enter('home');menu('home')
}
function menu(route){
 if(route==='guest'){look=[0,0,0];color=0;return begin()}
 if(route==='home'){look=[0,0,0];color=0;}
 window.scrollTo(0,0);
 wardrobe(p,route,look,menu,create=>{
 color=look[0];return auth(create)
 })
}
async function auth(create){
if(unlock)return;let name=$('nick').value.trim(),pass=$('pw').value,n=$('note');if(name.length<2||pass.length<6){n.textContent='En az 2 karakterlik isim ve 6 karakterlik şifre seç.';return}
unlock=true;try{
let id='ay1:'+name.toLocaleLowerCase('tr'),saved=JSON.parse(localStorage.getItem(id));
if(create&&saved){n.textContent='İsim kullanılıyor.';return}if(!create&&!saved){n.textContent='Bu cihazda profil bulunamadı.';return}
let salt=saved?saved.salt:Array.from(crypto.getRandomValues(new Uint8Array(16)));
let raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);
let digest=Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:150000,salt:new Uint8Array(salt)},raw,256))).join('.');
if(saved&&saved.digest!==digest){n.textContent='Şifre eşleşmedi.';return}
if(!n.isConnected)return;
let record=saved||{digest,salt,color,style:look.slice(),points:0,level:0};localStorage.setItem(id,JSON.stringify(record));if(record.version!==2){if(saved)localStorage.setItem(id+":classic",JSON.stringify(record));record.level=record.points=record.total=0;record.version=2;} total=record.total||0;profile=record;key=id;({color,points,level}=record);look=record.style||[color,0,0];begin()
}catch{n.textContent='Bu ortamda profil kaydı kullanılamıyor. Hemen oyna seçeneğini kullanabilirsin.'}finally{unlock=false}}



const canvas=document.querySelector("canvas"),g=canvas.getContext("2d"),main=document.querySelector('main');
let W,H,scale,ox,oy;
function fit(){
 W=main.clientWidth;H=main.clientHeight;
 let r=Math.min(2,devicePixelRatio);canvas.width=W*r;canvas.height=H*r;g.setTransform(r,0,0,r,0,0);
 scale=Math.min(W/620,H/440,2.4);oy=H*.53-216*scale;
}
new ResizeObserver(fit).observe(main);fit();
const imgs=Array.from({length:6},(_,i)=>{let im=new Image;im.src='r'+i+'.png';return im});
const palette=[['#102248','#427680','#f4ba7a'],['#171e46','#4b618f','#e28b82'],['#120e29','#342954','#af6278'],['#21172e','#9a4039','#ffc05d'],['#0f173b','#3b476f','#a697c3'],['#201025','#983b40','#ff9850'],['#182858','#5a8fa3','#ffce83']];
function circle(a,b,r,c){g.fillStyle=c;g.beginPath();g.arc(a,b,r,0,7);g.fill()}
function box(a,b,w,h,c){g.fillStyle=c;g.fillRect(a,b,w,h)}
function tri(a,b,w,h,c){g.fillStyle=c;g.beginPath();g.moveTo(a,b);g.lineTo(a-w,b+h);g.lineTo(a+w,b+h);g.fill()}
function glow(a,b,r,c){const q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');circle(a,b,r,q)}
function bunny(a,b,h,col,flip=1,squat=false,tilt=0){
 g.save();g.translate(a,b);g.scale(flip,1);g.rotate(tilt);
 let fur=h===34?0:look[0],sprite=imgs[(fur>2?0:fur)+(col>=5?3:0)];
 g.scale(h/360,h*(squat?.53:1)/360);g.translate(0,-360);
 if(fur===3)g.filter='grayscale(1) brightness(.78)';
 if(fur===4)g.filter='sepia(.7) saturate(3) hue-rotate(215deg) brightness(.86)';
 g.drawImage(sprite,-120,0,240,360);g.filter='none';
 if(h!==34)costume(g,look);g.restore()
}
function paint(t){
 if(mode==='end'&&endingFilm){forestHome(g,W,H,t,bunny,color,imgs);return}
 let run=['run','pause'].includes(mode),portrait=W<=740&&H>W,cam=run?Math.max(0,Math.min(x-W/scale*.21,limit-W/scale)):t*8;
 let n=mode==='home'?0:stage||1,cl=palette[mode==='end'?6:n<4?0:n<6?2:n===6?3:n<10?1:n<13?3:n<16?2:n<19?4:5];
 let horizon=run?oy+300*scale:portrait?H*.31:H*.73;
 let sky=g.createLinearGradient(0,0,0,horizon);cl.forEach((c,i)=>sky.addColorStop(i/2,c));box(0,0,W,H,sky);
 for(let i=0;i<95;i++)circle((i*137.6)%W,(i*i*31.413)%(horizon*.8),i%4===0?1.3:.65,'#fff7d8aa');
 let mx=W*(portrait?.7:.37),my=horizon*.39,mr=Math.min(W*.089,horizon*.215);
 glow(mx,my,mr*2.6,'#ffd59096');circle(mx,my,mr,'#fff2cd');circle(mx-mr*.38,my-mr*.19,mr*.15,'#f9deb7');circle(mx+mr*.29,my+mr*.28,mr*.23,'#f9dfb9');
 for(let k=0;k<3;k++){
 let c=['#27415b99','#122f43da','#081e2b'][k],step=32+15*k;
 for(let i=-2;i<W/step+3;i++){
 let dist=cam*(k+1)*.1,a=i*step-dist%step,seed=i+Math.floor(dist/step),b=horizon*(.61+k*.17)+Math.sin(seed*.51+k)*horizon*.09,h=(.45+.55*Math.abs(Math.sin(seed*89.1)))*horizon*(.22+k*.07);
 box(a,b,step+1,H,c);tri(a+step/2,b-h*.72,step*1.55,h*.84,c);
 for(let j=0;j<4;j++)tri(a,b-h+j*h*.19,step*(.22+j*.12),h*.48,c);
 }}
 if(n>=2&&n<=8){
  for(let j=0;j<32;j++){
    let by=horizon+16+j*9, ax=((j*193+t*11)%W);
    box(ax,by,15+15*(j%5),1.8,'#62b5ce55')
  }
 }
 if(n>=10&&n!==16&&n!==18&&mode!=='end'){
  for(let j=0;j<W;j+=24){let z=18+12*Math.sin(t*5+j);tri(j,horizon-z,21,z+24,'#e55d3b55');glow(j,horizon,48,'#ff88444a')}
 }
 if(!run){
 if(mode==='story'||mode==='won'){animateScene(g,t,W,H,portrait,bunny,box,circle,glow,color);return}
 let bx=W*(portrait?.44:.29),by=portrait?Math.min(H*.337,innerHeight*.33):H*.88;
 box(0,by,W,H,'#071921');for(let i=0;i<W;i+=5)tri(i,by-4-9*Math.abs(Math.cos(i)),4,17,'#071921');
 glow(bx,by-30,92,'#fbcb6b6b');bunny(bx,by-3-4*Math.sin(t*3),Math.min(172,portrait?innerHeight*.175:H*.31),color);
 }else{
 g.save();g.translate(-cam*scale,oy);g.scale(scale,scale);
 for(let i=0;i<count;i++){
 let a=left[i],b=Y(i),w=width[i],m=a+w/2,k=kind[i];if(a+w<cam||a>cam+W/scale||sink[i]>(stage>15?.65:1.05))continue;
 if(k===4)b+=Math.sin(sink[i]*45)*4;
 box(a,b,w,580,'#0b202b');box(a,b,w,17,'#284650');box(a,b,w,6,k===7?'#b1efff':k===4?'#db9063':'#8eb796');
 for(let j=0;j<w;j+=17){tri(a+j,b+23+Math.sin(j)*7,7,-17,'#284650');if(k===4)box(a+j,b,3,16,'#613929')}
 if(k===1)for(let j=-1;j<=1;j++){tri(m+j*15,b-25+j*5,9,25-j*5,'#e5f9ff');tri(m+j*15+3,b-18,5,18,'#69badd')}
 if(k===2){box(m-3,b-100,7,64,'#533628');box(m-34,b-56,68,18,'#9d6543');for(let j=-2;j<=2;j++)tri(m+j*12,b-32,5,-8,'#ffaf76')}
 if(k===3)for(let j of [-1,1])tri(m,b+33-8*j,6,7*j,'#c5efff');
 if(k===5){let z=b-DangerY(i);circle(m,z,11,'#160e22');for(let j of [-1,1]){tri(m+j*14,z-16*Math.sin(time*9),12,13,'#160e22');circle(m+j*4,z,2,'#ff9955')}}
 if(k===6){box(m-22,b-6,44,7,'#fc7147');for(let j=0;j<6;j++)circle(m+Math.sin(t*8+j)*11,b-DangerY(i)*j/6,10,'#ffbb8caa')}
 if(k===8)for(let j=0;j<5;j++)box(a+w-((t*105+j*27)%w),b-24-16*j,22,2,'#bcedf8');
 if(i===Math.floor(count/2)&&stage<16){box(a+16,b-88,3,88,'#ffeeac');box(a+19,b-88,32,18,checkpoint===i?'#73ebae':'#fbb051')}
 let cy=b-(k===2?15:[1,5,6].includes(k)?105:45)+3*Math.sin(t*4+i);
 if(item[i]){glow(m,cy,32,'#ffdc7aaa');if(item[i]===2)bunny(m,cy+14,34,0);else if(item[i]===3){tri(m,cy+13,8,-21,'#ff9046');circle(m,cy-11,5,'#8adc75')}else{circle(m,cy,7,'#ffe091');circle(m,cy,4,'#fff9d4')}}
 if(i===count-1){box(m,b-90,90,90,'#63382e');tri(m+45,b-145,67,60,'#351f27');box(m+20,b-60,32,60,'#ffcf7b');glow(m+35,b-36,80,'#ffad51aa')}
 }
 if(stage>=10){box(wall-1000,-500,1000,1400,'#411b28');for(let j=0;j<32;j++)circle(wall-25+10*Math.cos(j+t*7),j*23-135,34,'#ea6039ae')}
 if(shield<=0||Math.floor(time*12)%2===0) bunny(x,y-(floorId>=0&&Math.abs(vx)>40?Math.abs(Math.sin(time*16))*5:0),72,energy<=32?color+5:color,face,low,vy*.00025);
 g.restore();
 if(mode==="run")travel(g,stage,x,y,W,H,x/limit,time,low,scale,cam,oy);
 let u=Math.max(62,H*.12);box(W*.18,u,W*.64,3,'#ffffff40');box(W*.18,u,W*.64*x/limit,3,'#ffc96b');
 }
 for(let i=0;i<42;i++){
 let a=(i*99.41+Math.cos(i+t)*9+W)%W,b=(i*i*79.8+t*(n>=10?28:7))%H;
 if(n>=16&&n<19)box(a,b,1,13,'#caf4ff77');else{glow(a,b,8,'#ffbd5260');circle(a,b,1.35,'#ffe29f')}
 }
}
const tasks=['Hasar alma','İki yavruyu bul','Havucu topla','Düşmeden geç','İlk ışıktan puan al','Enerjini en az 80 tut','15 saniyede bitir','Hiç düşme','İki yavruyu bul','19 saniyede bitir','Hiç hasar alma','Dört ışık topla','İki yavruyu bul','22 saniyede bitir','Enerjini tam tut','Tek hasarla veya hasarsız bitir','İki yavruyu bul','26 saniyede bitir','İpucu kullanmadan kilidi aç','Hasarsız bitir'];
function bonus(){
 
 return [fallen===0,rescued===2,item[3]===0,falls===0,item[1]===0,energy>=80,time<=15,falls===0,rescued===2,time<=19,fallen===0,lights>=4,rescued===2,time<=22,energy===100,fallen<=1,rescued===2,time<=26,hints===0,fallen===0][level]
}
function save(){
 if(key){try{localStorage.setItem(key,JSON.stringify({...profile,level,points,total,version:2}))}catch{alert('Kayıt yapılamadı.')}}
}
function tag(){return 'BÖLÜM '+String(level+1).padStart(2,'0')+' / 20'}
function begin(){
 if(level>=20){finish();return}
 lastMark=-1;spoken="";bank=points;Start(level+1,bank);face=1;miss=0;
 const row=tales[level];
 page('story',row[0],row[1]+'<br><br><span class="tip">'+row[2]+'</span><br><br><small>EK GÖREV · +100</small><br>'+tasks[level],tag());
 cinema(p,level+1,false,row[1],row[2],tasks[level]);
 action(icon('play')+'Parkura gir',run)
}
function run(){enter('run');if(stage===1&&x<60)message('Yürü ve iki kez zıpla. Yavruları kurtar!')}
function pause(){
 page('pause','Biraz soluklan',tales[level][2]+'<br><br>Enerji '+energy+' · '+points+' puan · '+rescued+'/2 yavru',tag());action('Devam et',run);if(!hints){let b=action(icon('bulb')+'Kapı ipucu · '+(points>=30?'30 puan':'15 enerji'),()=>{if(Hint()){b.remove();p.querySelector('p').textContent=tales[level][6]}else b.textContent='Yeterli enerji yok'},false)}else p.querySelector('p').innerHTML+='<br>'+tales[level][6];action('Parkuru yeniden başlat',retry,false)
}
function retry(){points=bank;begin()}
function quiz(){
 const row=tales[level];page('quiz','Kapının sırrı',row[3],tag()+'  ·  '+points+' PUAN  ·  '+energy+' ENERJİ');
 row[4].split(';').forEach((ans,i)=>{
 action(ans,()=>{
 if(i===Number(row[5])){
 let extra=bonus();points+=Math.max(10,80-20*miss)+(extra?100:0);total+=rescued;level++;save();fx(5);
 page('won',level===20?'Kapı açıldı!':'Yol açıldı!',row[7]+'<br><br>'+(extra?'Ek görev tamamlandı! +100 puan<br>':'')+rescued+' yavru kurtardın. Toplam '+total+' yavru sana eşlik ediyor.<br><br>Bu bölümde '+(points-bank)+' puan kazandın.','BÖLÜM '+level+' TAMAMLANDI  ·  '+points+' PUAN');
 cinema(p,level,true,row[7]);
 action(level===20?'Sonunu gör':'Sonraki bölüm',begin);return}
 fx(2);miss++;$('note').textContent='Kilit açılmadı. Tekrar düşün. Cevap ödülü '+Math.max(10,80-20*miss)+' puan.'
 },false)});
 let hint=action(icon('bulb')+'İpucu · '+(points>=30?'30 puan':'15 enerji'),()=>{
 if(!Hint())return;hint.remove();$('note').textContent='';p.querySelector('small').textContent=tag()+'  ·  '+points+' PUAN  ·  '+energy+' ENERJİ';p.querySelector('p').innerHTML+='<br><br><span class="tip">'+row[6]+'</span>'
 });
 if(hints){hint.remove();p.querySelector('p').innerHTML+='<br><br>'+row[6]}
 p.insertAdjacentHTML('beforeend','<div id="note" role="status"></div>')
}
function finish(){
 stage=20;let idx=total>=30?2:total>=14?1:0;
 page('end',['Son nöbet','Sabah ekibi','Işık yolu'][idx],['Annemle kucaklaştık. Kapıyı kapatmadan önce arkama baktım. Hâlâ uzaktan sesler geliyordu. Feneri aldım. Bu gece nöbet bendeydi.','Kardeşimle koşup annemin kollarına atıldık. Kurtardığımız yavrular birer fener aldı. Sabah olduğunda kayıp aileleri aramaya birlikte çıktık.','Annem kapıda tek tek hepimizi saydı. Yavruların taşıdığı ışıklar ormanı bir yıldız haritasına çevirmişti. Ertesi bahar, birlikte temizlediğimiz patikada ilk fidan yeşerdi.'][idx],total+' / 40 YAVRU  ·  '+points+' PUAN');
 action('Tekrar oyna',()=>{if(!key||confirm('Bu profilin ilerlemesi sıfırlansın mı?')){level=total=points=0;save();begin()}});action('Ana menü',home,false)
 reunion(p,idx,total,tone);
}
let map={ArrowLeft:'west',KeyA:'west',ArrowRight:'east',KeyD:'east',ArrowDown:'down',KeyS:'down',Space:'up',KeyW:'up',ArrowUp:'up'};
function press(k){if(mode!=='run')return;keys.add(k);if(k==='up')queued=true}
for(let id of ['west','east','up','down']){
 let b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(id)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(id);b.oncontextmenu=e=>e.preventDefault()
}
window.onkeydown=e=>{if(e.code==='Escape'&&mode==='run')pause();if(map[e.code]&&mode==='run'){e.preventDefault();if(!e.repeat)press(map[e.code])}};
window.onkeyup=e=>keys.delete(map[e.code]);
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')pause()};window.onblur=resetKeys;
let prev=0,acc=0;
function frame(now){
 let dt=Math.min(.06,(now-prev)/1000);prev=now;
 if(mode==='run'){
 acc+=dt;
 while(acc>=1/120&&mode==='run'){
 let dir=Number(keys.has('east'))-Number(keys.has('west'));if(dir)face=dir;
 let cp=checkpoint;Tick(1/120,dir,queued,keys.has('down'));queued=false;acc-=1/120;
 if(signal){fx(signal);if(signal===2)message(kind[floorId]===1?'Kırık cam patileri yaralar. Camı doğada bırakma.':'Enerjin azaldı!');if(signal===4)message('Bir yavru kurtardın! +50');signal=0}
 if(cp!==checkpoint)message('Dönüş noktası');
 if(done)quiz();else if(failed){page('lost','Fener söndü','Yolunu artık biliyorsun. '+tales[level][2],tag());action('Tekrar dene',retry)}
 }
 let stat=energy+'-'+points+'-'+rescued;
 if($('hud').dataset.s!==stat){$('hud').dataset.s=stat;$('hud').innerHTML=icon('heart')+energy+icon('star')+points+' · '+rescued+'/2'}
 if(now>notice)$('msg').textContent=''
 }
 paint(now/1000);requestAnimationFrame(frame)
}
home();requestAnimationFrame(frame);
})();}