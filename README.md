# 홍익팜 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript로 제작한 반응형 개인 포트폴리오(hongikfarm-portfolio)입니다.

## 1. 실행 방법

1. VS Code에서 프로젝트 폴더를 엽니다.
2. `js/main.js` 파일의 `GITHUB_USERNAME` 값을 본인의 GitHub 아이디(yoga9137)로 변경합니다.
3. VS Code 확장 프로그램 **Live Server**를 설치합니다.
4. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.

## 2. 폴더 구조

```text
a1-1/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
```

## 3. 사용 기술

- HTML5 시맨틱 태그
- CSS3 변수, Flexbox, Grid, 미디어 쿼리
- 순수 JavaScript (DOM, 이벤트, 배열 메서드, Fetch, async/await)
- GitHub REST API

## 4. 구현 기능

- 모바일 햄버거 메뉴
- 다크 모드 및 LocalStorage 저장
- 부드러운 앵커 스크롤
- 스크롤 60px에서 헤더 스타일 변경
- 스크롤 300px에서 맨 위 버튼 표시
- Intersection Observer 애니메이션 (threshold: 0.2)
- GitHub 저장소 조회 및 언어별 필터
- API 로딩 / 에러 / 빈 상태 및 재시도
- 이름, 이메일, 메시지 필수값 및 이메일 형식 검사

## 5. 상태 → 렌더링 흐름

1. 테마 버튼 클릭 → `data-theme` 및 LocalStorage 변경 → CSS 변수에 따라 전체 화면 변경
2. GitHub API 요청 → 로딩/성공/에러 상태 변경 → Projects 영역 갱신
3. 언어 선택 → `selectedLanguage` 변경 → `filter()` 결과를 카드로 렌더링
4. 폼 제출 → 유효성 검사 결과 계산 → 필드별 오류 및 성공 안내 표시

## 6. 기준값

- 헤더 스타일 변경: `scrollY > 60`
- 맨 위 버튼 표시: `scrollY > 300`
- 스크롤 애니메이션: Intersection Observer `threshold: 0.2`
- 반응형 기준: 768px, 1024px

## 7. GitHub Pages 배포

1. GitHub에 새 저장소를 만듭니다. 예: `a1-1`
2. 이 폴더의 파일을 저장소 루트에 업로드하거나 Git으로 push합니다.
3. GitHub 저장소의 **Settings → Pages**로 이동합니다.
4. Build and deployment에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, 폴더는 `/ (root)`로 선택하고 Save를 누릅니다.
6. 배포 완료 후 `https://본인아이디.github.io/a1-1/` 주소로 접속합니다.

## 8. 제출 전 확인

- [x] `GITHUB_USERNAME`을 실제 아이디로 변경(예:yoga9137)
- [x] 자기소개 문구 및 기술 목록 수정
- [x] 프로필 이미지 `images/profile.webp` 삽입 및 의미 있는 `alt` 작성
- [x] GitHub API 성공/실패/빈 상태 확인
- [x] 모바일·태블릿·데스크톱 화면 확인
- [x] 라이트/다크 모드 새로고침 유지 확인
- [x] 폼 필수값 및 이메일 형식 검사 확인
- [x] 데스크톱·모바일·다크 모드 스크린샷 추가

- 데스크톱 스크린샷
![데스크톱 스크린샷](./images/desktop.png)

- 모바일 스크린샷<br>
<img src="./images/mobile.jpg" width="200" height="444"/>
- 다크 모드 스크린샷
![alt text](./images/darkmode.png)

- [ ] GitHub Pages URL을 제출 문서에 기록
![깃허브URL](./images/pageurl.png)

## 9. 보너스 과제

### 가. 프로젝트 필터링 (언어별)
![언어별필터링](./images/langfilter.png)

### 나. 타이핑 효과
![타이핑효과](./images/typing.png)

### 다. 폼 실제 전송
![메일전송](./images/emailsend.png)

![메일수신](./images/emailrecv.png)

## 9. 참고 사항

현재 Contact 폼은 브라우저 내 검증과 성공 안내만 수행합니다. 실제 이메일을 보내려면 Formspree, EmailJS 또는 별도 백엔드가 필요합니다. GitHub API는 비인증 요청 한도(일반적으로 시간당 60회)가 있으므로 반복 새로고침을 피하세요.
