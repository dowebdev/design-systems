import type { PreviewLoader } from "@/entities/pattern/model/pattern";

/**
 * One-line decision questions shown on the comparison index cards. Kept alongside scenarios
 * so every comparison guide carries its Korean prompt without pulling demos into the main bundle.
 */
const QUESTIONS: Readonly<Record<string, string>> = {
  "switch-checkbox": "설정을 즉시 반영할까, 모아서 저장할까?",
  "tabs-segmented-control": "콘텐츠를 바꿀까, 보기 방식을 바꿀까?",
  "modal-dialog-bottom-sheet": "결정을 받을까, 빠른 행동을 제공할까?",
  "toast-snackbar": "결과만 짧게 알릴까, 되돌리기 동작도 붙일까?",
  "tooltip-popover": "짧은 설명만 띄울까, 버튼과 옵션을 넣을까?",
  "spinner-skeleton": "로딩 중에 콘텐츠 윤곽을 보여줄까?",
  "radio-group-checkbox": "하나만 고를까, 여러 개를 고를까?",
  "chip-badge": "조건을 선택할까, 상태를 표시할까?",
  "number-stepper-slider": "정확한 단위로 조절할까, 범위에서 빠르게 고를까?",
  "hamburger-kebab": "전체 메뉴를 열까, 항목별 추가 동작을 열까?",
  "alert-dialog-toast": "흐름을 멈추고 확인받을까, 방해 없이 스쳐 알릴까?",
  "non-modal-popup-modal-dialog": "뒤 화면을 계속 쓸까, 응답 전까지 막아둘까?",
  "bottom-sheet-drawer": "아래에서 짧게 열까, 옆에서 넓게 열까?",
  "alert-banner-push-notification": "화면 안에서 알릴까, 앱 밖에서도 알릴까?",
  "alert-confirmation-dialog": "확인만 받을까, 진행 여부를 고르게 할까?",
  "helper-text-error-message": "입력 전에 규칙을 알릴까, 고칠 점을 알릴까?",
  "placeholder-label": "입력 예시를 보여줄까, 칸의 이름을 남겨둘까?",
  "autocomplete-search-suggestion": "입력 중인 단어를 완성할까, 관련 검색어를 제안할까?",
  "pagination-infinite-scroll": "쪽으로 이동할까, 아래로 계속 불러올까?",
  "progress-bar-step-indicator": "완료 비율을 보여줄까, 현재 단계를 보여줄까?",
  "accordion-read-more": "여러 항목 중 골라 펼칠까, 긴 글 하나를 펼칠까?",
  "filter-sort": "보이는 항목을 거를까, 순서만 바꿀까?",
  "kebab-meatballs": "세로 점으로 둘까, 가로 점으로 둘까?",
  "share-export": "다른 사람에게 보낼까, 파일로 꺼낼까?",
  "close-back": "떠 있는 창을 닫을까, 이전 화면으로 돌아갈까?",
  "refresh-undo": "새 데이터를 불러올까, 방금 작업을 취소할까?",
  "search-zoom-in": "내용을 찾을까, 대상을 크게 볼까?",
  "edit-compose": "있는 항목을 고칠까, 새 항목을 쓸까?",
  "dropdown-picker": "옵션 목록을 펼칠까, 전용 선택기를 열까?",
  "carousel-horizontal-scroll": "한 장씩 넘길까, 자유롭게 옆으로 밀까?",
  "top-bar-bottom-tab-bar": "화면 제목을 둘까, 주요 목적지를 전환할까?",
  "floating-action-button-sticky-action-bar": "주요 버튼 하나만 띄울까, 요약과 함께 고정할까?",
  "text-field-textarea": "짧은 값을 받을까, 여러 줄 문장을 받을까?",
  "password-otp": "반복해 쓰는 비밀번호일까, 일회성 인증번호일까?",
  "clear-show-password": "입력값을 비울까, 가린 값을 보여줄까?",
  "character-counter-max-length": "현재 길이를 보여줄까, 입력을 딱 잘라 막을까?",
  "numeric-keypad-keyboard": "숫자만 주로 입력할까, 문자와 기호도 입력할까?",
  "date-input-date-picker": "아는 날짜를 바로 칠까, 달력에서 고를까?",
  "required-optional": "반드시 받아야 할까, 건너뛰어도 될까?",
  "badge-notification-dot": "정확한 개수를 보여줄까, 새 소식 유무만 알릴까?",
  "onboarding-coach-mark": "전체 흐름을 소개할까, 화면 한 곳을 짚어줄까?",
  "dim-blur": "배경을 어둡게 눌러둘까, 흐리게 처리할까?",
  "like-wishlist": "콘텐츠에 반응할까, 관심 상품을 모아둘까?",
  "wishlist-cart": "나중에 다시 볼까, 지금 결제할 후보에 담을까?",
  "bookmark-like": "나중에 보려고 저장할까, 호감을 표시할까?",
  "follow-subscribe-to-notifications": "피드에 새 글을 모을까, 알림 조건을 정할까?",
  "share-copy-link": "보낼 곳을 고를까, 주소만 복사할까?",
  "rating-review": "점수만 빠르게 받을까, 경험 글까지 받을까?",
  "recently-viewed-wishlist": "열어 본 기록을 보여줄까, 직접 고른 항목을 모을까?",
  "like-reaction": "긍정 반응 하나만 둘까, 여러 감정을 고르게 할까?",
  "save-download": "앱 목록에 보관할까, 기기에 파일로 내려받을까?",
  "history-back-hierarchy-back": "방문 순서대로 돌아갈까, 상위 화면으로 올라갈까?",
  "fixed-header-sticky-header": "처음부터 상단에 붙일까, 스크롤 중 닿을 때 붙일까?",
  "breadcrumb-hierarchy-back": "전체 경로를 보여줄까, 한 단계 위로만 보낼까?",
  "popover-dropdown-menu": "옵션 패널을 띄울까, 바로 실행되는 메뉴를 열까?",
  "optimistic-ui-skeleton": "성공 결과를 먼저 반영할까, 뼈대를 먼저 보여줄까?",
  "select-dropdown-menu": "값을 고르는 건가요, 명령을 고르는 건가요?",
  "select-combobox": "펼쳐서 고를까, 쳐서 좁힐까?",
  "switch-toggle-button": "설정을 켜는 건가요, 도구를 눌러 두는 건가요?",
  "chip-tag": "사용자가 고르는 조건인가요, 내용에 붙은 분류인가요?",
  "tabs-accordion": "한 번에 하나만 볼까, 여러 개를 펼쳐 이어 볼까?",
  "modal-dialog-full-screen-page": "지금 화면 위에서 끝날까, 새 화면이 필요할까?",
  "archive-delete": "나중에 다시 꺼낼 일이 있나요?",
  "save-draft-publish": "나만 볼까, 모두에게 보여 줄까?",
  "lightbox-modal-dialog": "크게 보여 주려는 건가요, 답을 받으려는 건가요?",
};

/**
 * What each comparison asks the reader to try. Kept apart from the demo components so the
 * comparison pages can name every guide without pulling all demos into the main bundle;
 * the demos load on demand from their own chunk.
 */
const SCENARIOS: Readonly<Record<string, string>> = {
  "switch-checkbox": "이벤트 소식 수신을 켜고 저장이 필요한지 확인해 보세요.",
  "tabs-segmented-control": "받은 알림의 분류를 바꾸거나 읽지 않은 항목만 모아 보세요.",
  "modal-dialog-bottom-sheet":
    "배송 알림에 되돌릴 수 없는 삭제를 요청하거나 보관 옵션을 열어 보세요.",
  "toast-snackbar": "같은 알림을 보관한 뒤 되돌릴 수 있는지 확인해 보세요.",
  "tooltip-popover": "예상 배송일의 기준을 읽거나 배송일 계산 옵션을 바꿔 보세요.",
  "spinner-skeleton": "같은 프로필을 요청하고 기다리는 동안 표시되는 내용을 비교해 보세요.",
  "radio-group-checkbox": "주문서에서 배송 방법은 하나만, 배송 요청은 여러 개를 골라 보세요.",
  "chip-badge": "칩으로 배송 조건을 고르고, 배지로 읽지 않은 알림 수를 확인해 보세요.",
  "number-stepper-slider": "수량은 하나씩 정확히, 가격 상한은 범위 안에서 빠르게 정해 보세요.",
  "hamburger-kebab": "서비스 전체 메뉴와 주문 한 건의 추가 동작을 각각 열어 보세요.",
  "alert-dialog-toast": "확인해야 넘어가는 안내와 흐름을 끊지 않는 안내를 비교해 보세요.",
  "non-modal-popup-modal-dialog": "같은 쿠폰 안내를 연 채로 뒤의 담기 버튼을 눌러 보세요.",
  "bottom-sheet-drawer": "상품을 공유하는 짧은 작업과 카테고리를 옮기는 탐색을 비교해 보세요.",
  "alert-banner-push-notification":
    "화면 안에서 보이는 안내와 휴대폰 알림 영역으로 가는 안내를 비교해 보세요.",
  "alert-confirmation-dialog": "확인만 하면 되는 안내와 진행 여부를 고르는 질문을 비교해 보세요.",
  "helper-text-error-message":
    "입력 전 규칙 안내와, 짧은 비밀번호로 변경했을 때의 오류를 비교해 보세요.",
  "placeholder-label": "두 칸에 번호를 입력한 뒤에도 무엇을 쓰는 칸인지 알 수 있는지 보세요.",
  "autocomplete-search-suggestion":
    "입력 중에 완성해 주는 검색어와 결과 화면의 관련 검색어를 비교해 보세요.",
  "pagination-infinite-scroll": "같은 주문 내역을 쪽으로 넘기거나 아래로 이어 불러와 보세요.",
  "progress-bar-step-indicator": "사진 올리기의 진행률과 주문의 현재 단계를 비교해 보세요.",
  "accordion-read-more":
    "여러 질문 중 하나를 펼치는 것과 긴 설명 하나를 펼치는 것을 비교해 보세요.",
  "filter-sort": "같은 상품 목록에서 보이는 항목을 바꾸거나 순서만 바꿔 보세요.",
  "kebab-meatballs": "같은 주문 메뉴를 세로 점과 가로 점으로 열어 보세요.",
  "share-export": "같은 주문 내역을 누군가에게 보내거나 파일로 만들어 보세요.",
  "close-back": "떠 있는 창을 닫는 것과 이전 화면으로 돌아가는 것을 비교해 보세요.",
  "refresh-undo": "새 내용을 다시 불러오는 것과 방금 한 일을 취소하는 것을 비교해 보세요.",
  "search-zoom-in": "돋보기 모양 두 버튼이 무엇을 하는지 눌러 보세요.",
  "edit-compose": "있는 글을 고치는 것과 새 글을 쓰는 것을 비교해 보세요.",
  "dropdown-picker": "간단한 옵션은 펼쳐서, 날짜는 달력에서 골라 보세요.",
  "carousel-horizontal-scroll": "같은 추천 상품을 한 장씩 넘기거나 옆으로 밀어 보세요.",
  "top-bar-bottom-tab-bar": "화면 위의 제목 영역과 화면 아래의 주요 메뉴를 써 보세요.",
  "floating-action-button-sticky-action-bar":
    "띄운 버튼 하나와 아래에 고정한 가격·구매 영역을 비교해 보세요.",
  "text-field-textarea": "받는 분 이름과 여러 줄 배송 메모를 입력해 보세요.",
  "password-otp": "정해 둔 비밀번호와 문자로 받은 인증번호 칸을 비교해 보세요.",
  "clear-show-password": "입력값을 지우는 버튼과 값을 보이게 하는 버튼을 눌러 보세요.",
  "character-counter-max-length": "두 칸에 길게 입력해 보고 무엇이 다른지 보세요.",
  "numeric-keypad-keyboard": "두 칸을 눌러 어떤 키보드가 뜨는지 비교해 보세요.",
  "date-input-date-picker": "아는 날짜는 직접 입력하고, 배송일은 달력에서 골라 보세요.",
  "required-optional": "두 칸을 비워 둔 채로 다음을 눌러 보세요.",
  "badge-notification-dot": "새 알림이 올 때 숫자와 점이 어떻게 다른지 보세요.",
  "onboarding-coach-mark": "처음 안내 화면과 지금 화면의 한 곳을 짚는 안내를 비교해 보세요.",
  "dim-blur": "같은 창을 띄우고 배경이 어떻게 가려지는지 비교해 보세요.",
  "like-wishlist": "사진에 반응하는 하트와 상품을 모아 두는 하트를 눌러 보세요.",
  "wishlist-cart": "같은 셔츠를 찜하거나 장바구니에 담아 보세요.",
  "bookmark-like": "같은 글을 저장하거나 좋아요를 눌러 보세요.",
  "follow-subscribe-to-notifications":
    "계정을 팔로우하는 것과 알림 조건을 정하는 것을 비교해 보세요.",
  "share-copy-link": "받을 곳을 고르는 공유와 주소만 담는 링크 복사를 비교해 보세요.",
  "rating-review": "점수만 남기는 별점과 경험을 적는 리뷰를 비교해 보세요.",
  "recently-viewed-wishlist": "상품을 열어 보거나 직접 찜해 두 목록이 어떻게 쌓이는지 보세요.",
  "like-reaction": "좋아요 하나와 여러 감정 중 고르는 리액션을 비교해 보세요.",
  "save-download": "같은 영수증을 앱에 저장하거나 기기에 내려받아 보세요.",
  "history-back-hierarchy-back":
    "알림으로 바로 열린 무선 이어폰 화면에서 두 뒤로 버튼을 각각 눌러 보세요.",
  "fixed-header-sticky-header":
    "두 화면에서 아래로 스크롤해 상단 바가 언제 고정되는지 비교해 보세요.",
  "breadcrumb-hierarchy-back":
    "같은 무선 이어폰 화면에서 홈으로 바로 가거나 한 단계씩 올라가 보세요.",
  "popover-dropdown-menu":
    "같은 버튼에서 옵션을 조합하는 패널과 바로 실행되는 메뉴를 각각 열어 보세요.",
  "optimistic-ui-skeleton":
    "좋아요 누르기와 목록 불러오기에서 기다리는 체감이 어떻게 다른지 비교해 보세요.",
  "select-dropdown-menu":
    "배송 방법을 바꾸고 주문 관리 메뉴에서 항목을 골라 무엇이 남는지 비교해 보세요.",
  "select-combobox":
    "도시를 셀렉트에서 고르고, 콤보박스에 '대'를 쳐서 목록이 어떻게 줄어드는지 비교해 보세요.",
  "switch-toggle-button": "와이파이를 켜고 굵게를 눌러 두며 상태가 어떻게 보이는지 비교해 보세요.",
  "chip-tag": "무료배송 칩을 눌러 보고 #여름 태그를 눌러 무엇이 달라지는지 비교해 보세요.",
  "tabs-accordion": "상세와 리뷰 탭을 오가고 자주 묻는 질문을 두 개 펼쳐 보세요.",
  "modal-dialog-full-screen-page":
    "주소 삭제를 확인하고 새 주소 추가 화면으로 넘어가 보며 비교해 보세요.",
  "archive-delete": "메일 하나는 보관하고 하나는 삭제해 어디로 가는지 비교해 보세요.",
  "save-draft-publish": "같은 글을 임시 저장하고 게시해 누가 볼 수 있는지 비교해 보세요.",
  "lightbox-modal-dialog": "후기 사진을 크게 넘겨 보고 후기 신고 창에서 이유를 골라 보세요.",
};

export interface ComparisonGuide {
  readonly question: string;
  readonly scenario: string;
  readonly loadPreview: PreviewLoader;
}

const loadPreviews = () =>
  import("@/entities/pattern/catalog/comparisons/ComparisonDemos").then(
    (module) => module.COMPARISON_PREVIEWS,
  );

export const COMPARISON_GUIDES: Readonly<Record<string, ComparisonGuide>> = Object.fromEntries(
  Object.entries(SCENARIOS).map(([slug, scenario]) => [
    slug,
    {
      question: QUESTIONS[slug] ?? "",
      scenario,
      loadPreview: () =>
        loadPreviews().then((previews) => {
          const Preview = previews[slug];
          if (!Preview) throw new Error(`Missing comparison demo: ${slug}`);
          return Preview;
        }),
    },
  ]),
);
