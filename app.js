const projects = [
 {
  title:'ROS 실내 자율주행차',repo:'ros-indoor-rover',art:'rover',color:'#e2ebff',group:[2],
  desc:'목적지를 지정하면 라이다로 실내 지도를 그리며 이동합니다. 가던 길에 상자가 놓이면 주변의 빈 공간을 찾아 돌아갑니다.',
  tags:['ROS','SLAM','C++','Arduino'],
  study:{
   title:'후진할 때도 의도한 방향으로 회전하려면?',
   problem:'좁은 길에서 차가 뒤로 빠질 때는 전진할 때와 반대쪽 바퀴를 더 빠르게 돌려야 같은 방향으로 회전합니다.',
   action:'팀과 함께 ROS의 경로 계획과 모터 제어를 연결했습니다. 아두이노에서는 전진·후진·제자리 회전을 구분해 좌우 바퀴의 속도를 정했습니다.',
   result:'최종 코드에서 후진할 때 좌우 제어가 바뀌는 부분을 확인할 수 있습니다. 영상 16초부터는 상자 사이를 지나는 실차 주행을 담았습니다.',
   proof:['좌우 바퀴 제어 코드','blob/main/arduino/research_final_ros_final/research_final_ros_final.ino#L64-L85']
  },
  screens:[
   ['drive','주행 영상','주행 중에 나타난 장애물을 피합니다','차 앞에 상자를 놓으면 차가 방향을 바꿔 돌아갑니다. 두 번째 실험에서는 앞쪽 두 상자 사이를 통과한 뒤 세 번째 상자 옆으로 방향을 전환합니다.','주행 실험'],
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
  desc:'국내장과 미국장에서 종목을 찾고, 조건을 통과한 주문을 모의 체결합니다. 거래를 다시 열면 그때 어떤 정보를 볼 수 있었고 왜 사고팔았는지 확인할 수 있습니다.',
  tags:['JavaScript','Node.js','SQLite','SSE','Canvas'],
  study:{
   title:'매수할 때는 아직 없던 뉴스가 기록에 섞인다면?',
   problem:'뉴스 조회를 기다리면 다음 체결을 놓칠 수 있습니다. 반대로 뒤늦게 도착한 기사까지 매수 근거에 넣으면 당시의 판단을 재현할 수 없습니다.',
   action:'돌파를 관측한 시점에 뉴스를 요청하고, 매수 시점까지 도착한 기사만 판단 기록에 연결했습니다. 발행 시각과 최초 수신 시각을 구분하고 SQLite 저장은 별도 워커에서 처리합니다.',
   result:'코발트모터 사례에서는 뉴스 응답을 기다리지 않고 14주를 모의 매수합니다. 나중에 기사가 도착해도 매수 당시의 기록은 수신 대기로 남습니다.',
   proof:['재생·잔액 검증 코드','blob/main/test/replay.test.js']
  },
  screens:[
   ['paper-preview','대시보드','한 종목의 판단을 시장과 계좌 안에서 봅니다','왼쪽은 거래대금 순위, 가운데는 선택한 종목의 1분봉, 오른쪽은 진입 조건입니다. 루멘칩은 매수 후 올랐지만 지금은 추격 매수 상한을 넘었습니다.','국내장 · 11월 20일 10시 14분 · 합성 시세'],
   ['paper-market','시장 탐색','여러 종목을 같은 시각에 비교합니다','거래대금과 거래량, 5분 상대강도 순으로 가상 종목 24개를 정렬합니다. 종목을 선택하면 같은 시각의 차트와 조건표로 이동합니다.','국내장 · 거래대금 상위 16종목 감시'],
   ['paper-buy','매수 판단','돌파와 매수 체결을 구분했습니다','루멘칩이 28,650원을 넘어선 뒤 다음 분에도 가격 범위와 수량 조건을 만족해 8주가 체결됐습니다. B는 매수 체결 위치입니다.','국내장 · 루멘칩 · 09시 50분'],
   ['paper-account','모의 계좌','보유 중인 손익과 이미 확정된 손익을 나눕니다','보유 중인 세 종목을 지금 팔 경우의 손익과 앞서 청산한 두 건의 실현손익을 구분했습니다. 매수·매도 비용을 반영해 현금과 추정 순자산이 어떻게 달라지는지도 확인합니다.','국내장 · 10시 14분 · 초기 자금 100만 원'],
   ['paper-exit','매도 판단','왜 팔았는지 차트에서 다시 확인합니다','코발트모터는 직전 분봉이 돌파선 아래에서 끝나 다음 분에 14주를 매도했습니다. S가 매도 위치입니다. 늦게 들어온 뉴스는 당시 매수 근거에서 빠져 있습니다.','국내장 · 코발트모터 · 10시 16분'],
   ['paper-us','미국장','시장이 바뀌면 판단 기준과 거래 시간도 바뀝니다','다른 종목보다 얼마나 강한지, 거래량과 추세가 함께 움직이는지 직전 완성 봉에서 계산합니다. 신호가 확정된 이후의 체결만 매수가로 사용합니다.','미국장 · 현지 시각 · 달러 기준'],
   ['paper-journal','거래 복기','하루의 손익에서 개별 매매로 돌아갑니다','11월과 12월을 나눠 흑자와 적자, 거래 수와 승률을 살펴봅니다. 날짜를 고른 뒤 종목을 누르면 매도 시점까지의 차트를 다시 볼 수 있습니다.','6개 합성 거래일 · 거래 비용 차감'],
   ['paper-compare','전략 검증','조건 하나가 달라지면 결과가 어떻게 바뀔까요?','국내장에서는 가격 손절폭을, 미국장에서는 최소 진입 점수를 바꿉니다. 같은 시세에서 매수와 청산을 다시 계산해 거래 수, 승률, 순손익 변화를 비교합니다.','기본 규칙과 변경 규칙 · 각 날짜 독립 실행'],
   ['paper-dashboard','초기 버전','관심 종목을 직접 비교하는 도구에서 출발했습니다','처음에는 투자금을 입력해 종목별 위험도와 거래량, 예상 세후 손익을 비교했습니다. 여러 종목을 동시에 관찰하기 위해 자동 탐색과 모의매매로 확장했습니다.','개인 투자 분석 도우미 · 예시 가격'],
   ['paper-watch','관심 종목','처음 관심을 가진 가격과 지금 가격을 비교합니다','분석한 종목을 관심 목록에 저장하면 저장 당시 가격과 이후 변화를 함께 볼 수 있습니다. 브라우저에 최대 30개까지 보관합니다.','개인 투자 분석 도우미 · 예시 데이터'],
   ['paper-plan','매수 기록','매수 이유와 매도 기준을 함께 남깁니다','처음 세운 기준을 나중에 다시 읽어볼 수 있도록 종목별로 매수 이유와 매도 기준을 저장합니다. 같은 브라우저에서 다시 열어 확인할 수 있습니다.','개인 투자 분석 도우미 · 예시 기록']
  ],
  note:'공개 시연에서는 가상 종목과 합성 시세로 매매 규칙을 실행합니다. 실제 주문이나 투자 실적은 포함하지 않습니다.',
  demo:'https://chmuho.github.io/stock-strategy-lab/'
 },
 {
  title:'얼굴 인식 스마트 도어락',repo:'rasberry',art:'door',color:'#d5f6e9',group:[2,1],
  desc:'등록된 얼굴을 인식하면 문이 열립니다. 관리자는 웹에서 문을 열거나 잠그고, 얼굴 인식과 원격 제어 기록을 구분해 볼 수 있습니다.',
  tags:['Python','Raspberry Pi','Flask','SQLite'],
  study:{
   title:'마스크를 쓴 얼굴은 어떻게 비교할까?',
   problem:'마스크가 코와 입을 가리면 일반 등록 사진과 같은 범위의 얼굴 정보를 비교하기 어렵습니다.',
   action:'일반 사진과 마스크 사진을 따로 등록합니다. 마스크를 감지하면 눈 주변을 포함한 얼굴 윗부분에서 특징을 추출해 마스크 등록 정보와 비교합니다.',
   result:'관리자는 빠진 사진만 다시 등록할 수 있습니다. 사진을 이용한 위장 시도도 별도로 검사하고, 인증에 실패하면 원인을 출입 기록에 남깁니다.',
   proof:['마스크 인식 코드','blob/main/final_doorlock.py#L487-L514']
  },
  screens:[
   ['door','잠금 제어','잠금 상태를 확인하고 원격으로 제어합니다','라즈베리파이에서 실행되는 Flask 서버가 웹의 열림·잠금 요청을 받아 서보 모터를 제어합니다. 마지막 작동 시각과 잠금 상태도 화면에서 확인할 수 있습니다.'],
   ['lock-motion','작동 영상','모형 문에서 잠금장치가 움직이는 모습입니다','프로젝트 제작 당시 촬영한 영상입니다. 문 안쪽에 달린 장치가 움직일 때 잠금쇠의 위치가 어떻게 달라지는지 확인할 수 있습니다.','실물 모형 · 무음'],
   ['register','신규 등록','카메라 앞에서 얼굴을 등록합니다','관리자가 ID와 이름을 입력하고 등록 버튼을 누르면 3초 뒤 카메라가 촬영합니다. 등록한 사진은 사용자 관리에서 확인하고 다시 찍을 수 있습니다.'],
   ['enrolled','등록 사진','일반 사진과 마스크 사진을 따로 관리합니다','사용자 목록에서 큰 사진을 누르면 일반 등록 사진이, 작은 사진을 누르면 마스크 착용 사진이 열립니다. 여기서는 데모 A의 두 확인 화면을 나란히 배치했습니다.','AI로 만든 가상 인물 · 등록 화면 예시'],
   ['users','사용자 관리','등록한 얼굴과 최근 출입을 확인합니다','등록 사진 수와 마스크 사진 유무, 최근 출입 시각을 사용자별로 모았습니다. 빠진 사진만 추가하거나 기존 사진을 다시 찍을 수 있습니다.','AI로 만든 가상 인물 · 예시 출입 기록'],
   ['log','출입 기록','얼굴 인식과 원격 열림을 구분합니다','출입 시각과 사용자, 문이 열린 방식을 SQLite에 기록합니다. 같은 날의 기록에서도 자동 인식으로 통과했는지 관리자가 원격으로 열었는지 구분할 수 있습니다.'],
   ['stats','출입 통계','출입 횟수와 침입 시도를 나눠 봅니다','SQLite의 기록을 사용자와 시간대별로 집계합니다. 최근 12시간 동안 침입 시도가 몰린 시간대를 그래프로 확인할 수 있습니다.']
  ],
  note:'공개 화면에는 가상 사용자와 예시 기록을 사용했습니다. 등록 사진은 AI로 만든 가상 인물입니다.'
 },
 {
  title:'스테이크 주문 관리',repo:'steak-order-desk',art:'desk',color:'#d6efea',group:[3,4],
  desc:'달력에서 날짜를 골라 스테이크를 미리 주문합니다. 예약 당시 가격을 보관하고, 주문을 완료한 날의 매출에 한 번만 반영합니다.',
  tags:['C#','WinForms','SQLite'],
  study:{
   title:'같은 날 안심 두 개를 두 팀이 주문하면?',
   problem:'처음에는 날짜와 메뉴 번호, 수량을 이어 붙여 주문번호를 만들었습니다. 두 팀의 주문이 같으면 번호가 겹쳐 변경할 주문을 구분하기 어려웠습니다.',
   action:'SQLite가 예약마다 고유 번호를 발급하도록 바꿨습니다. 주문을 완료할 때는 매출 등록과 대기 목록 삭제를 하나의 트랜잭션으로 묶었습니다.',
   result:'동일한 예약을 두 건 등록한 뒤 하나는 취소하고 다른 하나는 수량을 변경해 완료했습니다. 메뉴 가격이 바뀌어도 예약한 단가가 유지되고, 다시 완료를 시도해도 매출은 한 번만 기록됐습니다.',
   proof:['예약 처리 코드','blob/main/Store.cs']
  },
  screens:[
   ['desk-reservation','예약 주문','예약한 날짜와 금액을 한눈에 확인합니다.','달력에서 날짜를 고르고 굽기와 수량을 선택합니다. 아래 대기 목록에서 예약을 선택하면 내용을 변경하거나 취소할 수 있습니다.','5월 23일 안심 스테이크 2개 · 78,000원은 완료 전까지 매출에서 제외됩니다.'],
   ['desk-original','초기 메뉴판','처음 만든 메뉴판에도 달력이 있었습니다.','대학 과제에서 메뉴를 고르고 수량을 조절한 뒤 총금액을 누르면 오른쪽에 주문서가 만들어졌습니다. 앞 화면과 같은 날짜, 같은 메뉴를 입력했습니다.','당시 화면 배치와 계산 코드에 예시 데이터를 넣어 재현했습니다.'],
   ['desk-menu','메뉴 관리','메뉴판에서 이름과 가격을 바로 수정합니다.','왼쪽 목록에서 메뉴를 고르면 오른쪽에 이름과 가격이 채워집니다. 같은 이름을 두 번 등록하면 저장을 막습니다.'],
   ['desk-orders','주문 내역','수량을 바꾸면 주문 금액도 달라집니다.','메뉴와 굽기, 수량을 고르면 합계가 표시됩니다. 기존 주문을 선택하면 수량이나 굽기를 고칠 수 있습니다.','예시 주문 10번은 살치살 스테이크 2개로 총 84,000원입니다.'],
   ['desk-sides','사이드메뉴','사이드메뉴는 원래 주문에 더합니다','완료한 주문을 고르고 식전 메뉴와 음료의 수량을 바꾸면 메인 메뉴와 추가 금액이 따로 표시됩니다. 수량을 0으로 저장하면 해당 항목이 빠집니다.','메인 35,000원 + 추가 16,500원 = 51,500원'],
   ['desk-sales','매출 분석','주문 건수와 판매 수량을 구분합니다.','시작일과 종료일을 선택하면 전체 매출과 주문당 평균을 계산합니다. 메뉴별 표에서는 어떤 메뉴가 얼마나 팔렸는지 비교할 수 있습니다.','예시 주문 12건 · 16개 판매 · 총 660,000원'],
   ['desk-year','연간 매출','한 해의 주문을 월별로 비교합니다','연도를 선택하면 각 달의 매출과 주문 건수를 집계합니다. 주문이 없는 달도 표시해 영업 실적을 열두 달 단위로 살펴볼 수 있습니다.','추가 주문과 사이드메뉴를 반영한 별도 예시']
  ],
  note:'대학 과제를 공개용으로 다시 구현했습니다. 예시 매장의 주문을 사용하며 결제 기능은 포함하지 않습니다.'
 },
 {
  title:'MUHO-LOL',repo:'lol-analyzer',art:'lol',color:'#dce1fc',group:[1,3],
  desc:'소환사를 검색하면 최근 10경기를 챔피언과 포지션별로 정리합니다. 첫 검색 결과를 그대로 두고 다른 소환사의 전적과 비교할 수 있습니다.',
  tags:['JavaScript','Express','Node.js'],
  study:{
   title:'같은 경기의 반복 조회를 어떻게 줄일까?',
   problem:'소환사 한 명을 검색해도 계정, 랭크, 최근 경기 목록과 각 경기의 상세 정보를 따로 요청해야 합니다.',
   action:'Express 서버에서 요청 주소별로 응답을 저장했습니다. 계정 정보는 5분, 이미 끝난 경기의 상세 정보는 30분 동안 재사용합니다.',
   result:'유효 시간 안에 같은 경기를 조회하면 API를 다시 호출하지 않습니다. 한 경기의 조회가 실패해도 서버는 나머지 경기 데이터를 반환합니다.',
   proof:['경기 조회 코드','blob/main/server.js#L1005-L1035']
  },
  screens:[
   ['lol','검색 홈','소환사 이름과 태그로 검색합니다','이름과 태그를 입력하면 해당 소환사의 전적을 불러옵니다. 자주 찾는 소환사는 즐겨찾기에 저장해 다음에 바로 열 수 있습니다.','화면 예시 · 가상 소환사 무호 데모#TEST'],
   ['profile','검색 결과','두 가지 랭크를 한눈에 확인합니다','무호 데모는 현재 3연승 중입니다. 프로필 아래에서 솔로 랭크와 자유 랭크의 등급, 승패, 리그 포인트를 나란히 확인할 수 있습니다.'],
   ['recent','최근 10경기','최근 6승 중 3승은 아리로 거뒀습니다','최근 10경기를 챔피언별로 나누면 가장 자주 선택한 아리의 전적은 3승 1패입니다. 오른쪽에서는 포지션별 경기 수와 승률도 비교할 수 있습니다.'],
   ['compare','소환사 비교','다른 소환사의 전적을 옆에 불러옵니다','비교할 소환사로 Guest#TEST를 추가하면 두 사람의 랭크와 최근 승률, 평균 KDA가 한 화면에 나옵니다. 두 검색 결과를 번갈아 열 필요가 없습니다.']
  ],
  note:'공개 화면은 가상 소환사의 예시입니다. 게임 관련 이미지와 명칭은 Riot Games에 귀속됩니다.'
 },
 {
  title:'TCP 파일 전송 실험',repo:'winsock-transfer-lab',art:'transfer',color:'#dbe5f4',group:[4],
  desc:'세 클라이언트가 보낸 파일을 각각 저장하고 원본과 대조합니다. 전송 도중 연결이 끊겼을 때 남은 파일까지 점검합니다.',
  tags:['C','Winsock 2','Python'],
  study:{
   title:'여러 파일이 동시에 도착해도 섞이지 않게 하려면?',
   problem:'초기 과제에서는 서로 다른 연결이 하나의 출력 파일에 데이터를 썼습니다. 전송 내용이 섞이면 어느 파일이 온전히 도착했는지 알 수 없었습니다.',
   action:'연결마다 수신 작업과 임시 파일을 분리했습니다. 처음 전달받은 크기만큼 모두 저장한 뒤에만 최종 파일로 바꾸고 수신 크기를 응답합니다.',
   result:'총 1,055,940바이트를 전송해 세 파일 모두 원본과 일치했습니다. 중단·용량 초과·이름 충돌을 재현해 임시 파일이 남지 않는 것도 확인했습니다.',
   proof:['자동 검증 코드','blob/main/verify.py']
  },
  screens:[
   ['net-transfer','전송 요약','보낸 파일과 도착한 파일을 직접 대조합니다.','빈 파일부터 약 1MB까지 크기가 다른 세 파일을 동시에 보냅니다. Python으로 수신 파일을 다시 읽어 원본과 바이트 단위로 비교합니다.'],
   ['net-receipts','수신 로그','연결마다 전송이 끝났는지 확인합니다.','수신 측이 기록한 파일 크기와 송신 측에 돌려준 확인 응답을 함께 표시합니다. 크기가 0인 파일도 정상적으로 전송되는지 확인했습니다.'],
   ['net-failures','예외 처리','전송이 끊긴 파일은 완료 목록에 올리지 않습니다.','4,096바이트를 보내겠다고 알리고 3바이트만 보낸 뒤 연결을 끊었습니다. 용량이 한도를 넘거나 같은 이름의 파일이 있는 경우도 따로 시험했습니다.']
  ],
  note:'대학 네트워크 과제의 공개 개정판입니다. 같은 PC에서 실행한 TCP 송수신 테스트 결과를 HTML로 출력했습니다.'
 },
 {
  title:'학기 노트',repo:'semester-planner',art:'semester',color:'#dbe9ff',group:[4],
  desc:'학기별로 수강 과목을 관리하고 전체 평점과 전공 평점을 따로 계산합니다. 과제와 발표 일정도 날짜순으로 확인할 수 있습니다.',
  tags:['Java','Android','SQLite'],
  study:{
   title:'이수 학점이 다른 과목의 평점은 어떻게 계산할까?',
   problem:'모든 과목의 점수를 더해 과목 수로 나누면 2학점 과목과 3학점 과목의 영향이 같아집니다. 학기별로 화면도 따로 관리해야 했습니다.',
   action:'학기 정보를 과목과 함께 저장해 같은 화면을 재사용했습니다. 각 과목의 평점에 학점을 곱한 뒤 합계를 총 이수 학점으로 나눴습니다.',
   result:'예시 과목 세 개로 전체와 전공 평점을 따로 검산하고, 학기를 바꾸거나 한 과목을 수정·삭제해도 다른 학기 기록과 섞이지 않도록 구성했습니다.',
   proof:['평점 계산과 저장 코드','blob/main/app/src/main/java/dev/muho/semester/DBHelper.java']
  },
  screens:[
   ['sem-term','성적표','전체 평점과 전공 평점을 나란히 봅니다.','과목별 이수 학점을 반영해 평균을 계산합니다. 전공 평점에는 전공으로 표시한 과목만 포함합니다.','화면의 과목과 점수는 계산 검증용 예시입니다.'],
   ['sem-edit','과목 편집','전공 여부와 학점을 한곳에서 수정합니다.','과목을 선택해 전공 여부, 이수 학점, 평점을 고칩니다. 같은 학기에 같은 과목을 중복으로 넣거나 4.5점을 초과하면 저장하지 않습니다.'],
   ['sem-second','학기 전환','두 학기의 성적을 구분합니다.','2학기로 전환하면 해당 학기의 과목만 불러옵니다. 이 예시에서 전공 두 과목은 각 3학점으로 전공 평점은 4.25입니다.'],
   ['sem-planner','일정 관리','같은 날의 일정도 각각 남깁니다.','날짜를 선택해 일정을 추가하면 날짜순으로 정렬됩니다. 팀 발표와 앱 시연 준비가 같은 날이어도 한쪽이 덮어써지지 않습니다.'],
   ['sem-jobs','취업 정보','채용 사이트는 휴대폰 브라우저에서 엽니다.','고용24, 사람인, 잡코리아 중 선택한 사이트를 외부 브라우저로 연결합니다. 링크를 열 앱이 없을 때는 안내 문구를 표시합니다.']
  ],
  note:'대학 Android 과제의 공개 개정판입니다. Android 14 에뮬레이터에서 예시 과목과 일정으로 실행한 화면입니다.'
 },
 {
  title:'Draw AI Studio',repo:'Draw-Ai-studio',art:'studio',color:'#eee4ff',group:[2,1],
  desc:'사진과 포즈, 스타일 강도를 조합해 이미지 생성 지시문을 만드는 도구입니다. 모델을 실행하기 전에 입력값이 어떻게 반영되는지 확인할 수 있습니다.',
  tags:['Node.js','ComfyUI','SDXL'],
  study:{
   title:'원본의 특징과 피규어 질감을 함께 살릴 수 있을까?',
   problem:'원본을 강하게 반영하면 사진의 구도가 그대로 남고, 변환을 강하게 적용하면 얼굴과 옷의 특징이 달라졌습니다.',
   action:'SDXL에 피규어 스타일을 적용해 실험했습니다. 원본 유지 강도와 원하는 질감을 따로 설정하고 생성 전에 지시문을 확인하도록 했습니다.',
   result:'생성 전 설정을 비교할 수 있게 됐습니다. 기본 모델 구성에서는 얼굴 특징과 피규어 질감을 동시에 유지하기 어려웠습니다.',
   proof:['실험 조건과 한계','blob/main/README.md#한계점']
  },
  screens:[
   ['studio','작업 화면','참고 이미지와 변환 모드를 선택합니다','왼쪽에 컴퓨터 픽셀 아트를 올리고 피규어 모드를 선택했습니다. 지금은 모델을 연결하기 전이라 오른쪽 아래에서 생성 지시문을 먼저 확인할 수 있습니다.'],
   ['settings','변환 설정','이미지 스타일과 유지할 요소를 정합니다','피규어 제품샷 스타일을 선택했습니다. 추가 요청란에 웃는 표정과 화분을 적어 변환 후에도 남기고 싶은 요소를 지정했습니다.'],
   ['prompt','지시문 확인','선택한 설정이 한 문단으로 정리됩니다','피규어의 재질과 조명, 원본에서 유지할 특징이 영문 지시문에 어떻게 반영됐는지 확인하고 복사할 수 있습니다.'],
   ['studio-figure','변환 예시','픽셀로 그린 컴퓨터를 입체 모형으로 표현했습니다','작업 화면의 픽셀 아트와 앱이 만든 지시문을 ChatGPT 이미지 생성에 전달했습니다. 웃는 표정과 화분을 유지하면서 재질과 조명이 어떻게 달라졌는지 비교해 보세요.','외부 생성 예시 · 로컬 ComfyUI 품질 검증은 별도']
  ],
  note:'공개 예시에는 직접 그린 픽셀 아트를 사용했습니다. 화면은 모델 실행 전의 설정과 지시문까지 보여줍니다.'
 }
];
const $ = s=>document.querySelector(s);
const icon='<svg class="sm"><use href="#out"/></svg>';
const details=$('dialog'),zoom=$('#zoom');
const evidence={
 desk:['Windows · 매장 관리','예약 화면 보기','검증 코드','steak-order-desk/blob/main/Program.cs'],
 transfer:['네트워크 · 동시 처리','실험 결과 보기','송수신 코드','winsock-transfer-lab/blob/main/transfer.c'],
 semester:['Android · 학사 관리','앱 화면 보기','앱 테스트','semester-planner/blob/main/app/src/androidTest/java/dev/muho/semester/PlannerTest.java'],
 rover:['자율주행 · 팀 프로젝트','주행 실험','제작 가이드','ros-indoor-rover/blob/main/docs/BUILD.md'],
 trade:['자동 모의매매 · 거래 복기','모의매매 시연','테스트 47건','stock-strategy-lab/tree/main/test'],
 door:['IoT · 웹 서비스','관리 화면 보기','제어 코드','rasberry/blob/main/final_doorlock.py'],
 lol:['API 연동 · 데이터 분석','검색 과정 보기','캐시 구현','lol-analyzer/blob/main/server.js#L19-L69'],
 studio:['이미지 생성 도구 · 프로토타입','작업 과정 보기','실험 기록','Draw-Ai-studio#한계점']
};
function source(id){
 if(id==='lock-motion')return 'assets/lock-motion.jpg';
 if(id==='flow')return 'assets/flow.svg';
 if(/^(desk|net|sem|paper|studio)-/.test(id))return 'assets/'+id+'.png';
 return 'assets/'+id+(['rover','path','sensors','motors','drive'].includes(id)?'.jpg':'.webp');
}
const shot=([id,label])=>{
 const alt={users:'가상 사용자 두 명의 얼굴 사진과 등록 상태',enrolled:'데모 A의 일반 등록 사진과 마스크 착용 사진을 나란히 보여주는 예시'};
 const version=id.startsWith('desk-')?'?v=18':id==='drive'?'?v=9':['users','register','enrolled'].includes(id)?'?v=18':'';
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
 const ids={trade:['paper-preview'],door:['door','users'],lol:['profile','recent'],studio:['studio'],rover:['drive'],desk:['desk-reservation'],transfer:['net-transfer'],semester:['sem-term','sem-planner']};
 const photos=ids[p.art].map(id=>shot(p.screens.find(s=>s[0]===id))).join('');
 const reel=p.art==='rover'?'<video class="reel" muted loop playsinline aria-hidden="true" preload="none" src="assets/rover-preview.mp4?v=11"></video><span class="reel-tag">주행 실험</span><button class="preview-toggle" aria-label="주행 미리보기 재생">▶</button>':'';
 return `<div class="preview ${p.art}" style="--tone:${p.color}">${photos}${reel}</div>`;
}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';}
function render(filter=0){
 const list=projects.filter(p=>!filter||p.group.includes(filter));
 $('#count').textContent=String(list.length).padStart(2,'0');
 stopPreview();stopPreview=()=>{};
 $('#cards').replaceChildren();
 for(const p of list){
   if(!filter&&p.art==='transfer'){
     const heading=document.createElement('h3');
     heading.className='collection-title';
     heading.textContent='추가 프로젝트';
     $('#cards').append(heading);
   }
   const el=document.createElement('article');
   el.className='card '+p.art;
   const [focus,action,proof,path]=evidence[p.art];
   el.innerHTML=cover(p)+`<div class="body"><strong class="highlight">${focus}</strong><h3><button aria-haspopup="dialog">${p.title}<span aria-hidden="true">↗</span></button></h3><p>${p.desc}</p>${tags(p)}
   <div class="proof"><a href="${p.demo||'#'+p.art}" ${p.demo?'target="_blank" rel="noopener"':''}>${action} ${icon}</a><a class="design-link" href="#${p.art}/design" aria-label="${p.title} 기술 설계">기술 설계</a><a href="https://github.com/chmuho/${path}" target="_blank" rel="noopener">${proof} ${icon}</a></div></div>`;
   el.querySelector('h3 button').onclick=()=>{location.hash=p.art};
   $('#cards').append(el);
   if(p.art==='rover')attachPreview(el);
 }
}
function show(p,designMode=false){
 const same=details.open && details.dataset.project===p.art;
 if(!same){details.dataset.screen='0';details.dataset.example='0'}
 details.querySelector('video')?.pause();
 details.onkeydown=null;
 details.dataset.project=p.art;
 const repo='https://github.com/chmuho/'+p.repo;
 const study=p.study;
 const tabs=p.screens.map(s=>`<button aria-controls="panel">${s[1]}</button>`).join('');
 const link=(url,label,kind='secondary')=>`<a class="${kind}" href="${url}" target="_blank" rel="noopener">${label} ${icon}</a>`;
 $('#detail').innerHTML=`<div class="body">
  <div class="project-head"><h2 id="heading">${p.title}</h2>
   <div class="actions">
    ${p.art==='rover'?link(repo+'/blob/main/docs/BUILD.md','제작 가이드','primary'):''}
    ${p.demo?link(p.demo,'시연하기','primary'):''}
    <a class="view-toggle secondary" href="#${p.art}${designMode?'':'/design'}">${designMode?'← 기능 화면':'기술 설계'}</a>
    <button class="jump-case secondary" aria-controls="case-title">개발 과정 ↓</button>
    ${link(repo,'GitHub')}
   </div>
  </div>
  ${designMode?'<section class="engineering" aria-labelledby="design-question"></section>':`
  <div class="switch" role="group" aria-label="기능 선택">${tabs}</div>
  <div id="panel" aria-live="polite"></div>
  <div class="more">
   ${tags(p)}
   <div class="pager"><button aria-label="이전 화면">←</button><output></output><button aria-label="다음 화면"><span></span> →</button></div>
  </div>`}
  <section class="case-study" aria-labelledby="case-title">
   <div class="case-header"><h3 id="case-title" tabindex="-1">${study.title}</h3>
    ${link(repo+'/'+study.proof[1],study.proof[0],'code-link')}</div>
   <dl>
    <div><dt>문제</dt><dd>${study.problem}</dd></div>
    <div><dt>해결 과정</dt><dd>${study.action}</dd></div>
    <div><dt>결과</dt><dd>${study.result}</dd></div>
   </dl>
   <small>${p.note} ${p.demo?link('https://github.com/chmuho/stock-analysis-app','초기 코드','code-link'):''}</small>
  </section>
 </div>`;
 const buttons=[...details.querySelectorAll('.switch button')];
 $('.view-toggle').onclick=e=>{
   if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   history.replaceState(null,'',e.currentTarget.href);
   route();
 };
 $('.jump-case').onclick=()=>{
   $('#case-title').focus({preventScroll:true});
   $('.case-study').scrollIntoView({block:'start',behavior:'instant'});
 };
 function openView(){
   if(!details.open)details.showModal();
   details.scrollTop=0;
   if(same) $('.view-toggle').focus({preventScroll:true});
 }
 if(designMode){
   renderDesign($('.engineering'),projectDesigns[p.art],repo,link,details);
   openView();
   return;
 }
 const panel=$('#panel');
 let index=0;
 function select(i){
   index=(i+buttons.length)%buttons.length;
   details.dataset.screen=String(index);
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
   const media=id==='lock-motion'?'<video controls playsinline muted preload="metadata" poster="assets/lock-motion.jpg" aria-label="모형 문 잠금장치 작동 영상" src="assets/lock-motion.mp4"></video>':
     id==='drive'?`<video controls playsinline muted preload="metadata" poster="${source(id)}?v=9" aria-label="실내에서 상자를 피하고 통과하는 차량, 소리 없음" src="assets/drive.mp4?v=11"></video>`:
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
 select(Number(details.dataset.screen));
 openView();
}
function projectAtHash(){
 return projects.find(p=>location.hash==='#'+p.art || location.hash==='#'+p.art+'/design');
}
function route(){
 const p=projectAtHash();
 if(p)show(p,location.hash.endsWith('/design'));
 else if(details.open)details.close();
}
details.onclose=()=>{
 if(details.open)return;
 details.querySelector('video')?.pause();$('#detail').replaceChildren();details.onkeydown=null;
 const current=projectAtHash();
 if(current&&current.art===details.dataset.project){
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
