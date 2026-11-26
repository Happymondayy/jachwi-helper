# 첫 자취 준비 도우미 (jachwi-helper)

## 프로젝트 목적
- 처음 자취를 시작하는 사람이 이사 준비 체크리스트와 생활비를 한곳에서 관리하는 웹 서비스.
- **취업용 포트폴리오 프로젝트.** iOS(SwiftUI)로 앱을 출시해 본 개발자가 웹 풀스택으로 전환하며 만드는 첫 웹 결과물이다.
- **목표: "프론트엔드 + 백엔드 + REST API + DB"를 모두 갖춘 웹 애플리케이션을 빠르게 배포한다.**
  - 1차 목표는 체크리스트 기능 하나가 프론트 → API → DB로 동작하는 상태로 배포하는 것.
  - 나머지 기능은 배포 후 하나씩 추가한다.

## 기술 스택
- 프론트엔드: Next.js (App Router) + TypeScript + Tailwind CSS
- 백엔드: Python FastAPI
- DB: PostgreSQL (SQLAlchemy로 접근)
- 배포: 프론트 Vercel, 백엔드 Render 등 무료 호스팅, DB는 Neon 또는 Supabase 무료 PostgreSQL

## 폴더 구조
```
jachwi-helper/
  app/                  # Next.js 화면 (프론트엔드)
  components/
  lib/                  # API 호출 함수, 타입
  api/                  # FastAPI 백엔드 (Python)
    main.py             # 앱 시작점, 라우터 등록
    database.py         # DB 연결
    models.py           # DB 테이블 정의 (SQLAlchemy)
    schemas.py          # 요청/응답 데이터 형태 (Pydantic)
    routers/
      checklist.py      # 체크리스트 API
    requirements.txt
  CLAUDE.md
```

## 개발 순서 (마일스톤)
한 단계가 끝나고 내가 이해했다고 말하면 다음 단계로 간다.

- **M1. 백엔드 시작:** FastAPI 설치, `GET /health` 하나 만들고 로컬에서 실행해 `/docs`로 확인
- **M2. DB 연결:** PostgreSQL 연결, 체크리스트 테이블 정의
  - 필드: id, title(문자열), category(집 구하기/계약/이사 준비/입주 후), is_done(불리언), created_at
- **M3. REST API:** 체크리스트 CRUD
  - `GET /checklist` 목록, `POST /checklist` 추가, `PATCH /checklist/{id}` 체크 상태 변경, `DELETE /checklist/{id}` 삭제
  - `/docs`에서 직접 호출해 동작 확인
- **M4. 프론트 연결:** Next.js `/checklist` 화면에서 API를 호출해 목록 표시, 추가, 체크, 삭제
  - 로딩 / 에러 / 빈 목록 상태를 화면에 처리
- **M5. 배포:** 백엔드와 DB 배포, 프론트 Vercel 배포, CORS·환경변수 설정
- **M6. README 작성** (아래 항목 참고)
- 이후 추가: 월 생활비 계산기, AI 생활비 한 줄 분석(Python에서 LLM 호출)

## 작업 원칙
- 한 번에 기능 하나씩. 각 단계가 끝나면 동작 확인 후 커밋.
- 변경은 최소한으로, 어떤 파일의 어디를 바꾸는지 정확히 알려줄 것.
- 비밀값(DB 주소, API 키)은 `.env`에만 두고 절대 커밋하지 않는다. `.gitignore` 확인.
- 타입은 명시적으로 (TypeScript `any` 금지, Python 타입 힌트 사용).
- 모바일 화면을 먼저 고려한 반응형 레이아웃.

## 설명 방식 (가장 중요)
- 나는 React, TypeScript, Tailwind, FastAPI, DB를 **처음 배운다.** SwiftUI와 Python 기초 경험은 있다.
- **개념을 이해하지 못하면 다음으로 넘어가지 못하는 스타일이다.** 코드보다 개념 이해가 먼저다.
- 새 개념이 나오면 반드시 이 순서로 진행해줘:
  1. **개념 설명 먼저:** 이게 무엇이고 왜 필요한지 쉬운 말로 설명
  2. **아는 것과 비교:** SwiftUI나 iOS 앱 개발 경험에 빗대어 설명
     (예: useState ≈ @State, 컴포넌트 ≈ View, REST API 호출 ≈ URLSession으로 서버에 요청)
  3. **작은 예시 코드:** 그 개념만 보여주는 짧은 코드
  4. **이해 확인:** 내가 이해했는지 물어보고, 이해했다고 하면 그때 실제 코드 작성
- 한 번에 여러 개념을 몰아서 쓰지 말 것. 개념 하나씩 단계적으로.
- 코드를 작성한 뒤에는 각 줄이 무슨 역할인지 설명해줘.
- 내가 질문하면 다음 단계로 넘어가지 말고 질문부터 충분히 답해줘.
- 설명은 쉬운 말로, 짧고 직접적으로.

## README에 꼭 들어갈 내용
- 한 줄 소개와 배포 링크
- 만든 이유: iOS 앱 출시 경험을 웹 풀스택으로 확장하며 만든 첫 프로젝트
- 아키텍처 그림: Next.js → FastAPI(REST API) → PostgreSQL
- 기능별 스크린샷
- 기술적으로 고민한 점 (API 설계, 로딩·에러 처리, 환경변수 관리 등)
- AI 도구(Claude Code)를 어떻게 활용했고, 내가 직접 판단·검증한 부분은 무엇인지
