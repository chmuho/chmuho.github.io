const projects = [
 {
  title:'ROS 실내 자율주행차',repo:'ros-indoor-rover',art:'rover',color:'#e2ebff',group:[2],
  desc:'라즈베리파이와 Arduino로 만든 네 바퀴 로봇입니다. 실내 지도를 만들고 상자 사이로 경로를 찾아 움직입니다.',
  tags:['ROS','Arduino','C++','LiDAR'],
  context:'2023년 IoT 프로그래밍 수업의 5인 팀 프로젝트입니다. 저는 키 입력으로 모터를 테스트하고 ROS의 속도 명령을 네 바퀴의 움직임으로 변환하는 작업을 맡았습니다.',
  screens:[
   ['drive','주행 영상','상자를 만나면 어떻게 움직일까?','첫 17초는 앞에 놓인 상자를 피하는 장면입니다. 이어지는 14초에는 목적지로 가는 도중 상자 사이를 통과합니다. 두 실험의 일부를 4배속으로 편집했습니다.'],
   ['motors','구동부','키 입력으로 네 바퀴의 방향부터 확인했습니다','Arduino Mega 2560에 스텝 모터 네 개를 연결했습니다. 센서를 올리기 전에 시리얼로 W·A·S·D를 보내 바퀴가 의도한 방향으로 도는지 확인했습니다.'],
   ['sensors','센서 조립','거리와 회전 정보를 함께 수집합니다','하단에는 모터와 제어 보드를, 상단에는 센서와 라즈베리파이를 배치했습니다. LiDAR가 주변까지의 거리를 측정하고 IMU가 차량의 회전 정보를 보탭니다.'],
   ['path','경로 계획','지도 위 경로를 바퀴의 속도로 바꿉니다','RViz에 표시된 실험 경로입니다. ROS의 move_base가 보낸 cmd_vel에서 전후진 속도와 회전 속도를 읽습니다. 커브에서는 안쪽 바퀴와 바깥쪽 바퀴의 속도를 다르게 계산합니다.'],
   ['rover','통합 주행','후진할 때 회전 방향이 달라졌습니다','전진하면서 회전하는 경우와 후진하면서 회전하는 경우를 따로 처리했습니다. 저장소에서 제가 작업한 단계별 코드와 팀원이 후진 방향을 보완한 최종본을 비교할 수 있습니다.']
  ],
  note:'사진과 영상은 당시 실내 주행 실험 기록입니다. 저장소에는 모터 제어 스케치와 내비게이션 설정을 발췌했습니다.'
 },
 {
  title:'주식 분석과 자동 모의매매',repo:'stock-strategy-lab',art:'trade',color:'#dce9ff',group:[1,3],
  desc:'종목을 비교하던 개인 투자 분석 도우미에서 출발해 장중 신호 탐지, 자동 모의매매, 거래복기까지 확장했습니다.',
  tags:['Python','JavaScript','Node.js','Canvas'],
  context:'한 종목을 살펴보는 동안 다른 종목이 조건에 들어오는 순간을 놓쳤습니다. 장중 감시를 자동화한 뒤에는 매수 근거와 매도 결과를 연결하는 데 집중했습니다.',
  screens:[
   ['dashboard','대시보드','매수 신호가 나온 이유를 차트 옆에서 확인합니다','왼쪽은 거래량과 1분봉, 오른쪽은 조건별 통과 여부입니다. 예시에서는 직전 고점을 돌파하고 거래량이 평균의 1.8배에 도달했습니다. 다음 분의 모의 매수 위치는 B로 표시합니다.','실제 대시보드 UI · 가상 종목과 예시 조건'],
   ['journal','거래복기','누적 금액에 가려진 하루 단위의 결과를 봅니다','연도와 월을 고르면 매도한 날짜별로 비용을 차감한 실현손익을 모읍니다. 가운데 기준선에서 왼쪽은 손실, 오른쪽은 수익입니다. 각 날짜에 몇 건을 청산했는지도 함께 봅니다.','거래복기 UI · 모의 예시 16건'],
   ['analysis','초기 버전','첫 버전에서는 사용자가 직접 종목을 골랐습니다','Python으로 만든 개인 투자 분석 도우미입니다. 종목별 위험도, 거래량과 배당 정보를 비교하고 투자금을 입력해 예상 세후 손익을 계산했습니다. 다음 버전에서는 Node.js 서버가 장중 후보를 갱신하고 규칙에 맞는 거래를 모의 체결합니다.','1차 개발 · 예시 가격'],
   ['trade','거래 재생','신호 발생과 실제 모의 체결을 구분합니다','목표가에 도달하자마자 팔면 같은 종목을 더 비싸게 다시 사는 일이 있었습니다. 공개 시연에서는 한 분씩 이동하며 매수 B와 매도 S 사이의 가격, 거래 비용과 순손익을 확인할 수 있습니다.','공개판 · 합성 가격'],
   ['exit','매도 시점','더 오래 기다렸을 때 이익을 반납한 사례입니다','시연에서 상승분 반납을 선택하고 10시 09분과 10시 15분을 비교해 보세요. 보유 중에는 이익이었지만 매도할 때는 비용을 뺀 결과가 손실로 바뀝니다.','공개판 · 합성 가격']
  ],
  note:'공개 시연은 합성 가격으로 체결 순서와 비용 계산을 보여줍니다. 실제 투자 성과나 실계좌 주문 내역은 포함하지 않습니다.',
  demo:'https://chmuho.github.io/stock-strategy-lab/'
 },
 {
  title:'얼굴 인식 스마트 도어락',repo:'rasberry',art:'door',color:'#d5f6e9',group:[2,1],
  desc:'라즈베리파이 카메라로 얼굴을 인식하고 웹에서 사용자와 출입 기록을 관리하는 도어락입니다.',
  tags:['Python','Raspberry Pi','Flask','SQLite'],
  context:'문 앞의 카메라, 잠금장치와 관리자 화면을 연결했습니다. 아래 화면은 예시 사용자와 테스트 기록으로 구성했으며 얼굴 사진은 직접 만든 아이콘으로 대체했습니다.',
  screens:[
   ['users','사용자 관리','사용자마다 등록 상태와 최근 출입을 확인합니다','두 번째 사용자는 마스크 사진이 없습니다. 마스크 버튼으로 사진을 추가하거나 기존 사진을 다시 촬영할 수 있습니다. 최근 출입 시각, 누적 출입 횟수, 등록 사진 수를 확인하고 사용자를 삭제할 수도 있습니다.'],
   ['register','신규 등록','ID와 이름으로 얼굴 사진을 등록합니다','관리자가 영문 ID와 이름을 입력하고 등록을 누르면 3초 뒤 카메라가 촬영합니다. 촬영 준비 시간을 두어 사용자가 카메라 앞에서 자세를 잡을 수 있게 했습니다.'],
   ['door','잠금 제어','잠금 상태를 확인하고 원격으로 제어합니다','상단에 잠금 상태와 마지막 활동 시각을 표시합니다. 열기와 잠금 버튼으로 장치를 제어하고, 아래 메뉴에서 최근 출입과 침입 감지 내역을 확인합니다.'],
   ['log','출입 기록','얼굴 인식과 원격 열림을 구분합니다','출입 시각과 사용자, 문이 열린 방식을 SQLite에 기록합니다. 같은 날의 기록에서도 자동 인식으로 통과했는지 관리자가 원격으로 열었는지 구분할 수 있습니다.'],
   ['stats','출입 통계','출입 횟수와 침입 시도를 나눠 봅니다','위쪽은 오늘의 출입 건수와 등록 인원, 아래쪽은 사용자별 출입 횟수와 최근 12시간의 침입 시도입니다. 감지 기록이 몰린 시간은 막대 길이로 비교합니다.']
  ],
  note:'라즈베리파이와 카메라, 서보 모터를 연결한 환경에서는 얼굴 인식과 마스크 대응, 사진을 이용한 위장 시도 판별도 함께 다뤘습니다.'
 },
 {
  title:'MUHO-LOL',repo:'lol-analyzer',art:'lol',color:'#dce1fc',group:[1,3],
  desc:'리그 오브 레전드 소환사를 검색하고 최근 경기 흐름과 챔피언별 성적을 다른 소환사와 비교합니다.',
  tags:['JavaScript','Express','Node.js'],
  context:'전체 랭크가 비슷해도 최근 활약한 챔피언과 주로 플레이한 포지션은 다릅니다. 검색부터 두 사람의 전적 비교까지 한 화면에서 이어지도록 만들었습니다. 아래 전적은 가상 소환사의 예시입니다.',
  screens:[
   ['profile','검색 결과','소환사의 랭크와 연승 기록을 한눈에 봅니다','소환사명과 태그를 검색하면 프로필 아이콘 옆에 레벨과 연승 기록이 나타납니다. 솔로 랭크와 자유 랭크의 티어, 승패, LP를 나란히 표시합니다.'],
   ['recent','최근 10경기','승률을 챔피언과 포지션별로 나눠 봅니다','맨 위의 경기 카드에는 승패와 킬·데스·어시스트가 표시됩니다. 예시 소환사는 최근 10경기 중 6승을 기록했고, 가장 많이 선택한 아리로는 4경기 중 3승을 거뒀습니다.'],
   ['compare','소환사 비교','첫 검색 결과를 유지한 채 두 번째 소환사를 불러옵니다','비교할 소환사의 이름과 태그를 추가하면 두 사람의 랭크, 최근 승률, 평균 KDA와 연승·연패 기록을 나란히 볼 수 있습니다.'],
   ['lol','검색 홈','이름과 태그를 함께 입력해 검색합니다','홈 화면에서는 최근 검색과 즐겨찾기로 다시 조회할 수 있습니다. 패치와 챔피언 정보는 저장소에 포함된 기본 예시입니다.']
  ],
  note:'Express에서 소환사 조회와 챔피언 통계, 룬 정보 요청을 분리했습니다. 게임 관련 이미지와 명칭은 Riot Games에 귀속됩니다.'
 },
 {
  title:'Draw AI Studio',repo:'Draw-Ai-studio',art:'studio',color:'#eee4ff',group:[2,1],
  desc:'참고 이미지와 포즈를 입력하고 캐릭터의 표현 방식을 바꿔 보는 로컬 이미지 생성 실험입니다.',
  tags:['Node.js','ComfyUI','SDXL'],
  context:'인물의 특징을 유지하면서 피규어처럼 표현할 수 있는지 실험했습니다. 여기서는 직접 그린 컴퓨터 픽셀 아트를 입력해 모델 연결 전의 설정과 지시문을 보여줍니다.',
  screens:[
   ['studio','작업 화면','참고 이미지와 변환 모드를 선택합니다','왼쪽에 원본을 올리고 피규어, 실사화, 포즈 합성 등의 모드를 선택합니다. 오른쪽은 생성 결과와 지시문을 확인하는 영역입니다. 이 화면은 모델 연결 전이라 결과 이미지가 비어 있습니다.'],
   ['settings','변환 설정','원본을 얼마나 유지할지 조절합니다','피규어 제품샷 스타일을 선택하고 현실감과 원본 유지 강도를 따로 조절합니다. 추가 요청란에는 웃는 표정과 화분처럼 결과에서도 유지하고 싶은 요소를 적었습니다.'],
   ['prompt','지시문','요청이 모델에 전달되는 방식을 확인합니다','입력한 모드와 스타일, 강도를 조합한 생성 지시문입니다. 로컬 ComfyUI가 연결되지 않아도 지시문을 미리 확인하고 복사할 수 있습니다.']
  ],
  note:'기본 이미지 변환 방식에서는 얼굴의 특징과 피규어 질감을 동시에 유지하기 어려웠습니다. 저장소에 실험 조건과 한계를 정리했습니다.'
 }
];
const $ = s=>document.querySelector(s);
const icon='<svg class="sm"><use href="#out"/></svg>';
const details=$('dialog'),zoom=$('#zoom');
const source=id=>'assets/'+id+(['rover','path','sensors','motors','drive'].includes(id)?'.jpg':'.webp');
const shot=([id,label])=>`<img src="${source(id)}" alt="${label}">`;
function cover(p){
 const ids={trade:['dashboard'],door:['users','door'],lol:['profile','recent'],studio:['studio'],rover:['rover']};
 const photos=ids[p.art].map(id=>shot(p.screens.find(s=>s[0]===id))).join('');
 return `<div class="preview ${p.art}" style="--tone:${p.color}">${photos}</div>`;
}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';}
function render(filter=0){
 const list=projects.filter(p=>!filter||p.group.includes(filter));
 $('#count').textContent=String(list.length).padStart(2,'0');
 $('#cards').replaceChildren();
 for(const p of list){
   const el=document.createElement('article');
   el.className='card '+p.art;
   el.innerHTML=cover(p)+`<div class="body">${p.art==='rover'?'<strong class="highlight">팀 프로젝트　·　주행 영상 0:31</strong>':''}<h3><button aria-haspopup="dialog">${p.title}<span aria-hidden="true">↗</span></button></h3><p>${p.desc}</p>${tags(p)}</div>`;
   el.querySelector('button').onclick=()=>{location.hash=p.art};
   $('#cards').append(el);
 }
}
function feature(screen,i){
 const [id,label,title,desc,note]=screen;
 const tall=['users','door','stats','log','register','settings'].includes(id);
 const media=id==='drive'?`<video controls playsinline muted preload="none" poster="${source(id)}" aria-label="실내에서 상자를 피하고 통과하는 차량의 실제 주행 영상, 소리 없음"><source src="assets/drive.mp4" type="video/mp4"></video>`:
 `<button class="shot" aria-label="${label} 화면 확대">${shot(screen)}<span>확대 ↗</span></button>`;
 return `<section class="feature ${tall?'tall':''}" id="view-${i}"><div class="story"><strong>${String(i+1).padStart(2,'0')}　${label}</strong><h3>${title}</h3><p>${desc}</p>${note?'<small>'+note+'</small>':''}</div>${media}</section>`
}
function show(p){
 const tabs=p.screens.map((s,i)=>`<button data-section="${i}">${s[1]}</button>`).join('');
 $('#detail').innerHTML=`<div class="body"><h2 id="heading">${p.title}</h2><p>${p.context}</p>
 <div class="actions">${p.demo?'<a class="primary" href="'+p.demo+'" target="_blank" rel="noopener">바로 시연하기 '+icon+'</a><a class="secondary" href="https://github.com/chmuho/stock-analysis-app" target="_blank" rel="noopener">1차 코드 '+icon+'</a>':''}
 <a class="secondary" href="https://github.com/chmuho/${p.repo}" target="_blank" rel="noopener">${p.demo?'2차 코드':'GitHub 코드'} ${icon}</a></div>
 <div class="switch" role="group" aria-label="기능으로 이동">${tabs}</div>
 ${p.screens.map(feature).join('')}<p class="footnote">${p.note}</p>${tags(p)}</div>`;
 const tabsList=[...details.querySelectorAll('.switch button')];
 const sections=[...details.querySelectorAll('.feature')];
 tabsList.forEach((btn,i)=>btn.onclick=()=>{
   details.scrollTo({top:sections[i].getBoundingClientRect().top-details.getBoundingClientRect().top+details.scrollTop-$('.switch').offsetHeight});
 });
 details.onscroll=()=>{
   let index=0;
   sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<details.getBoundingClientRect().top+$('.switch').offsetHeight+40)index=i});
   if(details.scrollTop+details.clientHeight>=details.scrollHeight-2)index=sections.length-1;
   tabsList.forEach((btn,i)=>btn.setAttribute('aria-pressed',index===i));
 };
 sections.forEach((section,i)=>{
   const btn=section.querySelector('button.shot');
   if(!btn)return;
   btn.onclick=()=>{
     $('#zoom div').innerHTML=shot(p.screens[i]);
     $('#zoom p').textContent=p.screens[i][2];
     zoom.showModal();$('#zoom div').scrollTo(0,0);
   };
 });
 details.showModal();details.scrollTop=0;details.onscroll();
}
function route(){
 const p=projects.find(item=>'#'+item.art===location.hash);
 if(p){if(!details.open)show(p)}
 else if(details.open)details.close();
}
details.onclose=()=>{
 $('#detail').replaceChildren();details.onscroll=null;
 if(projects.some(p=>'#'+p.art===location.hash))history.replaceState(null,'',location.pathname+location.search+'#projects');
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
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)idx=2;
 links.forEach((l,i)=>l.classList.toggle('active',i===idx));
}
render();active();route();window.addEventListener('scroll',active,{passive:true});
