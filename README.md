# 🚀 개발자 포트폴리오 & 블로그 (Developer Portfolio & Blog)

Next.js 16 App Router를 기반으로 구축된 개인 포트폴리오 및 기술 블로그입니다.
웹상에서 직접 글을 작성할 수 있는 Tiptap 기반의 자체 에디터(CMS)와 애니메이션이 적용된 UI 컴포넌트로 구성되어 있습니다.

---

## 🏗️ 프로젝트 구성 (Project Structure & Features)

이 프로젝트는 크게 **포트폴리오(소개)** 영역과 **블로그(에디터 포함)** 영역으로 나뉘어 구성됩니다.

### 1. 포트폴리오 (Portfolio)
- **홈 / 프로필**: 개발자 소개, 보유 기술 스택, 핵심 역량을 보여주는 메인 페이지.
- **프로젝트 (Projects)**: 진행한 프로젝트 목록, 주요 기여도, 사용 기술 및 관련 링크(GitHub, 배포 URL) 제공.
- **인터랙션 UI**: GSAP과 Framer Motion을 활용해 스크롤 연동 및 부드러운 화면 전환 애니메이션 적용.

### 2. 기술 블로그 & 자체 CMS (Blog & Admin)
- **WYSIWYG 에디터**: Tiptap을 활용하여 웹 브라우저에서 직접 블로그 글을 작성하고 포맷팅할 수 있는 자체 에디터 구현.
- **관리자 인증 (Auth)**: Supabase Auth를 연동하여 관리자(본인)만 글을 작성/수정/삭제할 수 있는 안전한 권한 관리.
- **데이터베이스 (DB)**: Supabase PostgreSQL을 사용하여 포스트 데이터 및 이미지 스토리지 관리.
- **다크 모드 지원**: `next-themes`를 활용한 시스템/다크/라이트 테마 전환 기능.

### 📂 디렉토리 구조 (Directory Layout)
```text
📦 src
 ┣ 📂 app               # Next.js App Router (페이지 라우팅, 글로벌 레이아웃)
 ┃ ┣ 📂 (admin)         # 관리자 전용 라우트 (글쓰기 에디터 등)
 ┃ ┣ 📂 blog            # 블로그 게시글 목록 및 상세 페이지
 ┃ ┗ 📂 projects        # 프로젝트 소개 페이지
 ┣ 📂 views             # 특정 페이지 라우트에 매핑되는 컴포넌트 조합
 ┣ 📂 widgets           # 재사용 가능한 독립적인 복합 UI 블록 (Header, Footer 등)
 ┣ 📂 features          # 특정 비즈니스 가치를 지닌 사용자 상호작용 로직
 ┣ 📂 entities          # 비즈니스 도메인 모델 및 데이터 기반 컴포넌트
 ┗ 📂 shared            # 도메인에 종속되지 않는 공통 모듈
   ┣ 📂 api             # Supabase, ky 등 외부 통신 클라이언트
   ┣ 📂 hooks           # 재사용 가능한 커스텀 React 훅
   ┣ 📂 lib             # 공통 유틸리티 함수 (cn 등)
   ┣ 📂 model           # Zustand 기반 전역 상태 관리
   ┗ 📂 ui              # shadcn/ui 기반 원시 컴포넌트 및 기본 UI 요소
```

---

## 🛠️ 기술 스택 (Tech Stack)

- **Framework & Core**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Animation**: GSAP, Framer Motion
- **Editor**: Tiptap (@tiptap/react, starter-kit 등)
- **Backend & Auth**: Supabase (PostgreSQL, Auth, Storage)
- **State & Data**: Zustand, React Query (TanStack Query), ky
- **Tooling**: Biome (Linter/Formatter), pnpm

---

## 📦 시작하기 (Getting Started)

### 1. 패키지 설치
```bash
pnpm install
```

### 2. 환경 변수 설정
최상단에 `.env.local` 파일을 생성하고 Supabase 관련 키를 입력합니다.
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. 개발 서버 실행
```bash
pnpm dev
```
로컬 서버가 실행되면 브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하여 결과를 확인할 수 있습니다.

---

## 📝 주요 명령어 (Scripts)

- `pnpm dev`: 로컬 개발 서버 실행
- `pnpm build`: 프로덕션 빌드 생성
- `pnpm start`: 프로덕션 빌드 실행
- `pnpm lint`: Biome 린트 검사
- `pnpm format`: Biome 자동 포맷팅
