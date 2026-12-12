import { useEffect, useMemo } from "react";
import { decodeSpecialty } from "@/lib/specialtyLink";
import { scoreSpecialty } from "@/data/specialtyTest";
import { SpecialtyResult } from "@/pages/student/SpecialtyResult";
import { AlertCircle } from "lucide-react";

// صفحة تقرير اختبار التخصص العامة: ?sr=<إجابات مضغوطة>
export function PublicSpecialtyReport({ code }: { code: string }) {
  const result = useMemo(() => { const a = decodeSpecialty(code); return a ? scoreSpecialty(a) : null; }, [code]);
  const name = (() => { try { return localStorage.getItem(`sr-name:${code}`) || undefined; } catch { return undefined; } })();
  useEffect(() => {
    if (result && new URLSearchParams(window.location.search).has("print")) setTimeout(() => window.print(), 600);
  }, [result]);
  if (!result) return (
    <div className="grid min-h-screen place-items-center p-6 text-center" dir="rtl">
      <div><AlertCircle className="mx-auto h-10 w-10 text-rose-500" /><p className="mt-2 font-bold">رابط التقرير غير صالح</p></div>
    </div>
  );
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <SpecialtyResult result={result} studentName={name} onHome={() => { window.location.href = "/"; }} />
    </div>
  );
}
