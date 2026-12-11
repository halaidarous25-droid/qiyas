import { useState } from "react";
import { APTITUDE_QUESTIONS, APTITUDE_SECTION_META, type AptitudeAnswers, type AptitudeSection } from "@/data/aptitudeQuestions";
import { En } from "@/components/common";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen, Calculator } from "lucide-react";

const VERBAL = APTITUDE_QUESTIONS.filter((q) => q.section === "verbal");
const QUANT  = APTITUDE_QUESTIONS.filter((q) => q.section === "quantitative");

const SECTION_ICON: Record<AptitudeSection, React.ElementType> = {
  verbal:       BookOpen,
  quantitative: Calculator,
};

const OPTION_LABELS = ["أ", "ب", "ج", "د"];

interface Props {
  onFinish: (answers: AptitudeAnswers) => void;
  onExit:   () => void;
}

export function AptitudeTest({ onFinish, onExit }: Props) {
  // مرحلة: verbal → quantitative → done
  const [phase, setPhase] = useState<AptitudeSection>("verbal");
  const [idx,   setIdx]   = useState(0);
  const [answers, setAnswers] = useState<AptitudeAnswers>({});

  const pool    = phase === "verbal" ? VERBAL : QUANT;
  const current = pool[idx];
  const total   = pool.length;
  const answered = answers[current.id] !== undefined;
  const meta    = APTITUDE_SECTION_META[phase];
  const Icon    = SECTION_ICON[phase];
  const progress = (phase === "verbal" ? idx : VERBAL.length + idx);
  const totalQ   = VERBAL.length + QUANT.length;

  const selectOption = (optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
  };

  const goNext = () => {
    if (idx < total - 1) {
      setIdx(idx + 1);
    } else if (phase === "verbal") {
      setPhase("quantitative");
      setIdx(0);
    } else {
      onFinish(answers);
    }
  };

  const goPrev = () => {
    if (idx > 0) setIdx(idx - 1);
    else if (phase === "quantitative") { setPhase("verbal"); setIdx(VERBAL.length - 1); }
  };

  const isLast = phase === "quantitative" && idx === total - 1;
  const isFirst = phase === "verbal" && idx === 0;

  const subTypeLabel: Record<string, string> = {
    analogy:      "تناظر لفظي",
    oddWord:      "الكلمة الشاذة",
    sentenceComp: "إكمال الجمل",
    inference:    "الاستنتاج",
    sequence:     "متتالية رقمية",
    arithmetic:   "حساب",
    algebra:      "جبر",
    geometry:     "هندسة",
    logic:        "منطق رياضي",
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* رأس الاختبار */}
      <div className="rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "grid h-11 w-11 place-items-center rounded-xl text-white",
            phase === "verbal" ? "bg-brand" : "bg-gold"
          )}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <div className="font-display text-lg font-extrabold">اختبار القدرات التجريبي</div>
            <div className="text-sm text-muted-foreground">{meta.label} · {meta.desc}</div>
          </div>
          <button onClick={onExit} className="mr-auto text-sm text-muted-foreground hover:text-foreground">
            إنهاء
          </button>
        </div>

        {/* شريط التقدم */}
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>السؤال <En>{progress + 1}</En> من <En>{totalQ}</En></span>
            <span className="font-semibold text-brand"><En>{Math.round(((progress + 1) / totalQ) * 100)}%</En> مكتمل</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full transition-all", phase === "verbal" ? "bg-brand" : "bg-gold")}
              style={{ width: `${((progress + 1) / totalQ) * 100}%` }}
            />
          </div>
          {/* قسمين */}
          <div className="flex gap-2 pt-1">
            {(["verbal","quantitative"] as AptitudeSection[]).map((s) => {
              const sm = APTITUDE_SECTION_META[s];
              const done = s === "verbal"
                ? VERBAL.every((q) => answers[q.id] !== undefined)
                : QUANT.every((q) => answers[q.id] !== undefined);
              const active = s === phase;
              return (
                <div key={s} className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
                  active ? (s === "verbal" ? "bg-brand/10 text-brand" : "bg-gold/10 text-gold") : "bg-muted/40 text-muted-foreground",
                )}>
                  {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="h-3.5 w-3.5" />}
                  {sm.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* بطاقة السؤال */}
      <div className="rounded-2xl border bg-card p-6">
        {/* نوع السؤال ورقمه */}
        <div className="mb-4 flex items-center gap-2">
          <span className={cn(
            "rounded-lg px-2.5 py-1 text-xs font-bold",
            phase === "verbal" ? "bg-brand/10 text-brand" : "bg-gold/10 text-gold"
          )}>
            {subTypeLabel[current.subType]}
          </span>
          <span className="text-xs text-muted-foreground">سؤال <En>{current.n}</En></span>
        </div>

        {/* نص السؤال */}
        <p className="mb-6 text-[17px] font-semibold leading-relaxed">{current.text}</p>

        {/* الخيارات */}
        <div className="space-y-2.5">
          {current.options.map((opt, i) => {
            const selected = answers[current.id] === i;
            return (
              <button
                key={i}
                onClick={() => selectOption(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-3.5 text-right transition-all",
                  selected
                    ? (phase === "verbal"
                        ? "border-brand bg-brand/8 text-brand"
                        : "border-gold   bg-gold/8   text-gold")
                    : "hover:border-muted-foreground/40 hover:bg-muted/30"
                )}
              >
                <span className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold",
                  selected
                    ? (phase === "verbal" ? "bg-brand text-white" : "bg-gold text-white")
                    : "bg-muted text-muted-foreground"
                )}>
                  {OPTION_LABELS[i]}
                </span>
                <span className="flex-1 text-sm">{opt}</span>
                {selected && <CheckCircle2 className={cn("h-5 w-5 shrink-0", phase === "verbal" ? "text-brand" : "text-gold")} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-3">
        <button
          onClick={goPrev}
          disabled={isFirst}
          className="flex items-center gap-2 rounded-xl border px-5 h-11 text-sm font-semibold disabled:opacity-40 hover:bg-muted/30 transition-colors"
        >
          <ArrowRight className="h-4 w-4" /> السابق
        </button>
        <div className="flex-1" />
        <button
          onClick={goNext}
          disabled={!answered}
          className={cn(
            "flex items-center gap-2 rounded-xl px-6 h-11 text-sm font-bold text-white transition-colors disabled:opacity-40",
            phase === "verbal" ? "bg-brand hover:bg-brand/90" : "bg-gold hover:bg-gold/90"
          )}
        >
          {isLast ? (
            <><CheckCircle2 className="h-4 w-4" /> إنهاء وعرض النتيجة</>
          ) : (
            <>التالي <ArrowLeft className="h-4 w-4" /></>
          )}
        </button>
      </div>
    </div>
  );
}
