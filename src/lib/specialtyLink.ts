import {
  PATTERN_ITEMS, INTEREST_ITEMS, AWARENESS_ITEMS, MAJORS, CHOICE_SOURCES, TRACKS, GPA_BANDS,
  emptySpecialtyAnswers, type SpecialtyAnswers,
} from "@/data/specialtyTest";

// رابط تقرير اختبار التخصص: يحمل الإجابات مضغوطة (دون اسم أو هوية الطالب)
// فيستطيع الطالب فتح تقريره الكامل وطباعته متى شاء دون تسجيل دخول.
const digits = (ids: { id: string }[], m: Record<string, number>) => ids.map((i) => String(m[i.id] ?? 0)).join("");

export function encodeSpecialty(a: SpecialtyAnswers): string {
  const des = a.desires.map((k) => MAJORS.findIndex((m) => m.key === k)).filter((i) => i >= 0).map((i) => i.toString(36)).join("-");
  return [
    "1",
    digits(PATTERN_ITEMS, a.patterns),
    digits(INTEREST_ITEMS, a.interests),
    digits(AWARENESS_ITEMS, a.awareness),
    des || "_",
    Math.max(0, CHOICE_SOURCES.indexOf(a.choiceSource)),
    Math.max(0, TRACKS.findIndex((t) => t.key === a.track)),
    Math.max(0, GPA_BANDS.findIndex((g) => g.key === a.gpa)),
    a.relocate === null ? 9 : a.relocate ? 1 : 0,
  ].join(".");
}

export function decodeSpecialty(s: string): SpecialtyAnswers | null {
  try {
    const [v, p, i, aw, des, cs, t, g, r] = s.split(".");
    if (v !== "1" || p.length !== PATTERN_ITEMS.length || i.length !== INTEREST_ITEMS.length) return null;
    const a = emptySpecialtyAnswers();
    PATTERN_ITEMS.forEach((it, n) => (a.patterns[it.id] = Math.min(3, +p[n] || 0)));
    INTEREST_ITEMS.forEach((it, n) => (a.interests[it.id] = Math.min(2, +i[n] || 0)));
    AWARENESS_ITEMS.forEach((it, n) => (a.awareness[it.id] = Math.min(2, +(aw?.[n] ?? 0) || 0)));
    a.desires = des && des !== "_" ? des.split("-").map((x) => MAJORS[parseInt(x, 36)]?.key).filter(Boolean) as string[] : [];
    a.choiceSource = CHOICE_SOURCES[+cs] ?? "";
    a.track = TRACKS[+t]?.key ?? "";
    a.gpa = GPA_BANDS[+g]?.key ?? "";
    a.relocate = r === "9" ? null : r === "1";
    return a;
  } catch { return null; }
}

export function specialtyReportUrl(a: SpecialtyAnswers) {
  return `${window.location.origin}/?sr=${encodeSpecialty(a)}`;
}

export function specialtyMailto(opts: { email: string; studentName: string; schoolName?: string; url: string; summary: string }) {
  const subject = `تقرير اختبار التخصص — ${opts.studentName}`;
  const body = [
    `عزيزي الطالب ${opts.studentName}،`,
    "",
    "نرفق لك تقرير اختبار التخصص الخاص بك:",
    opts.summary,
    "",
    "لعرض التقرير كاملًا وطباعته أو حفظه PDF افتح الرابط:",
    opts.url,
    "",
    "النتيجة مؤشر يُستند إليه وليست حكمًا نهائيًا، فاستشر أهلك ومرشدك قبل القرار.",
    "",
    opts.schoolName ? `مع تحيات ${opts.schoolName}` : "",
  ].join("\n");
  return `mailto:${encodeURIComponent(opts.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
