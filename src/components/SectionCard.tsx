import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ReactNode } from 'react';

interface SectionCardProps {
  id: number;
  title: string;
  englishSubtitle?: string;
  metaNote?: string;
  hidden?: boolean;
  onNotify: (msg: string) => void;
  children: ReactNode;
}

export function SectionCard({
  id,
  title,
  englishSubtitle,
  metaNote,
  hidden = false,
  onNotify,
  children,
}: SectionCardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const formattedNum = String(id).padStart(2, '0');

  const handleCopySection = async () => {
    const text = sectionRef.current?.innerText ?? '';
    const markdown = `## ${formattedNum}. ${title}${englishSubtitle ? ` (${englishSubtitle})` : ''}\n\n${text.trim()}`;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      onNotify(`تم نسخ القسم ${formattedNum} بصيغة جاهزة لوكيل البرمجة`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('تعذر النسخ التلقائي إلى الحافظة');
    }
  };

  if (hidden) return null;

  return (
    <section
      id={`sec-${id}`}
      ref={sectionRef}
      data-section-id={id}
      className="py-8 border-t border-slate-200 dark:border-slate-800 first:border-t-0 scroll-mt-20"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-mono tabular-nums text-sm font-semibold text-sky-700 dark:text-sky-400">
              {formattedNum}.
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              {title}
            </h2>
          </div>
          {(englishSubtitle || metaNote) && (
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              {englishSubtitle && <span className="ltr-inline font-medium">{englishSubtitle}</span>}
              {englishSubtitle && metaNote && <span aria-hidden="true">·</span>}
              {metaNote && <span className="text-amber-700 dark:text-amber-400 font-medium">{metaNote}</span>}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopySection}
          title="نسخ هذا القسم بصيغة نصية لوكيل البرمجة"
          className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-sky-500 dark:hover:border-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          {copied ? 'تم النسخ' : 'نسخ القسم للوكيل'}
        </button>
      </div>

      <div className="space-y-3.5 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
        {children}
      </div>
    </section>
  );
}
