"use client";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useChartStore, type DrawingTool } from "@/lib/store/chart-store";
import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface ToolDef {
  key: DrawingTool | string;
  label: string;
  shortcut?: string;
  icon: React.ReactNode;
  action?: () => void;
  disabled?: boolean;
}

function CursorIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M3 1l10 6.5-4.5 1L11 14l-1.5.5-2.5-5.5L3 11V1z" />
    </svg>
  );
}
function CrosshairIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="8" cy="8" r="3.5" />
      <line x1="8" y1="1" x2="8" y2="4.5" />
      <line x1="8" y1="11.5" x2="8" y2="15" />
      <line x1="1" y1="8" x2="4.5" y2="8" />
      <line x1="11.5" y1="8" x2="15" y2="8" />
    </svg>
  );
}
function TrendLineIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <line x1="2" y1="14" x2="14" y2="2" />
      <circle cx="2" cy="14" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="14" cy="2" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function HLineIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <line x1="1" y1="8" x2="15" y2="8" strokeDasharray="2 2" />
      <circle cx="8" cy="8" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FibIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
      <line x1="2" y1="3" x2="14" y2="3" />
      <line x1="2" y1="7" x2="14" y2="7" />
      <line x1="2" y1="10" x2="14" y2="10" />
      <line x1="2" y1="13" x2="14" y2="13" />
      <line x1="2" y1="3" x2="14" y2="13" strokeDasharray="2 2" />
    </svg>
  );
}
function RectIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="2" y="4" width="12" height="8" rx="0.5" />
    </svg>
  );
}
function TextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <text x="3" y="13" fontSize="11" fontWeight="bold" fontFamily="serif">T</text>
    </svg>
  );
}
function MeasureIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <line x1="2" y1="11" x2="14" y2="5" />
      <line x1="2" y1="11" x2="2" y2="8" />
      <line x1="14" y1="5" x2="14" y2="8" />
    </svg>
  );
}
function ZoomIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="7" cy="7" r="4.5" />
      <line x1="10.5" y1="10.5" x2="14" y2="14" />
      <line x1="5" y1="7" x2="9" y2="7" />
      <line x1="7" y1="5" x2="7" y2="9" />
    </svg>
  );
}

export function LeftSidebar() {
  const tool = useChartStore((s) => s.tool);
  const setTool = useChartStore((s) => s.setTool);
  const clearPriceLines = useChartStore((s) => s.clearPriceLines);
  const symbol = useChartStore((s) => s.symbol);

  const btn = (
    key: string,
    label: string,
    icon: React.ReactNode,
    opts: { active?: boolean; onClick?: () => void; disabled?: boolean; shortcut?: string } = {}
  ) => (
    <Tooltip key={key}>
      <TooltipTrigger
        onClick={opts.onClick ?? (() => setTool(key as DrawingTool))}
        disabled={opts.disabled}
        aria-label={label}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded transition-colors",
          opts.disabled
            ? "cursor-not-allowed text-tv-text-dim opacity-30"
            : opts.active
            ? "bg-tv-blue/15 text-tv-blue"
            : "text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text"
        )}
      >
        {icon}
      </TooltipTrigger>
      <TooltipContent side="right" className="text-xs">
        <span className="font-medium">{label}</span>
        {opts.shortcut && (
          <span className="ml-2 text-[10px] text-tv-text-muted">{opts.shortcut}</span>
        )}
      </TooltipContent>
    </Tooltip>
  );

  return (
    <aside className="flex w-[46px] flex-col items-center gap-0.5 border-r border-tv-border bg-tv-panel py-1">
      {/* Cursor */}
      {btn("cursor", "Cursor", <CursorIcon />, { active: tool === "cursor", shortcut: "Esc" })}

      <div className="my-1 h-px w-6 bg-tv-border" />

      {/* Drawing tools */}
      {btn("hline", "Línea horizontal", <HLineIcon />, { active: tool === "hline", shortcut: "H" })}
      {btn("trend", "Línea de tendencia", <TrendLineIcon />, { disabled: true })}
      {btn("fib", "Fibonacci Retroceso", <FibIcon />, { disabled: true })}
      {btn("rect", "Rectángulo", <RectIcon />, { disabled: true })}
      {btn("text", "Texto", <TextIcon />, { disabled: true })}

      <div className="my-1 h-px w-6 bg-tv-border" />

      {/* Measure */}
      {btn("measure", "Medir", <MeasureIcon />, { active: tool === "measure", shortcut: "M" })}

      {/* Zoom */}
      {btn("zoom", "Zoom", <ZoomIcon />, { disabled: true })}

      <div className="my-1 h-px w-6 bg-tv-border" />

      {/* Crosshair */}
      {btn("crosshair", "Cruceta", <CrosshairIcon />, { disabled: true })}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Delete */}
      <Tooltip>
        <TooltipTrigger
          onClick={() => clearPriceLines(symbol)}
          aria-label="Borrar dibujos"
          className="flex h-8 w-8 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-red"
        >
          <Trash2 className="h-4 w-4" />
        </TooltipTrigger>
        <TooltipContent side="right" className="text-xs">
          <span className="font-medium">Borrar dibujos</span>
        </TooltipContent>
      </Tooltip>
    </aside>
  );
}
