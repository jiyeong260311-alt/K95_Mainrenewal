K95 V6 intro-only patch

기존 V6 폴더에 index.html, intro.js, intro.css 세 파일만 복사/덮어쓰기 하세요.
style.css, script.js, assets 및 나머지 페이지는 기존 그대로 사용합니다.
Live Server에서 index.html을 실행합니다. 같은 탭에서 이미 인트로를 본 경우 새 탭에서 실행하거나 개발자 도구 콘솔에서 sessionStorage.removeItem('k95-intro-seen'); location.reload(); 를 실행하세요.
약 5초(퇴장 포함) 연출, Skip/ESC 지원, 모션 감소 설정에서는 생략. 진행률은 실제 갤러리 이벤트만 사용하며 완료되지 않더라도 인트로는 종료합니다.
브라우저 렌더링 검증은 수행하지 않았습니다.
