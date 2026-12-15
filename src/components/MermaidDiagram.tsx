import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { Check, Code2, Copy } from 'lucide-react';
import type { DiagramSpec } from '../data/blueprintTypes';

interface MermaidDiagramProps {
  diagram: DiagramSpec;
  isDark: boolean;
  onNotify: (message: string) => void;
}

export function MermaidDiagram({ diagram, isDark, onNotify }: MermaidDiagramProps) {
  const uniqueId = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string>('');
  const [renderError, setRenderError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: isDark ? 'dark' : 'default',
          fontFamily: '"IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif',
          flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
          er: { useMaxWidth: true },
          sequence: { useMaxWidth: true },
          gantt: { useMaxWidth: true },
        });

        const renderId = `mermaid-${diagram.id}-${uniqueId}-${isDark ? 'd' : 'l'}`;
        const { svg: renderedSvg } = await mermaid.render(renderId, diagram.code);
        if (!cancelled) {
          setSvg(renderedSvg);
          setRenderError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRenderError(err instanceof Error ? err.message : 'تعذر تصيير مخطط Mermaid');
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [diagram.code, diagram.id, isDark, uniqueId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(diagram.code);
      setCopied(true);
      onNotify('تم نسخ كود مخطط Mermaid إلى الحافظة');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('تعذر الوصول للحافظة تلقائياً');
    }
  };

  return (
    <figure className="my-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="min-w-0">
          <figcaption className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {diagram.title}
          </figcaption>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{diagram.caption}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 no-print">
          <button
            type="button"
            onClick={() => setShowSource((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            {showSource ? 'إخفاء كود Mermaid' : 'عرض كود Mermaid'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500 dark:hover:border-sky-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {copied ? 'تم النسخ' : 'نسخ الكود'}
          </button>
        </div>
      </div>

      <div className="p-4 overflow-x-auto ltr-block">
        {renderError ? (
          <div className="text-xs text-amber-700 dark:text-amber-300 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
            تعذر عرض الرسم البياني تلقائياً. يمكنك استعراض ونسخ كود Mermaid أدناه:
            <pre className="mt-2 p-3 rounded-lg bg-slate-900 text-slate-100 overflow-x-auto font-mono text-xs">
              {diagram.code}
            </pre>
          </div>
        ) : svg ? (
          <div
            className="flex justify-center min-w-[320px] [&>svg]:max-w-full [&>svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="h-36 flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
            جارٍ تصيير المخطط الهندسي...
          </div>
        )}
      </div>

      {showSource && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-950 p-4 ltr-block">
          <pre className="text-xs text-slate-200 font-mono overflow-x-auto leading-relaxed">
            {diagram.code}
          </pre>
        </div>
      )}
    </figure>
  );
}
