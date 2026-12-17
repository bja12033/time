"use strict";
const stories=[
{id:"ticket",name:"비행기 티켓",topic:"새로운 경험",question:"새로운 곳으로 떠나기 전 설레나요?",leftPerson:"친구와의 여행",left:"여행 가기 전날이 제일 설레요. 여행 가기 전에 친구들이랑 모여 계획을 짜는 것도 너무 좋아요. 번거롭긴 하지만 여행의 일부 같아요. 성인이 된 후에는 친구들이랑 가는 여행이 아무래도 좀 더 자유로워지다 보니 함께하는 추억도 늘어나는 것 같아서 너무 좋고요.",rightPerson:"골프 여행 이야기",right:"나이가 들어도 여행을 가는 건 아직도 설레요. 저는 취미로 골프를 치는데 주로 일본으로 골프를 치러 가요. 아무래도 많이 가다 보니 비행기를 탈 때에는 예전만큼 설레지는 않지만 공항에 도착했을 때와 여행 가서 골프 점수가 잘 나올 때. 그럴 때 너무 좋죠.",pos:[21,28,25,-13,27,17,43],right2Person:"차박 이야기",right2:"저는 혼자 차박을 떠나는 게 좋았어요. 나이가 들면 쓸쓸해질 때가 많고 주변 사람들이 하나둘씩 떠나갈 때가 많아요. 그럴 때는 차박을 떠나는데 차박을 가면 마음이 가라앉고 차분해집니다. 일종의 힐링이에요."},
{id:"earphones",name:"이어폰",topic:"취향과 발견",question:"일상에서 예상하지 못한 설렘을 느낀 적이 있나요?",leftPerson:"새로운 음악의 발견",left:"우연히 좋은 노래를 발견했을 때요. 요즘은 알고리즘이 제 플리 취향에 맞는 노래들을 자동으로 재생해 주는데 모르는 좋은 노래를 그렇게 발견하면 설레요. 이런 식으로 저는 SZA의 팬이 되기도 했어요. Open Arms를 이렇게 알게 됐어요.",rightPerson:"라디오 이야기",right:"라디오를 듣다가 우연히 젊었을 때 듣던 노래가 나오면 저는 설레는 감정을 느껴요. 사실 설렌다? 보다는 그때의 기억이 떠오르는 느낌이긴 하죠. 그런 노래들을 들으면 한동안 잊고 있던 감정들이 다시 살아나는 느낌이에요. 최근에는 김정호의 하얀 나비를 우연히 들었어요. 우연히 들어서 그런가, 더 좋았죠.",pos:[48,31,20,12,72,39,39]},
{id:"phone",name:"휴대폰",topic:"연락",question:"누군가의 연락을 기다리며 설렌 적은 언제인가요?",leftPerson:"좋아하는 사람의 연락",left:"좋아하는 사람한테 연락이 올 때 설레요. 저는 답장을 바로바로 못하는 편인데 좋아하는 사람이랑 연락할 때 휴대폰이 울리면 그 사람인가 싶어서 바로 확인하게 돼요. 그래서 요즘 제 휴대폰은 항상 알람이 켜져 있답니다 ^o^",rightPerson:"가족과 친구의 연락",right:"손주나 딸한테 전화가 오면 반갑죠. 가벼운 안부 인사라도 너무 좋고 기다려져요. 전화로 언제 놀러 온다는 얘기를 하면 또 그날부터 기다리게 돼요.\n\n그리고 기다리는 건 아니지만 친구들에게 전화가 와도 참 좋아요. 자주 만나지는 못하니까 전화로라도 아쉬움을 푸는 거죠.",pos:[77,20,16,15,77,15,28]},
{id:"friends",name:"할머니와 할아버지의 사진",topic:"사랑과 동행",question:"좋아하는 사람과 함께할 때, 어떤 순간에 설레나요?",leftPerson:"함께할 시간에 대한 기대",left:"좋아하는 사람을 만나러 가는 길이 설레요. 같이 가고 싶은 곳을 찾아보고 릴스나 쇼츠에 뜨는 장소들을 보면 자연스럽게 다음에 같이 가야겠다는 기대감이 들어서 괜히 설레는 것 같아요.",rightPerson:"오랜 동행 이야기",right:"오래 함께한 사람이 내 옆에 있으면 사실 설레는 마음이 엄청 크지는 않아요. 하지만 여전히 사랑한다는 말은 설레요. 예전 사진을 꺼내 보면 예전 마음들이 다시 떠오르기도 해요. 옆에 의지할 사람이 있다는 거. 그게 제일 커요.",fictional:true,pos:[32,67,23,-7,27,61,43]},
{id:"plant",name:"꽃",topic:"작은 변화",question:"아주 사소한 일에도 설렐 때가 있나요?",leftPerson:"종강을 앞둔 대학생",left:"요즘은 종강입니다.. 종강이 정말 기다려져요. 기말 과제가 정말 많지만 하나하나 제출하면서 퀘스트 완료하는 심정으로 살고 있어요. 기말 과제 완성해서 제출하면 정말 설렙니다.",rightPerson:"꽃 이야기",right:"나이가 들면 꽃이 더 좋아져요. 이유는 모르겠지만 꽃이 정말 좋아요. 그래서 집에도 화분이 많은데 매일 아침마다 얼마나 피었나 들여다볼 때 설레요. 아주 사소하지만 꽃봉오리가 생기면 언제 꽃이 필까—? 하며 맨날 들여다보죠.",pos:[64,67,18,-5,73,64,35]},
{id:"parcel",name:"택배 상자",topic:"기다림",question:"무언가를 기다리는 시간이 즐거웠던 적이 있나요?",leftPerson:"택배를 기다리는 시간",left:"사고 싶었던 옷을 주문하고 배송을 기다릴 때요. 특히 품절된 후 재입고가 된 옷을 주문했을 때 즐거워요. 택배 아저씨의 배송 완료 문자를 받으면 집에 가는 게 그렇게 설레요.",rightPerson:"가족 방문 이야기",right:"손주가 다음 주에 온다고 하면 달력에 표시해 둬요. 그 전날에는 좋아하는 음식을 준비하느라 정신이 없어요. 그렇게 정신이 없는데도 너무 좋아요. 준비하는 시간도 손주 생각을 하니까. 그리고 명절 같은 날도 참 좋아요. 가족 다 같이 얼굴 보는 시간은 많이 없거든요. 헤어지는 순간이 조금은 아쉬워도 얼굴 보는 게 너무 기쁘니까. 아쉬운 건 상관없어요.",pos:[84,73,22,10,52,87,40]},
{id:"poetry",name:"시집",topic:"마음에 닿는 문장",question:"어떤 글을 읽다가 마음이 설렌 적이 있나요?",leftPerson:"마음에 남는 문장",left:"제 마음을 대신 말해 주는 듯한 문장을 발견하면 설레요. 나중에 다시 읽고 싶어서 마음에 드는 문구에는 형광펜 표시를 해 놔요. 최근에 읽었던 책에서는 “세상엔 이유를 알고 나면 너무 시시해져 버려 오히려 영원히 알지 않는 편이 나은 경우도 있는 듯했다.”라는 문구를 표시해 놨어요.",rightPerson:"시와 지나온 세월",right:"시를 읽다가 저의 삶들이 생각날 때가 있어요. 좋은 문장을 만나거나 세월에 관한 이야기를 하는 문장을 만나면 마음 한구석이 뜨끈~해지면서 설레는 감정도 같이 들어요. 제일 최근에는 조지훈의 낙화를 읽으며 그런 감정을 느꼈어요.",pos:[48.5,59.5,18,-9,27,38,30],fictional:true,verse:"꽃이 지기로서니 바람을 탓하랴",verseSource:"조지훈, 「낙화」"},
];
// Editorial readings of the paired answers, not additional interview quotations.
const reflections={
  ticket:"20대에게 여행은 친구들과 계획을 세우고 자유롭게 새로운 추억을 만들어 가는 과정이다. 70대에게는 익숙한 여행지에서 좋아하는 취미를 즐기는 기쁨이 남아 있고, 혼자 떠나는 차박은 쓸쓸함을 가라앉히는 시간이 되기도 한다. 떠난다는 행위는 같지만, 설렘은 새로운 경험뿐 아니라 자신이 좋아하는 것을 발견하고 마음을 돌보는 순간에도 찾아온다.",
  earphones:"20대는 알고리즘을 통해 아직 알지 못했던 노래를 발견하고, 70대는 라디오에서 우연히 들려오는 노래를 통해 잊고 있던 기억과 감정을 다시 만난다. 한쪽은 새로운 취향을 발견하는 설렘이고, 다른 한쪽은 과거의 자신과 다시 만나는 설렘이다. 예상하지 못한 음악 한 곡이 평범한 일상을 특별하게 만든다는 점은 같다.",
  phone:"20대는 좋아하는 사람의 연락에 설레고, 70대는 가족과 친구의 안부에 반가움과 기대를 느낀다. 연락을 기다리는 대상과 관계의 모습은 다르지만, 작은 알림 하나에 마음이 움직이는 이유는 같다. 소중한 누군가와 이어져 있다는 사실 때문이다.",
  friends:"20대는 좋아하는 사람과 앞으로 만들어 갈 시간을 상상하며 설렌다. 70대는 설렘의 크기가 예전 같지 않더라도 사랑한다는 말과 함께 쌓아 온 기억, 곁에 의지할 사람이 있다는 사실에서 마음이 움직인다. 사랑의 설렘은 세월을 지나며 기대에서 익숙함과 신뢰를 품은 감정으로 달라지기도 한다.",
  plant:"20대는 과제를 하나씩 제출하며 종강을 기다리고, 70대는 매일 꽃봉오리를 들여다보며 꽃이 필 날을 기다린다. 하나는 노력 끝에 닿는 설렘, 다른 하나는 천천히 피어나는 것을 지켜보는 설렘이다. 작은 진전을 알아차리고 다가올 순간을 기대하는 마음은 같다.",
  parcel:"20대는 갖고 싶던 옷이 도착하기를 기다리고, 70대는 손주와 가족의 얼굴을 볼 날을 기다린다. 한쪽에게 배송 완료 문자가 기쁨을 안겨 준다면, 다른 한쪽에게는 음식을 준비하는 시간조차 기쁨이다. 기다림은 아직 오지 않은 순간을 마음속에서 먼저 경험하게 한다.",
  poetry:"20대는 자신의 마음을 대신 표현해 주는 문장에 공감하고, 70대는 시 속에서 지나온 삶과 세월을 떠올린다. 같은 문장을 읽더라도 그 안에서 발견하는 자신의 모습은 달라질 수 있다. 그러나 말로 다 표현하기 어려웠던 감정에 문장이 닿는 순간의 설렘은 두 세대 모두에게 찾아온다."
};
const $=id=>document.getElementById(id);const screens=["hero","inventory","article","ending"];
let read=new Set(),current=null,opening=false,returnTo=null,justOpened=false;
try{const saved=JSON.parse(sessionStorage.getItem("capsule-read")||"[]");read=new Set(saved.filter(id=>stories.some(s=>s.id===id)));}catch{}
const mainStories=stories;
const allDone=()=>stories.every(s=>read.has(s.id));
function retain(){try{sessionStorage.setItem("capsule-read",JSON.stringify([...read]))}catch{}}
const assetFor=s=>s.id==="ticket"?"assets/ticket-worn-cutout.webp":s.id==="earphones"?"assets/earphones-hd.png":s.id==="phone"?"assets/phone-worn-cutout.webp":s.id==="friends"?"assets/family-photos-original-worn.svg":s.id==="plant"?"assets/flower-weathered-cutout.webp":s.id==="parcel"?"assets/parcel-aged.webp":"assets/"+s.id+(s.extra?"":(["plant","parcel"].includes(s.id)?"-overhead":"-cutout"))+".webp";
function makeObject(s,i){const b=document.createElement("button");b.type="button";b.className="object";b.dataset.story=s.id;const [x,y,w,a,mx,my,mw]=s.pos;for(const [key,v] of Object.entries({x:x+"%",y:y+"%",w:w+"%",a:a+"deg",mx:mx+"%",my:my+"%",mw:mw+"%",i}))b.style.setProperty("--"+key,v);const img=new Image();img.src=assetFor(s);img.alt="";img.draggable=false;b.setAttribute("aria-label",s.name);b.append(img);if(!s.extra){const handle=document.createElement("span");handle.className="resize-handle";handle.setAttribute("aria-hidden","true");handle.title="크기 조절";const rotate=document.createElement("span");rotate.className="rotate-handle";rotate.setAttribute("aria-hidden","true");rotate.title="각도 조절";b.append(handle,rotate)}b.addEventListener("click",()=>{returnTo=s.id;go("story/"+s.id)});return b}
mainStories.forEach((s,i)=>$("object-field").append(makeObject(s,i)));

// Images can be repositioned and resized directly; a short click reads the article.
// Older, position-only saved layouts remain valid.
const layoutKey="capsule-object-layout-v1";
// The author-approved desktop arrangement is the shared default.
const defaultLayouts={desktop:{"ticket":[23.219,30.778,1.2921,6.45],"earphones":[51.161,25.897,1,12],"phone":[77.653,27.913,1.7047,-121.75],"friends":[14.149,64.579,1,20.07],"plant":[33.228,81.605,1.6514,-5],"parcel":[83.791,70.399,2.1534,-7.21],"poetry":[50.207,64.384,1.2801,-9]},mobile:{}};
const mobileLayout=matchMedia("(max-width:600px)");
let savedLayout={desktop:{},mobile:{}};
const scaleRange=[.4,2.5], clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const normalizeAngle=a=>((a+180)%360+360)%360-180;
try{
  const stored=JSON.parse(localStorage.getItem(layoutKey)||"{}");
  for(const mode of ["desktop","mobile"]){
    for(const story of mainStories){
      const value=stored?.[mode]?.[story.id];
      if(Array.isArray(value)&&value.length>=2&&value.slice(0,2).every(n=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=100)){
        const scale=typeof value[2]==="number"&&Number.isFinite(value[2])?clamp(value[2],...scaleRange):1;
        const angle=typeof value[3]==="number"&&Number.isFinite(value[3])?normalizeAngle(value[3]):story.pos[3];
        savedLayout[mode][story.id]=[value[0],value[1],scale,angle];
      }
    }
  }
}catch{}
const layoutMode=()=>mobileLayout.matches?"mobile":"desktop";
const fieldEl=$("object-field");
const resetLayoutButton=$("reset-layout"),copyLayoutButton=$("copy-layout");
function writeLayout(){
  try{localStorage.setItem(layoutKey,JSON.stringify(savedLayout))}catch{}
  refreshReset();
}
function refreshReset(){
  const changed=Object.keys(savedLayout[layoutMode()]).length>0;
  resetLayoutButton.hidden=!changed;
  copyLayoutButton.hidden=!changed;
}
function setObjectPosition(button,x,y,mode=layoutMode()){
  const prefix=mode==="mobile"?"m":"";
  button.style.setProperty("--"+prefix+"x",x.toFixed(3)+"%");
  button.style.setProperty("--"+prefix+"y",y.toFixed(3)+"%");
}
function setObjectScale(button,value,mode=layoutMode()){
  const prefix=mode==="mobile"?"m":"";
  button.style.setProperty("--"+prefix+"scale",value.toFixed(4));
  button.style.setProperty("--"+prefix+"inverse",String(1/value));
}
function getObjectScale(button,mode=layoutMode()){
  return Number(button.style.getPropertyValue(mode==="mobile"?"--mscale":"--scale"))||1;
}
function setObjectAngle(button,angle,mode=layoutMode()){
  button.style.setProperty(mode==="mobile"?"--mangle":"--angle",normalizeAngle(angle).toFixed(2)+"deg");
}
function getObjectAngle(button,mode=layoutMode()){
  const value=parseFloat(button.style.getPropertyValue(mode==="mobile"?"--mangle":"--angle"));
  return Number.isFinite(value)?value:parseFloat(button.style.getPropertyValue("--a"))||0;
}
function applySavedLayouts(){
  for(const story of mainStories){
    const button=fieldEl.querySelector('[data-story="'+story.id+'"]');
    const [dx,dy,,defaultAngle,mx,my]=story.pos;
    for(const [mode,defaultX,defaultY] of [["desktop",dx,dy],["mobile",mx,my]]){
      const [x,y,s=1,angle=defaultAngle]=savedLayout[mode][story.id]||defaultLayouts[mode][story.id]||[defaultX,defaultY,1,defaultAngle];
      setObjectPosition(button,x,y,mode);
      setObjectScale(button,s,mode);
      setObjectAngle(button,angle,mode);
    }
  }
  refreshReset();
}
function constrainedPosition(button,x,y){
  const w=fieldEl.clientWidth,h=fieldEl.clientHeight;
  if(!w||!h)return null;
  // Keep the item's centre on the work surface, not its entire hit box.
  // Oversized or rotated images may naturally reach and cross the edges.
  return [clamp(x,0,w)/w*100,clamp(y,0,h)/h*100];
}
function currentPosition(button){
  return [button.offsetLeft/fieldEl.clientWidth*100,button.offsetTop/fieldEl.clientHeight*100];
}
function resizeObject(button,requested,mode=layoutMode(),base){
  const current=getObjectScale(button,mode);
  const rect=button.getBoundingClientRect();
  const baseW=base?.w||rect.width/current,baseH=base?.h||rect.height/current;
  const max=Math.max(scaleRange[0],Math.min(scaleRange[1],(fieldEl.clientWidth-8)/baseW,(fieldEl.clientHeight-8)/baseH));
  const scale=clamp(requested,scaleRange[0],max);
  setObjectScale(button,scale,mode);
  const position=constrainedPosition(button,button.offsetLeft,button.offsetTop)||currentPosition(button);
  setObjectPosition(button,...position,mode);
  return [...position,scale,getObjectAngle(button,mode)];
}
function rotateObject(button,requested,mode=layoutMode()){
  const angle=normalizeAngle(requested);
  setObjectAngle(button,angle,mode);
  const position=constrainedPosition(button,button.offsetLeft,button.offsetTop)||currentPosition(button);
  setObjectPosition(button,...position,mode);
  return [...position,getObjectScale(button,mode),angle];
}
function updateHandle(button){
  const img=button.querySelector("img");
  if(!img.naturalWidth||!img.naturalHeight||!img.clientWidth||!img.clientHeight)return;
  const k=Math.min(img.clientWidth/img.naturalWidth,img.clientHeight/img.naturalHeight);
  button.style.setProperty("--handle-right",((img.clientWidth-img.naturalWidth*k)/2-4)+"px");
  button.style.setProperty("--handle-bottom",((img.clientHeight-img.naturalHeight*k)/2-4)+"px");
  button.style.setProperty("--handle-top",((img.clientHeight-img.naturalHeight*k)/2-4)+"px");
}
const handleObserver=typeof ResizeObserver==="function"?new ResizeObserver(entries=>entries.forEach(e=>updateHandle(e.target))):null;
function bindObjectDrag(button){
  let gesture=null,skipClick=false;
  button.setAttribute("aria-keyshortcuts","Shift+ArrowUp Shift+ArrowDown Shift+ArrowLeft Shift+ArrowRight + - [ ]");
  const img=button.querySelector("img");
  img.addEventListener("load",()=>updateHandle(button));
  handleObserver?.observe(button);
  button.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||e.button!==0||gesture)return;
    const resizing=!!e.target.closest(".resize-handle");
    const rotating=!!e.target.closest(".rotate-handle");
    skipClick=resizing||rotating;
    const rect=button.getBoundingClientRect();
    const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
    const scale=getObjectScale(button);
    gesture={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:button.offsetLeft,y:button.offsetTop,mode:layoutMode(),moved:false,last:null,resizing,rotating,cx,cy,scale,angle:getObjectAngle(button),startAngle:Math.atan2(e.clientY-cy,e.clientX-cx)*180/Math.PI,initialDistance:Math.max(1,Math.hypot(e.clientX-cx,e.clientY-cy)),base:{w:rect.width/scale,h:rect.height/scale}};
    if(resizing||rotating){button.classList.add(rotating?"rotating":"resizing");e.preventDefault()}
    try{button.setPointerCapture(e.pointerId)}catch{}
  });
  button.addEventListener("pointermove",e=>{
    if(!gesture||e.pointerId!==gesture.id)return;
    const dx=e.clientX-gesture.startX,dy=e.clientY-gesture.startY;
    if(!gesture.moved&&Math.hypot(dx,dy)<(gesture.resizing||gesture.rotating?2:7))return;
    if(!gesture.moved){
      gesture.moved=true;
      button.classList.add(gesture.rotating?"rotating":gesture.resizing?"resizing":"dragging");
      skipClick=true;
    }
    e.preventDefault();
    if(gesture.rotating){
      const pointerAngle=Math.atan2(e.clientY-gesture.cy,e.clientX-gesture.cx)*180/Math.PI;
      gesture.last=rotateObject(button,gesture.angle+normalizeAngle(pointerAngle-gesture.startAngle),gesture.mode);
    }else if(gesture.resizing){
      const distance=Math.hypot(e.clientX-gesture.cx,e.clientY-gesture.cy);
      gesture.last=resizeObject(button,gesture.scale*distance/gesture.initialDistance,gesture.mode,gesture.base);
    }else{
      const next=constrainedPosition(button,gesture.x+dx,gesture.y+dy);
      if(next){
        gesture.last=[...next,getObjectScale(button,gesture.mode),getObjectAngle(button,gesture.mode)];
        setObjectPosition(button,...next,gesture.mode);
      }
    }
  });
  function endGesture(e){
    if(!gesture||e.pointerId!==gesture.id)return;
    if(gesture.moved&&gesture.last){
      savedLayout[gesture.mode][button.dataset.story]=gesture.last;
      writeLayout();
      skipClick=true;
    }
    if(gesture.resizing||gesture.rotating)skipClick=true;
    button.classList.remove("dragging","resizing","rotating");
    gesture=null;
  }
  button.addEventListener("pointerup",endGesture);
  button.addEventListener("pointercancel",endGesture);
  button.addEventListener("lostpointercapture",endGesture);
  button.addEventListener("click",e=>{
    if((skipClick||e.target.closest(".resize-handle,.rotate-handle"))&&e.detail!==0){
      e.preventDefault();
      e.stopImmediatePropagation();
      skipClick=false;
    }
  },true);
  function changeScale(factor){
    button.classList.add("resizing");
    const mode=layoutMode();
    const value=resizeObject(button,getObjectScale(button,mode)*factor,mode);
    savedLayout[mode][button.dataset.story]=value;
    writeLayout();
    button.classList.remove("resizing");
  }
  button.addEventListener("wheel",e=>{
    if(!e.shiftKey||gesture)return;
    e.preventDefault();
    const delta=e.deltaY||e.deltaX;
    if(delta)changeScale(Math.exp(clamp(-delta*.002,-.25,.25)));
  },{passive:false});
  button.addEventListener("keydown",e=>{
    if(!e.metaKey&&!e.ctrlKey&&(e.key==="["||e.key==="]")){
      e.preventDefault();
      button.classList.add("rotating");
      const mode=layoutMode();
      savedLayout[mode][button.dataset.story]=rotateObject(button,getObjectAngle(button,mode)+(e.key==="["?-5:5),mode);
      writeLayout();
      button.classList.remove("rotating");
      return;
    }
    if(!e.metaKey&&!e.ctrlKey&&(e.key==="+"||e.key==="="||e.key==="-")){
      e.preventDefault();
      changeScale(e.key==="-"?1/1.08:1.08);
      return;
    }
    if(!e.shiftKey||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;
    e.preventDefault();
    const step=12;
    const dx=e.key==="ArrowLeft"?-step:e.key==="ArrowRight"?step:0;
    const dy=e.key==="ArrowUp"?-step:e.key==="ArrowDown"?step:0;
    const next=constrainedPosition(button,button.offsetLeft+dx,button.offsetTop+dy);
    if(!next)return;
    setObjectPosition(button,...next);
    savedLayout[layoutMode()][button.dataset.story]=[...next,getObjectScale(button),getObjectAngle(button)];
    writeLayout();
  });
}
for(const button of fieldEl.querySelectorAll(".object"))bindObjectDrag(button);
applySavedLayouts();
if(mobileLayout.addEventListener)mobileLayout.addEventListener("change",refreshReset);
else if(mobileLayout.addListener)mobileLayout.addListener(refreshReset);
resetLayoutButton.onclick=()=>{
  savedLayout[layoutMode()]={};
  applySavedLayouts();
  writeLayout();
};

// Copy the exact current arrangement so it can be made the shared site default.
let copyTimer;
copyLayoutButton.onclick=async()=>{
  const mode=layoutMode(),items={};
  for(const story of mainStories){
    const button=fieldEl.querySelector('[data-story="'+story.id+'"]');
    const prefix=mode==="mobile"?"m":"";
    const x=parseFloat(button.style.getPropertyValue("--"+prefix+"x"));
    const y=parseFloat(button.style.getPropertyValue("--"+prefix+"y"));
    items[story.id]=[x,y,getObjectScale(button,mode),getObjectAngle(button,mode)];
  }
  const payload=JSON.stringify({mode,items});
  let copied=false;
  try{await navigator.clipboard.writeText(payload);copied=true}catch{
    const t=document.createElement("textarea");t.value=payload;t.style.position="fixed";t.style.opacity="0";document.body.append(t);
    t.select();try{copied=document.execCommand("copy")}catch{}t.remove();
  }
  if(copied){
    copyLayoutButton.textContent="복사 완료";
    clearTimeout(copyTimer);
    copyTimer=setTimeout(()=>{copyLayoutButton.textContent="배치값 복사"},2200);
  }else window.prompt("아래 배치값을 복사해 주세요.",payload);
};

function updateInventory(){document.querySelectorAll(".object").forEach(node=>{let done=read.has(node.dataset.story);node.classList.toggle("read",done);node.setAttribute("aria-label",stories.find(s=>s.id===node.dataset.story).name+(done?" (읽은 이야기)":""));});$("ending-button").hidden=!allDone()}
function showScreen(id){if(id!=="article"){clearStoryZoom();closeEarTypography();}screens.forEach(s=>{$(s).hidden=s!==id});document.documentElement.classList.toggle("excavating",id==="hero"||id==="inventory");document.body.classList.toggle("inventory-view",id==="inventory");window.scrollTo(0,0);if(id==="hero")requestAnimationFrame(refreshSoil);document.title=id==="article"&&current?current.name+" — 50년 후에 열어 주세요":"50년 후에 열어 주세요"}
// Reading breaks are editorial spacing only; the interview wording stays intact.
const readingBreaks={
  ticket:{left:["번거롭긴 하지만","성인이 된 후에는"],right:["아무래도 많이 가다 보니"],right2:["그럴 때는 차박을"],reflection:["70대에게는","떠난다는 행위는"]},
  earphones:{left:["요즘은 알고리즘이","이런 식으로"],right:["사실 설렌다?","최근에는 김정호의"],reflection:["한쪽은 새로운 취향을","예상하지 못한 음악"]},
  phone:{left:["저는 답장을","그래서 요즘"],right:[],reflection:["연락을 기다리는"]},
  friends:{left:["같이 가고 싶은 곳을"],right:["하지만 여전히","옆에 의지할"],reflection:["70대는 설렘의 크기가","사랑의 설렘은"]},
  plant:{left:["기말 과제가"],right:["그래서 집에도","아주 사소하지만"],reflection:["하나는 노력","작은 진전을"]},
  parcel:{left:["택배 아저씨의"],right:["그 전날에는","그리고 명절 같은 날도","헤어지는 순간이"],reflection:["한쪽에게 배송 완료","기다림은 아직"]},
  poetry:{left:["최근에 읽었던 책에서는"],right:["좋은 문장을","제일 최근에는"],reflection:["같은 문장을","그러나 말로"]}
};
function readingCopy(id,key,value){
  let result=value||"";
  for(const start of readingBreaks[id]?.[key]||[]){
    result=result.replace(" "+start,"\n\n"+start);
  }
  return result;
}
function fillStory(s){
  closeEarTypography();
  current=s;read.add(s.id);retain();
  $("article-img").src=assetFor(s);$("article-img").alt=s.name;$("question").textContent=s.question;
  $("left-title").textContent=s.extra?"그때":"20대";$("right-title").textContent=s.extra?"지금":"70대";
  $("left-person").textContent=s.leftPerson;$("right-person").textContent=s.rightPerson;
  const quote=value=>"“"+value+"”";
  const left=readingCopy(s.id,"left",s.left),right=readingCopy(s.id,"right",s.right);
  $("left-answer").textContent=s.extra?left:quote(left);$("right-answer").textContent=s.extra?right:quote(right);
  $("right-extra").hidden=!s.right2;
  $("right-extra-person").textContent=s.right2Person||"";
  $("right-extra-answer").textContent=s.right2?quote(readingCopy(s.id,"right2",s.right2)):"";
  $("poem-quote").hidden=!s.verse||s.id==="poetry";$("poem-line").textContent=s.verse||"";$("poem-source").textContent=s.verseSource||"";
  $("source-note").textContent="인터뷰 대본을 바탕으로 구성한 글이며, 실제 발언을 그대로 옮긴 기록은 아닙니다.";
  $("story-reflection").hidden=!reflections[s.id];
  {
    // The closing sentence of the reflection is lifted out and shown large, in blue, at the very end.
    const full=reflections[s.id]||"",cut=full.match(/^([\s\S]*[.?!])\s+([^.?!]+[.?!])$/);
    $("reflection-body").textContent=readingCopy(s.id,"reflection",cut?cut[1]:full).replace(/\s+$/,"");
    $("reflection-final").textContent=cut?cut[2]:"";
    $("reflection-finale").hidden=!cut;
    $("reflection-final").style.removeProperty("opacity");$("reflection-final").style.removeProperty("transform");
  }
  $("next-story").textContent=getNext()?"다음 이야기":"마지막 페이지";
  $("reflection-title").textContent="두 세대의 설렘";
  prepareEarAlbum(s);
  prepareEarTypography(s);
}
// Local typography studio for the complete earphone article. The public URL stays clean.
const earTypeKey="capsule-ear-type-v2",earTypeEnabled=new URLSearchParams(location.search).get("edit")==="1";
let earTypeData={desktop:{},mobile:{}},earTypeNodes=new Map(),earTypeBaseText=new Map(),earTypeAppliedText=new Map(),earTypePanel=null,earTypeToggle=null,earTypeActive=false,earTypeSelected=null,earTypeDrag=null;
try{const stored=JSON.parse(localStorage.getItem(earTypeKey)||"{}");for(const mode of ["desktop","mobile"])if(stored[mode]&&typeof stored[mode]==="object")earTypeData[mode]=stored[mode]}catch{}
const earTypeMode=()=>matchMedia("(max-width:600px)").matches?"mobile":"desktop";
const earTypeProps=["display","translate","font-size","line-height","letter-spacing","font-weight","text-align","color","width","max-width","white-space","align-self","margin-inline-start","margin-inline-end"];
function closeEarTypography(){
  for(const node of earTypeNodes.values()){
    earTypeProps.forEach(prop=>node.style.removeProperty(prop));node.removeAttribute("data-ear-type");node.classList.remove("ear-type-selected");
  }
  for(const id of ["back","return-bottom"]){
    if(earTypeBaseText.has(id))$(id).textContent=earTypeBaseText.get(id);
  }
  earTypeNodes.clear();earTypeBaseText.clear();earTypeAppliedText.clear();earTypeSelected=null;earTypeActive=false;earTypeDrag=null;
  $("article").classList.remove("ear-type-editing");
  if(earTypePanel)earTypePanel.hidden=true;if(earTypeToggle)earTypeToggle.hidden=true;
}
function prepareEarTypography(s){
  if(s.id!=="earphones")return;
  const entries=[["question","질문"],["back","상단 돌아가기"],["left-title","20대 제목"],["left-person","20대 소제목"],["left-answer","20대 답변"],["right-title","70대 제목"],["right-person","70대 소제목"],["right-answer","70대 답변"],["source-note","인터뷰 안내"],["reflection-title","비교 제목"],["reflection-body","비교 본문"],["return-bottom","하단 돌아가기"],["next-story","다음 이야기"]];
  for(const [id,label] of entries)addEarTypeNode(id,$(id),label);
  for(const [side,label] of [["left","20대"],["right","70대"]]){
    $(side+"-answer").querySelectorAll(".album-emotion").forEach((node,i)=>addEarTypeNode(side+"-emphasis-"+i,node,label+" 강조 "+(i+1)));
  }
  $("ear-emotion-recap").querySelectorAll(".ear-recap-group").forEach((group,i)=>{
    const label=i===0?"20대":"70대";
    addEarTypeNode("recap-"+i+"-age",group.querySelector(".ear-recap-age"),label+" 요약 제목");
    group.querySelectorAll(".ear-recap-line").forEach((node,j)=>addEarTypeNode("recap-"+i+"-"+j,node,label+" 요약 "+(j+1)));
  });
  for(const side of ["left","right"]){
    const node=$(side+"-answer");
    const marked=[...node.childNodes].map(n=>n.nodeType===1&&n.classList.contains("album-emotion")?"**"+n.textContent+"**":n.textContent).join("");
    earTypeBaseText.set(side+"-answer",marked);earTypeAppliedText.set(side+"-answer",marked);
  }
  applyEarTypeAll();
  if(!earTypeEnabled)return;
  makeEarTypePanel();earTypeToggle.hidden=false;
  refreshEarTypeTargets();
  selectEarType("question",false);
}
function addEarTypeNode(key,node,label){
  if(!node)return;node.dataset.earType=key;node.dataset.earTypeLabel=label;earTypeNodes.set(key,node);
  earTypeBaseText.set(key,node.textContent);earTypeAppliedText.set(key,node.textContent);
}
function refreshEarTypeTargets(){
  if(!earTypePanel)return;
  const select=earTypePanel.querySelector('[data-field="target"]');select.replaceChildren();
  for(const [key,node] of earTypeNodes){const opt=document.createElement("option");opt.value=key;opt.textContent=node.dataset.earTypeLabel;select.append(opt)}
  select.value=earTypeSelected||"question";
}
function applyEarTypeText(key,node,v){
  const original=earTypeBaseText.get(key);
  if(typeof original!=="string")return;
  const custom=typeof v?.text==="string",value=custom?v.text.slice(0,6000):original;
  if(custom)node.style.setProperty("white-space","pre-wrap","important");
  if(earTypeAppliedText.get(key)===value)return;
  earTypeAppliedText.set(key,value);
  if(key==="left-answer"||key==="right-answer"){
    const side=key.split("-")[0],age=side==="left"?"20대":"70대";
    // Asterisks mark independently editable emphasis without becoming visible text.
    for(const old of [...earTypeNodes.keys()])if(old.startsWith(side+"-emphasis-")){earTypeNodes.delete(old);earTypeBaseText.delete(old);earTypeAppliedText.delete(old);}
    const frag=document.createDocumentFragment();const bits=value.split(/(\*\*[^]*?\*\*)/g);
    let i=0;
    for(const bit of bits){
      if(bit.startsWith("**")&&bit.endsWith("**")&&bit.length>4){
        const span=document.createElement("span");span.className="album-emotion";span.textContent=bit.slice(2,-2);
        addEarTypeNode(side+"-emphasis-"+i,span,age+" 강조 "+(++i));frag.append(span);
      }else frag.append(document.createTextNode(bit));
    }
    node.replaceChildren(frag);
    for(const k of earTypeNodes.keys())if(k.startsWith(side+"-emphasis-"))applyEarType(k);
    refreshEarTypeTargets();
  }else if(node.classList.contains("ear-recap-line")){
    const frag=document.createDocumentFragment();
    for(const ch of Array.from(value)){const glyph=document.createElement("span");glyph.className="ear-recap-glyph";glyph.textContent=ch;frag.append(glyph)}
    node.replaceChildren(frag);
  }else node.textContent=value;
}
function applyEarTypeAll(){for(const [key,node] of earTypeNodes)applyEarType(key,node);}
function applyEarType(key,node=earTypeNodes.get(key)){
  if(!node)return;
  earTypeProps.forEach(prop=>node.style.removeProperty(prop));
  const stored=earTypeData[earTypeMode()][key],v=stored&&typeof stored==="object"?stored:{};
  applyEarTypeText(key,node,v);
  const number=(n,min,max)=>typeof n==="number"&&Number.isFinite(n)&&n>=min&&n<=max;
  if(number(v.x,-3000,3000)||number(v.y,-3000,3000)){
    if(node.classList.contains("album-emotion")&&(v.x||v.y))node.style.setProperty("display","inline-block");
    node.style.setProperty("translate",(number(v.x,-3000,3000)?v.x:0)+"px "+(number(v.y,-3000,3000)?v.y:0)+"px");
  }
  if(number(v.size,10,240))node.style.setProperty("font-size",v.size+"px","important");
  if(number(v.leading,.7,3))node.style.setProperty("line-height",v.leading,"important");
  if(number(v.tracking,-.2,.4))node.style.setProperty("letter-spacing",v.tracking+"em","important");
  if(number(v.weight,100,900))node.style.setProperty("font-weight",v.weight,"important");
  if(["left","center","right","justify"].includes(v.align))node.style.setProperty("text-align",v.align,"important");
  if(["left","center","right"].includes(v.boxAlign)&&!node.classList.contains("album-emotion")){
    node.style.setProperty("align-self",v.boxAlign==="center"?"center":v.boxAlign==="left"?"flex-start":"flex-end","important");
    node.style.setProperty("margin-inline-start",v.boxAlign==="left"?"0":"auto","important");
    node.style.setProperty("margin-inline-end",v.boxAlign==="right"?"0":"auto","important");
  }
  if(typeof v.color==="string"&&/^#[0-9a-f]{6}$/i.test(v.color))node.style.setProperty("color",v.color,"important");
  if(number(v.width,10,150)&&!node.classList.contains("album-emotion")){node.style.setProperty("width",v.width+"%","important");node.style.setProperty("max-width","none","important")}
}
function saveEarType(){try{localStorage.setItem(earTypeKey,JSON.stringify(earTypeData))}catch{}}
function makeEarTypePanel(){
  if(earTypePanel)return;
  earTypeToggle=document.createElement("button");earTypeToggle.type="button";earTypeToggle.className="ear-type-toggle";earTypeToggle.textContent="조판 편집";
  earTypeToggle.addEventListener("click",()=>setEarTypeEditing(!earTypeActive));document.body.append(earTypeToggle);
  earTypePanel=document.createElement("aside");earTypePanel.className="ear-type-panel";earTypePanel.hidden=true;earTypePanel.setAttribute("aria-label","이어폰 조판 편집");
  earTypePanel.innerHTML='<div class="ear-type-head"><strong>조판 편집</strong><button type="button" data-action="close">닫기</button></div><label>텍스트 선택<select data-field="target"></select></label><button type="button" data-action="locate">선택한 텍스트로 이동</button><label>텍스트 입력 (줄바꿈 가능)<textarea data-field="text" rows="4" spellcheck="false"></textarea></label><p class="ear-type-note" data-text-hint hidden>본문에서 **강조할 문장**으로 감싸면 강조가 유지돼요.</p><div class="ear-type-grid"><label>X 위치 (px)<input data-field="x" type="number" min="-3000" max="3000" step="1"></label><label>Y 위치 (px)<input data-field="y" type="number" min="-3000" max="3000" step="1"></label><label>크기 (px)<input data-field="size" type="number" min="10" max="240" step="1"></label><label>너비 (%)<input data-field="width" type="number" min="10" max="150" step="1"></label><label>행간 (배)<input data-field="leading" type="number" min=".7" max="3" step=".05"></label><label>자간 (em)<input data-field="tracking" type="number" min="-.2" max=".4" step=".01"></label><label>굵기<select data-field="weight"><option value="300">300</option><option value="400">400</option><option value="500">500</option><option value="600">600</option><option value="700">700</option><option value="750">750</option><option value="800">800</option><option value="900">900</option></select></label><label>문단 정렬<select data-field="align"><option value="left">왼쪽</option><option value="center">가운데</option><option value="right">오른쪽</option><option value="justify">양쪽</option></select></label><label>박스 배치<select data-field="boxAlign"><option value="auto">기본</option><option value="left">왼쪽</option><option value="center">가운데</option><option value="right">오른쪽</option></select></label><label>글자색<input data-field="color" type="color"></label><button type="button" data-action="color-auto">자동 색상</button></div><div class="ear-type-actions"><button type="button" data-action="reset">선택 초기화</button><button type="button" data-action="reset-all">전체 초기화</button><button type="button" data-action="copy">배치값 복사</button></div><p class="ear-type-note" role="status">텍스트를 드래그해 위치를 조절하세요.</p>';
  earTypePanel.addEventListener("change",e=>{
    const field=e.target.dataset.field;if(field==="target"){selectEarType(e.target.value,true);return}if(field)updateEarTypeField(field,e.target.value);
  });
  earTypePanel.addEventListener("input",e=>{const field=e.target.dataset.field;if(field&&field!=="target"&&["INPUT","TEXTAREA"].includes(e.target.tagName))updateEarTypeField(field,e.target.value)});
  earTypePanel.addEventListener("click",async e=>{
    const action=e.target.closest("[data-action]")?.dataset.action;if(!action)return;
    if(action==="close")setEarTypeEditing(false);
    if(action==="locate")selectEarType(earTypeSelected,true);
    if(action==="color-auto"&&earTypeSelected){const v=earTypeData[earTypeMode()][earTypeSelected];if(v)delete v.color;applyEarType(earTypeSelected);saveEarType();refreshEarTypePanel()}
    if(action==="reset"&&earTypeSelected){delete earTypeData[earTypeMode()][earTypeSelected];applyEarType(earTypeSelected);saveEarType();refreshEarTypePanel()}
    if(action==="reset-all"&&confirm("현재 화면의 모든 조판 설정을 초기화할까요?")){earTypeData[earTypeMode()]={};applyEarTypeAll();saveEarType();refreshEarTypePanel()}
    if(action==="copy"){const data=JSON.stringify({mode:earTypeMode(),typography:earTypeData[earTypeMode()]});try{await navigator.clipboard.writeText(data);earTypePanel.querySelector(".ear-type-note").textContent="배치값이 복사됐어요."}catch{prompt("배치값을 복사하세요.",data)}}
  });
  document.body.append(earTypePanel);
}
function setEarTypeEditing(on){
  earTypeActive=on;earTypePanel.hidden=!on;earTypeToggle.hidden=on;
  $("article").classList.toggle("ear-type-editing",on);
  if(on){selectEarType(earTypeSelected||"question",false);scheduleEarAlbum()}
  else{for(const node of earTypeNodes.values())node.classList.remove("ear-type-selected");scheduleEarAlbum()}
}
function selectEarType(key,locate){
  if(!earTypeNodes.has(key))return;
  earTypeSelected=key;
  for(const [id,node] of earTypeNodes)node.classList.toggle("ear-type-selected",earTypeActive&&id===key);
  refreshEarTypePanel();
  if(locate){
    const node=earTypeNodes.get(key);
    if(node.closest(".ear-emotion-recap")){
      const recap=$("ear-emotion-recap");
      window.scrollTo({top:window.scrollY+recap.getBoundingClientRect().top,behavior:"smooth"});
    }else node.scrollIntoView({block:"center",behavior:"smooth"});
  }
}
function refreshEarTypePanel(){
  if(!earTypePanel||!earTypeSelected)return;
  const node=earTypeNodes.get(earTypeSelected);if(!node)return;
  const v=earTypeData[earTypeMode()][earTypeSelected]||{},cs=getComputedStyle(node),size=parseFloat(cs.fontSize)||16;
  const field=name=>earTypePanel.querySelector('[data-field="'+name+'"]');
  const color=(cs.color.match(/\d+(?:\.\d+)?/g)||[25,25,24]).slice(0,3).map(n=>clamp(Math.round(Number(n)),0,255).toString(16).padStart(2,"0")).join("");
  const pct=Math.round(node.offsetWidth/Math.max(1,node.parentElement.clientWidth)*100);
  const defaults={target:earTypeSelected,text:earTypeBaseText.get(earTypeSelected)||"",boxAlign:"auto",x:0,y:0,size:Math.round(size),width:clamp(pct,10,150),leading:Math.round((parseFloat(cs.lineHeight)||size*1.5)/size*100)/100,tracking:Math.round((parseFloat(cs.letterSpacing)||0)/size*100)/100,weight:cs.fontWeight==="normal"?400:parseInt(cs.fontWeight)||400,align:["center","right","justify"].includes(cs.textAlign)?cs.textAlign:"left",color:"#"+color};
  for(const [name,value] of Object.entries(defaults))field(name).value=v[name]??value;
  field("width").disabled=node.classList.contains("album-emotion");field("boxAlign").disabled=node.classList.contains("album-emotion");
  earTypePanel.querySelector("[data-text-hint]").hidden=!["left-answer","right-answer"].includes(earTypeSelected);
}
function updateEarTypeField(field,value){
  if(!earTypeActive||!earTypeSelected||(value===""&&field!=="text"))return;
  if(!["x","y","size","width","leading","tracking","weight","align","boxAlign","color","text"].includes(field))return;
  const v=earTypeData[earTypeMode()][earTypeSelected]??={};
  v[field]=["align","boxAlign","color","text"].includes(field)?value:Number(value);
  applyEarType(earTypeSelected);saveEarType();scheduleEarAlbum();
}
document.addEventListener("pointerdown",e=>{
  if(!earTypeActive||e.button!==0)return;
  const node=e.target.closest("[data-ear-type]");if(!node||!earTypeNodes.has(node.dataset.earType))return;
  const key=node.dataset.earType;selectEarType(key,false);
  const v=earTypeData[earTypeMode()][key]||{};
  earTypeDrag={key,startX:e.clientX,startY:e.clientY,x:v.x||0,y:v.y||0,pointer:e.pointerId};
  e.preventDefault();e.stopPropagation();
},true);
document.addEventListener("pointermove",e=>{
  const d=earTypeDrag;if(!d||d.pointer!==e.pointerId)return;
  const v=earTypeData[earTypeMode()][d.key]??={};
  v.x=Math.round(d.x+e.clientX-d.startX);v.y=Math.round(d.y+e.clientY-d.startY);
  applyEarType(d.key);refreshEarTypePanel();e.preventDefault();
},{passive:false});
function endEarTypeDrag(){if(!earTypeDrag)return;earTypeDrag=null;saveEarType();scheduleEarAlbum()}
document.addEventListener("pointerup",endEarTypeDrag);document.addEventListener("pointercancel",endEarTypeDrag);
document.addEventListener("click",e=>{if(earTypeActive&&e.target.closest("[data-ear-type]")){e.preventDefault();e.stopImmediatePropagation()}},true);
matchMedia("(max-width:600px)").addEventListener("change",()=>{applyEarTypeAll();refreshEarTypePanel();});

// The two supplied record covers emerge behind the corresponding interview.
function prepareEarAlbum(s){
  $("article").style.removeProperty("--album-ink");
  $("article").style.removeProperty("--album-emphasis");
  $("article").style.removeProperty("--album-muted");
  $("article").style.removeProperty("--album-shadow");
  const book=s.id==="poetry",ticket=s.id==="ticket",phone=s.id==="phone",parcel=s.id==="parcel",family=s.id==="friends",plant=s.id==="plant";
  const notifications=$("phone-notifications");notifications.hidden=!phone;
  if(phone){
    for(const card of notifications.querySelectorAll(".phone-message-card")){card.style.removeProperty("opacity");card.style.removeProperty("transform")}
    notifications.querySelector(".phone-message-stage").style.removeProperty("opacity");
  }
  const recap=$("ear-emotion-recap");recap.hidden=s.id!=="earphones"&&!book&&!ticket&&!phone&&!parcel&&!family&&!plant;recap.replaceChildren();
  if(recap.hidden)return;
  const highlight=(node,words)=>{
    const text=node.textContent,frag=document.createDocumentFragment();let cursor=0;
    for(const word of words){
      const i=text.indexOf(word,cursor);if(i<0)continue;
      frag.append(document.createTextNode(text.slice(cursor,i)));
      const span=document.createElement("span");span.className="album-emotion";span.textContent=word;frag.append(span);cursor=i+word.length;
    }
    frag.append(document.createTextNode(text.slice(cursor)));node.replaceChildren(frag);
  };
  if(parcel||family||plant){
    const paragraphs=(node,words)=>{
      const pieces=node.textContent.split(/\n\n+/);
      const frag=document.createDocumentFragment();
      pieces.forEach((copy,i)=>{
        if(i)frag.append(document.createTextNode("\n\n"));
        const para=document.createElement("span");para.className="parcel-paragraph";para.textContent=copy;
        highlight(para,words);frag.append(para);
      });
      node.replaceChildren(frag);
    };
    if(plant){
      // Phrases are taken verbatim from the interview answers.
      paragraphs($("left-answer"),["종강이 정말 기다려져요.","기말 과제 완성해서 제출하면 정말 설렙니다."]);
      paragraphs($("right-answer"),["매일 아침마다 얼마나 피었나 들여다볼 때 설레요.","꽃봉오리가 생기면 언제 꽃이 필까—?"]);
    }else if(parcel){
      paragraphs($("left-answer"),["사고 싶었던 옷을 주문하고 배송을 기다릴 때요.","집에 가는 게 그렇게 설레요."]);
      paragraphs($("right-answer"),["손주가 다음 주에 온다고 하면 달력에 표시해 둬요.","그렇게 정신이 없는데도 너무 좋아요."]);
    }else{
      paragraphs($("left-answer"),["좋아하는 사람을 만나러 가는 길이 설레요.","다음에 같이 가야겠다는 기대감이 들어서 괜히 설레는 것 같아요."]);
      paragraphs($("right-answer"),["하지만 여전히 사랑한다는 말은 설레요.","예전 사진을 꺼내 보면 예전 마음들이 다시 떠오르기도 해요."]);
    }
    paragraphs($("reflection-body"),[]);
  }else if(phone){
    highlight($("left-answer"),["좋아하는 사람한테 연락이 올 때 설레요."]);
    highlight($("right-answer"),["손주나 딸한테 전화가 오면 반갑죠. 가벼운 안부 인사라도 너무 좋고 기다려져요.","친구들에게 전화가 와도 참 좋아요."]);
  }else if(ticket){
    highlight($("left-answer"),["여행 가기 전날이 제일 설레요.","친구들이랑 모여 계획을 짜는 것도 너무 좋아요."]);
    highlight($("right-answer"),["여행을 가는 건 아직도 설레요.","골프 점수가 잘 나올 때."]);
    highlight($("right-extra-answer"),["차박을 가면 마음이 가라앉고 차분해집니다."]);
  }else if(book){
    highlight($("left-answer"),["제 마음을 대신 말해 주는 듯한 문장을 발견하면","설레요."]);
    highlight($("right-answer"),["시를 읽다가 저의 삶들이 생각날 때가 있어요.","설레는 감정도 같이 들어요."]);
    const phrase="“세상엔 이유를 알고 나면 너무 시시해져 버려 오히려 영원히 알지 않는 편이 나은 경우도 있는 듯했다.”";
    const node=$("left-answer");
    for(const child of [...node.childNodes]){
      if(child.nodeType!==3||!child.textContent.includes(phrase))continue;
      const i=child.textContent.indexOf(phrase),frag=document.createDocumentFragment();
      frag.append(document.createTextNode(child.textContent.slice(0,i)));
      const mark=document.createElement("mark");mark.className="book-highlight";
      phrase.split(/(\s+)/).forEach(word=>{
        if(/^\s+$/.test(word)){mark.append(document.createTextNode(word));return}
        const bit=document.createElement("span");bit.className="book-highlight-word";bit.textContent=word;mark.append(bit);
      });
      frag.append(mark,document.createTextNode(child.textContent.slice(i+phrase.length)));child.replaceWith(frag);
      break;
    }
  }else{
    highlight($("left-answer"),["우연히 좋은 노래를 발견했을 때요.","설레요."]);
    highlight($("right-answer"),["설레는 감정을 느껴요.","잊고 있던 감정들이 다시 살아나는 느낌"]);
  }
  const recapStage=document.createElement("div");recapStage.className="ear-recap-stage";recap.append(recapStage);
  for(const [id,age] of [["left-answer","20대"],["right-answer","70대"]]){
    const group=document.createElement("div");group.className="ear-recap-group";
    const label=document.createElement("p");label.className="ear-recap-age";label.textContent=age;group.append(label);
    const spans=[...$(id).querySelectorAll(".album-emotion")];
    if(ticket&&id==="right-answer")spans.push(...$("right-extra-answer").querySelectorAll(".album-emotion"));
    for(const span of spans){
      const line=document.createElement("p");line.className="ear-recap-line";
      // All glyphs retain their original layout while their opacity is scroll-scrubbed.
      const phrase=phone?span.textContent.match(/(설레요\.|기다려져요\.|참 좋아요\.)$/)?.[0]||span.textContent:span.textContent;
      for(const ch of Array.from(phrase)){
        const glyph=document.createElement("span");glyph.className="ear-recap-glyph";glyph.textContent=ch;line.append(glyph);
      }
      group.append(line);
    }
    if(parcel){
      const bar=document.createElement("div");bar.className="parcel-wait-track";bar.setAttribute("aria-hidden","true");
      const fill=document.createElement("span");bar.append(fill);group.append(bar);
    }
    recapStage.append(group);
  }
  if(parcel){
    const shared=document.createElement("p");shared.className="parcel-shared";shared.textContent="기다리는 시간마저 설렌다.";
    recapStage.append(shared);scheduleEarAlbum();return;
  }
  if(plant){
    const final=document.createElement("p");final.className="flower-final";final.textContent="사소한 설렘.";
    recapStage.append(final);scheduleEarAlbum();return;
  }
  if(family){
    const memory=document.createElement("img");memory.src=assetFor(s);memory.className="family-recap-memory";memory.alt="";
    recapStage.prepend(memory);
    const shared=document.createElement("p");shared.className="family-shared";shared.textContent="함께한다는 것.";
    recapStage.append(shared);scheduleEarAlbum();return;
  }
  if(phone){scheduleEarAlbum();return}
  if(ticket){
    const destination=document.createElement("div");destination.className="ticket-destination";
    destination.innerHTML='<p>목적지</p><strong>설렘</strong>';
    recapStage.append(destination);scheduleEarAlbum();return;
  }
  const layer=document.createElement("div");layer.className="ear-album-background";
  layer.setAttribute("aria-hidden","true");
  layer.innerHTML='<div class="ear-album ear-album-young"></div><div class="ear-album ear-album-older"></div>';
  if(book){
    layer.classList.add("book-cover-background");
    const paper=document.createElement("div");paper.className="book-recap-paper";zoomStage.append(paper);
  }
  zoomStage.append(layer);
  scheduleEarAlbum();
}
let earAlbumRAF=0;
function scheduleEarAlbum(){
  if(!earAlbumRAF&&["earphones","poetry","ticket","phone","parcel","friends","plant"].includes(current?.id))earAlbumRAF=requestAnimationFrame(updateEarAlbum);
}
function updateEarAlbum(){
  earAlbumRAF=0;
  const article=$("article"),layer=zoomStage.querySelector(".ear-album-background");
  if(article.hidden||!["earphones","poetry","ticket","phone","parcel","friends","plant"].includes(current?.id))return;
  const book=current.id==="poetry",ticket=current.id==="ticket",phone=current.id==="phone",parcel=current.id==="parcel",family=current.id==="friends",plant=current.id==="plant";
  if(!ticket&&!phone&&!parcel&&!family&&!plant&&!layer)return;
  const H=window.innerHeight,young=$("left-answer").closest(".voice").getBoundingClientRect(),older=$("right-answer").closest(".voice").getBoundingClientRect();
  const enter=smoothStep((H*.96-young.top)/(H*.47));
  const cross=smoothStep((H*.76-older.top)/(H*.47));
  const leave=smoothStep((older.bottom-H*.17)/(H*.56));
  const visible=enter*leave;
  if(!ticket&&!phone&&!parcel&&!family&&!plant){
  layer.style.opacity=String(visible);
  layer.querySelector(".ear-album-older").style.opacity=String(cross);
  // Fade text color in sync with the album rather than switch it abruptly.
  const inkMix=(a,b)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*visible)).join(",")+")";
  article.style.setProperty("--album-ink",inkMix([25,25,24],[224,230,238]));
  article.style.setProperty("--album-emphasis",inkMix([35,60,193],[255,255,255]));
  article.style.setProperty("--album-muted",inkMix([102,102,94],[210,221,235]));
  article.style.setProperty("--album-shadow","0 2px 9px rgba(0,0,0,"+(.48*visible)+")");
  }
  const recap=$("ear-emotion-recap"),reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(phone){
    const section=$("phone-notifications"),stage=section.querySelector(".phone-message-stage");
    const top=section.getBoundingClientRect().top;
    const travel=clamp((H*.28-top)/(H*1.15),0,1);
    const fade=reduced?1:1-smoothStep((travel-.79)/.21);
    stage.style.opacity=String(fade);
    [...section.querySelectorAll(".phone-message-card")].forEach((card,i)=>{
      const p=reduced?1:smoothStep((travel-(.04+i*.19))/.19);
      card.style.opacity=String(p);
      card.style.transform="translateY("+(-34*(1-p))+"px)";
    });
  }
  if(parcel||family||plant){
    for(const para of article.querySelectorAll(".parcel-paragraph")){
      const p=reduced?1:smoothStep((H*.88-para.getBoundingClientRect().top)/(H*.26));
      para.style.opacity=String(p);
      para.style.transform="translateY("+((1-p)*18)+"px)";
    }
  }
  if(book||ticket||phone||parcel||family||plant){
    const paper=zoomStage.querySelector(".book-recap-paper");
    if(paper)paper.style.opacity=String(1-leave);
    for(const span of article.querySelectorAll(".album-emotion")){
      const p=reduced?1:smoothStep((H*.86-span.getBoundingClientRect().top)/(H*.22));
      span.style.fontWeight=String(Math.round(400+400*p));
      if(ticket||phone||parcel||family||plant){
        const ink=[25,25,24],blue=[35,60,193];
        span.style.color="rgb("+ink.map((c,i)=>Math.round(c+(blue[i]-c)*p)).join(",")+")";
      }else span.style.color=p>.2?"var(--album-emphasis)":"var(--album-ink)";
    }
    const mark=article.querySelector(".book-highlight");
    if(mark){
      const words=[...mark.querySelectorAll(".book-highlight-word")],rect=mark.getBoundingClientRect();
      const progress=reduced?1:clamp((H*.86-rect.top)/(Math.max(H*.35,rect.height+H*.13)),0,1);
      words.forEach((word,i)=>{
        const p=clamp(progress*(words.length+1)-i,0,1);
        word.style.setProperty("--wipe",100*p+"%");
        word.style.color=p>.8?"#231f16":"inherit";
        word.style.textShadow=p>.8?"none":"inherit";
      });
    }
  }
  if(!recap.hidden){
    const top=recap.getBoundingClientRect().top;
    const full=clamp((H*.22-top)/(H*2.1),0,1);
    const progress=(reduced||earTypeActive)?1:(ticket||family)?clamp(full/.60,0,1):plant?clamp((H*.22-top)/(H*1.75),0,1):clamp((H*.22-top)/(H*1.10),0,1);
    const start=ticket?[.025,.20,.39,.58,.76]:phone?[.045,.38,.70]:plant?[.04,.22,.46,.66]:[.045,.30,.48,.71],duration=ticket?[.19,.18,.18,.18,.24]:phone?[.27,.27,.28]:plant?[.2,.2,.2,.2]:[.245,.14,.22,.29];
    const gather=(ticket||family)&&!reduced?smoothStep((full-.66)/.25):0;
    const stage=recap.querySelector(".ear-recap-stage");
    [...recap.querySelectorAll(".ear-recap-group")].forEach((group,i)=>{
      const p=reduced?1:smoothStep((progress-(i===0?0:.43))/.12);
      group.style.opacity=String(p*(1-gather));
      const rise=-Math.min(42,H*.055)*(1-p);
      if(ticket||family){
        const x=stage.clientWidth/2-group.offsetLeft-group.offsetWidth/2;
        const y=stage.clientHeight/2-group.offsetTop-group.offsetHeight/2;
        group.style.transform="translate("+x*gather+"px,"+(rise+y*gather)+"px) scale("+(1-.44*gather)+")";
      }else group.style.transform="translateY("+rise+"px)";
    });
    if(family){
      const p=reduced?1:smoothStep((full-.72)/.22);
      const image=recap.querySelector(".family-recap-memory"),shared=recap.querySelector(".family-shared");
      image.style.opacity=String(.30*p);
      shared.style.opacity=String(p);shared.style.transform="translate(-50%,-50%) scale("+(.92+.08*p)+")";
    }
    if(parcel){
      [...recap.querySelectorAll(".parcel-wait-track span")].forEach((bar,i)=>{
        const p=reduced?1:smoothStep((progress-(.08+i*.08))/.75);
        bar.style.transform="scaleX("+p+")";
      });
      const shared=recap.querySelector(".parcel-shared");
      const p=reduced?1:smoothStep((progress-.83)/.17);
      shared.style.opacity=String(p);shared.style.transform="translateY("+((1-p)*18)+"px)";
    }
    if(plant){
      const final=recap.querySelector(".flower-final");
      const appear=reduced?1:smoothStep((progress-.86)/.14);
      final.style.opacity=String(appear);
      final.style.transform="translateX(-50%) scale("+(.72+.28*appear)+")";
    }
    if(ticket){
      const destination=recap.querySelector(".ticket-destination");
      const appear=reduced?1:smoothStep((full-.76)/.17);
      destination.style.opacity=String(appear);
      destination.style.transform="translate(-50%,-50%) scale("+(0.70+.52*appear)+")";
    }
    [...recap.querySelectorAll(".ear-recap-line")].forEach((line,i)=>{
      const glyphs=[...line.querySelectorAll(".ear-recap-glyph")];
      const p=clamp((progress-start[i])/duration[i],0,1);
      if(plant){
        // Small, pale text opens into a larger, saturated, heavier line as the reader scrolls.
        const bloom=reduced?1:smoothStep(p),from=[158,160,168],to=[35,60,193];
        line.style.transform="scale("+(.58+.42*bloom)+")";
        line.style.color="rgb("+from.map((c,k)=>Math.round(c+(to[k]-c)*bloom)).join(",")+")";
        line.style.setProperty("-webkit-text-stroke",(.045*bloom).toFixed(4)+"em currentColor");
      }
      glyphs.forEach((glyph,j)=>{
        const phase=clamp(p*(glyphs.length+3)-j,0,3)/3;
        glyph.style.opacity=String(reduced?1:smoothStep(phase));
      });
    });
  }
}
function updateFinale(){
  const section=$("reflection-finale");
  if($("article").hidden||section.hidden)return;
  const H=window.innerHeight,reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const p=reduced?1:smoothStep((H*.12-section.getBoundingClientRect().top)/(H*.55));
  const text=$("reflection-final");
  text.style.opacity=String(p);
  text.style.transform="translateY("+(26*(1-p))+"px) scale("+(.9+.1*p)+")";
}
window.addEventListener("scroll",updateFinale,{passive:true});window.addEventListener("resize",updateFinale);
window.addEventListener("scroll",scheduleEarAlbum,{passive:true});
window.addEventListener("resize",scheduleEarAlbum);


function getNext(){if(!current)return null;const primary=mainStories.find(s=>!read.has(s.id));if(primary)return primary;return null}

// Recreate the currently visible overhead arrangement in viewport coordinates.
// A single camera transform moves soil and objects together. The selected
// keepsake is never swapped or re-rotated during the movement.
const zoomStage=$("story-zoom");
function clearStoryZoom(){
  zoomStage.replaceChildren();
  zoomStage.hidden=true;
  $("article").classList.remove("zoom-story","poetry-story","family-story","ticket-story","parcel-story","flower-story","phone-story","earphones-story");
}
function makePoetrySpread(width,height,animate){
  const spread=document.createElement("div");
  spread.className="poetry-spread "+(animate?"poetry-animated":"poetry-open");
  Object.assign(spread.style,{width:(width*2)+"px",height:height+"px","--leaf-width":width+"px"});
  spread.innerHTML='<div class="poetry-paper poetry-right"></div><div class="poetry-cover"><img class="poetry-front" src="assets/poetry-cutout.webp" alt=""><div class="poetry-paper poetry-inside"></div></div>';
  return spread;
}

function prepareStoryZoom(story,animate){
  if(story.extra){clearStoryZoom();return}
  $("article").classList.remove("poetry-story","family-story","ticket-story","parcel-story","flower-story","phone-story","earphones-story");
  const W=document.documentElement.clientWidth,H=window.innerHeight;
  const scene=document.createElement("div");
  scene.className="zoom-scene";
  Object.assign(scene.style,{width:W+"px",height:H+"px"});
  const ground=document.createElement("div");
  ground.className="zoom-earth";
  const soilScale=Math.max(W/3344,H/1882);
  ground.style.backgroundSize=(3344*soilScale)+"px "+(1882*soilScale)+"px";
  scene.append(ground);
  const shade=document.createElement("div");shade.className="zoom-shade";scene.append(shade);
  let selected=null;
  for(const button of fieldEl.querySelectorAll(".object")){
    const source=button.querySelector("img");
    const r=source.getBoundingClientRect();
    const scale=getObjectScale(button);
    const angle=getObjectAngle(button);
    const iw=source.clientWidth*scale,ih=source.clientHeight*scale;
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    const copy=source.cloneNode(false);copy.className="zoom-keepsake";
    const chosen=button.dataset.story===story.id;
    copy.classList.toggle("selected",chosen);
    copy.style.setProperty("--start-angle",angle+"deg");
    Object.assign(copy.style,{left:cx+"px",top:cy+"px",width:iw+"px",height:ih+"px",transform:"translate(-50%,-50%) rotate("+angle+"deg)"});
    scene.append(copy);
    if(chosen){
      const nw=story.id==="ticket"?1236:story.id==="parcel"?1250:story.id==="plant"?913:story.id==="earphones"?1403:(source.naturalWidth||iw||1),nh=story.id==="ticket"?560:story.id==="parcel"?966:story.id==="plant"?1250:story.id==="earphones"?1121:(source.naturalHeight||ih||1);
      const k=Math.min(iw/nw,ih/nh);
      const iwFit=nw*k,ihFit=nh*k;
      // The close-up ends upright, so frame its unrotated image dimensions.
      selected={cx,cy,rw:iwFit,rh:ihFit};
    }
  }
  if(!selected){clearStoryZoom();return}
  const {cx,cy,rw,rh}=selected;
  // Frame the real image, not the transparent bounds of its original button.
  const isPoetry=story.id==="poetry";
  const z=isPoetry?Math.min(5.5,W*.44/Math.max(1,rw),H*.70/Math.max(1,rh)):Math.max(1.12,Math.min(5.5,W*.76/Math.max(1,rw),H*.70/Math.max(1,rh)));
  const end="translate("+(W/2-z*cx)+"px,"+(H/2-z*cy)+"px) scale("+z+")";
  scene.style.setProperty("--zoom-end",end);
  zoomStage.replaceChildren(scene);
  zoomStage.hidden=false;
  $("article").classList.add("zoom-story");
  const motion=animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!motion)scene.classList.add("zoom-settled");
  else scene.classList.add("zoom-animating");
  if(story.id==="phone"||story.id==="earphones"){
    const id=story.id;
    scene.classList.add(id+"-scene");
    $("article").classList.add(id+"-story");
    const stage=document.createElement("div");stage.className="personal-memory "+id+"-memory"+(motion?" ticket-handoff":"");
    stage.innerHTML=id==="phone"?'<div class="personal-camera"><div class="memory-phone"><div class="phone-turn"><div class="phone-rim" aria-hidden="true"></div><img class="phone-rear" src="assets/phone-worn-cutout.webp" alt=""><div class="phone-front"><div class="phone-speaker"></div><div class="phone-lens"></div><div class="phone-display"><div class="phone-glow"></div><div class="phone-notice"><span>메시지</span><strong>오늘 뭐 해?</strong></div></div><div class="phone-home"></div></div></div></div></div><div class="personal-wash"></div>':'<div class="personal-camera"><div class="memory-earphones"><img class="ear-original" src="assets/earphones-hd.png" alt=""></div></div><div class="personal-wash"></div>';
    Object.assign(stage.querySelector(".memory-"+id).style,{width:rw*z+"px",height:rh*z+"px"});
    zoomStage.append(stage);
    requestAnimationFrame(updatePersonalCamera);
  }
  if(story.id==="plant"){
    scene.classList.add("flower-scene");
    $("article").classList.add("flower-story");
    const stage=document.createElement("div");stage.className="flower-memory"+(motion?" ticket-handoff":"");
    stage.innerHTML='<div class="flower-camera"><div class="flower-specimen"><img class="flower-dry" src="assets/flower-weathered-cutout.webp" alt=""><canvas class="flower-bloom" width="640" height="876"></canvas><img class="flower-fresh" src="assets/flower-fresh-cutout.webp" alt=""></div></div><div class="flower-wash"></div>';
    Object.assign(stage.querySelector(".flower-specimen").style,{width:rw*z+"px",height:rh*z+"px"});
    zoomStage.append(stage);
    loadFlowerFrames();
    requestAnimationFrame(updateFlowerCamera);
  }
  if(story.id==="parcel"){
    scene.classList.add("parcel-scene");
    $("article").classList.add("parcel-story");
    const stage=document.createElement("div");stage.className="parcel-memory"+(motion?" ticket-handoff":"");
    stage.innerHTML='<div class="parcel-camera"><div class="parcel-box"><div class="parcel-interior"></div><div class="parcel-flaps"><div class="parcel-flap parcel-top"><img src="assets/parcel-aged.webp" alt=""></div><div class="parcel-flap parcel-bottom"><img src="assets/parcel-aged.webp" alt=""></div></div><div class="parcel-seam"><i></i></div></div></div><div class="parcel-wash"></div>';
    Object.assign(stage.querySelector(".parcel-box").style,{width:rw*z+"px",height:rh*z+"px"});
    stage.querySelector(".parcel-top img").style.clipPath=parcelClip(true);
    stage.querySelector(".parcel-bottom img").style.clipPath=parcelClip(false);
    zoomStage.append(stage);
    requestAnimationFrame(updateParcelCamera);
  }
  if(story.id==="ticket"){
    scene.classList.add("ticket-scene");
    $("article").classList.add("ticket-story");
    const stage=document.createElement("div");stage.className="ticket-memory"+(motion?" ticket-handoff":"");
    stage.innerHTML='<div class="ticket-sky"></div><div class="ticket-gap"></div><div class="ticket-parts"><div class="ticket-piece ticket-left"><img src="assets/ticket-worn-cutout.webp" alt=""></div><div class="ticket-piece ticket-right"><img src="assets/ticket-worn-cutout.webp" alt=""></div></div><div class="ticket-wash"></div>';
    const parts=stage.querySelector(".ticket-parts");
    Object.assign(parts.style,{width:rw*z+"px",height:rh*z+"px"});
    stage.querySelector(".ticket-left img").style.clipPath=ticketClip(true);
    stage.querySelector(".ticket-right img").style.clipPath=ticketClip(false);
    zoomStage.append(stage);
    requestAnimationFrame(updateTicketCamera);
  }
  if(story.id==="friends"){
    // Continue the first camera movement into the flower-only upper-left area of the right print.
    $("article").classList.add("family-story");
    const camera=document.createElement("div");camera.className="family-camera";
    camera.dataset.photoWidth=String(rw*z);camera.dataset.photoHeight=String(rh*z);
    zoomStage.append(camera);camera.append(scene);
    const wash=document.createElement("div");wash.className="family-wash";zoomStage.append(wash);
    requestAnimationFrame(updateFamilyCamera);
  }
  if(isPoetry){
    scene.classList.add("poetry-scene");
    $("article").classList.add("poetry-story");
    const camera=document.createElement("div");
    camera.className="poetry-camera";
    const spread=makePoetrySpread(rw*z,rh*z,motion);
    camera.append(spread);
    zoomStage.append(camera);
    requestAnimationFrame(updatePoetryCamera);
  }
}

// One lightweight, reversible scroll timeline for the phone and headphone memories.
let personalRAF=0;
function updatePersonalCamera(){
  personalRAF=0;
  const stage=zoomStage.querySelector(".personal-memory");
  if(!stage)return;
  const W=zoomStage.clientWidth,H=zoomStage.clientHeight;
  if(!W||!H)return;
  const t=Math.max(0,(window.scrollY-$("article").offsetTop)/H);
  const camera=stage.querySelector(".personal-camera"),wash=stage.querySelector(".personal-wash");
  if(stage.classList.contains("phone-memory")){
    if(!stage.querySelector(".phone-rim").childElementCount)buildPhoneRim(stage);
    const flip=smoothStep((t-.04)/.63),light=smoothStep((t-.69)/.18),notice=smoothStep((t-.84)/.20),enter=smoothStep((t-1.20)/.62);
    stage.querySelector(".phone-turn").style.transform="rotateY("+(-180*flip)+"deg)";
    stage.querySelector(".phone-glow").style.opacity=light;
    stage.querySelector(".phone-notice").style.opacity=notice;
    stage.querySelector(".phone-notice").style.transform="translateY("+(-8*(1-notice))+"px)";
    const device=stage.querySelector(".memory-phone");
    const z=Math.pow(Math.max(2,W/(device.offsetWidth*.64),H/(device.offsetHeight*.71)),enter);
    camera.style.transform="scale("+z+")";
    wash.style.opacity=smoothStep((t-1.75)/.47);
  }else{
    const item=stage.querySelector(".memory-earphones"),w=item.offsetWidth,h=item.offsetHeight;
    if(!w||!h)return;
    // Actual grille coordinates, normalized against the new image.
    const [gx,gy,gw,gh]=earSpeaker;
    const target=Math.max(1,W/(w*gw*.61),H/(h*gh*.61));
    const enter=smoothStep((t-.09)/1.70),z=Math.pow(target,enter);
    const x=(gx-.5)*w,y=(gy-.5)*h;
    const aim=smoothStep((t-.05)/.62);
    item.style.filter=enter>.12?"none":"";
    camera.style.transform="translate("+(-x*z*aim)+"px,"+(-y*z*aim)+"px) scale("+z+")";
    wash.style.opacity=smoothStep((t-1.83)/.44);
  }
}
function schedulePersonalCamera(){
  if(!personalRAF&&zoomStage.querySelector(".personal-memory"))personalRAF=requestAnimationFrame(updatePersonalCamera);
}
window.addEventListener("scroll",schedulePersonalCamera,{passive:true});
window.addEventListener("resize",schedulePersonalCamera);
// A rounded, solid metal perimeter bridges the original photograph and the front.
function buildPhoneRim(stage){
  const phone=stage.querySelector(".memory-phone"),rim=stage.querySelector(".phone-rim");
  const w=phone.offsetWidth,h=phone.offsetHeight,depth=w*.115;
  if(!w||!h)return;
  phone.style.setProperty("--phone-half-depth",depth/2+"px");
  const l=w*.139,r=w*.883,t=h*.007,b=h*.989,rx=(r-l)*.15,ry=(b-t)*.077;
  const points=[];
  for(const [cx,cy,start] of [[r-rx,t+ry,-90],[r-rx,b-ry,0],[l+rx,b-ry,90],[l+rx,t+ry,180]]){
    for(let j=0;j<=6;j++){
      const angle=(start+j*15)*Math.PI/180;
      points.push([cx+rx*Math.cos(angle),cy+ry*Math.sin(angle)]);
    }
  }
  rim.replaceChildren();
  for(let i=0;i<points.length;i++){
    const [x,y]=points[i], [nx,ny]=points[(i+1)%points.length];
    const len=Math.hypot(nx-x,ny-y),angle=Math.atan2(ny-y,nx-x);
    const side=document.createElement("i");
    side.className="phone-rim-facet";
    if(i===20)side.classList.add("phone-volume");
    if(i===6)side.classList.add("phone-sim");
    Object.assign(side.style,{left:x+"px",top:y+"px",width:(len+.5)+"px",height:depth+"px",transform:"translateZ("+(-depth/2)+"px) rotateZ("+angle+"rad) rotateX(90deg)"});
    side.style.setProperty("--facet-light",String(.94+.12*Math.cos(angle+.6)));
    rim.append(side);
  }
}
// Center and size of the speaker mesh in the photographic asset.
const earSpeaker=[182/1403,685/1121,40/1403,78/1121];

// Scroll-scrub a photographic morph: the blossoms unfold with staggered timing.
const flowerFrameCount=28,flowerFrames=[];
let flowerRAF=0;
function loadFlowerFrames(){
  if(flowerFrames.length)return;
  for(let i=0;i<=flowerFrameCount;i++){
    const img=new Image();
    img.onload=scheduleFlowerCamera;
    img.src="assets/flower-bloom/"+String(i).padStart(2,"0")+".webp";
    flowerFrames.push(img);
  }
}
function updateFlowerCamera(){
  flowerRAF=0;
  const stage=zoomStage.querySelector(".flower-memory");
  if(!stage||!$("article").classList.contains("flower-story"))return;
  const W=zoomStage.clientWidth,H=zoomStage.clientHeight;
  if(!W||!H)return;
  const t=Math.max(0,(window.scrollY-$("article").offsetTop)/H);
  const p=clamp((t-.04)/1.12,0,1);
  const dry=stage.querySelector(".flower-dry"),fresh=stage.querySelector(".flower-fresh");
  const canvas=stage.querySelector(".flower-bloom"),ctx=canvas.getContext("2d");
  const frame=p*flowerFrameCount,a=Math.floor(frame),b=Math.min(flowerFrameCount,a+1),f=frame-a;
  const loaded=i=>flowerFrames[i]?.complete&&flowerFrames[i].naturalWidth;
  if(p<=0){dry.style.opacity="1";canvas.style.opacity="0";fresh.style.opacity="0";}
  else if(p>=1&&fresh.complete&&fresh.naturalWidth){dry.style.opacity="0";canvas.style.opacity="0";fresh.style.opacity="1";}
  else if(loaded(a)){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.globalCompositeOperation="source-over";ctx.globalAlpha=loaded(b)?1-f:1;
    ctx.drawImage(flowerFrames[a],0,0,canvas.width,canvas.height);
    if(f>0&&loaded(b)){ctx.globalCompositeOperation="lighter";ctx.globalAlpha=f;ctx.drawImage(flowerFrames[b],0,0,canvas.width,canvas.height);}
    ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1;
    dry.style.opacity="0";canvas.style.opacity="1";fresh.style.opacity="0";
  }
  const into=smoothStep((t-1.34)/.55);
  const specimen=stage.querySelector(".flower-specimen");
  const w=specimen.offsetWidth,h=specimen.offsetHeight;
  const tx=W/2+(flowerFocus[0]-.5)*w,ty=H/2+(flowerFocus[1]-.5)*h;
  const z=1+2.1*into;
  const cx=W/2+(tx-W/2)*into,cy=H/2+(ty-H/2)*into;
  stage.querySelector(".flower-camera").style.transform=`translate(${W/2-z*cx}px,${H/2-z*cy}px) scale(${z})`;
  stage.querySelector(".flower-wash").style.opacity=String(smoothStep((t-1.72)/.55));
}
function scheduleFlowerCamera(){
  if(!flowerRAF&&$("article").classList.contains("flower-story"))flowerRAF=requestAnimationFrame(updateFlowerCamera);
}
const flowerFocus=[.54,.17];
window.addEventListener("scroll",scheduleFlowerCamera,{passive:true});
window.addEventListener("resize",scheduleFlowerCamera);

// The aged package has a horizontal seam at 47.5% of its photographed height.
const parcelEdge=Array.from({length:79},(_,i)=>{
  const x=i/78,noise=Math.sin(i*27.169+43.3)*23571.431;
  return [x,.475+.0022*((noise-Math.floor(noise))*2-1)];
});
function parcelClip(top){
  const points=parcelEdge.map(([x,y])=>`${x*100}% ${y*100}%`).join(",");
  return top?`polygon(0 0,100% 0,${points.split(",").reverse().join(",")})`:`polygon(${points},100% 100%,0 100%)`;
}
let parcelFrame=0;
function updateParcelCamera(){
  parcelFrame=0;
  const stage=zoomStage.querySelector(".parcel-memory");
  if(!stage||!$("article").classList.contains("parcel-story"))return;
  const W=zoomStage.clientWidth,H=zoomStage.clientHeight;
  const box=stage.querySelector(".parcel-box"),w=box.offsetWidth,h=box.offsetHeight;
  if(!W||!H||!w||!h)return;
  const t=Math.max(0,(window.scrollY-$("article").offsetTop)/H);
  const p=clamp(t/1.4,0,1),rip=smoothStep(p/.28),open=smoothStep((p-.23)/.43),enter=smoothStep((p-.60)/.40);
  const seam=stage.querySelector(".parcel-seam");
  seam.style.setProperty("--rip",`${rip*100}%`);seam.style.opacity=String((p>0?1:0)*(1-open));
  stage.querySelector(".parcel-top").style.transform=`rotateX(${84*open}deg)`;
  stage.querySelector(".parcel-bottom").style.transform=`rotateX(${-84*open}deg)`;
  stage.querySelector(".parcel-interior").style.opacity=String(smoothStep((p-.18)/.20));
  // Stop with the upper and lower inner walls in frame instead of filling the viewport with the box floor.
  const z=Math.pow(Math.max(1,W/(w*.94),H/(h*.78)),enter);
  stage.querySelector(".parcel-camera").style.transform=`scale(${z})`;
  stage.querySelector(".parcel-wash").style.opacity=String(.91*smoothStep((t-1.48)/.54));
}
function scheduleParcelCamera(){
  if(!parcelFrame&&$("article").classList.contains("parcel-story"))parcelFrame=requestAnimationFrame(updateParcelCamera);
}
window.addEventListener("scroll",scheduleParcelCamera,{passive:true});
window.addEventListener("resize",scheduleParcelCamera);

// Shared irregular edge follows the actual fold: 23% at top, 19% at bottom.
const ticketEdge=Array.from({length:75},(_,i)=>{
  const y=i/74,noise=Math.sin(i*12.9898+78.233)*43758.5453;
  return [.232-.048*y+.0026*((noise-Math.floor(noise))*2-1),y];
});
function ticketClip(left){
  const edge=ticketEdge.map(([x,y])=>`${x*100}% ${y*100}%`).join(",");
  return left?`polygon(0 0,${edge},0 100%)`:`polygon(${edge},100% 100%,100% 0)`;
}
let ticketFrame=0;
const smoothStep=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function updateTicketCamera(){
  ticketFrame=0;
  const stage=zoomStage.querySelector(".ticket-memory");
  if(!stage||!$("article").classList.contains("ticket-story"))return;
  const W=zoomStage.clientWidth,H=zoomStage.clientHeight;
  const parts=stage.querySelector(".ticket-parts"),w=parts.offsetWidth,h=parts.offsetHeight;
  if(!W||!H||!w||!h)return;
  const t=Math.max(0,(window.scrollY-$("article").offsetTop)/H);
  const p=clamp(t/1.35,0,1);
  const tear=smoothStep((p-.025)/.38),away=smoothStep((p-.35)/.61);
  const lx=-W*.74*away,rx=W*.94*away;
  const la=-.055*tear-.06*away,ra=.045*tear+.035*away;
  const left=stage.querySelector(".ticket-left"),right=stage.querySelector(".ticket-right");
  left.style.transform=`translate(${lx}px,${H*.08*away}px) rotate(${la}rad)`;
  right.style.transform=`translate(${rx}px,${H*.02*away}px) rotate(${ra}rad)`;
  // Reveal the cloud image only inside the actual torn opening until the pieces drift out.
  const ox=w*ticketEdge.at(-1)[0],oy=h;
  function edgePoint([x,y],angle,dx,dy){
    x=x*w-ox;y=y*h-oy;
    return `${W/2-w/2+ox+dx+x*Math.cos(angle)-y*Math.sin(angle)}px ${H/2-h/2+oy+dy+x*Math.sin(angle)+y*Math.cos(angle)}px`;
  }
  const visibleEdge=ticketEdge.filter(q=>q[1]>=.05&&q[1]<=.91);
  const gap=visibleEdge.map(q=>edgePoint(q,la,lx,H*.08*away)).concat([...visibleEdge].reverse().map(q=>edgePoint(q,ra,rx,H*.02*away)));
  stage.querySelector(".ticket-gap").style.clipPath=`polygon(${gap.join(",")})`;
  stage.querySelector(".ticket-sky").style.opacity=String(smoothStep((p-.36)/.53));
  parts.style.opacity=String(1-smoothStep((p-.80)/.20));
  const skyScale=1+.09*away;
  stage.style.setProperty("--sky-scale",skyScale);
  stage.querySelector(".ticket-wash").style.opacity=String(.88*smoothStep((t-1.46)/.55));
}
function scheduleTicketCamera(){
  if(!ticketFrame&&$("article").classList.contains("ticket-story"))ticketFrame=requestAnimationFrame(updateTicketCamera);
}
window.addEventListener("scroll",scheduleTicketCamera,{passive:true});
window.addEventListener("resize",scheduleTicketCamera);

let familyFrame=0;
function updateFamilyCamera(){
  familyFrame=0;
  const camera=zoomStage.querySelector(".family-camera");
  if(!camera||!$("article").classList.contains("family-story"))return;
  const {width:W,height:H}=zoomStage.getBoundingClientRect();
  if(!W||!H)return;
  const t=Math.max(0,(window.scrollY-$("article").offsetTop)/H);
  const p=clamp(t/.95,0,1),ease=p*p*(3-2*p);
  const w=Number(camera.dataset.photoWidth),h=Number(camera.dataset.photoHeight);
  // Native SVG coordinates: 958,295 lies in the open flower field, away from both faces.
  const tx=W/2+(958/1500-.5)*w,ty=H/2+(295/1006-.5)*h;
  const finalScale=Math.max(1,W/(w*.14),H/(h*.25));
  const z=Math.pow(finalScale,ease);
  const cx=W/2+(tx-W/2)*ease,cy=H/2+(ty-H/2)*ease;
  camera.style.transform=`translate(${W/2-z*cx}px,${H/2-z*cy}px) scale(${z})`;
  const f=clamp((t-1.02)/.45,0,1);
  zoomStage.querySelector(".family-wash").style.opacity=String(.84*f*f*(3-2*f));
}
function scheduleFamilyCamera(){
  if(!familyFrame&&$("article").classList.contains("family-story"))familyFrame=requestAnimationFrame(updateFamilyCamera);
}
window.addEventListener("scroll",scheduleFamilyCamera,{passive:true});
window.addEventListener("resize",scheduleFamilyCamera);

let poetryFrame=0;
function updatePoetryCamera(){
  poetryFrame=0;
  const camera=zoomStage.querySelector(".poetry-camera");
  if(!camera||!$("article").classList.contains("poetry-story"))return;
  const spread=camera.firstElementChild;
  const stage=zoomStage.getBoundingClientRect();
  const W=stage.width,H=stage.height;
  if(!W||!H)return;
  const p=clamp((window.scrollY-$("article").offsetTop)/(H*1.15),0,1);
  const eased=p*p*(3-2*p);
  const leafW=spread.offsetWidth/2,leafH=spread.offsetHeight;
  // Keep the crease at 15% of the viewport, revealing the right leaf.
  const endScale=Math.max(W*.96/leafW,H/(leafH*.78));
  const z=1+(endScale-1)*eased;
  const spineX=W*(.5-.35*eased);
  const cx=W/2+(W/2-spineX)/z,cy=H/2;
  camera.style.transform="translate("+(W/2-z*cx)+"px,"+(H/2-z*cy)+"px) scale("+z+")";
}
function schedulePoetryCamera(){
  if(!poetryFrame&&$("article").classList.contains("poetry-story"))poetryFrame=requestAnimationFrame(updatePoetryCamera);
}
window.addEventListener("scroll",schedulePoetryCamera,{passive:true});
window.addEventListener("resize",schedulePoetryCamera);
function parse(){return location.hash.replace(/^#\/?/,"")}
function render(){const route=parse();if(route.startsWith("story/")){const id=route.split("/")[1];const s=stories.find(s=>s.id===id);if(s){const fromInventory=!$("inventory").hidden;if(!s.extra){if(!fromInventory){updateInventory();showScreen("inventory")}prepareStoryZoom(s,fromInventory)}else clearStoryZoom();fillStory(s);showScreen("article");$("article").focus({preventScroll:true});return}}if(route==="ending"&&allDone()){showScreen("ending");$("ending").focus({preventScroll:true});return}if(route==="open"||route.startsWith("story/")||route==="ending"){updateInventory();showScreen("inventory");if(justOpened){$("inventory").classList.add("just-revealed");setTimeout(()=>$("inventory").classList.remove("just-revealed"),680);justOpened=false}else if(returnTo){const b=document.querySelector('[data-story="'+returnTo+'"]');if(b){b.focus({preventScroll:true});}}return}current=null;showScreen("hero")}
function go(route){const hash=route?"#"+route:"";if(location.hash===hash){render();return}history.pushState(null,"",location.pathname+location.search+hash);render()}
$("open-capsule").addEventListener("click",openAndReveal);
$("close-capsule").onclick=()=>go("");$("back").onclick=$("return-bottom").onclick=()=>go("open");$("next-story").onclick=()=>{const next=getNext();if(next){returnTo=next.id;go("story/"+next.id)}else go("ending")};$("ending-button").onclick=()=>go("ending");$("ending-back").onclick=()=>go("open");
window.addEventListener("popstate",render);window.addEventListener("hashchange",render);
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("article").hidden)go("open")});


// An actual photographic soil layer is progressively erased from its centre.
// A deterministic, irregular distance field keeps the edge organic, with fine crumbs.
const soil=$("soil"), stage=$("excavation-stage"), opener=$("open-capsule");
const ctx=soil.getContext("2d");
const soilPhoto=new Image();
let soilLoaded=false,frame=0,field=null,mask=null,maskCtx=null,maskPixels=null,maskMax=1,viewW=0,viewH=0,lastP=-1;
function hashNoise(x,y){let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),a=x-ix,b=y-iy;const u=a*a*(3-2*a),v=b*b*(3-2*b);return (hashNoise(ix,iy)*(1-u)+hashNoise(ix+1,iy)*u)*(1-v)+(hashNoise(ix,iy+1)*(1-u)+hashNoise(ix+1,iy+1)*u)*v}
function rebuildSoil(){
  const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight),dpr=Math.min(window.devicePixelRatio||1,3,Math.sqrt(12000000/(w*h)));
  viewW=w;viewH=h;lastP=-1;soil.width=Math.round(w*dpr);soil.height=Math.round(h*dpr);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
  const scale=Math.min(1,850/Math.max(w,h)),mw=Math.max(80,Math.round(w*scale)),mh=Math.max(80,Math.round(h*scale));
  mask=document.createElement("canvas");mask.width=mw;mask.height=mh;maskCtx=mask.getContext("2d");maskPixels=maskCtx.createImageData(mw,mh);
  field=new Float32Array(mw*mh);const diagonal=Math.hypot(w/2,h/2);maskMax=0;
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){
    const px=x/(mw-1),py=y/(mh-1),r=Math.hypot((px-.5)*w,(py-.5)*h)/diagonal;
    const a=(noise(px*7+1.4,py*7+5.9)-.5)*.29,b=(noise(px*25+19,py*25+31)-.5)*.105,c=(noise(px*88+2,py*88+7)-.5)*.052,d=(hashNoise(x+19,y+43)-.5)*.022;
    const f=Math.max(0,r+(a+b+c+d)*Math.min(1,r*5));field[y*mw+x]=f;if(f>maskMax)maskMax=f;
  }
}
function refreshSoil(){
  frame=0;if($("hero").hidden)return;
  if(!field||viewW!==stage.clientWidth||viewH!==stage.clientHeight)rebuildSoil();
  const distance=Math.max(1,$("hero").offsetHeight-stage.offsetHeight);
  const p=Math.max(0,Math.min(1,window.scrollY/distance));
  {
    // Intro sentences arrive one by one with the scroll, then fade before the capsule appears.
    const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches,out=1-smoothStep((p-.22)/.12);
    $("hero-intro").querySelectorAll(".hero-intro-line").forEach((line,i)=>{
      const appear=i===0?1:smoothStep((p-(.01+(i-1)*.07))/.07);
      line.style.opacity=String(reduced?out:appear*out);
      line.style.transform=reduced?"none":"translateY("+(16*(1-appear))+"px)";
    });
  }
  opener.disabled=opening||p<.82;
  stage.classList.toggle("revealed",p>=.82);
  soil.classList.toggle("pristine",p<=0);
  if(!soilLoaded||!ctx)return;
  if(Math.abs(p-lastP)<.0001)return;lastP=p;
  ctx.globalCompositeOperation="source-over";ctx.clearRect(0,0,soil.width,soil.height);
  if(p<=0||p>=.999)return;
  const iw=soilPhoto.naturalWidth,ih=soilPhoto.naturalHeight;
  const k=Math.max(soil.width/iw,soil.height/ih);
  ctx.drawImage(soilPhoto,(soil.width-iw*k)/2,(soil.height-ih*k)/2,iw*k,ih*k);
  const radius=p*(maskMax+.035)-.016;
  const pixels=maskPixels.data;
  for(let i=0;i<field.length;i++){
    // A narrow feather softens pixel stair-stepping without turning the soil into a smooth gradient.
    const alpha=Math.max(0,Math.min(1,(radius-field[i])/.012+.5));
    pixels[4*i+3]=Math.round(alpha*255);
  }
  maskCtx.putImageData(maskPixels,0,0);
  ctx.globalCompositeOperation="destination-out";
  ctx.drawImage(mask,0,0,soil.width,soil.height);
  ctx.globalCompositeOperation="source-over";
}
function queueSoil(){if(!frame)frame=requestAnimationFrame(refreshSoil)}
window.addEventListener("scroll",queueSoil,{passive:true});window.addEventListener("resize",()=>{lastP=-1;queueSoil()},{passive:true});
soilPhoto.onload=()=>{soilLoaded=true;soil.classList.add("ready");lastP=-1;queueSoil()};
soilPhoto.src="assets/soil-detail-hd.webp";
render();
queueSoil();


// The capsule opens only on an intentional click. Once the lid is off,
 // the actual interactive keepsakes gently appear on the earth, without flying,
 // growing, spinning, bouncing, or being replaced by duplicate animated images.
function finishReveal(){
  opening=false;
  justOpened=true;
  returnTo=null;
  go("open");
  $("hero").classList.remove("opening");
}
function openAndReveal(){
  if(opening||opener.disabled||$("hero").hidden)return;
  opening=true;
  opener.disabled=true;
  window.scrollTo(0,Math.max(0,$("hero").offsetHeight-stage.offsetHeight));
  refreshSoil();
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){
    finishReveal();
    return;
  }
  requestAnimationFrame(()=>{
    $("hero").classList.add("opening");
    setTimeout(()=>{
      if(!$("hero").hidden)finishReveal();
      else {
        opening=false;
        $("hero").classList.remove("opening");
      }
    },770);
  });
}
