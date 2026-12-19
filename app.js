const projects = [
  {
    title:'주식 분석과 자동 모의매매', repo:'stock-strategy-lab', art:'trade', color:'#dce9ff', group:[1,3],
    desc:'종목을 비교하던 개인 투자 분석 도우미에 장중 신호 탐지와 자동 모의매매, 거래 재생 기능을 더했습니다.',
    tags:['Python','JavaScript','Node.js','Canvas'],
    screens:[
      ['analysis','1차 · 종목 분석','개인 투자 분석 도우미에서 종목별 위험도와 세후 손익을 비교하는 화면입니다. 종목 수치는 예시입니다.'],
      ['trade','2차 · 거래 재생','주식 매매전략 공개판입니다. 합성 가격으로 매수(B)와 매도(S) 시점, 비용을 뺀 손익을 확인합니다.'],
      ['exit','2차 · 수익 반납','같은 매도 규칙을 다른 합성 가격에 적용한 사례입니다. 한때 이익이었지만 매도 시점에는 손실로 끝납니다.']
    ],
    why:'목표가에 닿자마자 팔면 방금 판 종목을 더 비싸게 다시 사기도 했습니다. 반대로 오래 보유하면 이익을 반납하는 경우가 있었습니다. 매도 시점을 바꿨을 때 생기는 차이를 직접 확인하고 싶었습니다.',
    how:'신호 발생 시각과 모의 체결 시각을 구분하고 선택한 시각까지의 가격만 그립니다. 장 운영 시간과 체결 순서를 검사하는 코드에 단위 테스트를 추가했습니다.',
    note:'시연에서 ‘상승분 반납’을 선택하고 10시 09분과 15분의 손익을 비교해 보세요. 세 사례 모두 합성 가격을 사용하며 실제 투자 성과를 나타내지 않습니다.',
    demo:'https://chmuho.github.io/stock-strategy-lab/'
  },
  {
    title:'얼굴 인식 스마트 도어락',repo:'rasberry',art:'door',color:'#d5f6e9',group:[2,1],
    screens:[['door','도어락 제어','잠금 상태와 마지막 출입 시각을 확인하는 관리자 화면입니다. 출입 정보는 예시입니다.'],['log','출입 기록','얼굴 인식 출입과 원격 열림을 구분해 보여줍니다. 테스트용 기록 4건을 사용했습니다.']],
    desc:'라즈베리파이에서 얼굴을 인식하고 출입 기록을 웹 대시보드로 확인하는 스마트 도어락입니다.',
    tags:['Python','Raspberry Pi','Flask'],
    why:'카메라 앞에서 누가 문을 열었는지, 인식에 실패한 시점은 언제인지 관리자가 나중에도 확인할 수 있도록 만들었습니다.',
    how:'카메라 입력에서 마스크 착용 여부를 확인하고 사진을 이용한 위장 시도를 구별하는 모델을 연결했습니다. 출입 결과는 SQLite에 저장하고 Flask 관리자 화면에서 조회하도록 구성했습니다.',
    note:'카메라, 서보 모터, LED와 버튼을 연결한 하드웨어 프로젝트입니다. 저장소에서 장치 제어 코드와 관리자 화면의 구성을 볼 수 있습니다.'
  },
  {
    title:'Draw AI Studio',repo:'Draw-Ai-studio',art:'studio',color:'#eee4ff',group:[2,1],
    screens:[['studio','생성 지시문 미리보기','직접 그린 픽셀 아트를 넣고 피규어 모드를 선택했습니다. 로컬 생성 모델을 연결하기 전, 변환 설정과 생성 지시문을 확인하는 화면입니다.']],
    desc:'참고 이미지와 포즈를 바탕으로 캐릭터의 표현 방식을 바꿔 보는 로컬 이미지 생성 실험입니다.',
    tags:['Node.js','ComfyUI','SDXL'],
    why:'동일한 인물의 특징을 유지하면서 사진을 피규어처럼 표현할 수 있는지 로컬 환경에서 실험했습니다.',
    how:'브라우저에서 이미지를 올리면 로컬 ComfyUI로 생성 작업을 전달합니다. 사진, 포즈, 캐릭터 이미지를 입력으로 받아 피규어와 콘셉트 시트 등 여러 표현 방식을 시도했습니다.',
    note:'기본 이미지 변환 방식에서는 얼굴의 특징과 피규어 질감을 동시에 유지하기 어려웠습니다. 저장소에 실험 조건과 한계를 정리했습니다.'
  },
  {
    title:'MUHO-LOL',repo:'lol-analyzer',art:'lol',color:'#dce1fc',group:[1,3],
    screens:[['lol','전적 검색 홈','소환사명과 태그를 입력하는 검색 화면입니다. 패치와 메타 정보는 저장소에 포함된 기본 예시입니다.']],
    desc:'리그 오브 레전드 소환사의 전적을 비교하고 챔피언별 룬과 통계를 탐색하는 웹앱입니다.',
    tags:['JavaScript','Express','Node.js'],
    why:'플레이어의 전적을 살펴보면서 다른 소환사와 비교하고, 해당 챔피언의 룬 정보까지 이어서 확인하고 싶었습니다.',
    how:'소환사명과 태그로 검색하고 비교할 소환사를 추가할 수 있게 구성했습니다. Express에서 소환사 조회와 챔피언별 통계, 룬 정보를 별도 API로 나눴습니다.',
    note:'저장소의 index.html에서 검색과 비교 화면을, server.js에서 데이터 요청 흐름을 볼 수 있습니다.'
  }
];
const $ = s=>document.querySelector(s);
const icon='<svg class="sm"><use href="#out"/></svg>';
function shot([id,label]){return `<img src="assets/${id}.webp" alt="${label} 화면">`;}
function cover(p){
 const preview=p.art==='door'?p.screens:[p.screens.find(s=>s[0]===p.art)];
 return `<div class="preview ${p.art}" style="--tone:${p.color}">${preview.map(shot).join('')}</div>`;
}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';}
function render(filter=0){
 const list=projects.filter(p=>!filter||p.group.includes(filter));
 $('#count').textContent=String(list.length).padStart(2,'0');
 $('#cards').replaceChildren();
 for(const p of list){
   const el=document.createElement('article');
   el.className='card';
   el.innerHTML=cover(p)+`<div class="body"><h3><button aria-haspopup="dialog">${p.title}<span aria-hidden="true">↗</span></button></h3><p>${p.desc}</p>${tags(p)}</div>`;
   el.querySelector('button').onclick=()=>show(p);
   $('#cards').append(el);
 }
}
function gallery(p){
 const buttons=document.querySelectorAll('.switch button');
 const select=i=>{
   const screen=p.screens[i];
   buttons.forEach((button,j)=>button.setAttribute('aria-pressed',i===j));
   $('#screen').innerHTML=shot(screen)+'<span>확대 ↗</span>';
   $('#caption').textContent=screen[2];
   $('#screen').onclick=()=>{
     $('#zoom div').innerHTML=shot(screen);
     $('#zoom p').textContent=screen[2];
     $('#zoom').showModal();
     $('#zoom div').scrollTo(0,0);
   };
 };
 buttons.forEach((button,i)=>button.onclick=()=>select(i));
 select(0);
}
const historyText=`<section class="history">
 <h3>01　개인 투자 분석 도우미</h3><p>가격 추이, 거래량, 배당을 한곳에서 비교하고 싶어 Python으로 대시보드를 만들었습니다. 사용자가 직접 종목을 골라 세후 손익을 계산하고 모의투자 내역을 기록했습니다.</p>
 <h3>02　장중 관찰의 한계</h3><p>비교는 쉬워졌지만 한 종목을 보는 동안 다른 종목이 매수 조건을 충족한 순간을 놓쳤습니다. 장중에 직접 화면을 보고 있어야 하는 문제는 남아 있었습니다.</p>
 <h3>03　주식 매매전략으로 확장</h3><p>Node.js 서버에서 장중 시세를 받아 후보를 갱신하고, 규칙에 맞는 종목을 자동으로 모의매매하도록 만들었습니다. 매수 신호와 체결, 매도 사유를 기록해 장이 끝난 뒤에도 다시 볼 수 있습니다.</p>
</section>`;
function show(p){
 const tabs=p.screens.map(s=>`<button>${s[1]}</button>`).join('');
 $('#detail').innerHTML=`<div class="body"><h2 id="heading">${p.title}</h2>
 ${p.screens.length>1?'<div class="switch" role="group" aria-label="화면 선택">'+tabs+'</div>':''}
 <button id="screen" class="${p.art}" aria-label="화면 확대" style="--tone:${p.color}"></button>
 <p id="caption" aria-live="polite"></p>
 <div class="actions">${p.demo?'<a class="primary" href="'+p.demo+'" target="_blank" rel="noopener">바로 시연하기 '+icon+'</a><a class="secondary" href="https://github.com/chmuho/stock-analysis-app" target="_blank" rel="noopener">1차 코드 '+icon+'</a>':''}
 <a class="secondary" href="https://github.com/chmuho/${p.repo}" target="_blank" rel="noopener">${p.demo?'2차 코드':'GitHub 코드'} ${icon}</a></div>
 ${p.demo?historyText:''}
 <h3>${p.demo?'04　매도 규칙을 바꾸며 배운 점':'시작한 이유'}</h3><p>${p.why}</p><h3>${p.demo?'05　거래 재생과 검증':'구현 방법'}</h3><p>${p.how}</p><h3>살펴볼 점</h3><p>${p.note}</p>${tags(p)}</div>`;
 gallery(p);
 $('dialog').showModal();$('dialog').scrollTop=0;
}
$('.close').onclick=()=>$('dialog').close();
$('#zoom').onclick=e=>{if(e.target===$('#zoom')) $('#zoom').close()};
$('dialog').onclick=e=>{if(e.target===$('dialog')) $('dialog').close()};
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
render();active();window.addEventListener('scroll',active,{passive:true});
