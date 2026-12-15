# 디자인 시스템 적용 검증 체크리스트

AdminLTE v3 기반 공용 디자인 시스템을 프로젝트에 적용한 후, 아래 체크리스트로 빠짐없이 검증합니다.

---

## 1. 전역 토큰

- [ ] **색상**: primary(#007bff), success(#28a745), warning(#ffc107), danger(#dc3545), info(#17a2b8) 적용 확인
- [ ] **배경**: app-bg(#f4f6f9), content-bg(#ffffff), navbar-bg(#ffffff)
- [ ] **텍스트**: body(#212529), muted(#6c757d), heading(#1f2d3d)
- [ ] **보더**: border(#dee2e6), input-border(#ced4da), input-focus(#80bdff)
- [ ] **폰트**: Pretendard 로드 확인, fallback 스택 적용

## 2. 타이포그래피

- [ ] **본문 폰트 사이즈**: UI 컴포넌트 14px, body 텍스트 16px
- [ ] **h1~h6**: 컴팩트 사이즈 (h1:1.5rem ~ h6:0.8125rem), weight 600, color #1f2d3d
- [ ] **폼 라벨**: 14px
- [ ] **테이블 헤더/본문**: 14px
- [ ] **사이드바 메뉴**: 14px

## 3. 레이아웃

### 사이드바
- [ ] 배경: #343a40, 너비 250px, 접힘 시 74px
- [ ] 메뉴 항목: radius 4px, 좌우 8px 간격
- [ ] 활성 메뉴: 흰색 배경(rgba 0.9), 다크 텍스트(#343a40)
- [ ] 호버: #494e53 배경, 흰 텍스트
- [ ] 서브메뉴: rgba(0,0,0,0.15) 배경
- [ ] 스크롤바: 6px 얇은 다크(#4b545c)
- [ ] 로고 영역: 높이 57px, 하단 보더 #4b545c
- [ ] **하위 경로에서도 메뉴 활성화** (prefix 매칭)

### 네비바
- [ ] 높이: 57px, 배경 흰색
- [ ] 하단 보더: 1px solid #dee2e6
- [ ] 그림자: navbar shadow 적용

### 콘텐츠 영역
- [ ] 일반 페이지: 흰 배경, radius 4px, card shadow
- [ ] 대시보드: 배경/그림자 없음 (app-bg 노출)
- [ ] margin: 16px, padding: 20px

## 4. 컴포넌트

### 버튼
- [ ] 패딩: 0.375rem 0.75rem, radius 4px, no box-shadow
- [ ] primary: #007bff, hover #0069d9, **hover 시 흰 텍스트 유지 확인**
- [ ] default: border #ced4da, hover 시 파란 테두리+텍스트
- [ ] danger: #dc3545 단색 배경, hover #c82333, **hover 시 흰 텍스트 유지 확인** (파란색으로 변하면 안 됨)
- [ ] danger + default 조합 (`.ant-btn-dangerous.ant-btn-default`): 동일하게 빨간 단색
- [ ] link danger: 빨간 텍스트, hover 진한 빨간
- [ ] small: padding 0.25rem 0.5rem, font 0.875rem, radius 0.2rem
- [ ] **폼 버튼 순서**: 취소/목록으로 → 삭제 → 저장 (저장이 항상 우측)
- [ ] **폼 버튼 위치**: 페이지 레벨 폼에서 우측 정렬 (`justify-content: flex-end`)

### 검사 상태 버튼
- [ ] `.insp-btn-pass`: 테두리/텍스트 #52c41a, hover 시 배경 #52c41a + 흰 텍스트
- [ ] `.insp-btn-fail`: 테두리/텍스트 #ff4d4f, hover 시 배경 #ff4d4f + 흰 텍스트
- [ ] `.insp-btn-pending`: 테두리/텍스트 #8c8c8c, hover 시 배경 #8c8c8c + 흰 텍스트
- [ ] CSS 우선순위: `.ant-btn.insp-btn-*:not(:disabled):hover` (CSS-in-JS 오버라이드 필수)

### 태그/배지
- [ ] 단색 배경 + 흰 텍스트 (warning만 다크 텍스트)
- [ ] 폰트: 12px, weight 700
- [ ] padding: 3px 8px, radius 4px, border 없음
- [ ] color prop 없는 기본 태그: #6c757d 회색
- [ ] **color prop 없는 기본 태그**: #6c757d 회색 배경 확인 (Ant Design 기본 연한색이 아닌지)
- [ ] 색상별 확인: blue(#007bff), success/green(#28a745), processing/cyan(#17a2b8), warning/gold/orange(#ffc107), error/red(#dc3545), default(#6c757d), purple(#6f42c1)

### 테이블
- [ ] 헤더: #f8f9fa 배경, weight 600, 하단 2px 보더
- [ ] 셀 패딩: 8px 12px
- [ ] 줄무늬: 짝수 행 #fafafa
- [ ] 호버: #f8f9fa
- [ ] 행 구분선: 1px solid #dee2e6

### 페이지네이션
- [ ] 중앙 정렬
- [ ] active: #007bff 배경 + 흰 텍스트
- [ ] hover: #e9ecef 배경
- [ ] border: #dee2e6, radius 4px
- [ ] 이전/다음 버튼 동일 스타일
- [ ] 총 건수: 타이틀 우측에 작게 표시 (페이지네이션에서 제거)

### 카드
- [ ] radius 4px, card shadow, body padding 1.25rem
- [ ] 콘텐츠 영역과 중복되는 내부 Card 제거 확인
- [ ] 섹션 구분용 Card: 그림자 없이 연한 배경(#f8f9fa) 처리
- [ ] DashboardCard: accentColor prop으로 3px 상단 보더 지원

### 모달
- [ ] 브라우저 정중앙 배치
- [ ] radius 4px, shadow-md
- [ ] 헤더/푸터 구분선 없음
- [ ] 타이틀: 1.125rem, weight 600, #1f2d3d
- [ ] 타이틀과 닫기 버튼 일직선 정렬
- [ ] body padding: 4px 20px 20px
- [ ] 등장 애니메이션: scale 0.95→1.0, opacity fade
- [ ] 폼 footer 버튼 순서: 취소 → 삭제 → 저장

### 폼 입력 요소
- [ ] border: #ced4da, radius 4px
- [ ] 포커스: border #80bdff, ring rgba(0,123,255,0.25)
- [ ] **DatePicker 포커스**: 동일 포커스 스타일 적용 확인
- [ ] 폰트 14px (input, select, picker, number, dropdown 항목 모두)
- [ ] **select 인풋 내부 텍스트**: 14px 확인 (CSS-in-JS 우선순위 주의, ConfigProvider fontSize로 해결)
- [ ] select 드롭다운 내 옵션도 14px 확인
- [ ] InputNumber 내부 input도 14px 확인
- [ ] Form.Item 간격: mb 12px, label pb 2px

### 검색 툴바
- [ ] gap 8px, mb 16px
- [ ] 검색 필드 있을 때: 툴바 우측에 액션 버튼
- [ ] 검색 필드 없을 때: 타이틀과 같은 줄에 액션 버튼

## 5. 페이지별 확인

### 리스트 페이지
- [ ] 타이틀 + 총건수(작게) 한 줄
- [ ] 등록 버튼 위치 일관성
- [ ] 행 클릭 시 수정/상세 이동 또는 모달 열림
- [ ] 사이드바 메뉴 활성화 유지 (상세 페이지 포함)

### 폼 페이지 (페이지 레벨)
- [ ] 브레드크럼 타이틀: `메뉴명(#999) / 페이지명` 형식
- [ ] 내부 Card 중복 없음 (.page-box만 사용)
- [ ] **Row/Col 2~3열 레이아웃**, `Form style={{ maxWidth: 'none' }}`
- [ ] 라벨: `labelCol={{ flex: '120px' }}`, `labelAlign="left"`
- [ ] 전체 너비 필드 (첨부파일, 비고): `Col span={24}`
- [ ] **버튼 우측 정렬** (`justify-content: flex-end`), `maxWidth: 'none'` div 안에 배치
- [ ] 버튼 순서: 목록으로 → 삭제 → 저장

### 드로워 폼
- [ ] **너비 720px** (기본)
- [ ] **destroyOnClose**: 항상 true
- [ ] **embedded prop**: 드로워 안 폼 컴포넌트에 `embedded` 전달 (page-box 생략, 타이틀 h3)
- [ ] onSaved 콜백: 드로워 닫기 + 목록 갱신
- [ ] 필드 7개 이상 폼에 사용

### 모달 폼
- [ ] 필드 3~6개 이하인 폼만 모달 사용
- [ ] width 480px
- [ ] 등록/수정 전환 정상 동작
- [ ] 닫힘 시 폼 리셋 (destroyOnClose 또는 form.resetFields)
- [ ] 삭제 버튼이 있는 모달: 커스텀 footer로 취소 → 삭제 → 저장 순서

### 뷰 모드 우선 (View-mode-first)
- [ ] 상세 페이지는 **읽기 전용(Descriptions)** 으로 먼저 표시
- [ ] 편집 버튼 클릭 시 Form으로 전환 (조건부: 상태가 편집 가능일 때만)
- [ ] 뷰 모드: `Descriptions column={2} bordered size="small"`
- [ ] 편집 모드: `Form` + `Row/Col` 레이아웃

### 로그인/비밀번호 페이지
- [ ] 배경: #f4f6f9
- [ ] 카드 그림자: card shadow 토큰
- [ ] 중앙 정렬

## 6. 반응형/브라우저

- [ ] 사이드바 접힘 동작 정상
- [ ] 콘텐츠 영역 marginLeft 전환 부드러움
- [ ] 모달 중앙 배치 유지

---

## 사용 방법

1. 프로젝트에 디자인 시스템 적용 후, 이 체크리스트를 순서대로 확인
2. 불일치 항목 발견 시 수정하고 `design-system-updates.md`에 기록
3. 프로젝트별 커스터마이징이 필요한 경우 해당 항목에 메모 추가
