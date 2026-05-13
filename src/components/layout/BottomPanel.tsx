"use client";

import { useEffect, useState } from "react";
import { useChartStore } from "@/lib/store/chart-store";
import { fetchTicker24h } from "@/lib/binance/rest";
import type { Ticker24h } from "@/lib/binance/types";
import { formatPrice, formatPct, formatVolume } from "@/lib/format";
import { cn } from "@/lib/utils";

export function BottomPanel() {
  const symbol = useChartStore((s) => s.symbol);
  const [t, setT] = useState<Ticker24h | null>(null);

  useEffect(() => {
    let cancelled = false;
    setT(null);
    const load = () => {
      fetchTicker24h(symbol)
        .then((x) => { if (!cancelled) setT(x); })
        .catch(console.error);
    };
    load();
    const id = setInterval(load, 5000);
    return () => { cancelled = true; clearInterval(id); };
  }, [symbol]);

  const upClass = (n: number) => (n >= 0 ? "text-tv-green" : "text-tv-red");

  return (
    <div className="flex h-8 items-center border-t border-tv-border bg-tv-panel px-2 text-[11px]">
      {/* Left: market stats */}
      <div className="flex items-center gap-0 overflow-x-auto">
        <Stat label="O" value={t ? formatPrice(t.openPrice) : "—"} />
        <Stat
          label="H"
          value={t ? formatPrice(t.highPrice) : "—"}
          valueClass="text-tv-green"
        />
        <Stat
          label="L"
          value={t ? formatPrice(t.lowPrice) : "—"}
          valueClass="text-tv-red"
        />
        <Stat
          label="C"
          value={t ? formatPrice(t.lastPrice ?? t.highPrice) : "—"}
        />
        <div className="mx-2 h-4 w-px bg-tv-border" />
        <Stat
          label="Cambio"
          value={t ? formatPct(t.priceChangePercent) : "—"}
          valueClass={t ? upClass(t.priceChangePercent) : ""}
        />
        <div className="mx-2 h-4 w-px bg-tv-border" />
        <Stat label="Vol" value={t ? formatVolume(t.volume) : "—"} />
        <Stat label="Vol USDT" value={t ? formatVolume(t.quoteVolume) : "—"} />
      </div>

      {/* Right: live dot */}
      <div className="ml-auto flex items-center gap-1.5 text-[10px] text-tv-text-dim">
        <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-tv-green" />
        <span>Binance · Live</span>
      </div>
    </div>
  );
}

function Stat({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center gap-1 px-2">
      <span className="text-tv-text-dim">{label}</span>
      <span className={cn("tabular-nums", valueClass ?? "text-tv-text")}>{value}</span>
    </div>
  );
}
