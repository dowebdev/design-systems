import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const bookingConfirmationPattern: Pattern = {
  slug: "booking-confirmation",

  name: "Booking Confirmation",
  nameKo: "예약 확정",
  aliases: [
    "예약 완료",
    "예약 확인",
    "예약 번호",
    "캘린더에 추가",
    "reservation confirmation",
    "add to calendar",
  ],
  category: "booking",
  summary: "예약 번호, 예약 내용, 취소 기한과 캘린더 추가",
  description:
    "예약을 마친 뒤 보여 주는 확정 화면입니다. 문의할 때 부를 예약 번호를 복사할 수 있게 하고, 무엇을 언제 예약했는지와 무료 취소 기한을 보여 주며, 일정을 캘린더 파일로 내려받게 합니다.",
  tags: [...BASE_TAGS, "aria-live", "dl"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/booking-confirmation/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/booking-confirmation/BookingConfirmationDemo").then(
      (m) => m.BookingConfirmationDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/booking-confirmation/BookingConfirmationThumbnail").then(
      (m) => m.BookingConfirmationThumbnail,
    ),
  sources: [
    {
      fileName: "BookingConfirmation.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/booking-confirmation/BookingConfirmation.tsx?raw"),
    },
    {
      fileName: "BookingConfirmationDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/booking-confirmation/BookingConfirmationDemo.tsx?raw"),
    },
  ],
};
