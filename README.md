# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스. 요구사항은 [PRD.md](PRD.md) 참고.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인한다.

## 클릭 수 집계 설정

1. `.env.example`을 `.env.local`로 복사해 MongoDB Atlas의 연결 문자열을 `MONGODB_URI`에 넣는다.
2. Atlas의 Network Access에서 접속할 IP를 허용한다.
3. 개발 서버를 다시 시작한다. 컬렉션과 문서는 첫 클릭 때 자동으로 생긴다.

## 내용 수정

프로필과 링크는 `src/data/profile.ts`에서 수정한다.
