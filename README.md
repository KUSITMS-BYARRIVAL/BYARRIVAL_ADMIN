<div align="center">

<img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/banner.png" alt="도착까지 배너" width="100%" />

# 도착까지 BYARRIVAL

**오늘의 출근길을 채우는 가장 가벼운 방법**

출근 시간과 컨디션에 맞춰 읽을 만큼만, 도착과 함께 끝나는 뉴스

KUSITMS 34th · TEAM K-PASS · Admin

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat-square)

<br />

[**🔗 어드민 바로가기**](https://admin.byarrival.kr/)

</div>

<br />

## 서비스 소개

출퇴근 지하철에서 뉴스를 열면 끝까지 읽기 전에 내려야 하고, 무엇부터 읽을지 고르다 시간이 갑니다.
**도착까지**는 이동 시간과 오늘의 컨디션에 맞춰 뉴스 묶음, 즉 **노선**을 만들어 줍니다.
정거장을 지나듯 기사를 하나씩 넘기고, AI 3줄 요약으로 핵심만 읽고, 퀴즈로 한 번 더 기억합니다.
도착하면 오늘 읽은 기록이 쌓입니다.

<br />

## 주요 기능

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-01-onboarding.png" alt="출근길 설정" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-02-condition.png" alt="오늘의 컨디션" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-03-feed.png" alt="정거장 뉴스" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-04-summary.png" alt="핵심 요약" /></td>
  </tr>
  <tr>
    <td align="center"><b>출근길 설정</b><br />출근 시간과 이동 요일만 알려주세요</td>
    <td align="center"><b>오늘의 컨디션</b><br />컨디션에 맞춰 분량과 난이도가 달라져요</td>
    <td align="center"><b>정거장 뉴스</b><br />정거장 지나듯 가볍게 넘겨 읽어요</td>
    <td align="center"><b>핵심 요약</b><br />AI 3줄 요약, 궁금하면 원문으로</td>
  </tr>
  <tr>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-05-quiz.png" alt="도착 퀴즈" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-06-arrival.png" alt="완주 기록" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-07-smalltalk.png" alt="에디터 픽" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-08-push.png" alt="출근 알림" /></td>
  </tr>
  <tr>
    <td align="center"><b>도착 퀴즈</b><br />읽은 내용을 퀴즈로 한 번 더</td>
    <td align="center"><b>완주 기록</b><br />도착하면 스트릭과 기록이 쌓여요</td>
    <td align="center"><b>에디터 픽</b><br />오늘 바로 쓰는 스몰토크와 상식 용어</td>
    <td align="center"><b>출근 알림</b><br />출근 시간에 맞춰 알려드려요</td>
  </tr>
</table>

<br />

## 어드민 기능

운영자가 매일의 콘텐츠와 회원, 알림, 지표를 한곳에서 관리하는 웹 어드민입니다.

<table>
  <tr>
    <td align="center" colspan="2"><img src="docs/images/admin-00-login.png" alt="관리자 로그인" width="50%" /></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><b>관리자 로그인</b><br />관리자 계정으로만 접근, 로그인 실패 횟수 제한</td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/images/admin-01-articles.png" alt="기사 관리" /></td>
    <td align="center" width="50%"><img src="docs/images/admin-02-article-detail.png" alt="기사 상세" /></td>
  </tr>
  <tr>
    <td align="center"><b>기사 관리</b><br />수집된 기사와 AI 가공 상태를 한눈에, 숨김·재생성·RSS 지금 수집</td>
    <td align="center"><b>기사 상세</b><br />3줄 요약·퀴즈 결과와 처리 이력 확인</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/admin-03-editor-pick.png" alt="에디터 픽" /></td>
    <td align="center"><img src="docs/images/admin-04-notice.png" alt="알림·공지 발송" /></td>
  </tr>
  <tr>
    <td align="center"><b>에디터 픽</b><br />스몰토크 등록·수정·삭제</td>
    <td align="center"><b>알림 · 공지 발송</b><br />발송 대상·예약 설정, 푸시 미리보기, 발송 이력</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/admin-05-members.png" alt="회원 관리" /></td>
    <td align="center"><img src="docs/images/admin-06-metrics.png" alt="지표 대시보드" /></td>
  </tr>
  <tr>
    <td align="center"><b>회원 관리</b><br />조건별 회원 검색, 상세 조회, 이용 제한</td>
    <td align="center"><b>지표 대시보드</b><br />개요·퍼널·리텐션·콘텐츠 지표</td>
  </tr>
</table>

<br />

## 기술 스택

**Frontend**

- Next.js 16.4 - App Router
- React 19.3
- TypeScript

**스타일**

- Tailwind CSS 4
- clsx, tailwind-merge - 클래스 조합
- Pretendard - 기본 글꼴

**데이터**

- TanStack Query 5 - 서버 상태 관리
- Axios - API 호출
- Recharts 3 - 지표 차트

**테스트 & 품질**

- Jest 30, Testing Library - 컴포넌트·훅 단위 테스트
- ESLint, Prettier
- Husky, lint-staged - 커밋 전 검사

**CI**

- GitHub Actions - PR 검사 (lint · format · typecheck · build), Jira 연동
- CodeRabbit - PR 리뷰

<br />

## 핵심 설계

### API 요청은 Next 서버를 거쳐 전달합니다

브라우저는 어드민과 같은 주소의 `/api/admin/*`로만 요청하고, Next 서버가 이를 API 서버로 넘깁니다(`next.config.ts`의 `rewrites`).

- **CORS 불필요:** 브라우저 입장에서는 같은 출처 요청이라 별도의 CORS 설정이 필요 없습니다.
- **쿠키 그대로 사용:** 백엔드 인증 쿠키(`SameSite=Lax`)가 그대로 실려 `SameSite=None`으로 완화하지 않아도 됩니다.
- **서버 주소 비노출:** `API_BASE_URL`은 서버에서만 읽어 브라우저 번들에 포함되지 않습니다. 값이 없으면 dev·build 시작 시점에 바로 오류를 냅니다.

<br />

## 프로젝트 구조

```
src/
  app/
    (dashboard)/          # 로그인 후 사이드바 레이아웃
      articles/           # 기사 관리 (목록, [id] 상세)
      editor-picks/       # 에디터 픽 (스몰토크)
      members/            # 회원 관리
      metrics/            # 지표 대시보드 (개요, funnel, retention, content)
      notices/            # 공지·푸시 발송, history 발송 이력
    login/                # 관리자 로그인
  apis/                   # 도메인별 API 서비스
  components/             # 도메인을 모르는 공통 컴포넌트
  hooks/                  # queries/ 조회 훅, mutations/ 변경 훅
  lib/                    # 외부 라이브러리 설정
  theme/                  # 디자인 토큰
  types/                  # 도메인별 요청·응답 타입
  utils/                  # 유틸 함수
  assets/                 # 글꼴, 아이콘

.github/workflows/        # GitHub Actions (PR 검사, Jira 연동)
```

<br />


## 협업 방식

- **이슈 → 브랜치 → PR**: 이슈 폼으로 이슈를 만들면 GitHub Actions가 Jira 하위 작업과 작업 브랜치를 함께 만들고, PR이 머지되면 하위 작업을 완료로 바꿉니다.
- **브랜치**: `dev`가 기본 브랜치입니다. 이름은 `<타입>/<Jira 키>-<설명>` 형식입니다. 예: `feat/DCK-250-adminapiv1`
- **커밋**: `[<타입>] <작업 내용>` 형식으로 씁니다. 예: `[FEAT] RSS 지금 수집 연동`, `[FIX] ...`, `[MOD] ...`
- **리뷰**: PR마다 CI(lint·format·typecheck·build)와 CodeRabbit 리뷰를 거친 뒤 팀원이 머지합니다.
