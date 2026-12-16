// 목록 페이지 위쪽(제목 · 설명 · 검색)을 디자인 시스템과 UI 패턴이 함께 쓰는 공용 컴포넌트.
// 디자인 시스템(Astro)에서는 정적 HTML 로 그려지고, UI 패턴(React 앱)에서는 그대로 동작한다.
import type { ReactNode, Ref } from "react";

import "./page-hero.css";

/** 마침표·물음표·느낌표 뒤 공백에서 나눠 문장마다 줄을 바꾼다. */
function sentences(text: string) {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

export function PageHero({
  title,
  lead,
  children,
  headingRef,
}: {
  readonly title: string;
  readonly lead: string;
  /** 제목 아래에 놓을 것. 보통 HeroSearch. */
  readonly children?: ReactNode;
  /** 화면을 옮긴 뒤 제목으로 포커스를 보낼 때 (UI 패턴) */
  readonly headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <div className="page-hero">
      <h1 ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="page-hero__title">
        {title}
      </h1>
      <p className="page-hero__lead">
        {sentences(lead).map((sentence, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {sentence}
          </span>
        ))}
      </p>
      {children}
    </div>
  );
}
