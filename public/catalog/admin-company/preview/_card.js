/* 견본 카드 공통 준비 - 카드는 스타일을 적지 않고 components/company-ui.js 의 요소로만 그린다.
   쓰는 법: <head> 에 <script src="_card.js"></script>, <body><div id="root"></div>
            <script>card(({ h, ui }) => h(ui.Button, { variant: "primary" }, "저장"))</script>
   옵션: card(render, { bg: "app" | "white", pad: 0~5 })  - 바탕(기본 white)·바깥 여백(기본 4 = 24px) */
(function () {
  var base = "../";
  // 글꼴·토큰·요소 모양(진입점 하나), React, 요소 묶음 - 차례대로 불러온다
  document.write(
    '<link rel="stylesheet" href="' + base + 'styles.css">' +
    '<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>' +
    '<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>' +
    '<script src="' + base + 'components/company-ui.js"></script>'
  );
  window.card = function (render, opts) {
    opts = opts || {};
    window.addEventListener("DOMContentLoaded", function () {
      var h = React.createElement, ui = window.CompanyUI;
      document.body.className = "c-root " + (opts.bg === "app" ? "c-bg-app" : "c-bg-white");
      var pad = opts.pad === undefined ? 4 : opts.pad;
      // 요소로 감싸야 render 안에서 React.useState 같은 훅을 쓸 수 있다
      function Sample() { return render({ h: h, ui: ui, Fragment: React.Fragment }); }
      ReactDOM.createRoot(document.getElementById("root")).render(
        pad ? h("div", { className: "c-pad-" + pad }, h(Sample)) : h(Sample)
      );
    });
  };
  /** 이름표 + 견본 한 줄 */
  window.labeled = function (h, ui, label, child) {
    return h(ui.Stack, { gap: 2 }, h(ui.Text, { size: "xs", tone: "muted", mono: true, caps: true }, label), child);
  };
})();
/** 토큰 값 읽기 - 견본에 적힌 값이 실제 토큰과 늘 같게 (예: tok("--primary") → "#007bff") */
window.tok = function (name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
};
