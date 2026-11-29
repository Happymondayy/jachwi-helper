# 첫 자취 준비 도우미 (jachwi-helper)

처음 자취를 시작하는 사람이 이사 준비 체크리스트를 한곳에서 관리하는 웹 서비스입니다.

- 배포 링크: https://jachwi-helper.vercel.app
- API 문서 (Swagger): https://jachwi-helper-api.onrender.com/docs

> 백엔드는 Render 무료 플랜이라 한동안 요청이 없으면 서버가 잠듭니다. 첫 로딩에 30~50초 걸릴 수 있어요.

## 만든 이유

iOS(SwiftUI)로 앱을 출시해 본 경험을 웹 풀스택으로 넓히려고 만든 첫 웹 프로젝트입니다.
화면만 있는 정적 사이트가 아니라 **프론트엔드 → REST API → DB**가 실제로 연결되어 동작하는 앱을 직접 설계하고 배포하는 것이 목표였습니다.

## 아키텍처

```
[브라우저]
    │
    ▼
Next.js (App Router, TypeScript, Tailwind)   ── Vercel
    │  fetch (JSON)
    ▼
FastAPI (REST API, Pydantic, SQLAlchemy)     ── Render
    │  SQL
    ▼
PostgreSQL                                    ── Neon
```

## 기능

| 기능 | 설명 |
| --- | --- |
| 목록 보기 | 카테고리(집 구하기 / 계약 / 이사 준비 / 입주 후)와 함께 할 일 표시, 완료 개수 표시 |
| 추가 | 제목과 카테고리를 골라 새 항목 추가 |
| 체크 | 체크박스로 완료 / 미완료 전환 |
| 삭제 | 항목 삭제 |

## REST API

| 메서드 | 경로 | 설명 | 성공 응답 |
| --- | --- | --- | --- |
| GET | `/health` | 서버 상태 확인 | 200 |
| GET | `/checklist` | 목록 조회 | 200 |
| POST | `/checklist` | 항목 추가 (`title`, `category`) | 201 |
| PATCH | `/checklist/{id}` | 완료 상태 변경 (`is_done`) | 200 |
| DELETE | `/checklist/{id}` | 항목 삭제 | 204 |

없는 `id`를 요청하면 404, 잘못된 입력(빈 제목, 없는 카테고리)은 422를 돌려줍니다.

## 기술적으로 고민한 점

- **API 설계:** 자원(`/checklist`) 하나에 HTTP 메서드로 동작을 나눴습니다. 체크 상태처럼 일부만 바꾸는 요청은 전체를 덮어쓰는 PUT이 아니라 PATCH를 썼고, 생성은 201, 삭제는 본문 없는 204로 상태 코드를 구분했습니다.
- **입력 검증을 두 곳에서:** 프론트는 빈 제목이면 버튼을 막아 사용자를 돕고, 백엔드는 Pydantic(`min_length`, `Literal` 카테고리)으로 최종 검증합니다. 프론트 검증은 우회될 수 있기 때문에 서버 검증을 기준으로 삼았습니다.
- **타입을 양쪽에서 맞추기:** 카테고리를 TypeScript 유니온 타입과 Python `Literal`로 같은 값만 허용하도록 정의했습니다. `any`는 쓰지 않았습니다.
- **로딩 / 에러 / 빈 목록 상태:** 목록을 불러오는 중, 서버 연결 실패, 항목이 0개인 경우를 각각 다른 화면으로 보여줍니다. 추가·체크·삭제가 실패하면 목록은 그대로 두고 별도 에러 메시지만 띄웁니다.
- **서버 응답 기준으로 화면 갱신:** 추가·체크 후 서버가 돌려준 항목으로 상태를 바꿔, 화면과 DB가 어긋나지 않게 했습니다.
- **환경변수 관리:** DB 주소는 `api/.env`, 프론트의 API 주소는 `NEXT_PUBLIC_API_URL`, 허용할 프론트 주소(CORS)는 `ALLOWED_ORIGINS`로 분리했습니다. `.env`는 `.gitignore`로 커밋에서 제외하고, 배포 환경에서는 각 호스팅의 환경변수 설정을 사용합니다.
- **CORS:** 프론트(Vercel)와 백엔드(Render)의 도메인이 달라 브라우저가 요청을 막기 때문에, 백엔드에서 허용할 출처를 명시했습니다.
- **모바일 우선 레이아웃:** 기본은 세로로 쌓이고, 화면이 넓으면(`sm:`) 입력창과 버튼이 한 줄로 배치됩니다.

## AI 도구(Claude Code) 활용

- **활용한 부분:** 새 개념(React 컴포넌트, useState, useEffect, FastAPI 라우터, SQLAlchemy 등)을 SwiftUI에 빗대어 설명받으며 학습했고, 코드 초안 작성과 설정 작업에 사용했습니다.
- **직접 판단·검증한 부분:**
  - **개발 순서 설계:** 백엔드(M1) → DB(M2) → REST API(M3) → 화면(M4) → 배포(M5) 순서로 마일스톤을 직접 정하고, 단계마다 동작을 확인한 뒤 커밋했습니다.
  - **API 직접 검증:** 프론트를 붙이기 전에 FastAPI `/docs`에서 GET/POST/PATCH/DELETE를 하나씩 호출해 응답과 상태 코드를 확인했습니다.
  - **화면 동작 검증:** 로컬과 배포 환경 모두에서 추가 → 체크 → 새로고침 후 유지 → 삭제를 직접 해 보며 확인했습니다.
  - **구조 결정:** 마감이 가까워 프론트만(localStorage) 배포하는 방법도 고민했지만, 이 프로젝트의 목적이 프론트·API·DB를 모두 갖춘 풀스택이라 백엔드를 유지하고 Render에 배포했습니다.
  - **배포 설정:** Vercel이 저장소의 FastAPI를 함께 배포하자고 제안했지만, 백엔드는 Render에 두기로 하고 Next.js만 배포했습니다. CORS 허용 주소와 API 주소는 환경변수로 직접 설정했습니다.
  - **비밀값 관리:** DB 주소가 커밋되지 않도록 `.gitignore`를 확인하고, 배포 환경에는 호스팅 서비스의 환경변수로만 입력했습니다.
  - **작업 흐름:** 이슈(#1) → 브랜치 → PR(#2) → merge 순서로 작업을 기록했습니다.

## 로컬 실행

```bash
# 백엔드
cd api
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
echo "DATABASE_URL=postgresql://..." > .env
fastapi dev main.py          # http://localhost:8000/docs

# 프론트엔드 (새 터미널)
npm install
npm run dev                  # http://localhost:3000
```
