import { useState } from "react";
import { AptitudeTest } from "@/pages/student/AptitudeTest";
import { AptitudeResult } from "@/pages/student/AptitudeResult";
import { scoreAptitude, type AptitudeAnswers, type AptitudeResult as AptResult } from "@/data/aptitudeQuestions";

// رابط عام لاختبار القدرات العامة: ?aptitude=1 — يُفتح بلا تسجيل دخول ولا يحفظ نتائج
export function PublicAptitude() {
  const [answers, setAnswers] = useState<AptitudeAnswers>({});
  const [result, setResult] = useState<AptResult | null>(null);
  const [run, setRun] = useState(0);

  if (result)
    return <div className="min-h-screen bg-background p-4 md:p-8">
      <AptitudeResult
        result={result}
        answers={answers}
        onRetry={() => { setAnswers({}); setResult(null); setRun((n) => n + 1); }}
        onHome={() => { window.location.href = "/"; }}
      />
    </div>;

  return <div className="min-h-screen bg-background soft-grid p-4 md:p-8">
    <AptitudeTest
      key={run}
      onFinish={(a) => { setAnswers(a); setResult(scoreAptitude(a)); }}
      onExit={() => { window.location.href = "/"; }}
    />
  </div>;
}
