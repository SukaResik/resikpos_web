import React from "react";

interface IpadFrameProps {
  children: React.ReactNode;
  urlLabel?: string;
  className?: string;
}

/**
 * Reusable realistic landscape iPad tablet frame with true 4:3 desktop proportions.
 */
export function IpadFrame({
  children,
  urlLabel = "localhost",
  className = "",
}: IpadFrameProps) {
  return (
    <div
      className={`relative mx-auto flex w-full flex-col rounded-[26px] border-[3px] border-slate-300/80 bg-[#14171f] p-2.5 shadow-2xl shadow-[#003082]/15 sm:rounded-[34px] sm:p-4 md:aspect-[4/3] ${className}`}
    >
      {/* Inner screen */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-[18px] bg-slate-50 sm:rounded-[22px]">
        {/* iPadOS Safari top bar */}
        <div className="shrink-0 border-b border-slate-200/80 bg-white px-3 pt-2 pb-2 sm:px-5 sm:pt-2.5 sm:pb-2.5">
          <div className="flex items-center justify-between text-[9px] font-medium text-slate-500 sm:text-[10px]">
            <span>21.52 &nbsp; Senin, 14 Desember &nbsp; Safari</span>
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-3 rounded-xs bg-slate-400" />
              <span className="inline-block h-2 w-4 rounded-xs border border-slate-400 p-px">
                <span className="block h-full w-full rounded-[1px] bg-slate-700" />
              </span>
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-[10px]">
                ◧
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-[10px]">
                ‹
              </span>
            </div>

            <div className="flex max-w-[200px] flex-1 items-center justify-between rounded-full bg-slate-100 px-3 py-1 text-[10px] text-slate-600 sm:max-w-[260px]">
              <span className="text-slate-400">≡</span>
              <span className="truncate font-medium text-slate-700">{urlLabel}</span>
              <span className="text-slate-400">↻</span>
            </div>

            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100">
                ↑
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100">
                +
              </span>
            </div>
          </div>
        </div>

        {/* Flexible Screen content area */}
        <div className="flex flex-1 flex-col bg-slate-50 text-left">{children}</div>

        {/* Bottom iPad home indicator */}
        <div className="flex shrink-0 justify-center bg-white py-1.5 sm:py-2">
          <div className="h-1 w-24 rounded-full bg-slate-900/80 sm:w-28" />
        </div>
      </div>
    </div>
  );
}
