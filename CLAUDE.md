# CLAUDE.md

이 파일은 Claude Code가 이 디렉터리에서 작업할 때 따라야 할 지침입니다.

## 프로젝트 개요

**링크나무**: 내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스. 요구사항은 [PRD.md](PRD.md)를 기준으로 한다.

- **타깃 사용자:** SNS에 여러 링크를 공유하고 싶은 개인 창작자, 개발자, 프리랜서
- **출시 범위:** 핵심 기능을 갖춘 웹 서비스 (모바일 반응형)
- **핵심 기능**
  - 프로필: 이름, 한 줄 소개, 프로필 사진 표시
  - 링크 카드: SNS, 블로그, 이메일 링크를 카드 형태로 나열, 클릭 가능
  - 클릭 수 집계: 링크별 클릭 횟수 기록

**기술 구성:** Next.js 16 (App Router, TypeScript, `src/` 디렉터리, npm). 스타일은 `src/app/globals.css`에 작성한다. 클릭 수는 MongoDB(`mongodb` 드라이버)에 저장한다. 브라우저는 Route Handler `/api/clicks`를 호출하고, 서버만 `MONGODB_URI`로 DB에 접속한다. 루트의 `index.html`은 Next.js 전환 전의 정적 버전으로, 앱에서 사용하지 않으며 수정하지 않는다.

## 명령어

- 개발 서버: `npm run dev` (http://localhost:3000)
- 린트: `npm run lint`
- 빌드: `npm run build`, 빌드 결과 실행: `npm start`
- 테스트는 아직 없다.

## 구조

- `src/app/`: 레이아웃(`layout.tsx`), 페이지(`page.tsx`), 전역 스타일
- `src/app/api/clicks/route.ts`: `GET`은 모든 링크의 클릭 수를 `{ [id]: count }`로 반환, `POST { id }`는 해당 링크를 1 늘리고 `{ id, count }` 반환. `profile.ts`에 없는 id는 400
- `src/components/`: `Profile`(서버), `LinkList`(클라이언트, 클릭 수 표시와 기록), `LinkIcon`
- `src/data/profile.ts`: 프로필과 링크 데이터
- `src/lib/clicks.ts`: 브라우저에서 `/api/clicks` 호출
- `src/lib/mongodb.ts`: 서버 전용 MongoDB 연결. URI의 데이터베이스(`/linknamu`)의 `link_clicks` 컬렉션, 문서는 `{ _id: 링크 id, count }`

Next.js 코드를 작성하기 전에 아래 지침을 따른다.

@AGENTS.md

**미정 사항:** 편집 방법, 사용자 범위, 배포 위치는 정해지지 않았다(PRD.md의 "미정 사항" 참고). 이 항목에 의존하는 작업은 임의로 정하지 말고 먼저 사용자에게 확인한다.

## 디자인 규칙

- **톤:** 모던하고 미니멀한 Link in Bio 분위기의 따뜻한 라이트 테마. 여백을 넉넉히 둔다
- **색상:** 배경 그라데이션 크림 `#FFF8EE` → 연한 살구 `#FFDCC4`(은은한 빛 번짐 포함), 강조색 테라코타 `#C4623F`, 본문 글자색 `#3B2A24`, 보조 글자색 `#7A6055`. 값은 `globals.css`의 `:root`에서 관리한다
- **폰트:** Pretendard, jsDelivr CDN으로 로드 (v1.3.9 dynamic subset, `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css`)
- **레이아웃:** 한 페이지를 화면 중앙에 배치한다(화면이 낮으면 위에서부터 스크롤). 위에서부터 프로필(프로필 사진 → 이름 → 한 줄 소개, 가운데 정렬) → 링크 카드 목록 순서

## 콘텐츠

`src/data/profile.ts`에 있는 값이다.

- 프로필
  - 이름: 공동체
  - 한 줄 소개: 풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요.
  - 프로필 사진: `public/profile.jpg`
- 링크 (카드 순서대로)
  - GitHub: https://github.com/choice821207-spec
  - LinkedIn: https://linkedin.com/in/claudecode-gilbut
  - 이메일: `mailto:user@example.com` (임시 주소)

## 컴포넌트 상세

- **프로필 사진:** 원형, 흰 테두리와 겹친 그림자로 살짝 입체감을 준다
- **링크 카드:** 아이콘 + 레이블, 컨테이너 너비로 세로 나열한다. 카드 전체가 클릭 영역이며 새 탭에서 연다(`rel="noopener noreferrer"`). 이메일(`mailto:`) 카드는 새 탭 없이 메일 앱을 연다. 흰색 반투명 배경, 배경 흐림, 밝은 테두리, 부드러운 그림자(glassmorphism), 둥근 모서리. 호버는 2px 떠오르는 정도로 절제하고 `prefers-reduced-motion`에서는 움직이지 않는다
- **클릭 수 집계:** 링크별 방문자 전체 클릭 횟수를 MongoDB에 저장한다. 카드를 누르면 1 늘어나고, 페이지가 열릴 때 모든 링크의 값을 한 번에 가져와 카드 오른쪽에 작은 글자로 "42회"처럼 표시한다. 받기 전이나 기록이 없으면 "0회". `.env.local`의 `MONGODB_URI`는 비밀번호가 들어 있으므로 서버에서만 쓰고 `NEXT_PUBLIC_` 접두사를 붙이지 않는다. 비어 있거나 연결에 실패하면 API가 500을 반환하고 화면은 0회로 남는다. 링크를 추가할 때는 `profile.ts`에 `id`만 추가하면 첫 클릭 때 문서가 생긴다
- **반응형:** 480px 이하 모바일 화면에서도 레이아웃이 깨지지 않아야 한다

## 작업 시 주의

- `.env.local`은 커밋하지 않는다.
- PRD.md에 없는 기능은 임의로 추가하지 않는다.
- 요구사항이 바뀌면 PRD.md를 먼저 고치고 이 문서를 맞춘다.
- 위 색상, 폰트, 콘텐츠를 바꿀 때는 이 문서도 함께 갱신한다.
- 경로에 한글과 공백이 있으므로 셸 명령에서는 경로를 따옴표로 감싼다. (Windows 10, PowerShell과 Git Bash 사용 가능)
