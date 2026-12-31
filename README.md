
# ASAK (아삭)

> 프롬프트 고민 없이, 레시피대로 따라 하는 AI 워크플로우 플랫폼

## 기술 스택

| 역할          | 기술                  |
| ------------- | --------------------- |
| 언어          | TypeScript            |
| UI 라이브러리 | React                 |
| 빌드          | Vite                  |
| 라우팅        | React Router          |
| 서버 상태     | TanStack Query        |
| 전역 상태     | Zustand               |
| 폼            | React Hook Form + Zod |
| 스타일        | Tailwind CSS          |
| 시트·모달     | Radix UI Dialog       |
| 토스트        | Sonner                |
| API 통신      | Axios                 |
| API 목업      | MSW                   |
| 배포          | Vercel                |

## 시작하기

Node.js 22 이상이 필요합니다.

```bash
git clone https://github.com/ASAK-UMC/asak_client.git
cd asak_client
npm install
cp .env.example .env.local
npm run dev
```

### 환경 변수

`.env.local`에 설정하며, 이 파일은 Git에 올리지 않습니다.

| 이름                | 설명                                               |
| ------------------- | -------------------------------------------------- |
| `VITE_API_BASE_URL` | 백엔드 API 주소                                    |
| `VITE_ENABLE_MSW`   | 개발 환경에서 목업 API 사용 여부 (`true`, `false`) |

값을 바꾼 뒤에는 개발 서버를 다시 실행해야 합니다.

### 명령어

| 명령어            | 설명                 |
| ----------------- | -------------------- |
| `npm run dev`     | 개발 서버 실행       |
| `npm run build`   | 타입 검사 후 빌드    |
| `npm run preview` | 빌드 결과 미리보기   |
| `npm run lint`    | ESLint 검사          |
| `npm run format`  | Prettier로 코드 정리 |

## 폴더 구조

기능별로 관련 코드를 모으는 **기능 기반 구조**를 사용합니다.

```
src/
├── app/          앱 전체 설정
│   ├── layouts/      공통 레이아웃
│   ├── providers/    앱을 감싸는 설정
│   └── router/       URL과 페이지 연결
├── pages/        URL 하나에 대응하는 화면
├── features/     기능별 코드
│   └── (기능명)/
│       ├── api/          API 요청 함수
│       ├── components/   이 기능에서만 쓰는 UI
│       ├── constants/    이 기능에서만 쓰는 고정값
│       ├── hooks/        이 기능의 로직, useQuery·useMutation
│       ├── schemas/      폼 검증 규칙 (Zod)
│       ├── store/        Zustand 상태
│       └── types/        데이터 타입
├── shared/       특정 기능과 무관한 공용 코드
│   ├── api/         Axios 인스턴스, 공통 오류 처리
│   ├── components/  버튼, 입력칸, 바텀시트, 스켈레톤
│   ├── constants/   경로 상수, 공통 문구
│   ├── hooks/       무한 스크롤, 디바운스
│   ├── lib/         외부 라이브러리 설정
│   ├── types/       공통 응답 형식
│   └── utils/       날짜 포맷 같은 순수 함수
├── mocks/        MSW 목업 API
├── assets/       이미지, 아이콘, 폰트
├── styles/       전역 스타일, 디자인 토큰
└── main.tsx      앱 시작점
```

- import는 `pages → features → shared` 방향으로만 합니다.
- 기능끼리는 서로 import하지 않고, 필요하면 페이지에서 조립합니다. 여러 기능에서 함께 쓰는 레시피 관련 코드만 예외로 둡니다.
- 특정 기능과 무관한 코드만 `shared`에 둡니다.

## 컨벤션

### 코드 스타일

- 커밋할 때 Husky와 lint-staged로 ESLint, Prettier를 자동 실행합니다.
- `any`는 사용하지 않습니다.
- import는 `@/` 절대경로를 사용합니다.
- 색상은 하드코딩하지 않고 `src/styles/theme.css`의 디자인 토큰을 사용합니다. 토큰에 없는 색은 등록한 뒤 공유합니다.

| 대상                  | 규칙             | 예시               |
| --------------------- | ---------------- | ------------------ |
| 폴더                  | kebab-case       | `recipe-detail`    |
| 컴포넌트·페이지 파일  | PascalCase       | `RecipeCard.tsx`   |
| 훅·유틸·API·타입 파일 | camelCase        | `useRecipeList.ts` |
| 상수 값               | UPPER_SNAKE_CASE | `MAX_TITLE_LENGTH` |

### 컴포넌트

- 함수형 컴포넌트 + 화살표 함수로 작성합니다.
- Props 타입은 `XxxProps` 인터페이스로 정의합니다. 유니온 등 인터페이스로 표현할 수 없는 경우에만 `type`을 사용합니다.
- 타입을 import할 때는 `import type`을 사용합니다. (ESLint `consistent-type-imports`로 강제)
- 페이지는 `default export`, 일반 컴포넌트·훅·유틸은 `named export`를 사용합니다.

### 커밋 메시지

`타입: 작업 내용` 형식으로 작성하고, 한 커밋에는 한 가지 작업만 담습니다.

```
feat: 레시피 카드 컴포넌트 추가
```

| 타입       | 용도                               |
| ---------- | ---------------------------------- |
| `feat`     | 기능 추가                          |
| `fix`      | 버그 수정                          |
| `refactor` | 동작 변화 없는 코드 개선           |
| `style`    | 포맷 등 코드 의미에 영향 없는 수정 |
| `docs`     | 문서 수정                          |
| `test`     | 테스트 추가·수정                   |
| `chore`    | 설정, 패키지 관리                  |

### 이슈·PR 제목

- 이슈 및 PR 제목은 커밋 메시지와 동일하게 `타입: 작업 내용` 형식으로 작성합니다.
- 타입은 커밋 메시지에 정의된 타입을 사용합니다.
- 작업 시작 전 이슈를 생성합니다.
- 이슈 및 PR은 지정된 템플릿을 사용하여 작성합니다.
- PR 본문에 관련 이슈 번호를 명시합니다.

| 구분        | 예시                              |
| ----------- | --------------------------------- |
| 이슈 제목   | `feat: 레시피 카드 컴포넌트 추가` |
| 브랜치명    | `feat/12-recipe-card`              |
| 커밋 메시지 | `feat: 레시피 카드 컴포넌트 추가` |
| PR 제목     | `feat: 레시피 카드 컴포넌트 추가` |

### 브랜치·PR

- 작업 브랜치는 `develop`에서 만들고, `타입/이슈번호-작업내용` 형식으로 이름을 짓습니다. (예: `feat/12-recipe-card`)
- `main`과 `develop`에 직접 push하지 않고, PR로 병합합니다.
- PR은 1명 이상 승인 후 병합하고, UI 변경은 스크린샷을 첨부합니다.
- 작업 브랜치에서 `develop`으로 병합할 때는 **Squash and merge**를 사용합니다.
- `develop`에서 `main`으로 병합할 때는 **Create a merge commit**을 사용합니다.
- 병합이 끝난 작업 브랜치는 삭제합니다.

| 브랜치      | 용도                               | 예시                     |
| ----------- | ---------------------------------- | ------------------------ |
| `main`      | 배포용                             | `main`                   |
| `develop`   | 개발 통합용                        | `develop`                |
| `feat/`     | 기능 추가                          | `feat/12-recipe-card`    |
| `fix/`      | 버그 수정                          | `fix/15-login-sheet`     |
| `refactor/` | 동작 변화 없는 코드 개선           | `refactor/18-recipe-api` |
| `style/`    | 포맷 등 코드 의미에 영향 없는 수정 | `style/20-format-code`   |
| `docs/`     | 문서 수정                          | `docs/21-readme`         |
| `test/`     | 테스트 추가·수정                   | `test/23-follow-hook`    |
| `chore/`    | 설정, 패키지 관리                  | `chore/1-project-setup`  |
