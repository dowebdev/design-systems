/* 견본 카드 공통 준비 - 카드는 스타일을 적지 않고 components/basic-ui.js 의 요소로만 그린다(스토리북 story 와 같은 모양).
   쓰는 법: <head> 에 <script src="_card.js"></script>, <body class="admin-root"><div id="root"></div>
            <script>card(({ h, ui }) => h(ui.Button, { variant: "primary" }, "저장"))</script> */
(function () {
  var base = "../";
  // 글꼴·토큰·요소 모양(진입점 하나), 아이콘, React, 요소 묶음 - 차례대로 불러온다
  document.write(
    '<link rel="stylesheet" href="' + base + 'colors_and_type.css">' +
    '<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">' +
    '<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>' +
    '<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>' +
    '<script src="' + base + 'components/basic-ui.js"></script>'
  );
  /** 카드 그리기 - render({ h, ui, Fragment }) 가 돌려준 요소를 #root 에, 바깥 여백은 Box 로 */
  window.card = function (render) {
    window.addEventListener("DOMContentLoaded", function () {
      var h = React.createElement, ui = window.BasicUI;
      ReactDOM.createRoot(document.getElementById("root")).render(
        h(ui.Box, { p: 24 }, render({ h: h, ui: ui, Fragment: React.Fragment }))
      );
    });
  };
  /** 이름표 + 견본 한 줄 */
  window.labeled = function (h, ui, label, child) {
    return h(ui.Stack, { gap: 8 }, h(ui.Text, { size: "caption", tone: "muted" }, label), child);
  };
})();
