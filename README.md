# 최무호 · 개발자 포트폴리오

[포트폴리오 열기](https://chmuho.github.io/)

공개 프로젝트의 개발 배경과 구현 방식을 소개합니다. HTML, CSS, JavaScript로 만들었으며 GitHub Pages에서 제공합니다.

- `index.html`에서 소개, 사용 기술, 자격증·면허, 교육 및 수상 기록을 편집합니다.
- `app.js`의 `projects` 배열에서 프로젝트 정보와 링크를 관리합니다. 프로젝트별 `study`에 문제, 해결 과정, 결과와 근거 링크를 기록합니다.
- `design.js`에는 프로젝트별 처리 단계와 상황별 예시, 검증 범위, 관련 코드 링크가 있습니다.
- `assets`에는 직접 그린 픽셀 아트, 공유용 이미지, 프로젝트 화면 캡처와 차량 실험 자료를 담았습니다.

주식 프로젝트는 [개인 투자 분석 도우미](https://github.com/chmuho/stock-analysis-app)에서 [주식 매매전략](https://github.com/chmuho/stock-strategy-lab)으로 발전한 과정을 함께 보여줍니다. 종목 수치와 출입 기록에는 예시 데이터를 사용했습니다. Draw AI Studio는 지시문 미리보기와 외부 생성 예시, MUHO-LOL은 기본 예시 화면입니다.

프로젝트 카드에서 구현 내용과 사용 기술을 확인하고 시연 또는 코드를 열 수 있습니다. 차량 영상 미리보기는 음소거로 재생하며 동작 줄이기를 설정하면 직접 재생할 수 있습니다.

**기술 설계**에서는 상황을 바꿔 같은 시스템이 어떤 판단을 내리는지 비교합니다. [주식 매매전략](https://chmuho.github.io/#trade/design)에서는 뉴스가 늦게 도착한 경우를, [스마트 도어락](https://chmuho.github.io/#door/design)에서는 카메라를 쓸 수 없는 경우와 미등록 얼굴을 구분하는 과정을 살펴볼 수 있습니다. 공개 페이지는 코드와 테스트를 바탕으로 정리한 예시를 표시하며 장치나 외부 API를 호출하지 않습니다.

프로젝트를 열고 기능 이름 또는 좌우 방향키로 장면을 바꿉니다. 사진을 누르면 확대됩니다. 상단의 **개발 과정**을 누르면 구현 중 마주한 문제와 해결 과정, 관련 코드나 실험 기록으로 이동합니다.

별도의 빌드 없이 브라우저에서 `index.html`을 열어 확인할 수 있습니다.

## 프로젝트별 바로가기

- [ROS 실내 자율주행차](https://chmuho.github.io/#rover) · 주행 영상, 차체, 센서, 지도 작성, 경로 계획과 모터 제어 · [제작 가이드](https://github.com/chmuho/ros-indoor-rover/blob/main/docs/BUILD.md)
- [주식 분석과 자동 모의매매](https://chmuho.github.io/#trade) · 국내·미국 시장 탐색, 진입·청산 판단, 모의 계좌, 일별 복기, 전략 비교, 초기 버전의 관심 종목과 매수 기록 · [시연](https://chmuho.github.io/stock-strategy-lab/)
- [얼굴 인식 스마트 도어락](https://chmuho.github.io/#door) · 잠금 제어, 모형 작동 영상, 사용자 등록, 일반·마스크 사진 확인과 출입 기록 관리
- [MUHO-LOL](https://chmuho.github.io/#lol) · 검색 홈, 검색 결과, 최근 10경기와 소환사 비교
- [스테이크 주문 관리](https://chmuho.github.io/#desk) · 예약 주문, 초기 메뉴판, 메뉴 편집, 주문 내역, 사이드메뉴와 기간별·연간 매출 집계
- [TCP 파일 전송 실험](https://chmuho.github.io/#transfer) · 동시 전송, 수신 기록과 예외 처리
- [학기 노트](https://chmuho.github.io/#semester) · 학점 가중평균, 과목 편집, 학기 전환과 일정
- [Draw AI Studio](https://chmuho.github.io/#studio) · 변환 설정, 생성 지시문과 ChatGPT 이미지 생성 예시

주식과 도어락의 화면에는 가상 데이터 또는 별도의 예시를 사용했습니다. 도어락 시연 사진은 AI로 만든 가상 인물입니다. 프로필은 본인 사진을 바탕으로 머리와 복장을 AI로 다듬었습니다. MUHO-LOL은 비공식 프로젝트로 Riot Games의 보증이나 후원을 받지 않았습니다.
