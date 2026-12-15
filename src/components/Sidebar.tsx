import { Moon, Printer, Search, Sun, X } from 'lucide-react';
import { SECTION_TITLES, TOC_GROUPS } from '../data/blueprintData';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  matchedCount: number;
  activeSectionId: number;
  isDark: boolean;
  onToggleTheme: () => void;
  sprint0DoneCount: number;
  sprint0Total: number;
}

export function Sidebar({
  open,
  onClose,
  searchQuery,
  onSearchChange,
  matchedCount,
  activeSectionId,
  isDark,
  onToggleTheme,
  sprint0DoneCount,
  sprint0Total,
}: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs lg:hidden no-print"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="فهرس الوثيقة وأدوات البحث"
        className={`no-print fixed top-14 bottom-0 right-0 z-40 w-[280px] border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col transition-transform duration-200 ease-out lg:translate-x-0 ${
          open ? 'translate-x-0 shadow-2xl' : 'translate-x-full'
        }`}
      >
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث في الـ 46 قسماً..."
              aria-label="بحث في أقسام الوثيقة"
              className="w-full pr-9 pl-14 py-2 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
            />
            {searchQuery && (
              <div className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {matchedCount}/46
                </span>
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="مسح البحث"
                  className="p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-sky-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-sky-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              طباعة PDF
            </button>
          </div>

          <a
            href="#sec-46"
            onClick={onClose}
            className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-400 transition-colors pt-0.5"
          >
            <span>جاهزية بوابة Sprint 0</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-200">
              {sprint0DoneCount}/{sprint0Total}
            </span>
          </a>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {TOC_GROUPS.map((group) => (
            <div key={group.id}>
              <div className="px-2 pb-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1.5">
                {group.title}
              </div>
              <ul className="space-y-0.5">
                {group.sectionIds.map((id) => {
                  const isActive = activeSectionId === id;
                  return (
                    <li key={id}>
                      <a
                        href={`#sec-${id}`}
                        onClick={onClose}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition-colors ${
                          isActive
                            ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-semibold'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                        }`}
                      >
                        <span className="font-mono tabular-nums text-[11px] text-slate-400 dark:text-slate-500 w-5 shrink-0">
                          {String(id).padStart(2, '0')}
                        </span>
                        <span className="truncate">{SECTION_TITLES[id]}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
