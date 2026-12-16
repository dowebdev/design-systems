import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as PreCheckedOptInDemo: the action on the dark pattern side, then on the fair side. */
export function PreCheckedOptInThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-pre-checked-opt-in contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-pco-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-pco-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-pco-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">회원가입</p>
              <div className="mt-2.5 flex items-center gap-2 text-sm">
                <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                  ✓
                </span>{" "}
                [필수] 이용약관 동의
              </div>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-1.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  선택 표시 없이 미리 체크
                </span>
                <div className="flex items-center gap-2 text-sm">
                  <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                    ✓
                  </span>{" "}
                  마케팅 문자 받기
                </div>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                가입하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-pco-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회원가입</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  선택 표시 없이 미리 체크
                </span>
                <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                  마케팅 문자 수신에 동의한 채로 가입됐어요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-pco-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회원가입</p>
              <div className="mt-2.5 flex items-center gap-2 text-sm">
                <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                [필수] 이용약관 동의
              </div>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-1.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  [선택] 표기·체크 해제
                </span>
                <div className="flex items-center gap-2 text-sm">
                  <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                  [선택] 마케팅 문자 받기
                </div>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white opacity-40">
                가입하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-pco-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회원가입</p>
              <div className="mt-2.5 flex items-center gap-2 text-sm">
                <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                  ✓
                </span>{" "}
                [필수] 이용약관 동의
              </div>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-1.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  [선택] 표기·체크 해제
                </span>
                <div className="flex items-center gap-2 text-sm">
                  <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                  [선택] 마케팅 문자 받기
                </div>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                가입하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-pco-g2 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회원가입</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  [선택] 표기·체크 해제
                </span>
                <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  필요한 동의만 하고 가입했어요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-pco-cursor" />
      </div>
    </ThumbStage>
  );
}
