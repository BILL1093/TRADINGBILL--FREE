"use client";

import {
  ChevronDown,
  Activity,
  BarChart2,
  Search,
  Star,
  Bell,
  Settings,
  Maximize2,
  Camera,
  Play,
  Rewind,
} from "lucide-react";
import { SymbolSelector } from "@/components/chart/SymbolSelector";
import { TimeframeSelector } from "@/components/chart/TimeframeSelector";
import { IndicatorMenu } from "@/components/chart/IndicatorMenu";
import { Separator } from "@/components/ui/separator";
import { useChartStore } from "@/lib/store/chart-store";

export function Header() {
  const symbol = useChartStore((s) => s.symbol);

  return (
    <header className="flex h-[38px] items-center border-b border-tv-border bg-tv-panel">
      {/* Logo */}
      <div className="flex h-full items-center border-r border-tv-border px-3">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 0L17.66 4.5V13.5L9 18L0.34 13.5V4.5L9 0Z" fill="#2962FF" />
          <path d="M5 9L8 12L13 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Symbol + chart type */}
      <div className="flex h-full items-center border-r border-tv-border px-1">
        <SymbolSelector />
      </div>

      {/* Timeframes */}
      <div className="flex h-full items-center border-r border-tv-border px-1">
        <TimeframeSelector />
      </div>

      {/* Chart type icons */}
      <div className="flex h-full items-center gap-0.5 border-r border-tv-border px-2">
        {/* Candles icon (active) */}
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text hover:bg-tv-panel-hover" title="Velas japonesas">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <rect x="1" y="4" width="3" height="6" rx="0.5" fill="#26a69a" />
            <line x1="2.5" y1="1" x2="2.5" y2="4" stroke="#26a69a" strokeWidth="1" />
            <line x1="2.5" y1="10" x2="2.5" y2="13" stroke="#26a69a" strokeWidth="1" />
            <rect x="5.5" y="2" width="3" height="8" rx="0.5" fill="#ef5350" />
            <line x1="7" y1="0.5" x2="7" y2="2" stroke="#ef5350" strokeWidth="1" />
            <line x1="7" y1="10" x2="7" y2="13.5" stroke="#ef5350" strokeWidth="1" />
            <rect x="10" y="5" width="3" height="5" rx="0.5" fill="#26a69a" />
            <line x1="11.5" y1="2" x2="11.5" y2="5" stroke="#26a69a" strokeWidth="1" />
            <line x1="11.5" y1="10" x2="11.5" y2="12" stroke="#26a69a" strokeWidth="1" />
          </svg>
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover" title="Barras">
          <BarChart2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Indicators */}
      <div className="flex h-full items-center border-r border-tv-border px-1">
        <IndicatorMenu />
      </div>

      {/* Alert / template */}
      <div className="flex h-full items-center gap-0.5 border-r border-tv-border px-2">
        <button className="flex h-7 items-center gap-1 rounded px-2 text-xs text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Alertas">
          <Bell className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Replay */}
      <div className="flex h-full items-center gap-0.5 border-r border-tv-border px-2">
        <button className="flex h-7 items-center gap-1 rounded px-2 text-xs text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Replay de barra">
          <Rewind className="h-3.5 w-3.5" />
          <span className="hidden text-[11px] sm:inline">Replay</span>
        </button>
      </div>

      {/* Right side */}
      <div className="ml-auto flex h-full items-center gap-0.5 px-2">
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Buscar">
          <Search className="h-3.5 w-3.5" />
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Guardar">
          <Star className="h-3.5 w-3.5" />
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Captura">
          <Camera className="h-3.5 w-3.5" />
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text" title="Pantalla completa">
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
        <Separator orientation="vertical" className="mx-1 h-5 bg-tv-border" />
        {/* Publish button */}
        <button className="flex h-7 items-center gap-1.5 rounded bg-tv-blue px-3 text-[11px] font-semibold text-white hover:bg-blue-600">
          <Play className="h-3 w-3 fill-white" />
          Publicar
        </button>
      </div>
    </header>
  );
}
