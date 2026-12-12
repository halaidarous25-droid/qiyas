import { useMemo, useState } from "react";
import {
  PATTERN_ITEMS, PATTERN_SCALE, INTEREST_ITEMS, INTEREST_SCALE, AWARENESS_ITEMS, AWARENESS_SCALE,
  CHOICE_SOURCES, TRACKS, GPA_BANDS, MAJORS, emptySpecialtyAnswers, type SpecialtyAnswers,
} from "@/data/specialtyTest";
import { En } from "@/components/common";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Compass, Brain, Heart, Target, MapPinned, X, Check } from "lucide-react";

// ترتيب متداخل (A1,B1,C1,D1,…) حتى لا تتتابع عبارات النمط الواحد فيسهل تخمينه
function interleave<T extends { id: string }>(items: T[], key: (t: T) => string): T[] {
  const groups = new Map<string, T[]>();
  items.forEach((i) => { const k = key(i); groups.set(k, [...(groups.get(k) || []), i]); });
  const lists = [...groups.values()];
  const out: T[] = [];
  for (let r = 0; r < Math.max(...lists.map((l) => l.length)); r++) lists.forEach((l) => l[r] && out.push(l[r]));
  return out;
}

const PER_PAGE = 6;
type Stage = "intro" | "patterns" | "interests" | "desires" | "opportunities";

const STAGES: { key: Stage; label: string; icon: React.ElementType }[] = [
  { key: "patterns",      label: "أنماط التفكير",   icon: Brain },
  { key: "interests",     label: "الميول المهنية",  icon: Heart },
  { key: "desires",       label: "رغباتك",          icon: Target },
  { key: "opportunities", label: "الفرص المتاحة",   icon: MapPinned },
];

interface Props {
  onFinish: (answers: SpecialtyAnswers) => void;
  onExit: () => void;
}

export function SpecialtyTest({ onFinish, onExit }: Props) {
  const patternItems = useMemo(() => interleave(PATTERN_ITEMS, (i) => i.pattern), []);
  const interestItems = useMemo(() => interleave(INTEREST_ITEMS, (i) => i.type), []);
  const [stage, setStage] = useState<Stage>("intro");
  const [page, setPage] = useState(0);
  const [a, setA] = useState<SpecialtyAnswers>(emptySpecialtyAnswers());

  const pageItems = stage === "patterns" ? patternItems : interestItems;
  const pages = Math.ceil(pageItems.length / PER_PAGE);
  const slice = pageItems.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const totalItems = PATTERN_ITEMS.length + INTEREST_ITEMS.length;
  const done = Object.keys(a.patterns).length + Object.keys(a.interests).length;
  const stageIdx = STAGES.findIndex((s) => s.key === stage);

  const pageComplete =
    stage === "patterns" ? slice.every((i) => a.patterns[i.id] !== undefined)
    : stage === "interests" ? slice.every((i) => a.interests[i.id] !== undefined)
    : stage === "desires" ? a.desires.length >= 1 && !!a.choiceSource && AWARENESS_ITEMS.every((i) => a.awareness[i.id] !== undefined)
    : stage === "opportunities" ? !!a.track && !!a.gpa && a.relocate !== null
    : true;

  const next = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (stage === "intro") { setStage("patterns"); setPage(0); return; }
    if ((stage === "patterns" || stage === "interests") && page < pages - 1) { setPage(page + 1); return; }
    if (stage === "patterns") { setStage("interests"); setPage(0); return; }
    if (stage === "interests") { setStage("desires"); return; }
    if (stage === "desires") { setStage("opportunities"); return; }
    onFinish(a);
  };
  const prev = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if ((stage === "patterns" || stage === "interests") && page > 0) { setPage(page - 1); return; }
    if (stage === "patterns") { setStage("intro"); return; }
    if (stage === "interests") { setStage("patterns"); setPage(Math.ceil(patternItems.length / PER_PAGE) - 1); return; }
    if (stage === "desires") { setStage("interests"); setPage(Math.ceil(interestItems.length / PER_PAGE) - 1); return; }
    if (stage === "opportunities") setStage("desires");
  };

  const toggleDesire = (key: string) => setA((s) => {
    if (s.desires.includes(key)) return { ...s, desires: s.desires.filter((k) => k !== key) };
    if (s.desires.length >= 5) return s;
    return { ...s, desires: [...s.desires, key] };
  });

  const fields = useMemo(() => {
    const m = new Map<string, typeof MAJORS>();
    MAJORS.forEach((x) => m.set(x.field, [...(m.get(x.field) || []), x]));
    return [...m.entries()];
  }, []);

  return (
    <div className="mx-auto max-w-2xl space-y-5" dir="rtl">
      {/* الرأس — هوية بنفسجية مستقلة عن مقياس القيادة */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-l from-violet-700 to-indigo-600 p-5 text-white">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15"><Compass className="h-6 w-6" /></div>
          <div className="flex-1">
            <h1 className="font-display text-xl font-extrabold">اختبار التخصص</h1>
            <p className="text-[12px] text-white/80">اكتشف التخصص الأنسب لقدراتك أولًا ثم رغباتك ثم فرصك المتاحة</p>
          </div>
          <button onClick={onExit} className="rounded-lg bg-white/15 px-3 h-9 text-sm font-semibold hover:bg-white/25">إنهاء</button>
        </div>
        {stage !== "intro" && (
          <>
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {STAGES.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.key} className={cn("flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold",
                    i < stageIdx ? "bg-white/30" : i === stageIdx ? "bg-white text-violet-700" : "bg-white/10 text-white/70")}>
                    <Icon className="h-3.5 w-3.5" /> {s.label}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div className="h-full bg-white transition-all"
                style={{ width: `${Math.round(((stage === "desires" ? totalItems + 5 : stage === "opportunities" ? totalItems + 10 : done) / (totalItems + 12)) * 100)}%` }} />
            </div>
          </>
        )}
      </div>

      {stage === "intro" && (
        <div className="rounded-2xl border bg-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-violet-800">قبل أن تبدأ</h2>
          <p className="text-sm leading-7 text-foreground/80">
            هذا الاختبار ليس فيه إجابة صحيحة وأخرى خاطئة. أجب بما يصفك فعلًا لا بما تراه مثاليًا، فدقّة إجاباتك هي التي تصنع نتيجة في مصلحتك.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { icon: Brain,     t: "أنماط التفكير",  s: <><En>{PATTERN_ITEMS.length}</En> عبارة تكشف قدراتك وطريقة تفكيرك</> },
              { icon: Heart,     t: "الميول المهنية", s: <><En>{INTEREST_ITEMS.length}</En> نشاطًا وفق نموذج هولاند العالمي</> },
              { icon: Target,    t: "رغباتك",         s: <>اختر حتى <En>5</En> تخصصات وقِس وعيك بها</> },
              { icon: MapPinned, t: "الفرص المتاحة",  s: <>مسارك ونسبتك وإمكانية الانتقال</> },
            ].map((c, i) => (
              <div key={i} className="flex gap-3 rounded-xl border border-violet-100 bg-violet-50/50 p-3">
                <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                <div><div className="text-sm font-bold">{c.t}</div><div className="text-[12px] text-muted-foreground">{c.s}</div></div>
              </div>
            ))}
          </div>
          <p className="text-[12px] text-muted-foreground">المدة التقريبية <En>15</En> دقيقة.</p>
        </div>
      )}

      {(stage === "patterns" || stage === "interests") && (
        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="font-bold text-violet-800">
              {stage === "patterns" ? "إلى أي حد تنطبق عليك العبارة؟" : "إلى أي حد تحب أن تمارس هذا النشاط؟"}
            </span>
            <span className="text-muted-foreground">صفحة <En>{page + 1}</En> من <En>{pages}</En></span>
          </div>
          <div className="space-y-3">
            {slice.map((item, n) => {
              const scale = stage === "patterns" ? PATTERN_SCALE : INTEREST_SCALE;
              const val = stage === "patterns" ? a.patterns[item.id] : a.interests[item.id];
              const set = (v: number) => setA((s) => stage === "patterns"
                ? { ...s, patterns: { ...s.patterns, [item.id]: v } }
                : { ...s, interests: { ...s.interests, [item.id]: v } });
              return (
                <div key={item.id} className={cn("rounded-xl border p-3 transition", val !== undefined ? "border-violet-200 bg-violet-50/40" : "")}>
                  <div className="mb-2 flex gap-2 text-[14px] font-semibold leading-6">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet-100 text-[11px] text-violet-700"><En>{page * PER_PAGE + n + 1}</En></span>
                    {item.text}
                  </div>
                  <div className={cn("grid gap-1.5", scale.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
                    {scale.map((o) => (
                      <button key={o.value} onClick={() => set(o.value)}
                        className={cn("rounded-lg border px-1 py-2 text-[12px] font-semibold transition",
                          val === o.value ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300 hover:bg-violet-50")}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stage === "desires" && (
        <div className="space-y-4">
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="font-display font-bold text-violet-800">ماذا تريد أن تكون؟</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">اختر من <En>1</En> إلى <En>5</En> تخصصات ترغبها، بترتيب تفضيلك (الأحب إليك أولًا).</p>
            {a.desires.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {a.desires.map((k, i) => (
                  <button key={k} onClick={() => toggleDesire(k)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white">
                    <En>{i + 1}</En>. {MAJORS.find((m) => m.key === k)?.name} <X className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            )}
            <div className="mt-4 space-y-3">
              {fields.map(([field, list]) => (
                <div key={field}>
                  <div className="mb-1.5 text-[12px] font-bold text-muted-foreground">{field}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {list.map((m) => {
                      const on = a.desires.includes(m.key);
                      return (
                        <button key={m.key} onClick={() => toggleDesire(m.key)} disabled={!on && a.desires.length >= 5}
                          className={cn("rounded-lg border px-2.5 py-1.5 text-[12px] transition disabled:opacity-40",
                            on ? "border-violet-600 bg-violet-50 font-bold text-violet-700" : "hover:border-violet-300")}>
                          {on && <Check className="ml-1 inline h-3 w-3" />}{m.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5">
            <h3 className="font-bold">كيف اخترت هذه التخصصات؟</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CHOICE_SOURCES.map((c) => (
                <button key={c} onClick={() => setA((s) => ({ ...s, choiceSource: c }))}
                  className={cn("rounded-lg border px-3 py-1.5 text-[12px] font-semibold",
                    a.choiceSource === c ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300")}>{c}</button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5">
            <h3 className="font-bold">ماذا تعرف عن تخصصك الأول؟</h3>
            <div className="mt-3 space-y-2">
              {AWARENESS_ITEMS.map((it) => (
                <div key={it.id} className="grid grid-cols-[1fr_auto] items-center gap-2 rounded-lg border p-2">
                  <span className="text-[13px]">{it.text}</span>
                  <div className="flex gap-1">
                    {AWARENESS_SCALE.map((o) => (
                      <button key={o.value} onClick={() => setA((s) => ({ ...s, awareness: { ...s.awareness, [it.id]: o.value } }))}
                        className={cn("rounded-md border px-2.5 py-1 text-[12px] font-semibold",
                          a.awareness[it.id] === o.value ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300")}>{o.label}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {stage === "opportunities" && (
        <div className="rounded-2xl border bg-card p-5 space-y-5">
          <div>
            <h2 className="font-display font-bold text-violet-800">الفرص المتاحة لك</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">تساعدنا هذه الإجابات على استبعاد التخصصات التي لا يقبلها مسارك أو نسبتك.</p>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold">مسارك في المرحلة الثانوية</h3>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {TRACKS.map((t) => (
                <button key={t.key} onClick={() => setA((s) => ({ ...s, track: t.key }))}
                  className={cn("rounded-lg border px-3 py-2 text-right text-[13px] font-semibold",
                    a.track === t.key ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300")}>{t.label}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold">نسبتك التقريبية (أو المتوقعة) في الثانوية</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {GPA_BANDS.map((g) => (
                <button key={g.key} onClick={() => setA((s) => ({ ...s, gpa: g.key }))}
                  className={cn("rounded-lg border px-2 py-2 text-[13px] font-semibold",
                    a.gpa === g.key ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300")}>{g.label}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold">هل تسمح ظروفك بالدراسة في مدينة أخرى؟</h3>
            <div className="grid grid-cols-2 gap-1.5">
              {[{ v: true, l: "نعم" }, { v: false, l: "لا" }].map((o) => (
                <button key={o.l} onClick={() => setA((s) => ({ ...s, relocate: o.v }))}
                  className={cn("rounded-lg border px-2 py-2 text-[13px] font-semibold",
                    a.relocate === o.v ? "border-violet-600 bg-violet-600 text-white" : "hover:border-violet-300")}>{o.l}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <button onClick={stage === "intro" ? onExit : prev}
          className="inline-flex items-center gap-1.5 rounded-xl border bg-card px-5 h-11 text-sm font-semibold hover:bg-muted">
          <ArrowRight className="h-4 w-4" /> {stage === "intro" ? "رجوع" : "السابق"}
        </button>
        <button onClick={next} disabled={!pageComplete}
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-6 h-11 text-sm font-bold text-white hover:bg-violet-700 disabled:opacity-40">
          {stage === "intro" ? "ابدأ الاختبار" : stage === "opportunities" ? "اعرض نتيجتي" : "التالي"} <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
      {!pageComplete && stage !== "intro" && (
        <p className="text-center text-[12px] text-muted-foreground">أجب عن جميع عبارات هذه الصفحة للمتابعة</p>
      )}
    </div>
  );
}
