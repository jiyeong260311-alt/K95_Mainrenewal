K95 REDESIGN — Interaction Restoration V2

전체 실행용 ZIP입니다. assets 포함. 압축 해제 후 VS Code로 폴더를 열고 index.html을 Live Server로 실행하세요.
또는 폴더에서 Windows: py -m http.server 8000 / macOS: python3 -m http.server 8000 실행 후 http://localhost:8000/index.html 접속.

기존 5개 HTML 및 공통 CSS/JS 구조를 유지했습니다. K95_Mainrenewal의 js/app.js 및 css/style.css의 롤링 문자 방식과 커서/하단 필터 구조를 참조했습니다.
- All Works: 하단 팝업 분류 필터 복원, 기존 업종 필터/검색/초기화/Grid/List 유지.
- 모든 페이지: 원형 커서 및 상단 메뉴 글자 롤링. Contact 이메일에도 적용.
- Intro: 마스크 타이포그래피, 두 번째 줄 강조색, 화면 와이프 전환. 준비 완료 시 최소 2.8초, 최대 4.2초에 종료 시작(전환 약 0.68초), Skip 지원. 탭 최초 방문만 재생.
- 원본 Three.js, 이미지, 폰트 유지. 문의 폼은 실제 전송하지 않는 시연용.
- 터치 및 모션 감소 환경에서 커서/롤링 간소화.
검수: JS 문법 및 HTML 자산 경로 검사. Chromium 탐색은 실행 환경 정책(ERR_BLOCKED_BY_ADMINISTRATOR)으로 차단되어 실제 브라우저 동작은 확인하지 못했습니다.

V3 — Studio / Services integrated
Services navigation opens studio.html#services. services.html is retained as a compatibility redirect, not duplicate content. The accordion, related work and inquiry links, proposed workflow and FAQ were moved from the previous Services page. Studio content covers all main official sections, all 46 listed awards and five team profiles. Additional official copy is summarized. External footer features not implemented locally link to the official source. Source: https://k95.it/en/studio (2026-12-04). No changes to gallery or intro scripts.

V4: Services is an independent page. Six category buttons replace the popup, industry dropdown, search and reset. Project detail includes related works and inquiry CTA, with a scroll-sensitive quick inquiry. Six process stages are illustrative, not verified studio policy. Existing inquiry form is preview-only.

V5: Services uses five open sections and individual illustrative workflows. Contact service options match All Works. No accordion on Services.
