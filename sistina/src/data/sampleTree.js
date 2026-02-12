const sampleTree = {
  nodes: [
    {
      id: "ct",
      label: "컴퓨팅 사고",
      category: "computing_thinking",
      data: {
        definition: "문제를 분해·추상화·패턴화하여 컴퓨터로 해결 가능한 형태로 변환하는 사고방식",
        importance: "high",
      },
      status: "available",
      position: { x: 400, y: 0 },
    },
    {
      id: "arch",
      label: "웹 아키텍처",
      category: "architecture",
      data: {
        definition: "클라이언트-서버, REST API, MVC 등 웹 서비스의 전체 구조를 설계하는 방법론",
        importance: "high",
      },
      status: "locked",
      position: { x: 400, y: 150 },
    },
    {
      id: "fe",
      label: "프론트엔드 기초",
      category: "module",
      data: {
        definition: "HTML/CSS/JS로 사용자 인터페이스를 구성하고 상호작용을 구현하는 영역",
        importance: "high",
      },
      status: "locked",
      position: { x: 150, y: 300 },
    },
    {
      id: "be",
      label: "백엔드 기초",
      category: "module",
      data: {
        definition: "서버 로직, 라우팅, 인증 등 클라이언트 요청을 처리하는 서버 측 개발",
        importance: "high",
      },
      status: "locked",
      position: { x: 650, y: 300 },
    },
    {
      id: "db_schema",
      label: "DB 스키마 설계",
      category: "schema",
      data: {
        definition: "데이터 모델을 정규화하고 테이블 관계를 정의하여 효율적 저장 구조를 설계",
        importance: "high",
      },
      status: "locked",
      position: { x: 650, y: 450 },
    },
    {
      id: "api_schema",
      label: "API 설계",
      category: "schema",
      data: {
        definition: "엔드포인트, 요청/응답 포맷, 상태코드 등 REST API 인터페이스를 정의",
        importance: "medium",
      },
      status: "locked",
      position: { x: 400, y: 450 },
    },
    {
      id: "component",
      label: "컴포넌트 설계",
      category: "module",
      data: {
        definition: "재사용 가능한 UI 단위로 분리하여 상태와 프롭스로 데이터 흐름을 관리",
        importance: "medium",
      },
      status: "locked",
      position: { x: 150, y: 450 },
    },
    {
      id: "auth",
      label: "인증/인가",
      category: "module",
      data: {
        definition: "JWT, 세션 등으로 사용자 신원을 확인하고 리소스 접근 권한을 제어",
        importance: "medium",
      },
      status: "locked",
      position: { x: 650, y: 600 },
    },
    {
      id: "deploy",
      label: "배포",
      category: "module",
      data: {
        definition: "Vercel, AWS 등 클라우드 플랫폼에 서비스를 빌드·배포하고 운영하는 과정",
        importance: "medium",
      },
      status: "locked",
      position: { x: 400, y: 750 },
    },
    {
      id: "error",
      label: "에러 핸들링",
      category: "exception",
      data: {
        definition: "try-catch, 에러 바운더리, HTTP 에러 응답 등 예외 상황을 안전하게 처리",
        importance: "medium",
      },
      status: "locked",
      position: { x: 150, y: 600 },
    },
    {
      id: "testing",
      label: "테스팅",
      category: "exception",
      data: {
        definition: "단위·통합·E2E 테스트로 코드 동작을 검증하고 회귀 버그를 방지",
        importance: "low",
      },
      status: "locked",
      position: { x: 400, y: 600 },
    },
  ],
  edges: [
    { id: "e-ct-arch", source: "ct", target: "arch", label: "requires", animated: true },
    { id: "e-arch-fe", source: "arch", target: "fe", label: "requires", animated: false },
    { id: "e-arch-be", source: "arch", target: "be", label: "requires", animated: false },
    { id: "e-be-db", source: "be", target: "db_schema", label: "requires", animated: false },
    { id: "e-arch-api", source: "arch", target: "api_schema", label: "requires", animated: false },
    { id: "e-fe-comp", source: "fe", target: "component", label: "requires", animated: false },
    { id: "e-db-auth", source: "db_schema", target: "auth", label: "requires", animated: false },
    { id: "e-be-auth", source: "be", target: "auth", label: "requires", animated: false },
    { id: "e-comp-error", source: "component", target: "error", label: "requires", animated: false },
    { id: "e-be-error", source: "be", target: "error", label: "requires", animated: false },
    { id: "e-api-testing", source: "api_schema", target: "testing", label: "requires", animated: false },
    { id: "e-error-testing", source: "error", target: "testing", label: "requires", animated: false },
    { id: "e-auth-deploy", source: "auth", target: "deploy", label: "requires", animated: false },
    { id: "e-testing-deploy", source: "testing", target: "deploy", label: "requires", animated: false },
  ],
};

export default sampleTree;
