import { useState } from "react";
import { SpecialtyTest } from "@/pages/student/SpecialtyTest";
import { SpecialtyResult } from "@/pages/student/SpecialtyResult";
import { scoreSpecialty, type SpecialtyAnswers, type SpecialtyResult as Result } from "@/data/specialtyTest";

// رابط عام لاختبار التخصص: ?specialty=1 — يُفتح بلا تسجيل دخول ولا يحفظ نتائج
export function PublicSpecialty() {
  const [result, setResult] = useState<Result | null>(null);
  const [ans, setAns] = useState<SpecialtyAnswers | undefined>();
  const [run, setRun] = useState(0);
  const home = () => { window.location.href = "/"; };

  if (result)
    return <div className="min-h-screen bg-background p-4 md:p-8">
      <SpecialtyResult result={result} answers={ans} onRetry={() => { setResult(null); setRun((n) => n + 1); }} onHome={home} />
    </div>;

  return <div className="min-h-screen bg-background soft-grid p-4 md:p-8">
    <SpecialtyTest key={run} onFinish={(a) => { setAns(a); setResult(scoreSpecialty(a)); window.scrollTo({ top: 0 }); }} onExit={home} />
  </div>;
}
