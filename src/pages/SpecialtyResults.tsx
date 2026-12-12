import { useMemo, useState } from "react";
import { useSlis } from "@/store";
import { Avatar, En } from "@/components/common";
import { PATTERN_META, type Pattern, type SpecialtyResult as Result } from "@/data/specialtyTest";
import type { Candidate, SpecialtyRecord } from "@/data/mock";
import { SpecialtyResult } from "@/pages/student/SpecialtyResult";
import { specialtyReportUrl, specialtyMailto } from "@/lib/specialtyLink";
import { cn } from "@/lib/utils";
import { Compass, Search, Printer, Mail, Link2, X, GraduationCap, Users, Brain, ExternalLink, Check, Info } from "lucide-react";

type Row = { c: Candidate; rec: SpecialtyRecord; r: Result };

function summaryLine(r: Result) {
  const top = r.top.filter((f) => f.opportunity !== "blocked").slice(0, 3).map((f) => f.major.name).join("، ");
  return `النمط: ${r.dominant.map((p) => PATTERN_META[p].name).join(" + ")} · رمز الميول: ${r.hollandCode} · التخصصات الأنسب: ${top}`;
}

// صفحة المدرسة: نتائج اختبار التخصص — منفصلة تمامًا عن الملفات القيادية
export function SpecialtyResults() {
  const { students, schoolInfo } = useSlis();
  const [q, setQ] = useState("");
  const [gradeF, setGradeF] = useState("");
  const [patternF, setPatternF] = useState<Pattern | "">("");
  const [open, setOpen] = useState<Row | null>(null);
  const [copied, setCopied] = useState(false);

  const rows: Row[] = useMemo(() => students.flatMap((c) => {
    const rec = c.specialty?.find((x) => x.result);
    return rec && rec.result ? [{ c, rec, r: rec.result }] : [];
  }), [students]);

  const grades = Array.from(new Set(rows.map((x) => x.c.grade).filter(Boolean)));
  const list = rows
    .filter((x) => x.c.name.includes(q))
    .filter((x) => !gradeF || x.c.grade === gradeF)
    .filter((x) => !patternF || x.r.dominant[0] === patternF)
    .sort((a, b) => b.rec.date.localeCompare(a.rec.date));

  const patternCount = (p: Pattern) => rows.filter((x) => x.r.dominant[0] === p).length;
  const majorFreq = useMemo(() => {
    const m = new Map<string, number>();
    rows.forEach((x) => { const t = x.r.top.find((f) => f.opportunity !== "blocked"); if (t) m.set(t.major.name, (m.get(t.major.name) || 0) + 1); });
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [rows]);

  const openReport = (row: Row, print = false) => {
    if (!row.rec.answers) return;
    const url = specialtyReportUrl(row.rec.answers);
    try { localStorage.setItem(`sr-name:${url.split("sr=")[1]}`, row.c.name); } catch { /* ignore */ }
    window.open(print ? `${url}&print=1` : url, "_blank");
  };
  const copyLink = async (row: Row) => {
    if (!row.rec.answers) return;
    await navigator.clipboard.writeText(specialtyReportUrl(row.rec.answers));
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  const emailHref = (row: Row) => row.c.email && row.rec.answers
    ? specialtyMailto({ email: row.c.email, studentName: row.c.name, schoolName: schoolInfo.name, url: specialtyReportUrl(row.rec.answers), summary: summaryLine(row.r) })
    : undefined;

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-l from-violet-700 to-indigo-600 p-6 text-white">
        <div className="flex items-center gap-2 text-sm text-white/80"><Compass className="h-4 w-4" /> مستقل عن الملفات القيادية</div>
        <h1 className="mt-1 font-display text-2xl font-extrabold">نتائج اختبار التخصص</h1>
        <p className="mt-1 max-w-2xl text-sm text-white/85">
          تقارير توجيه الطلاب لاختيار التخصص الجامعي وفق أنماط التفكير والميول المهنية والرغبات والفرص المتاحة. لا تدخل هذه النتائج في الترشيح للمهام القيادية.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground"><Users className="h-4 w-4 text-violet-600" /> أدّوا الاختبار</div>
          <div className="mt-1 font-display text-3xl font-extrabold text-violet-700"><En>{rows.length}</En></div>
          <div className="text-[11px] text-muted-foreground">من <En>{students.length}</En> طالبًا</div>
        </div>
        <div className="rounded-xl border bg-card p-4 lg:col-span-2">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-muted-foreground"><Brain className="h-4 w-4 text-violet-600" /> توزيع أنماط التفكير الغالبة</div>
          <div className="grid grid-cols-4 gap-2">
            {(["A", "B", "C", "D"] as Pattern[]).map((p) => (
              <button key={p} onClick={() => setPatternF(patternF === p ? "" : p)}
                className={cn("rounded-lg border p-2 text-center transition", patternF === p && "ring-2 ring-violet-500")}>
                <div className="font-display text-xl font-extrabold" style={{ color: PATTERN_META[p].color }}><En>{patternCount(p)}</En></div>
                <div className="text-[11px] text-muted-foreground">{PATTERN_META[p].short}</div>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-muted-foreground"><GraduationCap className="h-4 w-4 text-violet-600" /> أكثر التخصصات ترشيحًا</div>
          {majorFreq.length ? majorFreq.map(([n, k]) => (
            <div key={n} className="flex justify-between text-[12px]"><span>{n}</span><b><En>{k}</En></b></div>
          )) : <div className="text-[12px] text-muted-foreground">—</div>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-10 w-60 items-center gap-2 rounded-lg border bg-card px-3 text-sm">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث بالاسم…" className="flex-1 bg-transparent outline-none" />
        </div>
        <select value={gradeF} onChange={(e) => setGradeF(e.target.value)} className="h-10 rounded-lg border bg-card px-3 text-sm">
          <option value="">كل الصفوف</option>
          {grades.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        {patternF && <button onClick={() => setPatternF("")} className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1.5 text-[12px] font-semibold text-violet-700">
          {PATTERN_META[patternF].short} <X className="h-3 w-3" /></button>}
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card">
        {list.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            <Compass className="mx-auto mb-2 h-8 w-8 text-violet-300" />
            لا توجد نتائج لاختبار التخصص بعد. تظهر هنا فور أداء الطلاب للاختبار من رابط المدرسة.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-violet-50 text-[12px] text-violet-900">
                <tr>
                  <th className="p-3 text-right">الطالب</th><th className="p-3 text-right">التاريخ</th>
                  <th className="p-3 text-right">النمط الغالب</th><th className="p-3 text-right">رمز الميول</th>
                  <th className="p-3 text-right">التخصص الأنسب</th><th className="p-3 text-right">التقرير</th>
                </tr>
              </thead>
              <tbody>
                {list.map((row) => {
                  const best = row.r.top.find((f) => f.opportunity !== "blocked");
                  const mail = emailHref(row);
                  return (
                    <tr key={row.c.id} className="border-t hover:bg-violet-50/40">
                      <td className="p-3">
                        <button onClick={() => setOpen(row)} className="flex items-center gap-2 text-right">
                          <Avatar name={row.c.name} color={row.c.avatarColor} size={32} />
                          <div><div className="font-semibold">{row.c.name}</div>
                            <div className="text-[11px] text-muted-foreground">{row.c.grade}{row.c.className ? ` · ${row.c.className}` : ""}</div></div>
                        </button>
                      </td>
                      <td className="p-3 text-[12px]"><En>{row.rec.date}</En></td>
                      <td className="p-3"><span className="rounded-full px-2 py-0.5 text-[12px] font-semibold text-white" style={{ background: PATTERN_META[row.r.dominant[0]].color }}>{PATTERN_META[row.r.dominant[0]].short}</span></td>
                      <td className="p-3 font-bold tracking-widest"><En>{row.r.hollandCode}</En></td>
                      <td className="p-3">{best ? <>{best.major.name} <span className="text-[11px] text-violet-700">(<En>{best.score}%</En>)</span></> : "—"}</td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <button onClick={() => setOpen(row)} title="عرض التقرير" className="rounded-lg border px-2.5 h-8 text-[12px] font-semibold hover:bg-violet-50">عرض</button>
                          <button onClick={() => openReport(row, true)} disabled={!row.rec.answers} title="طباعة / PDF" className="grid h-8 w-8 place-items-center rounded-lg border hover:bg-violet-50 disabled:opacity-40"><Printer className="h-4 w-4" /></button>
                          <a href={mail} aria-disabled={!mail} onClick={(e) => !mail && e.preventDefault()} title={mail ? `إرسال إلى ${row.c.email}` : "لا يوجد بريد مسجّل للطالب"}
                            className={cn("grid h-8 w-8 place-items-center rounded-lg border", mail ? "hover:bg-violet-50" : "opacity-40")}><Mail className="h-4 w-4" /></a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-3 md:p-8" onClick={() => setOpen(null)}>
          <div className="mx-auto max-w-4xl rounded-2xl bg-background p-4 md:p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <div className="ml-auto">
                <div className="font-display text-lg font-extrabold">تقرير اختبار التخصص — {open.c.name}</div>
                <div className="text-[12px] text-muted-foreground">{open.c.grade}{open.c.className ? ` · ${open.c.className}` : ""} · <En>{open.rec.date}</En>{open.c.email ? <> · <En>{open.c.email}</En></> : ""}</div>
              </div>
              <button onClick={() => openReport(open, true)} disabled={!open.rec.answers} className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold hover:bg-muted disabled:opacity-40"><Printer className="h-4 w-4" /> طباعة / PDF</button>
              <button onClick={() => openReport(open)} disabled={!open.rec.answers} className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold hover:bg-muted disabled:opacity-40"><ExternalLink className="h-4 w-4" /> فتح</button>
              <button onClick={() => copyLink(open)} disabled={!open.rec.answers} className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold hover:bg-muted disabled:opacity-40">
                {copied ? <Check className="h-4 w-4 text-success" /> : <Link2 className="h-4 w-4" />} {copied ? "نُسخ" : "نسخ رابط الطالب"}</button>
              {emailHref(open)
                ? <a href={emailHref(open)} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-violet-600 px-3 text-sm font-bold text-white hover:bg-violet-700"><Mail className="h-4 w-4" /> إرسال إلى بريده</a>
                : <span className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-muted px-3 text-[12px] text-muted-foreground"><Info className="h-4 w-4" /> لا يوجد بريد مسجّل</span>}
              <button onClick={() => setOpen(null)} className="grid h-9 w-9 place-items-center rounded-lg border hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <SpecialtyResult result={open.r} studentName={open.c.name} />
          </div>
        </div>
      )}
    </div>
  );
}
