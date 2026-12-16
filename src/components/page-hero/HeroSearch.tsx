// PageHero 아래의 검색창과 예시 버튼. 두 가지 방식으로 쓴다.
// - 정적(디자인 시스템): value 없이 그리고, 페이지 스크립트가 #id 입력과 [data-example] 버튼을 다룬다.
// - 제어(UI 패턴): value · onValueChange · onExample 로 React 가 다룬다.
import type { Ref } from "react";

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="hero-search__icon">
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13.5 13.5 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function HeroSearch({
  id,
  name,
  label,
  placeholder,
  action,
  examples,
  value,
  onValueChange,
  onExample,
  inputRef,
}: {
  readonly id: string;
  readonly name?: string;
  readonly label: string;
  readonly placeholder: string;
  /** 정적 방식에서 JavaScript 가 없을 때 보낼 주소 */
  readonly action?: string;
  readonly examples: readonly string[];
  readonly value?: string;
  readonly onValueChange?: (value: string) => void;
  readonly onExample?: (example: string) => void;
  readonly inputRef?: Ref<HTMLInputElement>;
}) {
  const controlled = onValueChange !== undefined;
  return (
    <>
      <form
        className="hero-search"
        role="search"
        action={action}
        onSubmit={controlled ? (event) => event.preventDefault() : undefined}
      >
        <SearchIcon />
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="search"
          placeholder={placeholder}
          aria-label={label}
          autoComplete="off"
          {...(controlled
            ? {
                value,
                onChange: (event) => onValueChange(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === "Escape" && value) {
                    event.preventDefault();
                    onValueChange("");
                  }
                },
              }
            : {})}
        />
        <kbd aria-hidden="true">/</kbd>
      </form>
      {examples.length > 0 && (
        <p className="hero-search__examples">
          <span>예:</span>
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              className="hero-search__chip"
              data-example={example}
              onClick={onExample ? () => onExample(example) : undefined}
            >
              {example}
            </button>
          ))}
        </p>
      )}
    </>
  );
}
