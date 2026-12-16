// 사이트 전체 설정. 새 종류(kind)를 받으려면 KINDS 에 한 줄만 추가한다.

export const SITE = {
  name: '우리기획 디자인 시스템',
  description: '우리기획 사내 디자인 시스템과 SDK를 유형별로 모아 미리보기, 토큰, 적용 가이드를 보여 주는 카탈로그.',
  repo: 'https://github.com/dowebdev/design-systems',
};

/** 항목 종류. 키는 URL(/<kind>/<slug>/)과 entry.json 의 kind 값으로 쓰인다. */
export const KINDS = {
  'design-system': '디자인 시스템',
  sdk: 'SDK',
} as const;

/** 종류별 목록 페이지(/<kind>/) 제목 아래 설명. 없으면 일반 문구를 쓴다. */
export const KIND_LEADS: Partial<Record<keyof typeof KINDS, string>> = {
  'design-system': '우리기획 사내 디자인 시스템을 유형별로 모았습니다. 하나를 골라 미리보기, 토큰, 적용 가이드를 확인하세요.',
  sdk: '우리기획에서 쓰는 SDK를 모았습니다. 설치 방법과 API 문서를 확인하세요.',
};

/** 좌측 메뉴 묶음의 순서. 여기 없는 묶음 이름은 맨 뒤에 나온 순서대로 붙는다. */
export const NAV_ORDER = ['시작하기', '파운데이션', '컴포넌트', '화면 예제', '레퍼런스', '문서'];

/** manifest 카드 group → 메뉴 이름과 묶음. 여기 없는 group 은 이름 그대로 '화면 예제'에 들어간다. */
export const GALLERY_GROUPS: Record<string, { label: string; nav: string }> = {
  Colors: { label: '색', nav: '파운데이션' },
  Type: { label: '타이포그래피', nav: '파운데이션' },
  Spacing: { label: '간격·효과', nav: '파운데이션' },
  Brand: { label: '브랜드', nav: '파운데이션' },
  Foundations: { label: '토큰·테마', nav: '파운데이션' },
  Layout: { label: '레이아웃', nav: '컴포넌트' },
  Components: { label: '컴포넌트', nav: '컴포넌트' },
};

/** 영문 미리보기 이름을 한글로도 찾을 수 있게 하는 검색 별칭. 이름에 키가 들어 있으면 값이 색인에 더해진다. */
export const SEARCH_ALIASES: Record<string, string> = {
  button: '버튼',
  badge: '배지 뱃지',
  tag: '태그',
  avatar: '아바타 프로필',
  form: '폼 입력 인풋',
  table: '표 테이블',
  card: '카드',
  modal: '모달 팝업',
  drawer: '드로어 서랍',
  dropdown: '드롭다운 메뉴',
  alert: '알림 경고',
  tooltip: '툴팁',
  pagination: '페이지네이션 페이지',
  progress: '진행 프로그레스',
  skeleton: '스켈레톤 로딩',
  toggle: '토글 스위치',
  sidebar: '사이드바 메뉴',
  navbar: '상단바 내비게이션',
  breadcrumb: '경로 브레드크럼',
  color: '색 컬러',
  palette: '팔레트 색',
  type: '타이포 글꼴 폰트',
  spacing: '간격 여백',
  radi: '모서리 라운드',
  shadow: '그림자',
  elevation: '그림자 높이',
  icon: '아이콘',
  logo: '로고',
  dashboard: '대시보드',
};

export const TOKEN_KINDS: Record<string, string> = {
  color: '색',
  font: '글꼴',
  spacing: '간격',
  radius: '모서리',
  shadow: '그림자',
  other: '기타',
};
