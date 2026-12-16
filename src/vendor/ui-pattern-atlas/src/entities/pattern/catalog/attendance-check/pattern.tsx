import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const attendanceCheckPattern: Pattern = {
  slug: "attendance-check",

  name: "Attendance Check",
  nameKo: "출석 체크",
  aliases: ["출석부", "출석 이벤트", "매일 출석", "출석 도장", "daily check-in", "login bonus"],
  category: "rewards",
  summary: "날마다 도장을 찍고 마지막 날 큰 보상을 받는 판",
  description:
    "일주일 칸에 날마다 도장을 찍고 칸마다 적힌 보상을 받는 이벤트 판입니다. 오늘 칸을 강조하고, 마지막 날 보상을 크게 두어 한 주를 끝까지 채우게 합니다.",
  tags: [...BASE_TAGS, "ol", "sr-only"],
  loadGuide: () => import("@/entities/pattern/catalog/attendance-check/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/attendance-check/AttendanceCheckDemo").then(
      (m) => m.AttendanceCheckDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/attendance-check/AttendanceCheckThumbnail").then(
      (m) => m.AttendanceCheckThumbnail,
    ),
  sources: [
    {
      fileName: "AttendanceBoard.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/attendance-check/AttendanceBoard.tsx?raw"),
    },
    {
      fileName: "AttendanceCheckDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/attendance-check/AttendanceCheckDemo.tsx?raw"),
    },
  ],
};
