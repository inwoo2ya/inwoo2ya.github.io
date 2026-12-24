/*
 * 포트폴리오 프로젝트 데이터
 * 2026-12 이인우 개발자 포트폴리오(PDF)의 프로젝트 01~11 내용을 그대로 옮겼습니다.
 * 내용을 고치려면 이 파일의 해당 항목만 편집하면 사이트에 바로 반영됩니다.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "01",
    category: "AI 협업 개발",
    title: "토스미·오픽미 개인 학습 커리큘럼",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.11 – 2026.12",
    role: "서버 설계·개발, Flutter 앱(Claude Code 활용)",
    stack: ["Express.js", "NestJS", "TypeScript", "Prisma", "MySQL", "Jest", "Flutter", "GetX", "Claude Code"],
    background:
      "목표 점수에 맞춰 매일 공부할 내용을 정해 주는 기능이 필요했지만, 앱을 만들 모바일 개발자가 공석이었습니다.",
    goal: "기획 요구사항 92개를 빠짐없이 옮겨, 모바일 개발자 없이 서버와 앱을 함께 출시하기",
    actions: [
      {
        title: "요구사항을 설계 문서로 정리",
        desc: "92개를 규칙, 근거, 확인 필요 항목으로 나누고 애매한 부분은 개발 전에 기획자와 합의",
      },
      {
        title: "학습 계획 규칙을 순수 함수로 분리",
        desc: "기획서의 예시 계획이 그대로 나오는지 Jest 테스트로 검증",
      },
      {
        title: "Flutter 구현은 Claude Code에 위임",
        desc: "기존 앱 구조, 규칙 문서, 서버 연동 문서를 기준으로 주고 화면 동작은 직접 확인",
      },
      {
        title: "실패와 동시 요청에 대비",
        desc: "진도 기록이 실패해도 답안 제출은 정상 처리하고, 동시 요청에도 마지막 단계는 한 번만 생성",
      },
    ],
    results: [
      { value: "2주", label: "서버부터 Flutter 앱까지 출시" },
      { value: "같은 달", label: "오픽미에도 같은 구조로 배포" },
      { value: "약 5만 건", label: "응시 기록을 분석해 예상 학습 시간 재산정" },
    ],
  },
  {
    id: "02",
    category: "생성형 AI 서비스",
    title: "Whisper STT 전사 정확도와 채점 안정성 개선",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.08 – 2026.09",
    role: "백엔드, STT 개선 전담",
    stack: ["NestJS", "Express.js", "TypeScript", "OpenAI Whisper", "SpeechSuper", "Jest"],
    background:
      "Whisper가 학습자의 문법 실수를 고쳐서 받아적어, 실제로 말한 것과 다른 문장으로 채점되고 있었습니다.",
    goal: "학습자가 말한 그대로 받아적게 하고, 채점 응답 시간도 함께 줄이기",
    actions: [
      {
        title: "실서비스 데이터로 원인 분석",
        desc: "전사 2,000건을 분석하고 프롬프트 21종을 비교",
      },
      {
        title: "지시문 대신 발화 예시로 전환",
        desc: "프롬프트를 앞 문장으로 받아들이는 Whisper의 특성을 파악해, 문법 실수가 섞인 실제 발화를 예시로 제공",
      },
      {
        title: "예외 출력 제거와 병렬 호출",
        desc: '예문 누출과 무음 녹음의 "um" 반복을 걸러내고, Whisper와 SpeechSuper를 동시에 호출',
      },
      {
        title: "점수 영향을 확인한 뒤 배포",
        desc: "60만 회 시뮬레이션으로 점수 분포 변화를 확인하고, 바로 끌 수 있는 스위치를 두고 배포",
      },
    ],
    results: [
      { value: "60% 감소", label: "문법 자동 보정 오류" },
      { value: "99.47%", label: "검증 표본 전사 일치율" },
      { value: "2.0~3.4초", label: "평균 응답 시간 (기존 5.2~6.6초)" },
    ],
  },
  {
    id: "03",
    category: "LLM 업무 자동화",
    title: "AI 기반 B2B 콜드메일 자동화",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.08 – 2026.11",
    role: "기획, 풀스택",
    stack: ["Next.js", "React Query", "shadcn/ui", "NestJS", "Prisma", "MySQL", "OpenAI Responses API", "SendGrid"],
    background:
      "영업팀이 잠재 고객사를 찾고 회사마다 맞춘 메일을 쓰는 데 많은 시간을 쓰고 있었습니다.",
    goal: "조사와 초안은 AI가 맡고, 발송 대상과 실제 발송은 담당자가 결정하는 구조 만들기",
    actions: [
      {
        title: "근거가 남는 리드 조사",
        desc: "웹 검색으로 기관, 담당 부서, 공개 이메일을 수집하고 근거마다 확인됨, 추정 등 상태를 표시",
      },
      {
        title: "효과 없는 LLM 단계 제거",
        desc: "토큰의 33%를 쓰면서 정상 리드의 60%를 걸러내던 검증 단계를 데이터로 확인하고 제거",
      },
      {
        title: "필요한 만큼만 AI 호출",
        desc: "담당자가 고른 후보에 대해서만 초안을 생성",
      },
      {
        title: "중복 발송과 작업 중단 방지",
        desc: "발송 결과를 건별로 기록해 재시도해도 중복이 없게 하고, 동시 실행 제한과 자동 복구 추가",
      },
    ],
    results: [
      { value: "1/34", label: "조사 1회당 비용" },
      { value: "281 → 110초", label: "조사 단계 소요 시간" },
      { value: "중복 발송 방지", label: "건별 기록으로 재시도해도 안전" },
    ],
  },
  {
    id: "04",
    category: "레거시 개선",
    title: "토스미·오픽미 어드민 기능 표준화",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.10",
    role: "어드민 프론트, 백엔드, 서비스 API",
    stack: ["Next.js App Router", "React 19", "TanStack Query", "NestJS", "Express.js", "Prisma", "MySQL", "Claude Code"],
    background:
      "같은 운영 업무인데 제품마다 어드민 기능과 동작이 달랐습니다. 검색 시 요청이 두 번 나가고, 새로고침하면 조건이 풀리는 문제도 있었습니다.",
    goal: "두 제품의 어드민을 같은 기능, 같은 동작으로 맞추고 반복되는 목록 코드 줄이기",
    actions: [
      {
        title: "규칙을 먼저 고정",
        desc: "목록과 effect 규칙을 CLAUDE.md에 정한 뒤 Claude Code로 60여 개 화면에 한 번에 적용",
      },
      {
        title: "목록 상태를 URL 기준으로 통일",
        desc: "검색, 정렬, 페이지를 공통 코드로 관리해 이중 요청, 뒤로가기, 새로고침 문제를 함께 해결",
      },
      {
        title: "중복 발급을 두 번 차단",
        desc: "쿠폰, 이용권, 문자는 화면에서 버튼을 잠그고 서버에서도 한 번 더 확인",
      },
      {
        title: "이력이 남는 삭제",
        desc: "soft delete로 통일하고 서비스 API 조회 조건에도 반영해 결제, 발송 이력 보존",
      },
    ],
    results: [
      { value: "60여 개", label: "같은 규칙으로 정리한 화면" },
      { value: "1,401줄 감소", label: "목록 관련 코드" },
      { value: "9개 기능", label: "두 제품에 똑같이 제공" },
    ],
  },
  {
    id: "05",
    category: "레거시 개선",
    title: "오픽미 타임딜 시스템 전환",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.07 – 2026.09",
    role: "풀스택 1인 (웹, API, 어드민 웹, 어드민 API)",
    stack: ["Next.js 16", "React 19", "TanStack Query", "NestJS 11", "Prisma 6", "MySQL", "Jest"],
    background:
      "타임딜 상품과 시간대가 웹 상수 파일에 있어 회차마다 코드를 고쳐 배포했습니다. 가격은 결제 서버가 따로 갖고 있어 웹과 판단이 어긋날 수 있었습니다.",
    goal: "운영자가 배포 없이 딜을 편성하고, 잘못된 가격으로 결제되는 경로 없애기",
    actions: [
      {
        title: "딜 편성을 어드민으로 이전",
        desc: "딜과 상품별 특가를 기간 단위로 편성하는 API와 화면을 만들고, 폼은 두 제품이 공용으로 사용",
      },
      {
        title: "가격 계산을 서버 함수 하나로 통합",
        desc: "상품 조회, 주문, 쿠폰이 함께 사용. 딜이 끝나면 null을 반환해 정가 결제를 차단",
      },
      {
        title: "딜 상태는 서버 시간으로 판정",
        desc: "카운트다운이 끝나면 서버에 다시 확인해 기기 시계 오차에 대응",
      },
      {
        title: "숨은 데이터 버그 수정",
        desc: "UTC와 KST가 9시간 어긋나던 문제와 NULL 값 상품이 조회에서 빠지던 문제 해결",
      },
    ],
    results: [
      { value: "배포 0회", label: "딜 편성에 필요한 배포" },
      { value: "1곳", label: "가격을 계산하는 지점" },
      { value: "2.2MB → 408KB", label: "타임딜 페이지 이미지 용량" },
    ],
  },
  {
    id: "06",
    category: "레거시 개선",
    title: "프로모션·카카오 알림톡 운영 설정 DB화",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.04 – 2026.07",
    role: "풀스택",
    stack: ["NestJS", "Express.js", "Prisma", "MySQL", "카카오 알림톡"],
    background:
      "프로모션과 알림톡 문구가 코드에 들어 있어, 내용이 바뀔 때마다 개발자가 고치고 배포했습니다.",
    goal: "운영자가 개발자와 배포 없이 프로모션과 알림톡을 직접 바꿀 수 있게 하기",
    actions: [
      {
        title: "프로모션을 3단계 데이터로 재설계",
        desc: "매달 코드로 만들던 것을 프로모션, 회차, 상품으로 나눠 어드민에서 생성, 수정, 종료",
      },
      {
        title: "알림톡을 DB 템플릿으로 이전",
        desc: "문구, 버튼, 발송 조건을 DB에서 관리",
      },
      {
        title: "두 서버의 발송 규칙 통일",
        desc: "Express(토스미)와 NestJS(오픽미)가 같은 규칙으로 발송",
      },
      {
        title: "발송과 결제 흐름 분리",
        desc: "알림톡 발송이 실패해도 결제는 정상 완료되도록 처리",
      },
    ],
    results: [
      { value: "300줄 삭제", label: "하드코딩 코드" },
      { value: "165줄 → 1줄", label: "가입 알림톡 발송 코드" },
      { value: "운영자가 직접", label: "프로모션 생성, 수정, 종료" },
    ],
  },
  {
    id: "07",
    category: "레거시 개선",
    title: "사내 공용 DB 패키지 구축",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.05 – 2026.06",
    role: "설계, 구축",
    stack: ["Prisma", "MySQL", "Docker", "GitHub Actions", "pnpm", "Node.js CLI"],
    background: "여러 서비스가 같은 DB를 쓰는데 Prisma 스키마는 레포마다 따로 있었습니다.",
    goal: "스키마와 마이그레이션을 한 곳에서 버전으로 관리하기",
    actions: [
      {
        title: "5개 DB를 패키지 하나로 통합",
        desc: "Prisma 스키마, 마이그레이션, 클라이언트를 함께 제공",
      },
      {
        title: "라벨 기반 릴리스 자동화",
        desc: "PR에 release 라벨을 달면 머지할 때 GitHub Actions가 버전 태그를 릴리스",
      },
      {
        title: "배포 방식 선택",
        desc: "GitHub Packages의 월 트래픽 한도(1GB)를 피해 private git URL과 태그로 배포",
      },
      {
        title: "역할을 나눈 CLI 제공",
        desc: "마이그레이션 생성은 패키지에서만 하고, 서비스에는 로컬 DB 실행과 적용 명령만 제공",
      },
    ],
    results: [
      { value: "5개 DB", label: "패키지 하나로 통합" },
      { value: "라벨 1개", label: "버전 릴리스에 필요한 작업" },
      { value: "1곳", label: "마이그레이션을 만드는 지점" },
    ],
  },
  {
    id: "08",
    category: "0→1 구축",
    title: "영업관리 CRM 설계·구축",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.07 – 2026.08",
    role: "PO, 풀스택",
    stack: ["Next.js", "React Query", "TailwindCSS", "NestJS", "Prisma", "MySQL", "Swagger", "AWS RDS"],
    background: "영업팀이 새로 생겼지만 관리 시스템이 없어, 영업 정보를 엑셀과 구두로만 관리했습니다.",
    goal: "신설 영업팀이 바로 쓸 수 있는 관리 시스템 만들기",
    actions: [
      {
        title: "관계형 데이터로 재설계",
        desc: "회사, 담당자, 계약, 영업 활동의 관계를 설계하고 API와 어드민 화면까지 구현",
      },
      {
        title: "데이터가 어긋나지 않게 저장",
        desc: "영업 활동 등록 시 4개 테이블을 한 트랜잭션으로 저장하고, 회사, 담당자, 계약 순으로 중복 확인",
      },
      {
        title: "기존 엑셀을 옮기는 일괄 등록",
        desc: "정상 행은 저장하고 오류 행만 엑셀로 돌려줘, 고친 뒤 다시 올릴 수 있게 구현",
      },
      {
        title: "공통 로직 분리",
        desc: "엑셀 날짜가 한국 시간과 어긋나던 문제를 고치고, 반복되던 삭제와 페이지네이션은 공통 서비스로 정리",
      },
    ],
    results: [
      { value: "0 → 1", label: "신설 영업팀의 첫 관리 시스템 구축" },
      { value: "설계부터 화면까지", label: "DB, API, 어드민을 직접 개발" },
      { value: "일괄 등록", label: "오류 행만 고쳐 다시 올리는 엑셀 업로드" },
    ],
  },
  {
    id: "09",
    category: "업무 자동화",
    title: "매출·KPI 일일 리포트 개편",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.11",
    role: "기획, 개발, 배포 1인",
    stack: ["TypeScript", "AWS Lambda", "EventBridge", "MySQL", "Google Sheets API", "Google Ads API", "Slack Block Kit"],
    background:
      "매일 오는 Slack 리포트에는 B2C 매출만 있었고 목표 매출은 코드에 박혀 있었습니다. B2B, KPI, 광고비는 담당자마다 따로 찾아봤습니다.",
    goal: "필요한 지표를 메시지 하나로 모으고, 목표가 바뀌어도 배포하지 않게 하기",
    actions: [
      {
        title: "5곳의 데이터를 4개 섹션으로 통합",
        desc: "운영 DB, 앱 스토어(iOS·Android), 재무 시트, 마케팅 시트, Google Ads를 한 메시지로 구성",
      },
      {
        title: "목표 매출은 재무 시트에서 조회",
        desc: "행 위치가 바뀌면 이름으로 다시 찾고, 시트를 못 읽으면 예비값으로 발송",
      },
      {
        title: "출처별 실패 격리",
        desc: '한 곳이 실패해도 리포트는 나가고, 실패한 칸에만 "확인 필요" 표시',
      },
      {
        title: "지표 기준 통일과 재검증",
        desc: "분자와 분모의 기준이 달랐던 재구매율을 건수로 통일하고 전 기간을 다시 계산해 대조",
      },
    ],
    results: [
      { value: "5곳 → 1개", label: "데이터 출처를 메시지 하나로" },
      { value: "배포 0회", label: "목표 매출이 바뀔 때" },
      { value: "실패 격리", label: "일부 출처가 실패해도 리포트 발송" },
    ],
  },
  {
    id: "10",
    category: "서비스 구축",
    title: "토스미·오픽미 학습 웹과 비회원 미니테스트",
    company: "티처케이",
    companyKey: "tchercare",
    period: "2026.10 – 2026.11",
    role: "풀스택",
    stack: ["Next.js", "TanStack Query", "MediaRecorder", "Web Audio API", "NestJS", "Express.js", "Prisma", "AWS S3"],
    background: "모의고사와 실전 문제는 Flutter 앱 전용이었습니다.",
    goal: "앱 학습 기능을 웹으로 옮기고 가입 전 체험 제공하기",
    actions: [
      {
        title: "기존 응시 엔진 재사용",
        desc: "제휴사용 엔진을 토스미 웹에 맞추고 같은 구조로 오픽미까지 확장. 백엔드 API는 그대로 유지",
      },
      {
        title: "모바일 브라우저 오디오 문제 해결",
        desc: "음성이 중간부터 재생되거나 소리가 작아지는 문제, 답변 첫 마디가 잘리는 문제 수정",
      },
      {
        title: "DB 조회 최적화",
        desc: "템플릿 목록을 불러올 때 121번 일어나던 조회를 3번으로 축소",
      },
      {
        title: "미니테스트 데이터 분리",
        desc: "체험 답안은 전용 테이블에 저장해 기존 통계와 분리하고, 가입하면 마지막 응시를 계정에 연결",
      },
    ],
    results: [
      { value: "5.6 → 0.32초", label: "템플릿 API 최대 응답 시간" },
      { value: "121 → 3번", label: "템플릿 목록 DB 조회" },
      { value: "180 → 145개", label: "정리 후 학습 영역 파일 수" },
    ],
  },
  {
    id: "11",
    category: "업무 자동화",
    title: "MAS·MAS_V2 모니터링 자동화 시스템",
    company: "라바웨이브",
    companyKey: "lavaweb",
    period: "2023.08 – 2023.12, 2025.01 – 2025.04",
    role: "PO, 풀스택",
    stack: ["Next.js", "Recoil", "React Query", "Highcharts", "NestJS", "Puppeteer", "TypeORM", "MariaDB", "Docker", "Jenkins", "Nginx"],
    background: "마케팅팀이 자사 관련 키워드를 매일 직접 검색해 확인했고, 새벽 시간대는 놓치고 있었습니다.",
    goal: "키워드 확인을 자동화하고 새벽에도 알림 받기",
    actions: [
      {
        title: "기획 문서부터 직접 작성",
        desc: "플로우차트, 요구사항 명세, API 명세, ERD를 작성하고 개발까지 진행",
      },
      {
        title: "수집과 알림 자동화",
        desc: "Puppeteer 크롤링을 NestJS Cron으로 30분마다 실행하고, 새 게시물은 Google Chat으로 바로 알림",
      },
      {
        title: "사용자 피드백으로 V2 고도화",
        desc: "지표 시각화, 엑셀 다운로드, 공식 채널 관리를 추가하고 수집 정확도와 속도 개선",
      },
      {
        title: "보안과 배포",
        desc: "플랫폼 계정 정보를 암호화하고 Jenkins, Docker로 배포 환경 구축",
      },
    ],
    results: [
      { value: "1~2시간 → 15분", label: "마케팅팀 키워드 확인 업무" },
      { value: "24시간", label: "새벽을 포함한 자동 모니터링" },
      { value: "V1 → V2", label: "사용자 피드백으로 기능 확장" },
    ],
  },
];
