const projects = [
  {
    title:'주식 매매전략', repo:'stock-strategy-lab', art:'trade', color:'#dce9ff', group:[1,3],
    desc:'매매 신호부터 체결까지 한 분씩 재생하며 거래 비용을 뺀 손익을 확인하는 모의매매 도구입니다.',
    tags:['JavaScript','Node.js','Canvas'],
    why:'목표가에 닿자마자 팔면 방금 판 종목을 더 비싸게 다시 사기도 했습니다. 반대로 오래 보유하면 이익을 반납하는 경우가 있었습니다. 매도 시점을 바꿨을 때 생기는 차이를 직접 확인하고 싶었습니다.',
    how:'신호 발생 시각과 실제 모의 체결 시각을 구분하고, 선택한 시각까지의 가격만 그립니다. 장 운영 시간과 체결 순서를 검사하는 코드에 단위 테스트를 추가했습니다.',
    note:'시연에서 ‘상승분 반납’을 선택하고 10시 09분과 15분의 손익을 비교해 보세요. 세 사례 모두 합성 가격을 사용하며 실제 투자 성과를 나타내지 않습니다.',
    demo:'https://chmuho.github.io/stock-strategy-lab/'
  },
  {
    title:'얼굴 인식 스마트 도어락',repo:'rasberry',art:'door',color:'#d5f6e9',group:[2,1],
    desc:'라즈베리파이에서 얼굴을 인식하고 출입 기록을 웹 대시보드로 확인하는 스마트 도어락입니다.',
    tags:['Python','Raspberry Pi','Flask'],
    why:'카메라 앞에서 누가 문을 열었는지, 인식에 실패한 시점은 언제인지 관리자가 나중에도 확인할 수 있도록 만들었습니다.',
    how:'카메라 입력에서 마스크 착용 여부를 확인하고 사진을 이용한 위장 시도를 구별하는 모델을 연결했습니다. 출입 결과는 SQLite에 저장하고 Flask 관리자 화면에서 조회하도록 구성했습니다.',
    note:'카메라, 서보 모터, LED와 버튼을 연결한 하드웨어 프로젝트입니다. 저장소에서 장치 제어 코드와 관리자 화면의 구성을 볼 수 있습니다.'
  },
  {
    title:'Draw AI Studio',repo:'Draw-Ai-studio',art:'studio',color:'#eee4ff',group:[2,1],
    desc:'참고 이미지와 포즈를 바탕으로 캐릭터의 표현 방식을 바꿔 보는 로컬 이미지 생성 실험입니다.',
    tags:['Node.js','ComfyUI','SDXL'],
    why:'동일한 인물의 특징을 유지하면서 사진을 피규어처럼 표현할 수 있는지 로컬 환경에서 실험했습니다.',
    how:'브라우저에서 이미지를 올리면 로컬 ComfyUI로 생성 작업을 전달합니다. 사진, 포즈, 캐릭터 이미지를 입력으로 받아 피규어와 콘셉트 시트 등 여러 표현 방식을 시도했습니다.',
    note:'기본 이미지 변환 방식에서는 얼굴의 특징과 피규어 질감을 동시에 유지하기 어려웠습니다. 저장소에 실험 조건과 한계를 정리했습니다.'
  },
  {
    title:'개인 투자 분석 도우미',repo:'stock-analysis-app',art:'analysis',color:'#ffebd9',group:[3,1],
    desc:'국내외 종목을 비교하고 배당 예상액과 세후 손익을 한 화면에서 계산하는 로컬 웹앱입니다.',
    tags:['Python','JavaScript','Web Storage'],
    why:'투자 후보를 검토할 때 가격 추이와 거래량, 배당 정보를 여러 화면에서 찾아야 하는 불편을 줄이고 싶었습니다.',
    how:'관심 종목의 이동평균선과 상대강도지수, 거래량을 비교하고 배당 예상액을 계산합니다. 사용자가 작성한 모의투자 기록은 브라우저에 보관합니다.',
    note:'과거 배당과 단순화한 세금 가정을 사용하는 비교 도구입니다. 저장소에 계산 기준과 실행 방법을 정리했습니다.'
  },
  {
    title:'MUHO-LOL',repo:'lol-analyzer',art:'lol',color:'#dce1fc',group:[1,3],
    desc:'리그 오브 레전드 소환사의 전적을 비교하고 챔피언별 룬과 통계를 탐색하는 웹앱입니다.',
    tags:['JavaScript','Express','Node.js'],
    why:'플레이어의 전적을 살펴보면서 다른 소환사와 비교하고, 해당 챔피언의 룬 정보까지 이어서 확인하고 싶었습니다.',
    how:'소환사명과 태그로 검색하고 비교할 소환사를 추가할 수 있게 구성했습니다. Express에서 소환사 조회와 챔피언별 통계, 룬 정보를 별도 API로 나눴습니다.',
    note:'저장소의 index.html에서 검색과 비교 화면을, server.js에서 데이터 요청 흐름을 볼 수 있습니다.'
  }
];
const $ = s=>document.querySelector(s);
const icon='<svg class="sm"><use href="#out"/></svg>';
function cover(p){return `<div class="cover" style="--tone:${p.color}"><img src="assets/${p.art}.png" alt="" width="190" height="108"></div>`;}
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
function show(p){
 $('#detail').innerHTML=cover(p)+`<div class="body"><h2 id="heading">${p.title}</h2>${tags(p)}
 <h3>시작한 이유</h3><p>${p.why}</p><h3>구현 방법</h3><p>${p.how}</p><h3>살펴볼 점</h3><p>${p.note}</p>
 <div class="actions">${p.demo?'<a class="primary" href="'+p.demo+'" target="_blank" rel="noopener">바로 시연하기 '+icon+'</a>':''}
 <a class="secondary" href="https://github.com/chmuho/${p.repo}" target="_blank" rel="noopener">GitHub 코드 ${icon}</a></div></div>`;
 $('dialog').showModal();$('dialog').scrollTop=0;
}
$('.close').onclick=()=>$('dialog').close();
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
