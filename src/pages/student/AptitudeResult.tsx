import { APTITUDE_QUESTIONS, APTITUDE_SECTION_META, type AptitudeResult as Result } from "@/data/aptitudeQuestions";
import { En, Meter } from "@/components/common";
import { cn } from "@/lib/utils";
import { Trophy, BookOpen, Calculator, AlertTriangle, RotateCcw, CheckCircle2, XCircle } from "lucide-react";

interface Props {
  result: Result;
  answers: Record<string, number>;
  onRetry: () => void;
  onHome:  () => void;
}

const BAND_CONFIG = {
  "ممتاز":          { bg: "bg-success/10",  border: "border-success/40",  text: "text-success",  icon: "🏆" },
  "جيد جداً":       { bg: "bg-brand/10",    border: "border-brand/40",    text: "text-brand",    icon: "⭐" },
  "جيد":            { bg: "bg-warning/10",  border: "border-warning/40",  text: "text-warning",  icon: "👍" },
  "مقبول":          { bg: "bg-gold/10",     border: "border-gold/40",     text: "text-gold",     icon: "📈" },
  "يحتاج تطوير":   { bg: "bg-muted",       border: "border-muted",       text: "text-muted-foreground", icon: "💪" },
};

export function AptitudeResult({ result, answers, onRetry, onHome }: Props) {
  const { verbalScore, quantScore, totalScore, band, verbalCorrect, quantCorrect, totalCorrect, weakSection } = result;
  const bandCfg = BAND_CONFIG[band];

  const verbal = APTITUDE_QUESTIONS.filter((q) => q.section === "verbal");
  const quant  = APTITUDE_QUESTIONS.filter((q) => q.section === "quantitative");

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* بطاقة التقدير الكلي */}
      <div className={cn("rounded-2xl border p-6 text-center", bandCfg.bg, bandCfg.border)}>
        <div className="text-4xl mb-2">{bandCfg.icon}</div>
        <div className={cn("font-display text-3xl font-extrabold", bandCfg.text)}>
          <En>{totalScore}</En>
          <span className="text-lg font-normal"> / 100</span>
        </div>
        <div className={cn("mt-1 text-lg font-bold", bandCfg.text)}>{band}</div>
        <p className="mt-2 text-sm text-muted-foreground">
          أجبت بشكل صحيح على <En>{totalCorrect}</En> من <En>{30}</En> سؤالاً
        </p>
      </div>

      {/* نتيجتا القسمين */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* لفظي */}
        <div className="rounded-2xl border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand/10 text-brand">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="font-display font-bold">القسم اللفظي</span>
          </div>
          <div className="font-display text-2xl font-extrabold text-brand">
            <En>{verbalScore}</En><span className="text-sm font-normal text-muted-foreground"> / 100</span>
          </div>
          <div className="mt-2">
            <Meter value={verbalScore} tone="brand" />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            <En>{verbalCorrect}</En> إجابة صحيحة من <En>{15}</En>
          </p>
        </div>

        {/* كمي */}
        <div className="rounded-2xl border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gold/10 text-gold">
              <Calculator className="h-5 w-5" />
            </div>
            <span className="font-display font-bold">القسم الكمي</span>
          </div>
          <div className="font-display text-2xl font-extrabold text-gold">
            <En>{quantScore}</En><span className="text-sm font-normal text-muted-foreground"> / 100</span>
          </div>
          <div className="mt-2">
            <Meter value={quantScore} tone="gold" />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            <En>{quantCorrect}</En> إجابة صحيحة من <En>{15}</En>
          </p>
        </div>
      </div>

      {/* توصية التطوير */}
      {weakSection && (
        <div className="flex gap-3 rounded-2xl border border-warning/40 bg-warning/5 p-4">
          <AlertTriangle className="h-5 w-5 shrink-0 text-warning mt-0.5" />
          <div>
            <div className="font-semibold text-sm">توصية للتطوير</div>
            <p className="text-sm text-muted-foreground mt-1">
              نتيجتك في <strong>{APTITUDE_SECTION_META[weakSection].label}</strong> أقل نسبياً.
              ننصحك بممارسة المزيد من تدريبات {weakSection === "verbal" ? "التناظر اللفظي والاستنتاج" : "المتتاليات الرقمية والجبر"} قبل اختبار قياس الرسمي.
            </p>
          </div>
        </div>
      )}

      {/* مراجعة الأسئلة */}
      <div className="rounded-2xl border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-gold" />
          <h2 className="font-display font-bold">مراجعة الإجابات</h2>
        </div>

        {/* لفظي */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand">
            <BookOpen className="h-4 w-4" /> القسم اللفظي
          </div>
          <div className="space-y-3">
            {verbal.map((q) => {
              const userAns = answers[q.id];
              const correct  = userAns === q.correct;
              return (
                <div key={q.id} className={cn("rounded-xl border p-3", correct ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
                  <div className="flex items-start gap-2">
                    {correct
                      ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success mt-0.5" />
                      : <XCircle     className="h-4 w-4 shrink-0 text-destructive mt-0.5" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug">{q.text}</p>
                      {!correct && (
                        <div className="mt-1.5 space-y-0.5 text-xs">
                          <p className="text-destructive">إجابتك: {userAns !== undefined ? q.options[userAns] : "لم تجب"}</p>
                          <p className="text-success font-semibold">الصحيحة: {q.options[q.correct]}</p>
                          {q.explanation && <p className="text-muted-foreground">💡 {q.explanation}</p>}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* كمي */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gold">
            <Calculator className="h-4 w-4" /> القسم الكمي
          </div>
          <div className="space-y-3">
            {quant.map((q) => {
              const userAns = answers[q.id];
              const correct  = userAns === q.correct;
              return (
                <div key={q.id} className={cn("rounded-xl border p-3", correct ? "border-success/30 bg-success/5" : "border-destructive/30 bg-destructive/5")}>
                  <div className="flex items-start gap-2">
                    {correct
                      ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success mt-0.5" />
                      : <XCircle     className="h-4 w-4 shrink-0 text-destructive mt-0.5" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug">{q.text}</p>
                      {!correct && (
                        <div className="mt-1.5 space-y-0.5 text-xs">
                          <p className="text-destructive">إجابتك: {userAns !== undefined ? q.options[userAns] : "لم تجب"}</p>
                          <p className="text-success font-semibold">الصحيحة: {q.options[q.correct]}</p>
                          {q.explanation && <p className="text-muted-foreground">💡 {q.explanation}</p>}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* أزرار */}
      <div className="flex gap-3 pb-6">
        <button onClick={onRetry}
          className="flex items-center gap-2 rounded-xl border px-5 h-11 text-sm font-semibold hover:bg-muted/30 transition-colors">
          <RotateCcw className="h-4 w-4" /> إعادة الاختبار
        </button>
        <button onClick={onHome}
          className="flex-1 rounded-xl bg-brand px-6 h-11 text-sm font-bold text-white hover:bg-brand/90 transition-colors">
          العودة للبوابة
        </button>
      </div>
    </div>
  );
}
