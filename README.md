# SUBIN. · Web Publisher

UI 디자인과 웹 퍼블리싱을 맡은 네 프로젝트를 소개합니다. 메인에서는 폴더를 열거나 터미널에 명령어를 입력해 작업물과 이력서를 볼 수 있습니다.

## 프로젝트

| 프로젝트 | 주요 작업 |
| --- | --- |
| 대구대학교 CMS | 34개 학과에서 사용하는 A타입 메인 스킨 디자인과 퍼블리싱, 기존 공용 CSS를 활용한 서브페이지 작업 |
| 대구공연예술연습공간 | 대관 신청 바로가기와 모바일에서 두 열로 보이는 공간 안내 구성 |
| 대구콘텐츠밸리 | 시설별 사진 수와 화면 크기에 대응하는 Swiper 슬라이드 구현 |
| 동국대학교 발전기금 | 기부 스토리와 캠페인 참여 현황 배치, 참여 수치 애니메이션 적용 |

## 구현

React와 TypeScript로 화면을 구성하고 Vite로 빌드합니다. 스타일은 CSS로 작성했습니다.

- **터미널**에서 아래 명령을 입력하거나 예시를 클릭한 뒤 Enter를 누르면 해당 화면이 열립니다. 정해진 명령만 해석해 로컬 데이터를 조회합니다.
- **Works**는 [프로젝트 데이터](src/projects.json)에서 목록과 상세 화면을 만듭니다. 각 프로젝트의 상세 주소는 `#works/1`처럼 ID로 구분합니다.
- **Resume**은 GitHub 공개 API에서 저장소 수와 최근 업데이트 날짜를 가져옵니다. 조회에 실패해도 프로필 링크는 사용할 수 있습니다.

```sql
SELECT * FROM works;
SELECT * FROM works WHERE id = 1;
SELECT * FROM resume;
```

`HELP`는 현재 쿼리에 맞는 안내를 보여줍니다. Works에서는 `WHERE id = 1;`을 선택한 뒤 번호를 바꿔 프로젝트를 열 수 있고, Resume에서는 Enter를 누르면 이력서로 이동합니다. `CLEAR`는 입력창을 비웁니다. ↑와 ↓로 입력 기록을 탐색할 수 있습니다.

## 로컬 실행

Node.js 22 이상에서 다음 명령을 실행합니다.

```sh
npm ci
npm run dev
```

Windows에서는 [개발서버 시작.bat](tools/개발서버%20시작.bat)을 실행해도 됩니다. 같은 네트워크의 휴대폰에서 확인하려면 [모바일 미리보기.bat](tools/모바일%20미리보기.bat)을 실행하고 표시된 주소를 엽니다.

## 수정과 배포

- [Intro](src/Terminal.tsx) · [Works](src/Works.tsx) · [Resume](src/Resume.tsx) · [공통 컴포넌트](src/common.tsx)
- [공통 스타일](css/common.css) · [메인 스타일](css/main.css) · [상세 스타일](css/content.css)

다른 PC에서 작업을 이어갈 때는 먼저 `git pull --ff-only`로 변경 사항을 받습니다. 의존성이 바뀌었다면 `npm ci`를 다시 실행합니다.

`npm test`는 터미널 명령 해석을 확인합니다. `npm run build`는 타입을 검사하고 [js/app.js](js/app.js)를 갱신합니다. TSX나 프로젝트 데이터를 수정했다면 빌드 후 이 파일도 함께 커밋합니다. GitHub Pages는 `main` 브랜치의 루트에 있는 [index.html](index.html)을 사용합니다.
