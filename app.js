const projects = [
 {
  title:'ROS 실내 자율주행차',repo:'ros-indoor-rover',art:'rover',color:'#e2ebff',group:[2],
  desc:'목적지를 지정하면 라이다로 실내 지도를 그리며 이동합니다. 가던 길에 상자가 놓이면 주변의 빈 공간을 찾아 돌아갑니다.',
  tags:['ROS','SLAM','C++','Arduino'],
  context:'주행 중에 길이 막혀도 목적지까지 갈 수 있도록 팀과 함께 센서, 지도 작성, 경로 계획, 차량 제어를 하나의 시스템으로 연결했습니다. 실제 차량에 명령을 보낼 때는 전진과 후진에서 회전 방향이 어떻게 달라지는지 확인하며 제어 코드를 다듬었습니다.',
  screens:[
   ['drive','주행 영상','주행 중에 나타난 장애물을 피합니다','차 앞에 상자를 놓으면 차가 방향을 바꿔 돌아갑니다. 두 번째 실험에서는 여러 상자 사이로 통과할 수 있는 길을 찾습니다.','실제 주행 영상 · 4배속 · 무음'],
   ['rover','차체 구조','센서와 구동부를 두 층으로 나눴습니다','위층의 라즈베리파이는 센서 데이터를 받아 주변 지도를 만들고 이동 경로를 계산합니다. 아래층의 아두이노는 이동 명령에 맞춰 네 바퀴를 구동합니다.','Raspberry Pi · Arduino Mega 2560'],
   ['sensors','센서 연결','벽까지의 거리와 차체의 회전을 함께 읽습니다','LD06 라이다가 주변을 한 바퀴 훑어 거리를 재고, MPU-9250은 가속도와 회전 속도를 측정합니다. 차체 중심에서 센서가 얼마나 떨어져 있는지 URDF에 기록했습니다.','LD06 · UART　 /　 MPU-9250 · I²C'],
   ['flow','ROS 지도 작성','로봇이 이동하면서 지도를 채웁니다','Cartographer가 라이다로 읽은 벽의 형태를 직전 관측과 맞추고 관성 센서로 움직임을 추정합니다. 그 결과를 한 칸이 5cm인 지도로 표시합니다.','재현용 ROS 노드 구성도'],
   ['path','경로 계획','새 장애물이 나타나면 방향을 바꿉니다','RViz에서 목적지를 지정하면 Navfn이 지도에서 전체 경로를 찾습니다. 주행 중에는 DWA가 주변 5m × 5m 범위에서 여러 속도와 방향으로 움직일 때의 궤적을 예측해 장애물을 피할 경로를 고릅니다.','실험 당시 RViz 경로 화면'],
   ['motors','모터 제어','회전할 때는 안쪽 바퀴가 더 느리게 돕니다','ROS가 정한 이동 속도와 회전 속도를 아두이노에서 좌우 모터의 속도로 변환합니다. 같은 속도로 직진하다가 회전할 때 양쪽에 속도 차이를 줍니다. 후진할 때도 의도한 방향으로 도는지 점검했습니다.','Mega 2560 · ULN2003 · 스텝 모터 4개']
  ],
  note:'GitHub에서 당시 최종 코드와 재현용 패키지를 구분해 볼 수 있습니다. 제작 가이드에는 배선부터 지도 저장, 목표점 지정, 모터 점검까지 담았습니다. 재현용 코드는 실차에서 다시 검증하기 전입니다.'
 },
 {
  title:'주식 분석과 자동 모의매매',repo:'stock-strategy-lab',art:'trade',color:'#dce9ff',group:[1,3],
  desc:'여러 종목을 동시에 살피며 조건에 맞는 순간을 포착합니다. 장이 끝나면 차트에서 매매 근거와 모의 체결 가격, 비용을 뺀 손익을 함께 확인할 수 있습니다.',
  tags:['Python','JavaScript','Node.js','Canvas'],
  context:'한 종목을 살펴보는 동안 다른 종목이 조건에 들어오는 순간을 놓쳤습니다. 장중 감시를 자동화한 뒤에는 매수 근거와 매도 결과를 연결하는 데 집중했습니다.',
  screens:[
   ['analysis','초기 버전','처음에는 관심 종목을 직접 골랐습니다','투자금을 입력하면 종목별 위험도와 거래량, 예상 세후 손익을 비교하는 도구로 시작했습니다. 한 종목을 살피다가 다른 종목의 움직임을 놓치는 일이 생겨 장중 감시 기능을 추가했습니다.','개인 투자 분석 도우미 · 예시 가격'],
   ['dashboard','대시보드','매수 조건을 통과한 이유가 차트 옆에 남습니다','서버가 장중 후보를 갱신하고 1분 동안의 거래가 끝날 때마다 조건을 확인합니다. 화면 속 종목은 거래량이 평균의 1.8배로 늘며 직전 고점을 넘었습니다. B는 다음 분에 모의 매수한 위치입니다.','대시보드 · 가상 종목과 예시 조건'],
   ['trade','거래 재생','매수 신호부터 매도까지 1분씩 되짚습니다','시연의 가상 종목 A는 10시 5분에 신호가 나왔고, 다음 분에 10,090원에 한 주를 샀습니다. 10시 15분에 10,260원에 팔면 거래 비용을 빼고 137원이 남습니다.','공개 시연 · 가상 가격 · 상승 지속'],
   ['exit','매도 시점','같은 시각에 사도 결과는 달랐습니다','가상 종목 B도 같은 가격에 한 주를 샀습니다. 10시 9분에는 이익이었지만 10시 15분까지 기다리자 비용을 포함해 93원 손실로 끝났습니다. 두 사례를 같은 시간 기준으로 비교할 수 있습니다.','공개 시연 · 가상 가격 · 상승분 반납'],
   ['journal','거래복기','여러 거래의 결과를 날짜별로 비교합니다','연도와 월을 선택하면 매도한 날을 기준으로 거래 비용을 뺀 손익과 거래 건수가 나옵니다. 가운데 선에서 오른쪽은 이익, 왼쪽은 손실입니다.','별도의 모의 거래 예시 16건']
  ],
  note:'공개 시연은 합성 가격으로 체결 순서와 비용 계산을 보여줍니다. 실제 투자 성과나 실계좌 주문 내역은 포함하지 않습니다.',
  demo:'https://chmuho.github.io/stock-strategy-lab/'
 },
 {
  title:'얼굴 인식 스마트 도어락',repo:'rasberry',art:'door',color:'#d5f6e9',group:[2,1],
  desc:'등록된 얼굴을 인식하면 문이 열립니다. 관리자는 웹에서 문을 열거나 잠그고, 얼굴 인식과 원격 제어 기록을 구분해 볼 수 있습니다.',
  tags:['Python','Raspberry Pi','Flask','SQLite'],
  context:'문 앞의 카메라, 잠금장치와 관리자 화면을 연결했습니다. 공개 화면은 가상 사용자와 테스트 기록으로 구성했습니다. 얼굴은 AI로 생성한 예시 사진입니다.',
  screens:[
   ['door','잠금 제어','잠금 상태를 확인하고 원격으로 제어합니다','라즈베리파이에서 실행되는 Flask 서버가 웹의 열림·잠금 요청을 받아 서보 모터를 제어합니다. 마지막 작동 시각과 잠금 상태도 화면에서 확인할 수 있습니다.'],
   ['register','신규 등록','카메라 앞에서 얼굴을 등록합니다','관리자가 ID와 이름을 입력하고 등록 버튼을 누르면 3초 뒤 카메라가 촬영합니다. 등록한 사진은 사용자 관리에서 확인하고 다시 찍을 수 있습니다.'],
   ['enrolled','등록 사진','일반 사진과 마스크 사진을 따로 관리합니다','사용자 목록에서 큰 사진을 누르면 일반 등록 사진이, 작은 사진을 누르면 마스크 착용 사진이 열립니다. 여기서는 데모 A의 두 확인 화면을 나란히 배치했습니다.','AI로 만든 가상 인물 · 등록 화면 예시'],
   ['users','사용자 관리','등록한 얼굴과 최근 출입을 확인합니다','등록 사진 수와 마스크 사진 유무, 최근 출입 시각을 사용자별로 모았습니다. 빠진 사진만 추가하거나 기존 사진을 다시 찍을 수 있습니다.','AI로 만든 가상 인물 · 예시 출입 기록'],
   ['log','출입 기록','얼굴 인식과 원격 열림을 구분합니다','출입 시각과 사용자, 문이 열린 방식을 SQLite에 기록합니다. 같은 날의 기록에서도 자동 인식으로 통과했는지 관리자가 원격으로 열었는지 구분할 수 있습니다.'],
   ['stats','출입 통계','출입 횟수와 침입 시도를 나눠 봅니다','SQLite의 기록을 사용자와 시간대별로 집계합니다. 최근 12시간 동안 침입 시도가 몰린 시간대를 그래프로 확인할 수 있습니다.']
  ],
  note:'라즈베리파이와 카메라, 서보 모터를 연결한 환경에서는 얼굴 인식과 마스크 대응, 사진을 이용한 위장 시도 판별도 함께 다뤘습니다.'
 },
 {
  title:'MUHO-LOL',repo:'lol-analyzer',art:'lol',color:'#dce1fc',group:[1,3],
  desc:'소환사를 검색하면 최근 10경기를 챔피언과 포지션별로 정리합니다. 첫 검색 결과를 그대로 두고 다른 소환사의 전적과 비교할 수 있습니다.',
  tags:['JavaScript','Express','Node.js'],
  context:'전체 랭크가 비슷해도 최근 활약한 챔피언과 주로 플레이한 포지션은 다릅니다. 검색부터 두 사람의 전적 비교까지 한 화면에서 이어지도록 만들었습니다. 공개 전적은 가상 소환사의 예시입니다.',
  screens:[
   ['lol','검색 홈','소환사 이름과 태그로 검색합니다','이름과 태그를 입력하면 해당 소환사의 전적을 불러옵니다. 자주 찾는 소환사는 즐겨찾기에 저장해 다음에 바로 열 수 있습니다.','화면 예시 · 가상 소환사 무호 데모#TEST'],
   ['profile','검색 결과','두 가지 랭크를 한눈에 확인합니다','무호 데모는 현재 3연승 중입니다. 프로필 아래에서 솔로 랭크와 자유 랭크의 등급, 승패, 리그 포인트를 나란히 확인할 수 있습니다.'],
   ['recent','최근 10경기','최근 6승 중 3승은 아리로 거뒀습니다','최근 10경기를 챔피언별로 나누면 가장 자주 선택한 아리의 전적은 3승 1패입니다. 오른쪽에서는 포지션별 경기 수와 승률도 비교할 수 있습니다.'],
   ['compare','소환사 비교','다른 소환사의 전적을 옆에 불러옵니다','비교할 소환사로 Guest#TEST를 추가하면 두 사람의 랭크와 최근 승률, 평균 KDA가 한 화면에 나옵니다. 두 검색 결과를 번갈아 열 필요가 없습니다.']
  ],
  note:'Express에서 소환사 조회와 챔피언 통계, 룬 정보 요청을 분리했습니다. 게임 관련 이미지와 명칭은 Riot Games에 귀속됩니다.'
 },
 {
  title:'Draw AI Studio',repo:'Draw-Ai-studio',art:'studio',color:'#eee4ff',group:[2,1],
  desc:'사진과 포즈, 스타일 강도를 조합해 이미지 생성 지시문을 만드는 도구입니다. 모델을 실행하기 전에 입력값이 어떻게 반영되는지 확인할 수 있습니다.',
  tags:['Node.js','ComfyUI','SDXL'],
  context:'인물의 특징을 유지하면서 피규어처럼 표현할 수 있는지 실험했습니다. 여기서는 직접 그린 컴퓨터 픽셀 아트를 입력해 모델 연결 전의 설정과 지시문을 보여줍니다.',
  screens:[
   ['studio','작업 화면','참고 이미지와 변환 모드를 선택합니다','왼쪽에 컴퓨터 픽셀 아트를 올리고 피규어 모드를 선택했습니다. 지금은 모델을 연결하기 전이라 오른쪽 아래에서 생성 지시문을 먼저 확인할 수 있습니다.'],
   ['settings','변환 설정','원본을 얼마나 유지할지 조절합니다','피규어 제품샷 스타일을 선택하고 현실감과 원본 유지 강도를 따로 조절합니다. 추가 요청란에는 웃는 표정과 화분처럼 결과에서도 유지하고 싶은 요소를 적었습니다.'],
   ['prompt','지시문 확인','선택한 설정이 한 문단으로 정리됩니다','피규어의 재질과 조명, 원본에서 유지할 특징이 영문 지시문에 어떻게 반영됐는지 확인하고 복사할 수 있습니다.']
  ],
  note:'기본 이미지 변환 방식에서는 얼굴의 특징과 피규어 질감을 동시에 유지하기 어려웠습니다. 저장소에 실험 조건과 한계를 정리했습니다.'
 }
];
const $ = s=>document.querySelector(s);
const icon='<svg class="sm"><use href="#out"/></svg>';
const details=$('dialog'),zoom=$('#zoom');
const evidence={
 rover:['자율주행 · 팀 프로젝트','주행 영상 31초','제작 가이드','ros-indoor-rover/blob/main/docs/BUILD.md'],
 trade:['데이터 처리 · 거래 재생','모의매매 시연','테스트 코드 10건','stock-strategy-lab/tree/main/test'],
 door:['IoT · 웹 서비스','관리 화면 보기','제어 코드','rasberry/blob/main/final_doorlock.py'],
 lol:['API 연동 · 데이터 분석','검색 과정 보기','소스 코드','lol-analyzer'],
 studio:['이미지 생성 도구 · 프로토타입','작업 과정 보기','소스 코드','Draw-Ai-studio']
};
const source=id=>id==='flow'?'assets/flow.svg':'assets/'+id+(['rover','path','sensors','motors','drive'].includes(id)?'.jpg':'.webp');
const shot=([id,label])=>{
 const alt={users:'가상 사용자 두 명의 얼굴 사진과 등록 상태',enrolled:'데모 A의 일반 등록 사진과 마스크 착용 사진을 나란히 보여주는 예시'};
 const version=id==='drive'?'?v=9':['users','register'].includes(id)?'?v=5':'';
 return `<img src="${source(id)}${version}" alt="${alt[id]||label}">`;
};
let stopPreview=()=>{};
function attachPreview(el){
 const video=el.querySelector('.reel');
 if(!video)return;
 const toggle=el.querySelector('.preview-toggle');
 const prefs=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,enabled=!prefs.matches&&!navigator.connection?.saveData;
 const update=()=>{
  if(visible&&enabled&&!document.hidden&&!details.open){
    video.muted=true;
    video.play().catch(e=>{if(e.name!=='AbortError'){enabled=false;paint()}});
  }else video.pause();
 };
 const paint=()=>{
   const playing=!video.paused;
   if(playing)video.classList.add("loaded");
   toggle.setAttribute('aria-label',playing?'주행 미리보기 일시정지':'주행 미리보기 재생');
   toggle.textContent=playing?'Ⅱ':'▶';
   el.classList.toggle('playing',playing);
 };
 video.onplaying=video.onpause=paint;
 video.onerror=()=>{toggle.hidden=true;video.hidden=true};
 toggle.onclick=()=>{enabled=video.paused;update()};
 const observer=new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.25;update()},{threshold:[0,.25]});
 observer.observe(video);
 const change=()=>{enabled=!prefs.matches;update()};
 prefs.addEventListener('change',change);
 const modalObserver=new MutationObserver(update);
 modalObserver.observe(details,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',update);
 stopPreview=()=>{video.pause();observer.disconnect();modalObserver.disconnect();prefs.removeEventListener('change',change);document.removeEventListener('visibilitychange',update)};
}
function cover(p){
 const ids={trade:['dashboard'],door:['door','users'],lol:['profile','recent'],studio:['studio'],rover:['drive']};
 const photos=ids[p.art].map(id=>shot(p.screens.find(s=>s[0]===id))).join('');
 const reel=p.art==='rover'?'<video class="reel" muted loop playsinline aria-hidden="true" preload="none" src="assets/rover-preview.mp4?v=9"></video><span class="reel-tag">주행 실험 · 6배속</span><button class="preview-toggle" aria-label="주행 미리보기 재생">▶</button>':'';
 return `<div class="preview ${p.art}" style="--tone:${p.color}">${photos}${reel}</div>`;
}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';}
function render(filter=0){
 const list=projects.filter(p=>!filter||p.group.includes(filter));
 $('#count').textContent=String(list.length).padStart(2,'0');
 stopPreview();stopPreview=()=>{};
 $('#cards').replaceChildren();
 for(const p of list){
   const el=document.createElement('article');
   el.className='card '+p.art;
   const [focus,action,proof,path]=evidence[p.art];
   el.innerHTML=cover(p)+`<div class="body"><strong class="highlight">${focus}</strong><h3><button aria-haspopup="dialog">${p.title}<span aria-hidden="true">↗</span></button></h3><p>${p.desc}</p>${tags(p)}
   <div class="proof"><a href="${p.demo||'#'+p.art}" ${p.demo?'target="_blank" rel="noopener"':''}>${action} ${icon}</a><a href="https://github.com/chmuho/${path}" target="_blank" rel="noopener">${proof} ${icon}</a></div></div>`;
   el.querySelector('h3 button').onclick=()=>{location.hash=p.art};
   $('#cards').append(el);
   if(p.art==='rover')attachPreview(el);
 }
}
function show(p){
 const repo='https://github.com/chmuho/'+p.repo;
 const tabs=p.screens.map(s=>`<button aria-controls="panel">${s[1]}</button>`).join('');
 const link=(url,label,kind='secondary')=>`<a class="${kind}" href="${url}" target="_blank" rel="noopener">${label} ${icon}</a>`;
 $('#detail').innerHTML=`<div class="body">
  <div class="project-head"><h2 id="heading">${p.title}</h2>
   <div class="actions">
    ${p.art==='rover'?link(repo+'/blob/main/docs/BUILD.md','제작 가이드','primary'):''}
    ${p.demo?link(p.demo,'시연하기','primary')+link('https://github.com/chmuho/stock-analysis-app','초기 코드'):''}
    ${link(repo,'GitHub')}
   </div>
  </div>
  <div class="switch" role="group" aria-label="기능 선택">${tabs}</div>
  <div id="panel" aria-live="polite"></div>
  <div class="more"><details><summary>개발 과정 및 구현 범위</summary>
   <p>${p.context}</p><p>${p.note}</p>${tags(p)}</details>
   <div class="pager"><button aria-label="이전 화면">←</button><output></output><button aria-label="다음 화면"><span></span> →</button></div>
  </div>
 </div>`;
 const buttons=[...details.querySelectorAll('.switch button')];
 const panel=$('#panel');
 let index=0;
 function select(i){
   index=(i+buttons.length)%buttons.length;
   buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',index===j));
   $('.pager output').textContent=(index+1)+' / '+buttons.length;
   const next=index+1===buttons.length?'처음으로':p.screens[index+1][1];
   $('.pager button:last-child span').textContent=next;
   $('.pager button:last-child').setAttribute('aria-label','다음 화면 · '+next);
   $('.pager button').setAttribute('aria-label','이전 화면 · '+p.screens[(index+buttons.length-1)%buttons.length][1]);
   const screen=p.screens[index];
   const [id,label,title,desc,note]=screen;
   const video=panel.querySelector('video');
   if(video)video.pause();
   const media=id==='drive'?`<video controls playsinline muted preload="metadata" poster="${source(id)}?v=9" aria-label="실내에서 상자를 피하고 통과하는 차량, 소리 없음" src="assets/drive.mp4?v=9"></video>`:
     `<button class="shot" aria-label="${label} 화면 확대">${shot(screen)}<span>확대 ↗</span></button>`;
   panel.innerHTML=`<section class="feature"><div class="stage">${media}</div>
    <div class="story"><strong>${String(index+1).padStart(2,'0')}　${label}</strong>
    <h3>${title}</h3><p>${desc}</p>${note?'<small>'+note+'</small>':''}</div></section>`;
   if(id==='drive'){
     const player=panel.querySelector('video');
     const chapters=document.createElement('div');
     chapters.className='chapters';
     for(const [seconds,label] of [[0,'갑자기 나타난 상자'],[16,'상자 사이 통과']]){
       const jump=document.createElement('button');
       jump.innerHTML=`<span>▶ 0:${String(seconds).padStart(2,'0')}</span> ${label}`;
       jump.onclick=()=>{
         player.currentTime=seconds;
         player.play().catch(()=>{player.controls=true});
       };
       chapters.append(jump);
     }
     panel.querySelector('.story').append(chapters);
   }
   const btn=panel.querySelector('button.shot');
   if(btn)btn.onclick=()=>{
     $('#zoom div').innerHTML=shot(screen);
     $('#zoom p').textContent=title;
     zoom.showModal();$('#zoom div').scrollTo(0,0);
   };
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 $('.pager button').onclick=()=>select(index-1);
 $('.pager button:last-child').onclick=()=>select(index+1);
 details.onkeydown=e=>{
   if(e.target.tagName==='VIDEO'||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.preventDefault();
   select(index+(e.key==='ArrowRight'?1:-1));
   if(e.target.closest('.switch'))buttons[index].focus();
 };
 select(0);
 if(!details.open)details.showModal();
 details.scrollTop=0;
}
function route(){
 const p=projects.find(item=>'#'+item.art===location.hash);
 if(p)show(p);
 else if(details.open)details.close();
}
details.onclose=()=>{
 details.querySelector('video')?.pause();$('#detail').replaceChildren();details.onkeydown=null;
 const current=projects.find(p=>'#'+p.art===location.hash);
 if(current){
  history.replaceState(null,'',location.pathname+location.search+'#projects');
  const button=$('.card.'+current.art+' h3 button');
  if(button){
    button.focus({preventScroll:true});
    const box=button.getBoundingClientRect();
    if(box.top<$('header').offsetHeight||box.bottom>innerHeight)button.closest('.card').scrollIntoView({block:'center',behavior:'instant'});
  }
 }
};
$('.close').onclick=()=>details.close();
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
details.onclick=e=>{if(e.target===details)details.close()};
window.addEventListener('hashchange',route);
const buttons=document.querySelectorAll('#filters button');
buttons.forEach((btn,i)=>btn.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));render(i)});
function theme(dark){
 document.body.classList.toggle('dark',dark);
 $('#theme').setAttribute('aria-pressed',dark);
 $('#theme').innerHTML=dark?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 13A9.2 9.2 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z"/></svg>';
}
$('#theme').onclick=()=>{theme(!document.body.classList.contains('dark'));try{localStorage.muhoTheme=document.body.classList.contains('dark')?'dark':'light'}catch{}};
try{theme(localStorage.muhoTheme==='dark')}catch{}
const links=document.querySelectorAll('nav a');
function active(){
 let idx=0;
 links.forEach((l,i)=>{if($(l.hash).getBoundingClientRect().top<=130)idx=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)idx=links.length-1;
 links.forEach((l,i)=>l.classList.toggle('active',i===idx));
}
render();active();route();window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',active);
