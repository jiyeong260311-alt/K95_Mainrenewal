K95 REDESIGN — 소스 업데이트

1. 기존 K95_Simple_Three(1).zip을 압축 해제합니다.
2. 이 ZIP을 별도로 압축 해제하고, 포함된 HTML/CSS/JS 8개 파일을 기존 K95_Simple_Three 폴더에 복사하여 덮어씁니다.
3. 기존 assets 폴더는 그대로 보존합니다. 이미지, 모델, Three.js, 기존 폰트는 원본 ZIP에서 사용합니다.
4. VS Code로 해당 폴더를 열고 index.html을 Live Server로 실행합니다.
   또는 폴더에서 python -m http.server 8000 (Windows: py -m http.server 8000)을 실행한 후 http://localhost:8000/index.html 접속.

인트로는 탭 최초 방문에만 표시되며 Skip 또는 최대 약 2.5초 후 닫힙니다. 진행 표시에는 Three.js가 보고하는 리소스 처리 개수를 사용합니다.
문의 폼은 로컬 시연용으로 입력 검증과 미리보기만 제공하며 실제 전송/저장은 하지 않습니다.
업종 분류와 카드 요약은 원본 프로젝트 설명을 기준으로 작성한 리뉴얼용 분류입니다. 작업 프로세스는 제안입니다.
검수: JS 문법 검사 및 HTML 내부 링크/자산 존재 검사 수행. 실행 환경 정책으로 브라우저 탐색이 차단되어 실제 렌더링/3D/터치 테스트는 미완료입니다.
