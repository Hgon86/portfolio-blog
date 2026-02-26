# 🏗️ 시스템 아키텍처 및 배포 전략 (System Architecture)

본 문서는 프로젝트를 기획하고 개발해 나가는 과정에서 참고하기 위한 **전체적인 시스템 설계 및 인프라 구성 가이드라인**입니다.
이 프로젝트는 개인 개발자의 인터랙티브 포트폴리오와 Tiptap 기반의 자체 CMS(콘텐츠 관리 시스템) 블로그를 결합한 형태로, 모든 인프라는 비용 효율적인 **무료(Free Tier)** 서비스를 조합하여 구성합니다.

---

## 1. ⚙️ 프론트엔드 (Frontend)

- **프레임워크**: `Next.js 16 (App Router)` + `React 19`
- **배포 (Hosting)**: **[Vercel (Hobby 요금제)](https://vercel.com/)**
  - **선택 이유**: Next.js를 만든 Vercel의 공식 호스팅 플랫폼입니다. 개인(Hobby) 계정은 **완전 무료**이며, Next.js의 핵심 기능인 SSR(서버 사이드 렌더링), App Router, Image Optimization 등을 별도 설정 없이 완벽하게 지원합니다.
  - **배포 방식**: GitHub 레포지토리와 연동해 두면, `main` 브랜치에 코드가 푸시(Push)될 때마다 자동으로 빌드되고 배포됩니다.

- **아키텍처 (FSD - Feature-Sliced Design)**
  - 애플리케이션의 규모가 커지더라도 유지보수하기 쉽게 폴더 구조를 도메인(비즈니스 로직)별로 슬라이스하여 관리합니다.
  - `src/` 하위 구조:
    - `app/`: Next.js 라우팅 (페이지 진입점)
    - `views/`: 페이지 구성 요소 조립 (예: HomePage, PostDetailPage)
    - `widgets/`: 독립적인 UI 블록 (예: Header, Footer, PostList)
    - `features/`: 사용자 상호작용 및 비즈니스 로직 (예: 에디터 저장 기능, 테마 변경)
    - `entities/`: 비즈니스 데이터 모델 및 컴포넌트 (예: 포스트 카드, 유저 프로필)
    - `shared/`: 재사용 가능한 UI 컴포넌트(`shadcn/ui`), API 클라이언트, 유틸리티 함수

---

## 2. 🗄️ 백엔드 인프라 (Backend, Database & Storage)

백엔드는 직접 서버를 구축하지 않고, 서버리스(BaaS) 플랫폼인 **[Supabase (Free Tier)](https://supabase.com/)** 하나로 모든 것을 해결합니다.

- **선택 이유**: Firebase의 완벽한 오픈소스 대안으로, 강력한 **PostgreSQL** 관계형 데이터베이스를 무료(최대 500MB DB 공간, 1GB 스토리지)로 제공합니다. 블로그 운영에는 평생 충분한 용량입니다.

### 2.1 데이터베이스 (Database)
- **종류**: Supabase PostgreSQL
- **역할**: 블로그 게시글 데이터(제목, 내용, 태그, 작성일 등)와 프로젝트 포트폴리오 메타데이터 저장.
- **ORM / Client**: `@supabase/supabase-js`, `@supabase/ssr`를 통해 서버/클라이언트 컴포넌트에서 안전하게 데이터를 쿼리합니다.

### 2.2 인증 및 보안 (Auth & RLS)
- **종류**: Supabase Authentication
- **역할**: 나만 블로그 에디터에 접근하고 글을 쓰고 지울 수 있도록 **관리자 로그인 기능**을 제공합니다.
- **보안 (Row Level Security)**: DB 설정에서 "조회(Select)는 누구나 가능하지만, 생성/수정/삭제(Insert/Update/Delete)는 인증된 관리자만 가능"하도록 RLS 정책을 설정하여 보안을 유지합니다.

### 2.3 이미지 스토리지 (Storage)
- **종류**: Supabase Storage
- **역할**: Tiptap 에디터에서 글을 작성할 때 삽입하는 이미지나 포트폴리오 썸네일 파일들을 저장합니다.
- **플로우**:
  1. 에디터에서 이미지를 첨부(Drag & Drop 등)하면, 프론트엔드에서 **Supabase Storage**로 이미지를 업로드합니다.
  2. 업로드가 완료되면 이미지의 공개 URL(Public URL)을 받아옵니다.
  3. 해당 URL을 Tiptap 에디터 내부에 `<img>` 태그로 삽입하여 글을 작성합니다.

---

## 3. 📝 블로그 에디터 (CMS - Content Management System)

- **에디터 엔진**: **[Tiptap](https://tiptap.dev/)**
- **특징**: Headless WYSIWYG 에디터로, 디자인(UI)을 마음대로 커스텀할 수 있습니다. `shadcn/ui`와 결합하여 모던하고 예쁜 글쓰기 화면을 구축합니다.
- **데이터 저장 방식**:
  - 글 작성 후 '저장' 버튼을 누르면, 에디터의 내용은 **HTML 문자열** 형식으로 변환되어 Supabase PostgreSQL 데이터베이스의 `posts` 테이블에 저장됩니다.
  - 조회할 때는 DB에서 HTML 문자열을 꺼내와 화면에 렌더링(예: `dangerouslySetInnerHTML`)합니다.

---

## 4. 🔄 전체적인 데이터 흐름 (Workflow)

1. **포트폴리오 조회 (방문자)**:
   - 사용자가 사이트에 접속하면 Next.js(Vercel) 서버가 Supabase DB에서 게시글 목록과 포트폴리오 데이터를 가져와 화면을 렌더링(SSR)하여 보여줍니다.
2. **글쓰기 (관리자 - 나)**:
   - 숨겨진 경로(예: `/admin`)로 접속하여 Supabase Auth를 통해 로그인합니다.
   - Tiptap 에디터에서 글을 작성합니다.
   - 글 중간에 이미지를 넣으면, 이미지는 즉시 Supabase Storage로 업로드되고 이미지 URL이 본문에 삽입됩니다.
   - '발행' 버튼을 누르면 본문(HTML)과 메타데이터가 Supabase DB에 INSERT 됩니다.
3. **블로그 업데이트**:
   - Next.js의 Revalidation(ISR) 기능을 통해 새 글이 작성되면 캐시가 갱신되어 방문자에게 즉시 새 글이 보여집니다.
