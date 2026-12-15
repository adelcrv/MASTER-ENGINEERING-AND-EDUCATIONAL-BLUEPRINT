interface DataTableProps {
  headers: string[];
  rows: string[][];
  priorityCol?: number;
  monoCols?: number[];
  emptyMessage?: string;
}

export function DataTable({
  headers,
  rows,
  priorityCol = -1,
  monoCols = [],
  emptyMessage = 'لا توجد صفوف مطابقة لمعايير التصفية الحالية.',
}: DataTableProps) {
  if (rows.length === 0) {
    return (
      <div className="my-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        {emptyMessage}
      </div>
    );
  }

  const formatPriority = (val: string) => {
    if (val === 'P0') {
      return <span className="font-mono font-semibold text-red-700 dark:text-red-400">P0 · حرجة</span>;
    }
    if (val === 'P1') {
      return <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">P1 · عالية</span>;
    }
    return <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">P2 · متوسطة</span>;
  };

  return (
    <div className="my-4 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-right text-[13px] leading-relaxed min-w-[680px]">
          <thead>
            <tr className="bg-slate-100/90 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((row, rowIdx) => (
              <tr
                key={`${row[0]}-${rowIdx}`}
                className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors"
              >
                {row.map((cell, colIdx) => {
                  const isFirst = colIdx === 0;
                  const isMono = monoCols.includes(colIdx);
                  return (
                    <td
                      key={`${rowIdx}-${colIdx}`}
                      className={`px-3.5 py-2.5 align-top ${
                        isFirst
                          ? 'font-semibold text-slate-900 dark:text-slate-100'
                          : 'text-slate-700 dark:text-slate-300'
                      } ${isMono ? 'font-mono tabular-nums whitespace-nowrap' : ''}`}
                    >
                      {colIdx === priorityCol ? formatPriority(cell) : cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
