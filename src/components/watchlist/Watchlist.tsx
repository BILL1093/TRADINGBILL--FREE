"use client";

import { useEffect, useState } from "react";
import { Plus, X, ChevronDown, ChevronRight } from "lucide-react";
import { fetchTickers24h } from "@/lib/binance/rest";
import { getBinanceWS } from "@/lib/binance/ws";
import { useChartStore } from "@/lib/store/chart-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatPrice, formatPct } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Row {
  symbol: string;
  price: number;
  pct: number;
}

const CATEGORIES = [
  {
    id: "crypto",
    label: "CRYPTO",
    symbols: ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT", "DOGEUSDT", "ADAUSDT", "AVAXUSDT"],
  },
];

function SymbolIcon({ symbol }: { symbol: string }) {
  const base = symbol.replace("USDT", "");
  const colors: Record<string, string> = {
    BTC: "#F7931A",
    ETH: "#627EEA",
    SOL: "#9945FF",
    BNB: "#F0B90B",
    XRP: "#346AA9",
    DOGE: "#C2A633",
    ADA: "#0033AD",
    AVAX: "#E84142",
    LINK: "#2A5ADA",
    MATIC: "#8247E5",
  };
  return (
    <div
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
      style={{ background: colors[base] ?? "#4a5568" }}
    >
      {base.slice(0, 2)}
    </div>
  );
}

export function Watchlist() {
  const watchlist = useChartStore((s) => s.watchlist);
  const symbol = useChartStore((s) => s.symbol);
  const setSymbol = useChartStore((s) => s.setSymbol);
  const removeFromWatchlist = useChartStore((s) => s.removeFromWatchlist);
  const openSymbolDialog = useChartStore((s) => s.setSymbolDialogOpen);
  const [rows, setRows] = useState<Record<string, Row>>({});
  const [flash, setFlash] = useState<Record<string, "up" | "down" | null>>({});
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (watchlist.length === 0) return;
    let cancelled = false;

    fetchTickers24h(watchlist)
      .then((tickers) => {
        if (cancelled) return;
        const map: Record<string, Row> = {};
        tickers.forEach((t) => {
          map[t.symbol] = { symbol: t.symbol, price: t.lastPrice, pct: t.priceChangePercent };
        });
        setRows(map);
      })
      .catch(console.error);

    const ws = getBinanceWS();
    const unsub = ws.subscribeMiniTickers(watchlist, (tick) => {
      setRows((prev) => {
        const prevRow = prev[tick.symbol];
        if (prevRow) {
          const dir = tick.close > prevRow.price ? "up" : tick.close < prevRow.price ? "down" : null;
          if (dir) {
            setFlash((f) => ({ ...f, [tick.symbol]: dir }));
            setTimeout(() => setFlash((f) => ({ ...f, [tick.symbol]: null })), 300);
          }
        }
        return { ...prev, [tick.symbol]: { symbol: tick.symbol, price: tick.close, pct: tick.pct } };
      });
    });

    return () => { cancelled = true; unsub(); };
  }, [watchlist]);

  return (
    <div className="flex h-full flex-col">
      {/* Header tabs — Watchlist */}
      <div className="flex items-center justify-between border-b border-tv-border px-3 py-0" style={{ height: 38 }}>
        <div className="flex items-center gap-0">
          <button className="flex h-full items-center gap-1 border-b-2 border-tv-blue px-2 text-[11px] font-semibold text-tv-text" style={{ paddingTop: 10, paddingBottom: 10 }}>
            Watchlist
            <ChevronDown className="h-3 w-3 text-tv-text-muted" />
          </button>
        </div>
        <button
          onClick={() => openSymbolDialog(true)}
          className="rounded p-1 text-tv-text-muted hover:bg-tv-panel-hover hover:text-tv-text"
          title="Agregar símbolo"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[1fr_auto_auto] gap-1 border-b border-tv-border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-tv-text-muted">
        <span>Símbolo</span>
        <span className="text-right">Último</span>
        <span className="w-14 text-right">Cambio%</span>
      </div>

      <ScrollArea className="flex-1">
        <div className="flex flex-col pb-2">
          {/* Category: CRYPTO */}
          <div>
            <button
              onClick={() => setCollapsed((c) => ({ ...c, crypto: !c.crypto }))}
              className="flex w-full items-center gap-1 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-tv-text-muted hover:text-tv-text"
            >
              {collapsed.crypto ? <ChevronRight className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              Crypto
            </button>
            {!collapsed.crypto &&
              watchlist.map((s) => {
                const row = rows[s];
                const isActive = s === symbol;
                const f = flash[s];
                return (
                  <div
                    key={s}
                    onClick={() => setSymbol(s)}
                    className={cn(
                      "group grid cursor-pointer grid-cols-[1fr_auto_auto] items-center gap-1 px-3 py-[5px] text-xs transition-colors",
                      "hover:bg-tv-panel-hover",
                      isActive && "bg-tv-panel-hover"
                    )}
                  >
                    {/* Symbol + icon */}
                    <div className="flex items-center gap-1.5 overflow-hidden">
                      <SymbolIcon symbol={s} />
                      <div className="flex min-w-0 flex-col leading-tight">
                        <span className="truncate font-semibold text-tv-text text-[11px]">
                          {s.replace("USDT", "")}
                        </span>
                        <span className="text-[9px] text-tv-text-dim">USDT · Binance</span>
                      </div>
                    </div>

                    {/* Price */}
                    <span
                      className={cn(
                        "text-right tabular-nums text-[11px] transition-colors",
                        f === "up" && "text-tv-green",
                        f === "down" && "text-tv-red",
                        !f && "text-tv-text"
                      )}
                    >
                      {row ? formatPrice(row.price) : "—"}
                    </span>

                    {/* Pct + remove */}
                    <div className="flex w-14 items-center justify-end gap-0.5">
                      <span
                        className={cn(
                          "tabular-nums text-[11px]",
                          row ? (row.pct >= 0 ? "text-tv-green" : "text-tv-red") : "text-tv-text-muted"
                        )}
                      >
                        {row ? formatPct(row.pct) : "—"}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeFromWatchlist(s); }}
                        className="invisible ml-1 rounded p-0.5 text-tv-text-muted hover:text-tv-red group-hover:visible"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>

          {watchlist.length === 0 && (
            <div className="p-4 text-center text-xs text-tv-text-muted">Tu watchlist está vacío</div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
