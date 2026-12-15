import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import {
  generateAgentBlueprintMarkdown,
  generateBlueprintJson,
  generateRepoAgentsMd,
} from '../data/agentExport';

type ExportMode = 'blueprint-md' | 'agents-md' | 'json';

interface AgentExportModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function AgentExportModal({ open, onClose, onNotify }: AgentExportModalProps) {
  const [mode, setMode] = useState<ExportMode>('blueprint-md');
  const [copied, setCopied] = useState(false);

  const content = useMemo(() => {
    if (mode === 'blueprint-md') return generateAgentBlueprintMarkdown();
    if (mode === 'agents-md') return generateRepoAgentsMd();
    return generateBlueprintJson();
  }, [mode]);

  const filename =
    mode === 'blueprint-md'
      ? 'AGENTS_BLUEPRINT.md'
      : mode === 'agents-md'
        ? 'AGENTS.md'
        : 'blueprint-data.json';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      onNotify(`تم نسخ ${filename} إلى الحافظة`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('تعذر الوصول إلى الحافظة');
    }
  };

  const handleDownload = () => {
    const mimeType = mode === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8';
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify(`تم تحميل الملف ${filename}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 id="export-modal-title" className="text-base font-bold text-slate-900 dark:text-slate-50">
              تصدير المخطط لوكيل البرمجة وفريق العمل
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              ملفات سياق جاهزة للتمرير إلى Claude Code أو OpenAI Codex أو Cursor أو Cline أو Roo Code
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التصدير"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              role="tablist"
              aria-label="صيغة التصدير"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'blueprint-md'}
                onClick={() => setMode('blueprint-md')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'blueprint-md'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                AGENTS_BLUEPRINT.md (السياق الكامل)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'agents-md'}
                onClick={() => setMode('agents-md')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'agents-md'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                AGENTS.md (دستور جذر المستودع)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'json'}
                onClick={() => setMode('json')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'json'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                blueprint-data.json (بيانات مهيكلة)
              </button>
            </div>

            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 ltr-inline">
              {filename} · {(content.length / 1024).toFixed(1)} KB
            </span>
          </div>

          <textarea
            readOnly
            value={content}
            aria-label={`محتوى ملف ${filename}`}
            className="w-full h-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed p-4 ltr-block focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 text-xs text-slate-600 dark:text-slate-300 leading-6">
            <strong className="text-slate-900 dark:text-slate-100">طريقة التسليم السريع للوكيل:</strong> حمّل{' '}
            <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">AGENTS.md</code> في جذر المستودع، وضع{' '}
            <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">AGENTS_BLUEPRINT.md</code> و{' '}
            <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">blueprint-data.json</code> داخل مجلد{' '}
            <code className="ltr-inline px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">docs/</code>، ثم اطلب من الوكيل تنفيذ بوابة Sprint 0 أولاً.
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            إغلاق
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:border-sky-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'تم النسخ' : 'نسخ للحافظة'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              تحميل {filename}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
