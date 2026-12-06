import confetti from "canvas-confetti";

export const EVENT_INFO = {
  university: "Trường Đại học Giao thông Vận tải TP.HCM (UTH)",
  universityEn: "University of Transport Ho Chi Minh City",
  major: "Kinh tế Vận tải Biển",
  majorEn: "Maritime Transport Economics",
  headline: "TỐT NGHIỆP NHA!",
  subtitle:
    "Chuyến tàu thanh xuân chuẩn bị cập bến — Sẵn sàng vươn ra biển lớn",
  dateDisplay: "15:00 — Chủ Nhật, ngày 27/12/2026",
  dateShort: "27 - 12 - 2026",
  targetIso: "2026-12-27T15:00:00+07:00",
  address: "Số 02 Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM",
  campusNote: "Cơ sở chính UTH",
  closingMessage: "ĐẾN CHƠI VỚI MÌNH NHA!",
  phoneDisplay: "0347.710.780",
  phoneRaw: "0347710780",
  defaultGuest: "CỐT",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Giao+th%C3%B4ng+V%E1%BA%ADn+t%E1%BA%A3i+TP.HCM+02+V%C3%B5+Oanh+TP.HCM",
  googleCalendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(
      "Lễ Tốt Nghiệp UTH - Kinh tế Vận tải Biển"
    ) +
    "&dates=20261227T080000Z/20261227T120000Z&details=" +
    encodeURIComponent(
      "Thân mời đến chung vui Lễ Tốt Nghiệp ngành Kinh tế Vận tải Biển (UTH). Liên hệ: 0347.710.780"
    ) +
    "&location=" +
    encodeURIComponent(
      "Trường ĐH Giao thông Vận tải TP.HCM (UTH) - Số 02 Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM"
    ),
} as const;

export function formatGuestName(rawParam: string | null | undefined): string {
  const cleaned = rawParam?.trim().replace(/\s+/g, " ");
  if (!cleaned) return EVENT_INFO.defaultGuest;
  return cleaned.toLocaleUpperCase("vi-VN");
}

export function extractRawGuestName(
  rawParam: string | null | undefined
): string {
  const cleaned = rawParam?.trim().replace(/\s+/g, " ");
  return cleaned || "";
}

export function fireMaritimeConfetti() {
  const colors = ["#0F294A", "#1E3A8A", "#BAE6FD", "#F59E0B", "#EA580C", "#FFFFFF"];

  confetti({
    particleCount: 75,
    spread: 75,
    origin: { y: 0.62 },
    colors,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 58,
      origin: { x: 0.08, y: 0.68 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 58,
      origin: { x: 0.92, y: 0.68 },
      colors,
    });
  }, 180);
}

export function downloadGraduationIcs() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//UTH Maritime Graduation//Invitation 2026//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:uth-graduation-20261227@maritime-economics",
    "DTSTAMP:20261205T120000Z",
    "DTSTART:20261227T080000Z",
    "DTEND:20261227T120000Z",
    "SUMMARY:Lễ Tốt Nghiệp UTH — Kinh tế Vận tải Biển",
    "DESCRIPTION:Chuyến tàu thanh xuân chuẩn bị cập bến! Hẹn gặp bạn tại Trường ĐH Giao thông Vận tải TP.HCM (UTH). Liên hệ: 0347.710.780",
    "LOCATION:Số 02 Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM (Cơ sở chính UTH)",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "le-tot-nghiep-uth-2026.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
