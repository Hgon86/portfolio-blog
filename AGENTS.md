# 🤖 AGENTS.md

이 파일은 AI 에이전트(Cursor, GitHub Copilot, v0, opencode 등)가 이 프로젝트의 코드베이스를 이해하고 작업할 때 참고해야 하는 핵심 지침서입니다. Vercel의 `AGENTS.md` 가이드라인에 따라 작성되었습니다.

## 🎯 프로젝트 개요 (Project Context)
이 프로젝트는 개발자의 역량을 시각적으로 보여주고 기록을 남기기 위한 **인터랙티브 포트폴리오 및 자체 CMS 블로그**입니다. (참고 레퍼런스: [phm6530/portfolio-ver-2025](https://github.com/phm6530/portfolio-ver-2025))
단순히 정보를 나열하는 것을 넘어, **세련된 모던 UI/UX, 고품질의 부드러운 애니메이션, 압도적인 시각적 디테일**을 제공하는 것을 최우선 목표로 합니다. 블로그 포스트는 Tiptap 에디터를 활용하여 웹상에서 직접 작성 및 관리되며, Supabase를 통해 데이터와 인증을 처리합니다.

## 🛠️ 기술 스택 (Tech Stack)
- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Animations:** GSAP (`@gsap/react`), Framer Motion, `tw-animate-css`
- **Editor:** Tiptap (`@tiptap/react`, `starter-kit` 등)
- **Backend & Auth:** Supabase (PostgreSQL, Authentication, Storage)
- **State Management:** Zustand (전역 상태), React Query (서버 상태 및 비동기 데이터 로딩)
- **Data Fetching:** `ky` (Fetch API 기반 HTTP 클라이언트)
- **Forms & Validation:** React Hook Form, Zod
- **Tooling:** Biome (Linting & Formatting), PNPM (Package Manager)

## 🏗️ 아키텍처 및 폴더 구조 (FSD Architecture)
이 프로젝트는 유지보수성과 확장성을 높이기 위해 **Feature-Sliced Design (FSD)** 아키텍처 방법론을 채택하고 있습니다. 모든 코드 생성 및 리팩토링은 아래 계층 구조를 철저히 지켜야 합니다.

- **`src/app`**: Next.js App Router 진입점. (라우팅, 레이아웃, 글로벌 스타일, 프로바이더)
- **`src/views`**: 특정 페이지 라우트에 매핑되는 컴포넌트들의 조합. (`app` 레이어에서 가져다 씀)
- **`src/widgets`**: 재사용 가능하고 독립적인 복합 UI 블록. (예: `Header`, `PostList`, `Sidebar`)
- **`src/features`**: 특정 비즈니스 가치를 지닌 사용자 상호작용. (예: `AuthForm`, `ThemeSwitcher`, `EditorSave`)
- **`src/entities`**: 비즈니스 도메인 모델 및 데이터 기반 컴포넌트. (예: `UserCard`, `PostItem`)
- **`src/shared`**: 특정 도메인에 종속되지 않는 재사용 가능한 유틸리티와 UI.
  - `shared/ui`: shadcn/ui 기반 원시 컴포넌트
  - `shared/lib`: 유틸리티 함수 (`cn` 등)
  - `shared/api`: 외부 통신 클라이언트 (`ky`, Supabase 등)
  - `shared/model`: 전역 상태 관리 (Zustand 스토어 등)

**절대 규칙**: 하위 레이어는 상위 레이어를 `import` 할 수 없습니다. (예: `shared`는 `entities`를 임포트할 수 없음. `features`는 `widgets`를 임포트할 수 없음)

*경로 별칭(Alias)은 `@/shared/*`, `@/entities/*`, `@/features/*`, `@/widgets/*`, `@/views/*` 로 설정되어 있습니다.*

## 🎨 스타일링 및 애니메이션 원칙 (Styling & Animation)
1. **Tailwind CSS v4**: 모든 스타일링은 Tailwind CSS의 유틸리티 클래스로 작성합니다. 조건부 클래스 결합이 필요할 때는 `cn()` 유틸리티 함수를 적극 사용합니다.
2. **Shadcn UI**: 기본 디자인 테마는 `new-york` 스타일과 `neutral` 베이스 컬러를 사용합니다. 새로운 UI 컴포넌트가 필요할 땐 직접 만들기 전 `shadcn/ui` 컴포넌트가 있는지 먼저 확인하세요.
3. **고품질 인터랙션**: 레퍼런스 포트폴리오 수준의 디테일을 살립니다.
   - **Framer Motion**: 페이지 전환(Enter/Exit), 레이아웃 애니메이션, 단순한 제스처 및 마운트 트랜지션에 사용합니다.
   - **GSAP**: 복잡한 스크롤 애니메이션(`ScrollTrigger`), 요소 간의 시간차 타임라인(`Timeline`), 그리고 세밀한 SVG 및 3D/인터랙티브 모션이 필요할 때 사용합니다.
4. **클라이언트/서버 경계**: 애니메이션이나 상태(`useState`), 브라우저 API를 사용하는 컴포넌트는 반드시 최상단에 `"use client"`를 선언하고, 가급적 클라이언트 컴포넌트를 최소 단위로 분리하여 트리 말단에 배치하세요.

## 📝 코딩 컨벤션 및 모던 프랙티스 (Coding Standards)
이 프로젝트는 최신 React 및 TypeScript 트렌드를 따르며, Biome을 통해 포맷팅을 강제합니다.
1. **함수 선언 (Functions)**:
   - **React 컴포넌트**: 최상위 스코프에서 `export default function ComponentName() {}` 또는 `export function ComponentName() {}` 형태를 사용합니다. (호이스팅 및 React DevTools 디버깅 최적화)
   - **유틸리티 및 핸들러 함수**: 화살표 함수 `const handler = () => {}` 형태를 사용합니다.
2. **TypeScript (Types & Interfaces)**:
   - Props 및 데이터 구조 정의 시 `type` 사용을 기본으로 하며, 확장이 반드시 필요한 객체 설계 시에만 `interface`를 사용합니다.
   - 가능하면 타입 추론을 적극 활용하여 불필요한 타입 명시를 줄입니다.
3. **상태 관리**:
   - 서버 데이터 (비동기): `React Query (@tanstack/react-query)` 사용.
   - 전역 UI 상태: `Zustand` 사용.
   - 로컬 상태: 가급적 최소화하며 파생 상태(Derived State)를 활용합니다.

## ⚙️ 패키지 매니저 및 명령어 (Workflows)
- 패키지 매니저는 반드시 **PNPM**을 사용합니다. (명령어: `pnpm install`, `pnpm add` 등)
- 린트 검사: `pnpm run lint` (`biome check .`)
- 자동 포맷팅: `pnpm run format` (`biome format --write .`)
- 코드 변경을 반영하기 전이나 커밋하기 전에 항상 Biome 포맷팅 및 린트 검사를 통과하는지 확인하세요.

## 🚀 AI 에이전트 핵심 행동 지침 (Agent Behaviors)
1. 새로운 패키지를 추가하기 전에 `package.json`을 확인하여 이미 설치된 라이브러리(예: axios 대신 ky 사용)로 해결할 수 있는지 먼저 판단하세요.
2. 코드를 생성할 때 기존 컴포넌트의 작성 방식, 명명 규칙, Tailwind 클래스 조합 스타일을 모방하세요.
3. 사용자가 "멋진 애니메이션을 넣어줘"라고 요청하면, 단순한 CSS 트랜지션을 넘어 GSAP이나 Framer Motion을 활용한 부드럽고 전문적인 모션 템플릿(Easing, Stagger 효과 등)을 제안하세요.
4. 코드를 편집할 때 별도의 주석으로 무엇을 했는지 장황하게 설명하지 마세요. 코드가 스스로 말하게 하되, 왜(Why) 그렇게 했는지가 중요한 핵심 로직에만 주석을 추가하세요.
