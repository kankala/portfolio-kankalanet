# portfolio-kankalanet - 포트폴리오 사이트 구축 계획

## 프로젝트 정보

| 항목 | 값 |
|---|---|
| GitHub | `github.com/kankala/portfolio-kankalanet` |
| 도메인 | `portfolio.kankala.net` |
| 메인 사이트 | `https://kankala.net` |
| 컨테이너 이미지 | `ghcr.io/kankala/portfolio-kankalanet` |
| 이미지 공개 범위 | GHCR public, Synology에서 인증 없이 pull |
| Docker Hub | 사용하지 않음 |
| 스택 | Vite + React + TypeScript 7 + vite-plugin-svgr |
| 웹서버 | nginx, 컨테이너 내부 80 포트 |
| Synology 포트 | 호스트 3001 -> 컨테이너 80 |
| SSL | Synology Reverse Proxy / 인증서가 담당 |

---

## 목적

`portfolio.kankala.net`은 `kankala.net` 메인 홈페이지보다 상세한 경력/프로젝트/기술 포트폴리오 사이트다.

메인 홈페이지 역할:

- 신뢰감 있는 짧은 자기소개
- GitHub / 포트폴리오 링크 제공
- 공개 연락 채널 제공

포트폴리오 사이트 역할:

- 상세 프로젝트 경험 정리
- 기술 스택과 역할 범위 설명
- 1인 총괄 개발, 인프라/SRE, 산업 장비 연동 경험을 구체화
- 이력서 PDF 원문 대신 공개 가능한 요약 콘텐츠 제공

---

## 개인정보 공개 원칙

첨부 이력서 원문에는 공개하면 안 되는 개인정보가 포함되어 있다. 사이트에는 아래 항목을 절대 노출하지 않는다.

비공개:

- 휴대폰 번호
- 상세 주소
- 생년/나이
- 사진 원본
- 희망 연봉
- 병역/장애/보훈 등 취업 우대 관련 상세 정보
- 원본 이력서 PDF/문서 전체

공개 가능:

- 이름: 박민재
- 이메일: `kankala86@gmail.com`
- 홈페이지: `https://kankala.net`
- 포트폴리오: `https://portfolio.kankala.net`
- GitHub: `https://github.com/kankala`
- 총 경력: 12년
- 주요 포지션: AI 기반 개발 생산성을 활용하는 풀스택/Golang 개발자
- 주요 경험: 웹, 백엔드, 인프라, DevOps, 산업 장비 연동, 모니터링, 데스크톱/WebView

---

## 콘텐츠 톤

메인 홈페이지에서 선택한 방향을 유지한다.

- 기업형 신뢰감
- 겸손하고 실무형 문구
- 개인 브랜딩 중심
- 과장된 세일즈보다 실제 역할과 책임 범위를 명확히 표현
- “1인 군단” 같은 강한 표현은 필요 시 완화해서 사용

권장 포지셔닝:

```text
요구사항 정리부터 구현, 배포, 운영 안정화까지 연결하는 풀스택/Golang 개발자
```

보조 문구:

```text
웹 서비스, 산업 장비, 인프라 운영을 함께 경험하며 제한된 환경에서도 운영 가능한 결과물을 만드는 데 집중해 왔습니다.
```

---

## 사이트 구조

단일 페이지 또는 섹션 기반 SPA로 시작한다. 상세 페이지 라우팅은 필요해질 때 추가한다.

권장 섹션:

1. Hero
2. Profile Summary
3. Core Strengths
4. Timeline / Career
5. Selected Projects
6. Technical Skills
7. Infrastructure / Operations
8. Certifications / Education
9. Contact

---

## 섹션 상세

### 1. Hero

표시 내용:

- 이름: 박민재
- 한 줄 소개
- 12년 경력 강조
- Golang / Full-stack / Infra / Industrial Systems 키워드
- CTA: 메인 홈페이지, GitHub, 이메일

예시 문구:

```text
서비스와 현장을 함께 이해하는 풀스택/Golang 개발자
```

### 2. Profile Summary

핵심 요약:

- 총 12년 개발 경험
- 1인 총괄 개발 다수 수행
- Golang 기반 API/서버 개발
- React/Angular/TypeScript 기반 프론트엔드 개발
- Docker, Kubernetes, Nginx, AWS 기반 운영 경험
- MQTT, Modbus, RS232/RS422, Win32 API 등 장비/프로토콜 연동 경험
- Prometheus/Grafana/InfluxDB 기반 모니터링 경험

### 3. Core Strengths

카드 4개 정도로 정리한다.

- End-to-end Delivery: 요구사항 분석, 시스템 설계, DB, 프론트/백엔드, 배포까지 연결
- Golang Backend: API 서버, GPS 서버, 하이브리드 WebView/Wails 애플리케이션
- Infra / SRE: AWS, Kubernetes, Helm, Jenkins/GitLab, Harbor/ORAS, Nginx
- Industrial Systems: 자동차 검사기기, 수력 검침, 광선로 절체, Modbus/MQTT/Socket

### 4. Timeline / Career

최근 경력 중심으로 정리한다. 오래된 SI 파견 경력은 상세보다 요약으로 처리한다.

#### 클로우플레이크 / LG CNS 파트너 인프라 SRE 담당

기간: 2025.11 ~ 2026.05

역할:

- AWS 기반 인프라 운영 지원
- Kubernetes / Helm 운영
- GitLab + Jenkins 기반 CI/CD 파이프라인
- Harbor / ORAS 이미지 및 아티팩트 관리
- Spring Boot, Vue 3, PostgreSQL 기반 개발팀 협업 및 트러블슈팅
- LG CNS / LG.COM 성능 개선 TF 참여

키워드:

- AWS EC2, S3, ASG, ALB
- Kubernetes, Helm
- GitLab, Jenkins, CDP
- Harbor, ORAS
- WebPageTest, Lighthouse, RUM

#### 천하이너스 / 공공 수력 검침 시스템 웹 리뉴얼

기간: 2025.05 ~ 2025.08

역할:

- C# 데스크톱 환경에서 React/TypeScript 웹 환경으로 리뉴얼
- React 계층형 아키텍처 설계
- gRPC 스키마 기반 API 클라이언트 표준화
- grpc-web 채택을 위한 대안 비교 및 의사결정
- Nginx 정적 서빙, 리버스 프록시, 캐시, 압축, 보안 헤더 구성

키워드:

- React, TypeScript, Vite
- gRPC, grpc-web, Protocol Buffers
- Nginx, TLS/HTTPS, CI/CD

#### sm tech / 수력 고속저장 데이터 분석 및 송수신 시스템

기간: 2025.02 ~ 2025.04

역할:

- 요구사항 분석부터 배포까지 1인 총괄 개발
- 시계열 데이터 분석 및 모니터링 구축
- Windows/Linux 환경 인프라 설계
- Socket, MQTT 기반 실시간 데이터 처리
- Golang 기반 하이브리드 WebView 프로그램
- React/TypeScript 프론트엔드 설계

키워드:

- Golang, React, TypeScript
- Grafana, Prometheus, InfluxDB
- k3s, Docker Compose
- MQTT, Socket

#### 큐로테크 / 자동차 검사기기 및 해외 솔루션

기간: 2018.07 ~ 2024.11

역할:

- 자동차 검사기기 소프트웨어 개발
- ABS, SUS, Headlight, Gas, Smoke 등 검사 장비 연동
- RS232, RS422, WebSocket, Win32 API 기반 통신 구현
- 필리핀, 베트남, 몽골 등 해외 솔루션 개발/테스트/유지보수
- Golang 백엔드, Wails 기반 경량 애플리케이션
- Angular / TypeScript 프론트엔드
- MariaDB, MS Access, SQLite 등 데이터 관리
- NSIS 기반 설치/배포 자동화
- AWS, Docker Compose, Prometheus/Grafana, Nginx 유지보수 경험

키워드:

- Golang, Wails
- Angular, TypeScript
- RS232, RS422, WebSocket, Win32 API
- MariaDB, SQLite, MS Access
- NSIS, AWS, Docker Compose, Nginx

#### 알엠테크 / 광선로 절체 제어 및 모니터링

기간: 2017.09 ~ 2018.05

역할:

- 세종시 광선로 절체 제어/모니터링 시스템 개발
- TCP/IP 및 Modbus 기반 통신 구현
- Node Express 서버 개발
- Angular 2 + TypeScript 기반 WebView 형태 UI 개발
- SQLite 기반 데이터 처리

키워드:

- Node.js, Express
- Angular 2, TypeScript
- TCP/IP, Modbus
- SQLite

#### 에이치탑 / Android 앱 및 ERP 자동화

기간: 2017.02 ~ 2017.08

역할:

- Android 앱 기획/설계/개발 리드
- 2명 팀원과 협업
- PHP 기반 웹 크롤링 및 ERP 자동 입력 자동화

#### AVP / Digital Sign DID 광고 솔루션

기간: 2016.03 ~ 2016.09

역할:

- DID 광고 솔루션 서버 개발
- REST API 및 컨트롤 서버 구성
- CGV DID 광고판 납품 및 LG U+ 광고 솔루션 지원
- 관리자 페이지 개발
- 원격 업데이트 및 기기 상태 모니터링

키워드:

- Spring, AngularJS/Vue.js
- MyBatis, MySQL
- REST API

#### 플러스정보통신 / 통신판매 솔루션 및 ERP

기간: 2014.04 ~ 2016.01

역할:

- PHP/C# 기반 기존 시스템을 Java Spring 기반으로 재개발
- 통신판매 관리자/고객 유치 홈페이지 구축
- 딜러별 서브도메인 홈페이지 제공
- 회원 관리, 상품 관리, ERP 기능 개발

키워드:

- Java Spring
- HTML/CSS/JavaScript
- MySQL, MyBatis
- DNS/서브도메인 운영

### 5. Selected Projects

경력과 중복되더라도 프로젝트 카드로 재구성한다.

대표 프로젝트 후보:

- 공공 수력 검침 시스템 웹 리뉴얼
- 수력 고속저장 데이터 분석/송수신 시스템
- 자동차 검사기기 소프트웨어
- 해외 자동차 검사 솔루션
- 광선로 절체 모니터링 시스템
- DID 광고 솔루션
- 통신판매 ERP / 딜러 홈페이지 시스템
- LG.COM 성능 개선 TF

각 프로젝트 카드 필드:

- 프로젝트명
- 문제/목표
- 담당 역할
- 사용 기술
- 결과/성과

성과는 수치가 불확실하면 “개발 속도 개선”, “유지보수성 향상”처럼 과하지 않게 표현한다.

### 6. Technical Skills

분류:

- Backend: Golang, Node.js, Java Spring, REST API, gRPC-Web
- Frontend: React, TypeScript, Angular, AngularJS, Vue.js, Vite, Next.js
- Infra / DevOps: Docker, Docker Compose, Kubernetes, k3s, Helm, AWS, Nginx, Jenkins, GitLab CI/CD
- Observability: Prometheus, Grafana, InfluxDB, RUM, Lighthouse, WebPageTest
- Database: PostgreSQL, MariaDB, MySQL, SQLite, MS Access, RDBMS
- Industrial / Protocol: MQTT, Modbus, TCP/IP, Socket, RS232, RS422, Win32 API
- Desktop / Installer: Wails, WebView, NSIS, Windows application

### 7. Certifications / Education

공개 가능한 범위에서 간단히 표시한다.

자격증:

- 정보처리기능사
- OCJP
- 정보기기운용기능사
- 워드프로세서 1급

교육:

- JAVA 스마트 웹 개발자 과정

학력은 포트폴리오 핵심이 아니므로 자세히 강조하지 않는다.

### 8. Contact

표시:

- 이메일: `kankala86@gmail.com`
- 메인 사이트: `https://kankala.net`
- GitHub: `https://github.com/kankala`

---

## 디자인 방향

메인 홈페이지보다 정보량이 많으므로 다음 구성을 권장한다.

- 라이트 기반의 문서형 포트폴리오
- 섹션별 명확한 타이포그래피
- 타임라인과 프로젝트 카드 중심
- 모바일에서 긴 경력을 접기/펼치기 또는 카드형으로 정리
- 신뢰감 있는 차분한 색상 사용
- 과한 애니메이션은 피하고 읽기 편한 정보 구조 우선

시각 언어:

- 메인 홈페이지와 연결되는 블루 계열 유지
- 포트폴리오 쪽은 더 문서적이고 상세한 레이아웃
- `kankala.net`과 같은 브랜드 계열이지만 독립 사이트로 느껴지게 구성

---

## 기술 구현 계획

초기 구현은 `kankalanet`과 동일한 스택을 사용한다.

```text
Vite + React + TypeScript 7 + vite-plugin-svgr
```

이유:

- 정적 포트폴리오 사이트에 충분함
- 빠른 빌드/배포
- Docker/nginx 배포 구조 재사용 가능
- Synology 운영 방식 단순화

필수 파일:

```text
.github/workflows/docker-publish.yml
nginx/default.conf
public/favicon.svg
public/og-image.svg
public/robots.txt
src/App.tsx
src/App.css
src/index.css
src/main.tsx
.dockerignore
Dockerfile
docker-compose.yml
index.html
package.json
package-lock.json
tsconfig.json
tsconfig.app.json
tsconfig.node.json
vite.config.ts
README.md
SYNOLOGY.md
```

---

## Docker / Synology 기준

로컬/운영 포트:

```yaml
services:
  portfolio-kankalanet:
    image: ghcr.io/kankala/portfolio-kankalanet:latest
    ports:
      - "3001:80"
    restart: unless-stopped
```

Synology Reverse Proxy:

```text
https://portfolio.kankala.net -> http://127.0.0.1:3001
```

메인 사이트와의 분리:

```text
https://kankala.net           -> http://127.0.0.1:3000
https://portfolio.kankala.net -> http://127.0.0.1:3001
```

GHCR는 public image로 운영해 Synology에서 인증 없이 pull한다.

멀티아키텍처 publish:

- `linux/amd64`
- `linux/arm64`

---

## SEO 기본값

title:

```text
박민재 포트폴리오 | Golang 풀스택 개발자
```

description:

```text
12년 경력의 풀스택/Golang 개발자 박민재 포트폴리오. 웹, 인프라, 산업 장비, DevOps, 모니터링, 데스크톱 애플리케이션까지 실제 운영 가능한 시스템을 구현해 왔습니다.
```

canonical:

```text
https://portfolio.kankala.net/
```

Open Graph:

- title
- description
- image
- url

---

## 구현 순서

| 단계 | 내용 |
|---|---|
| 1 | Vite React TypeScript 프로젝트 파일 구성 |
| 2 | TypeScript 7 기준 tsconfig 정리 |
| 3 | vite-plugin-svgr 설정 |
| 4 | 이력서 기반 공개 콘텐츠 데이터 정리 |
| 5 | Hero/Profile/Core Strengths 섹션 구현 |
| 6 | Career Timeline 구현 |
| 7 | Selected Projects 카드 구현 |
| 8 | Technical Skills 섹션 구현 |
| 9 | Certifications / Education / Contact 구현 |
| 10 | 반응형 스타일 구현 |
| 11 | SEO meta, favicon, og-image, robots.txt 구성 |
| 12 | nginx/default.conf 작성 |
| 13 | Dockerfile, .dockerignore, docker-compose.yml 작성 |
| 14 | GitHub Actions GHCR 멀티아키텍처 publish 작성 |
| 15 | README.md, SYNOLOGY.md 작성 |
| 16 | `npx tsc --noEmit` 확인 |
| 17 | `npm run build` 확인 |
| 18 | 로컬 미리보기 URL을 사용자에게 제공하고 디자인 확인 받기 |
| 19 | Podman/Docker 컨테이너 빌드 및 `3001:80` 확인 |
| 20 | 커밋/푸시 및 GitHub Actions 성공 확인 |
| 21 | Synology Container Manager Project 배포 |
| 22 | Reverse Proxy 연결 및 `https://portfolio.kankala.net` 확인 |

---

## 검증 체크리스트

- 개인정보 비공개 항목이 페이지에 포함되지 않았는지 확인
- `npx tsc --version`이 TypeScript 7.x 출력
- `npx tsc --noEmit` 성공
- `npm run build` 성공
- 데스크톱/모바일 레이아웃 확인
- 사용자에게 Windows 브라우저 접근 가능한 preview URL 제공 후 확인 받기
- Docker/Podman image build 성공
- 컨테이너 실행 후 `http://localhost:3001` HTTP 200
- 임의 경로 SPA fallback 확인
- `/favicon.svg` 응답 확인
- GitHub Actions 성공
- GHCR `latest` manifest에 `linux/amd64`, `linux/arm64` 포함
- Synology에서 public GHCR image pull 성공
- `https://portfolio.kankala.net` 접속 성공
