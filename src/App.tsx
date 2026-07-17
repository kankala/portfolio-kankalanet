import React, { useEffect } from 'react'

const email = 'kankala86@gmail.com'

const summaryStats = [
  { value: '12년', label: '개발 및 운영 경험' },
  { value: '1인 총괄', label: '요구사항부터 배포까지' },
  { value: 'Golang', label: '서버, API, WebView 앱' },
  { value: 'Infra', label: 'AWS, Kubernetes, Nginx' },
]

const strengths = [
  {
    title: 'End-to-end Delivery',
    text: '요구사항 분석, 시스템 설계, DB, 프론트엔드, 백엔드, 배포와 운영 확인까지 한 흐름으로 정리합니다.',
  },
  {
    title: 'Golang Backend',
    text: 'API 서버, GPS 서버, 장비 연동 서버, Wails/WebView 기반 경량 응용 프로그램을 Golang 중심으로 구현했습니다.',
  },
  {
    title: 'Infra / SRE',
    text: 'AWS, Kubernetes, Helm, Jenkins/GitLab, Harbor, ORAS, Nginx, 모니터링 환경을 다루며 운영 조건을 함께 봅니다.',
  },
  {
    title: 'Industrial Systems',
    text: '자동차 검사기기, 수력 검침, 광선로 절체처럼 현장 장비와 통신 프로토콜이 포함된 시스템을 경험했습니다.',
  },
]

const careers = [
  {
    period: '2025.11 - 2026.05',
    company: '클로우플레이크',
    title: 'LG CNS 파트너 인프라 SRE 담당',
    points: [
      'AWS EC2, S3, Auto Scaling Group, Application Load Balancer 기반 인프라 운영 지원',
      'Kubernetes와 Helm 기반 컨테이너 운영 및 배포 패키지 관리',
      'GitLab과 Jenkins를 연동한 CI/CD 파이프라인 및 CDP 운영',
      'Harbor와 ORAS를 활용한 이미지 및 아티팩트 저장소 관리',
      'LG.COM 성능 개선 TF에서 WebPageTest, Lighthouse, RUM 기반 병목 분석 참여',
    ],
    tags: ['AWS', 'Kubernetes', 'Helm', 'Jenkins', 'Harbor', 'Lighthouse'],
  },
  {
    period: '2025.05 - 2025.08',
    company: '천하이너스',
    title: '공공 수력 검침 시스템 웹 리뉴얼',
    points: [
      'C# 데스크톱 기반 업무를 React, TypeScript, Vite 기반 웹 구조로 리뉴얼',
      '페이지, 도메인, 컴포넌트, 공통 유틸 계층을 나누는 React 아키텍처 설계',
      'gRPC 스키마 기반 API 클라이언트 표준화 및 grpc-web 채택 의사결정',
      'Nginx 정적 서빙, 리버스 프록시, 캐시, 압축, 보안 헤더, CORS 구성',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'gRPC-Web', 'Nginx'],
  },
  {
    period: '2025.02 - 2025.04',
    company: 'sm tech',
    title: '수력 고속저장 데이터 분석 및 송수신 시스템',
    points: [
      '요구사항 분석부터 시스템 설계, DB, 프론트/백엔드, 배포까지 1인 총괄 수행',
      'Grafana, Prometheus, InfluxDB 기반 시계열 데이터 분석 및 모니터링 구축',
      'Windows/Linux 환경에서 k3s와 Docker Compose 기반 인프라 설계',
      '소켓 통신과 MQTT 기반 실시간 데이터 처리 구조 설계',
      'Golang 기반 하이브리드 WebView 프로그램 및 React/TypeScript 화면 개발',
    ],
    tags: ['Golang', 'React', 'MQTT', 'k3s', 'Prometheus', 'InfluxDB'],
  },
  {
    period: '2018.07 - 2024.11',
    company: '큐로테크',
    title: '자동차 검사기기 및 해외 솔루션',
    points: [
      'ABS, SUS, HEADLIGHT, GAS, SMOKE 등 다양한 자동차 검사 장비 소프트웨어 개발',
      'RS232, RS422, WebSocket, Win32 API 기반 하드웨어-소프트웨어 통신 구현',
      '필리핀, 베트남, 몽골 등 해외 솔루션 개발, 현지 테스트, 유지보수 수행',
      'Golang 백엔드와 Wails 기반 경량 애플리케이션, Angular/TypeScript 화면 개발',
      'MariaDB, MS Access, SQLite 데이터 관리 및 NSIS 설치 배포 자동화',
    ],
    tags: ['Golang', 'Wails', 'Angular', 'RS232', 'Win32 API', 'NSIS'],
  },
  {
    period: '2017.09 - 2018.05',
    company: '알엠테크',
    title: '세종시 광선로 절체 제어 및 모니터링',
    points: [
      'TCP/IP와 Modbus 프로토콜 기반 광선로 절체 제어 및 모니터링 시스템 개발',
      'Node Express 서버와 Angular 2, TypeScript 기반 WebView 형태 UI 개발',
      'SQLite 기반 데이터 처리 및 현장 운영 화면 구성',
    ],
    tags: ['Node.js', 'Express', 'Angular', 'Modbus', 'SQLite'],
  },
  {
    period: '2016.03 - 2016.09',
    company: 'AVP',
    title: 'Digital Sign DID 광고 솔루션',
    points: [
      'DID 광고 솔루션 서버, REST API, 컨트롤 서버 및 관리자 페이지 개발',
      'CGV DID 광고판 납품 및 LG U+ 광고 솔루션 지원',
      '광고 이미지/영상 업로드, 편성, 효과 분석, 지점별 기기 상태 확인, 원격 업데이트 구현',
    ],
    tags: ['Spring', 'AngularJS', 'REST API', 'MyBatis', 'MySQL'],
  },
  {
    period: '2014.04 - 2016.01',
    company: '플러스정보통신',
    title: '통신판매 솔루션 및 ERP',
    points: [
      'PHP/C# 기반 기존 시스템을 Java Spring 기반으로 재개발',
      '통신판매 관리자, 고객 유치 홈페이지, 딜러별 서브도메인 홈페이지 구축',
      '회원 관리, 상품 관리, ERP 기능과 운영 환경 구성',
    ],
    tags: ['Java Spring', 'MySQL', 'MyBatis', 'DNS', 'ERP'],
  },
]

const projects = [
  {
    number: '01',
    period: '2025',
    title: '공공 수력 검침 시스템 웹 리뉴얼',
    problem: 'C# 데스크톱 중심 업무를 브라우저에서 운영할 수 있는 구조로 전환해야 했습니다.',
    role: 'React 아키텍처, 공통 컴포넌트, API 클라이언트와 Nginx 운영 구성을 담당했습니다.',
    decisions: ['grpc-web 대안 비교 후 브라우저 직접 호출 방식 채택', '페이지·도메인·공통 계층 분리', '캐시·압축·보안 헤더 운영 기준 정리'],
    result: '화면과 통신 계층의 책임을 분리해 기능 추가와 유지보수가 가능한 웹 기반을 마련했습니다.',
    tags: ['React', 'TypeScript', 'gRPC-Web', 'Nginx'],
  },
  {
    number: '02',
    period: '2025',
    title: '수력 고속저장 데이터 분석 시스템',
    problem: '실시간 수집 데이터의 송수신, 저장, 분석, 모니터링과 현장 배포를 하나의 시스템으로 연결해야 했습니다.',
    role: '요구사항 분석부터 Golang/React 개발, 시계열 저장소, Windows·Linux 배포 환경까지 1인 총괄로 수행했습니다.',
    decisions: ['MQTT와 Socket 기반 실시간 처리 구조', 'InfluxDB 시계열 저장', 'k3s·Docker Compose 배포와 Prometheus·Grafana 관측'],
    result: '수집부터 운영 가시성까지 한 흐름으로 확인할 수 있는 현장형 시스템을 구축했습니다.',
    tags: ['Golang', 'MQTT', 'InfluxDB', 'k3s', 'Grafana'],
  },
  {
    number: '03',
    period: '2018 - 2024',
    title: '자동차 검사기기 및 해외 솔루션',
    problem: '여러 검사 장비의 서로 다른 통신 방식과 해외 현장의 설치·운영 조건을 함께 지원해야 했습니다.',
    role: '장비 통신, Golang 백엔드, Wails/Angular 화면, 데이터베이스와 설치 배포를 장기간 총괄했습니다.',
    decisions: ['RS232·RS422·WebSocket·Win32 API 장비 통신', 'Wails 기반 경량 데스크톱 앱', 'NSIS 설치 및 업데이트 흐름 자동화'],
    result: '필리핀·베트남·몽골 현장에서 테스트와 유지보수를 이어갈 수 있는 운영 기반을 제공했습니다.',
    tags: ['Golang', 'Wails', 'Angular', 'Win32 API', 'NSIS'],
  },
]

const skillGroups: Array<[string, string[]]> = [
  ['Backend', ['Golang', 'Node.js', 'Java Spring', 'REST API', 'gRPC-Web', 'Protocol Buffers']],
  ['Frontend', ['React', 'TypeScript', 'Angular', 'AngularJS', 'Vue.js', 'Vite', 'Next.js']],
  ['Infra / DevOps', ['Docker', 'Docker Compose', 'Kubernetes', 'k3s', 'Helm', 'AWS', 'Nginx', 'Jenkins', 'GitLab CI/CD']],
  ['Observability', ['Prometheus', 'Grafana', 'InfluxDB', 'RUM', 'Lighthouse', 'WebPageTest']],
  ['Database', ['PostgreSQL', 'MariaDB', 'MySQL', 'SQLite', 'MS Access', 'RDBMS']],
  ['Industrial / Desktop', ['MQTT', 'Modbus', 'TCP/IP', 'Socket', 'RS232', 'RS422', 'Win32 API', 'Wails', 'NSIS']],
]

const certifications = ['정보처리기능사', 'OCJP', '정보기기운용기능사', '워드프로세서 1급']
const education = ['JAVA 스마트 웹 개발자 과정']

function ExternalLabel() {
  return <span className="visually-hidden">새 창에서 열림</span>
}

export function App() {
  useEffect(() => {
    const id = decodeURIComponent(globalThis.location.hash.slice(1))
    if (!id) return

    void document.fonts.ready.then(() => {
      document.getElementById(id)?.scrollIntoView()
    })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <header className="site-header">
        <a className="brand" href="/">박민재</a>
        <nav aria-label="포트폴리오 섹션">
          <a href="#profile">요약</a>
          <a href="#projects">프로젝트</a>
          <a href="#career">경력</a>
          <a href="#skills">기술</a>
          <a href="#contact">연락</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title" id="top">
        <div className="hero__copy">
          <p className="eyebrow">Portfolio dossier</p>
          <h1 id="hero-title">서비스와 현장을 함께 이해하는 풀스택/Golang 개발자</h1>
          <p>
            웹 서비스, 산업 장비, 인프라 운영을 함께 경험하며 제한된 환경에서도 운영 가능한 결과물을 만드는 데 집중해 왔습니다.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href={`mailto:${email}`}>이메일 문의</a>
            <a className="button" href="https://kankala.net" rel="noreferrer" target="_blank">메인 사이트 <ExternalLabel /></a>
            <a className="button" href="https://github.com/kankala" rel="noreferrer" target="_blank">GitHub <ExternalLabel /></a>
          </div>
        </div>
        <aside className="hero__dossier" aria-label="핵심 요약">
          <div className="dossier-card">
            <span>Current focus</span>
            <strong>Golang · React · Infra · Industrial Systems</strong>
          </div>
          <dl className="stat-grid">
            {summaryStats.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="section section--intro" id="profile" aria-labelledby="profile-title">
        <div>
          <p className="eyebrow">Profile Summary</p>
          <h2 id="profile-title">기획과 개발, 배포와 운영 사이의 빈틈을 줄입니다.</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <p className="eyebrow">Selected Projects</p>
        <h2 id="projects-title">기술 목록보다, 문제를 끝까지 해결한 과정</h2>
        <p className="section-lead">공개 가능한 범위에서 목표, 담당 범위, 기술 선택과 운영 결과를 중심으로 정리했습니다.</p>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title}>
              <div className="project-card__meta"><span>{project.number}</span><span>{project.period}</span></div>
              <h3>{project.title}</h3>
              <dl className="project-facts">
                <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                <div><dt>Role</dt><dd>{project.role}</dd></div>
                <div><dt>Result</dt><dd>{project.result}</dd></div>
              </dl>
              <ul className="decision-list" aria-label={`${project.title} 핵심 기술 결정`}>
                {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
              </ul>
              <ul className="tag-list" aria-label={`${project.title} 기술 키워드`}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="career" aria-labelledby="career-title">
        <p className="eyebrow">Career Timeline</p>
        <h2 id="career-title">주요 경력과 실제 담당 범위</h2>
        <p className="section-lead">2014년부터 웹, 산업 장비, 인프라 운영을 오가며 맡은 핵심 업무를 최근 순으로 정리했습니다.</p>
        <div className="timeline">
          {careers.map((career) => (
            <article className="timeline-card" key={`${career.company}-${career.period}`}>
              <div className="timeline-card__meta">
                <span>{career.period}</span>
                <strong>{career.company}</strong>
              </div>
              <div className="timeline-card__body">
                <h3>{career.title}</h3>
                <ul className="point-list">
                  {career.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <ul className="tag-list" aria-label={`${career.title} 기술 키워드`}>
                  {career.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills" aria-labelledby="skills-title">
        <p className="eyebrow">Technical Skills</p>
        <h2 id="skills-title">웹, 인프라, 장비 연동을 함께 다룰 수 있는 스택</h2>
        <div className="skill-grid">
          {skillGroups.map(([title, items]) => (
            <article key={title}>
              <h3>{title}</h3>
              <ul className="tag-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--compact" aria-labelledby="cert-title">
        <div>
          <p className="eyebrow">Certifications / Education</p>
          <h2 id="cert-title">공개 가능한 자격 및 교육</h2>
        </div>
        <div className="credentials">
          <div><h3>Certifications</h3><ul className="cert-list">{certifications.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>Education</h3><ul className="cert-list">{education.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">프로젝트 범위와 운영 조건을 함께 정리하겠습니다.</h2>
        <div className="contact__links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href="https://kankala.net" rel="noreferrer" target="_blank">kankala.net <ExternalLabel /></a>
          <a href="https://github.com/kankala" rel="noreferrer" target="_blank">github.com/kankala <ExternalLabel /></a>
        </div>
      </section>
      </main>
      <footer className="site-footer">
        <div><strong>박민재</strong><p>Golang · Full-stack · Infra · Industrial Systems</p></div>
        <a href="#top">맨 위로</a>
        <details className="privacy-notice">
          <summary>개인정보·방문 통계 안내</summary>
          <div>
            <p>이 사이트는 개인정보를 직접 입력받는 양식을 제공하지 않습니다. 이메일로 전달한 정보는 문의 응답에 필요한 범위에서만 처리됩니다.</p>
            <p>서비스 품질 확인을 위해 Cloudflare의 보안·전송 및 집계형 방문 통계 기능이 사용될 수 있습니다. 외부 서비스에는 각 서비스의 개인정보처리방침이 적용됩니다.</p>
            <p><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Cloudflare 개인정보처리방침 <ExternalLabel /></a></p>
          </div>
        </details>
        <small>© 2026 Park Minjae. Last updated July 2026.</small>
      </footer>
    </>
  )
}

export default App
