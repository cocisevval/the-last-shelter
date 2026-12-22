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
