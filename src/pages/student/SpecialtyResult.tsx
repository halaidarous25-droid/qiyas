import { useState } from "react";
import { specialtyReportUrl } from "@/lib/specialtyLink";
import { PATTERN_META, RIASEC_META, fitBand, type SpecialtyAnswers, type SpecialtyResult as Result, type MajorFit, type Pattern, type Riasec } from "@/data/specialtyTest";
import { En } from "@/components/common";
import { cn } from "@/lib/utils";
import { Compass, Brain, Heart, GraduationCap, AlertTriangle, CheckCircle2, XCircle, RotateCcw, Home, Printer, Lightbulb, Scale, Link2, Check } from "lucide-react";

interface Props {
  result: Result;
  studentName?: string;
  onRetry?: () => void;
  onHome?: () => void;
  compact?: boolean; // عرض مختصر (بعد الإرسال في الرابط العام)
  answers?: SpecialtyAnswers; // لإظهار «رابط تقريري» يحتفظ به الطالب
}

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

const OPP = {
  ok:      { label: "متاح لك",        cls: "text-emerald-700 bg-emerald-50", icon: CheckCircle2 },
  check:   { label: "يحتاج تحقّق",    cls: "text-amber-700 bg-amber-50",     icon: AlertTriangle },
  blocked: { label: "غير متاح غالبًا", cls: "text-rose-700 bg-rose-50",       icon: XCircle },
};

function MajorCard({ f, rank }: { f: MajorFit; rank?: number }) {
  const band = fitBand(f.score);
  const o = OPP[f.opportunity];
  return (
    <div className={cn("rounded-xl border p-4", f.opportunity === "blocked" && "opacity-70")}>
      <div className="flex items-start gap-3">
        {rank !== undefined && (
          <div className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display font-extrabold",
            rank === 1 ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-700")}><En>{rank}</En></div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold">{f.major.name}</span>
            <span className="text-[11px] text-muted-foreground">{f.major.field}</span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-semibold", band.tone)}>{band.label}</span>
            <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", o.cls)}>
              <o.icon className="h-3 w-3" /> {o.label}</span>
          </div>
          {f.reasons.length > 0 && <p className="mt-2 text-[12px] leading-5 text-foreground/75">{f.reasons.join(" · ")}</p>}
          {f.notes.map((n, i) => <p key={i} className="mt-1 text-[12px] text-amber-700">⚠ {n}</p>)}
        </div>
        <div className="text-left">
          <div className="font-display text-2xl font-extrabold text-violet-700"><En>{f.score}%</En></div>
          <div className="text-[10px] text-muted-foreground">مواءمة</div>
        </div>
      </div>
    </div>
  );
}

export function SpecialtyResult({ result, studentName, onRetry, onHome, compact, answers }: Props) {
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    if (!answers) return;
    await navigator.clipboard.writeText(specialtyReportUrl(answers));
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  const dom = result.dominant.map((p) => PATTERN_META[p]);
  const top3 = result.top.filter((f) => f.opportunity !== "blocked").slice(0, 3);
  const holland = result.hollandCode.split("") as Riasec[];

  return (
    <div className="mx-auto max-w-3xl space-y-5" dir="rtl" style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}>
      {/* البطاقة الرئيسية */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-l from-violet-700 to-indigo-600 p-6 text-white">
        <div className="flex items-center gap-2 text-sm text-white/80"><Compass className="h-4 w-4" /> نتيجة اختبار التخصص{studentName ? ` — ${studentName}` : ""}</div>
        <h1 className="mt-2 font-display text-2xl font-extrabold">
          {dom.map((d) => d.name).join(" + ")}
        </h1>
        <p className="mt-1 max-w-xl text-sm leading-6 text-white/85">{dom[0].desc}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-[11px] text-white/70">رمز ميولك (هولاند)</div>
            <div className="font-display text-2xl font-extrabold tracking-widest"><En>{result.hollandCode}</En></div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-[11px] text-white/70">التخصص الأنسب لك</div>
            <div className="font-display text-base font-extrabold leading-7">{top3[0]?.major.name ?? "—"}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-[11px] text-white/70">وعيك بتخصصك المرغوب</div>
            <div className="font-display text-2xl font-extrabold"><En>{result.awareness}%</En></div>
          </div>
        </div>
      </div>

      {/* التخصصات الأنسب */}
      <div className="rounded-2xl border bg-card p-5">
        <div className="mb-1 flex items-center gap-2"><GraduationCap className="h-5 w-5 text-violet-600" />
          <h2 className="font-display font-bold">التخصصات الأنسب لك</h2></div>
        <p className="mb-4 text-[12px] text-muted-foreground">مرتّبة وفق قدراتك أولًا ثم ميولك ورغباتك، مع مراعاة مسارك ونسبتك.</p>
        <div className="space-y-2.5">
          {(compact ? result.top.slice(0, 5) : result.top).map((f, i) => <MajorCard key={f.major.key} f={f} rank={i + 1} />)}
        </div>
      </div>

      {/* أنماط التفكير */}
      <div className="rounded-2xl border bg-card p-5">
        <div className="mb-4 flex items-center gap-2"><Brain className="h-5 w-5 text-violet-600" />
          <h2 className="font-display font-bold">أنماط تفكيرك (قدراتك)</h2></div>
        <div className="space-y-3">
          {result.patternRank.map((p: Pattern) => (
            <div key={p}>
              <div className="mb-1 flex items-center justify-between text-[13px]">
                <span className="font-semibold"><En>{p}</En> — {PATTERN_META[p].name}</span>
                <span className="font-bold"><En>{result.patternScores[p]}%</En></span>
              </div>
              <Bar value={result.patternScores[p]} color={PATTERN_META[p].color} />
            </div>
          ))}
        </div>
        {!compact && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-3">
              <div className="text-[12px] font-bold text-emerald-800">نقاط قوتك</div>
              <ul className="mt-1 list-inside list-disc text-[12px] leading-6 text-emerald-900/80">
                {dom.flatMap((d) => d.strengths).map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="rounded-xl bg-amber-50 p-3">
              <div className="text-[12px] font-bold text-amber-800">النمط الأقل: {PATTERN_META[result.weakest].short}</div>
              <p className="mt-1 text-[12px] leading-6 text-amber-900/80">
                التخصصات المرتبطة بهذا النمط لا يعني أنك لا تستطيع دراستها، لكنها تحتاج منك جهدًا وحرصًا مضاعفًا للنجاح فيها.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* الميول المهنية */}
      <div className="rounded-2xl border bg-card p-5">
        <div className="mb-4 flex items-center gap-2"><Heart className="h-5 w-5 text-violet-600" />
          <h2 className="font-display font-bold">ميولك المهنية (نموذج هولاند)</h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(RIASEC_META) as Riasec[]).sort((x, y) => result.riasecScores[y] - result.riasecScores[x]).map((t) => (
            <div key={t} className={cn("rounded-xl border p-3", holland.includes(t) && "border-violet-300 bg-violet-50/50")}>
              <div className="mb-1 flex items-center justify-between text-[13px]">
                <span className="font-semibold"><En>{t}</En> — {RIASEC_META[t].name}</span>
                <span className="font-bold"><En>{result.riasecScores[t]}%</En></span>
              </div>
              <Bar value={result.riasecScores[t]} color={RIASEC_META[t].color} />
              {!compact && <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{RIASEC_META[t].desc}</p>}
            </div>
          ))}
        </div>
        {!compact && (
          <p className="mt-3 text-[12px] text-muted-foreground">
            اتساق قدراتك مع ميولك: <b className="text-foreground"><En>{result.consistency}%</En></b>
            {result.consistency >= 67 ? " — نتيجتك متسقة وموثوقة." : " — قدراتك وميولك تتجه لاتجاهات مختلفة، فاستشر المرشد قبل القرار."}
          </p>
        )}
      </div>

      {/* رغباتك مقابل قدراتك */}
      {result.desiredFits.length > 0 && (
        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-1 flex items-center gap-2"><Scale className="h-5 w-5 text-violet-600" />
            <h2 className="font-display font-bold">رغباتك في ميزان قدراتك</h2></div>
          <p className="mb-4 text-[12px] text-muted-foreground">التخصصات التي اخترتها بنفسك، ومدى مواءمتها لقدراتك وميولك وفرصك.</p>
          <div className="space-y-2.5">{result.desiredFits.map((f) => <MajorCard key={f.major.key} f={f} />)}</div>
        </div>
      )}

      {!compact && (
        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-3 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-gold" />
            <h2 className="font-display font-bold">خطوتك القادمة</h2></div>
          <ul className="space-y-2 text-[13px] leading-6 text-foreground/80">
            {result.awareness < 60 && <li>• وعيك بتخصصك المرغوب محدود: اسأل طالبًا يدرسه وخرّيجًا يعمل به، واطّلع على موقع الكلية ونسب القبول.</li>}
            <li>• للمفاضلة بين التخصصات الأنسب لك اسأل نفسك: أيها أكثر خدمة لمجتمعي وأمتي؟ أيها أكثر راحة؟ أيها أعلى مكانة ودخلًا (إن كان ذلك يعنيك)؟</li>
            <li>• تحقّق من الفرص: هل يقبل التخصص شهادتي ومساري؟ هل نسبتي تؤهلني؟ هل حالتي الصحية تسمح؟ هل يتوفر في مدينتي؟</li>
            <li>• النتيجة مؤشر يُستند إليه وليست حكمًا نهائيًا، ولا نجاح حقيقي بلا جهد وتعب. استخر الله ثم استشر أهلك ومرشدك.</li>
          </ul>
        </div>
      )}

      {answers && (
        <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-4 text-center print:hidden">
          <p className="text-[13px] text-violet-900">احتفظ برابط تقريرك لتعود إليه وتطبعه متى شئت دون تسجيل دخول.</p>
          <button onClick={copyLink} className="mt-2 inline-flex h-10 items-center gap-1.5 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white hover:bg-violet-700">
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />} {copied ? "نُسخ الرابط" : "نسخ رابط تقريري"}
          </button>
        </div>
      )}

      {(onRetry || onHome) && (
        <div className="flex flex-wrap items-center justify-center gap-2 print:hidden">
          <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl border bg-card px-5 h-11 text-sm font-semibold hover:bg-muted">
            <Printer className="h-4 w-4" /> طباعة / حفظ PDF</button>
          {onRetry && <button onClick={onRetry} className="inline-flex items-center gap-1.5 rounded-xl border bg-card px-5 h-11 text-sm font-semibold hover:bg-muted">
            <RotateCcw className="h-4 w-4" /> إعادة الاختبار</button>}
          {onHome && <button onClick={onHome} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 h-11 text-sm font-bold text-white hover:bg-violet-700">
            <Home className="h-4 w-4" /> الرئيسية</button>}
        </div>
      )}
    </div>
  );
}
