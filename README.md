# Subin Portfolio

완성본은 index.html을 직접 열어 확인합니다. 정적 호스팅에는 index.html, css/, images/, js/app.js만 필요합니다.

## 집과 회사에서 이어서 작업하기

처음에는 GitHub에 로그인하고 저장소의 Code 메뉴에서 HTTPS 주소를 복사합니다. VS Code의 Git 복제에 붙여 넣고 내려받은 폴더를 엽니다.

Node.js 22 이상과 Git을 설치합니다. Windows에서는 `개발서버 시작.bat`을 더블클릭하면 처음에 필요한 패키지를 설치하고 브라우저가 열립니다. 다른 환경에서는 처음에 `npm ci`를 실행한 뒤 `npm run dev`로 시작합니다.

작업을 시작할 때는 `git pull --ff-only`로 최신 변경을 받습니다. 작업을 마친 뒤에는 아래 순서대로 실행합니다. 커밋 전에 변경 목록을 확인하고 두 PC에서 동시에 같은 파일을 수정하지 않도록 합니다.

```sh
npm run build
git status --short
git add src css images js/app.js index.html
git commit -m "포트폴리오 수정"
git push
```

저장만 한 변경은 다른 PC에 전송되지 않습니다. 패키지 잠금 파일이 달라졌을 때는 `npm ci`를 다시 실행합니다.

## 개발

Node.js 22 이상에서 npm ci 후 npm run dev로 실행합니다. TSX나 JSON을 수정한 뒤에는 npm run build로 js/app.js를 갱신합니다. 현재 PC에서는 PowerShell에서 ./build.ps1로도 빌드할 수 있습니다. CSS는 빌드 없이 반영됩니다.

- src/projects.json에서 프로젝트 정보와 기술을 관리합니다. id는 상세 주소와 연결됩니다.
- src/Resume.tsx에서 이력서 문구와 GitHub 계정을 변경합니다.
- src/Terminal.tsx와 src/query.ts에서 터미널과 명령어를 관리합니다.
- src/Works.tsx에서 목록과 상세 화면을, src/common.tsx에서 공통 요소와 타이핑을 관리합니다.

## 터미널

HELP를 누르면 프로젝트 ID 조회 예시가 나타납니다. 예시를 선택하고 Enter를 누르면 실행됩니다. ↑↓로 현재 탭에서 입력한 명령을 다시 불러옵니다. CLEAR는 입력창을 비웁니다.

```sql
SELECT * FROM works;
SELECT * FROM resume;
SELECT * FROM works WHERE id = 2;
```

SQL은 로컬 프로젝트 데이터를 조회하는 제한된 문법입니다. 데이터베이스에 접속하지 않습니다. GitHub 공개 저장소 수와 최근 업데이트 날짜는 페이지를 열 때 GitHub API에서 가져옵니다. 연결 오류나 요청 한도 초과 시 프로필 링크를 이용할 수 있습니다.
