"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  useChartStore,
  DEFAULT_CONFIG,
  DEFAULT_INDICATOR_COLORS,
  type IndicatorKey,
} from "@/lib/store/chart-store";

const TITLES: Record<IndicatorKey, string> = {
  ema20: "Media Móvil Exponencial",
  ema50: "Media Móvil Exponencial",
  ema200: "Media Móvil Exponencial",
  rsi: "Índice de Fuerza Relativa",
  macd: "MACD",
  volume: "Volumen",
};

const PRESET_COLORS = [
  "#2962ff", "#e91e63", "#ff9800", "#4caf50", "#9c27b0",
  "#00bcd4", "#ffeb3b", "#795548", "#607d8b", "#f44336",
  "#26a69a", "#ab47bc", "#ffb74d", "#ef5350", "#42a5f5",
  "#66bb6a", "#ffa726", "#ec407a", "#26c6da", "#d4e157",
];

function ColorPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (c: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div
          className="h-7 w-7 cursor-pointer rounded border border-tv-border shadow-sm"
          style={{ background: value }}
          onClick={() => inputRef.current?.click()}
          title="Seleccionar color"
        />
        <input
          ref={inputRef}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
        <span className="font-mono text-xs text-tv-text">{value.toUpperCase()}</span>
      </div>
      {/* Preset swatches */}
      <div className="grid grid-cols-10 gap-1">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            title={c}
            onClick={() => onChange(c)}
            className="h-5 w-5 rounded-sm border-2 transition-transform hover:scale-110"
            style={{
              background: c,
              borderColor: value === c ? "white" : "transparent",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function IndicatorSettingsDialog() {
  const target = useChartStore((s) => s.settingsTarget);
  const setTarget = useChartStore((s) => s.setSettingsTarget);
  const config = useChartStore((s) => s.config);
  const setConfig = useChartStore((s) => s.setConfig);
  const indicatorColors = useChartStore((s) => s.indicatorColors);
  const setIndicatorColor = useChartStore((s) => s.setIndicatorColor);

  const open = target !== null;

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) setTarget(null); }}>
      <DialogContent className="max-w-sm bg-tv-panel">
        <DialogHeader>
          <DialogTitle className="text-sm font-semibold">
            {target ? TITLES[target] : ""} — Configuración
          </DialogTitle>
        </DialogHeader>
        {target && (
          <SettingsForm
            target={target}
            config={config}
            color={indicatorColors[target] ?? DEFAULT_INDICATOR_COLORS[target]}
            onColorChange={(c) => setIndicatorColor(target, c)}
            onSave={(patch) => { setConfig(patch); setTarget(null); }}
            onReset={() => { setConfig(DEFAULT_CONFIG); setIndicatorColor(target, DEFAULT_INDICATOR_COLORS[target]); setTarget(null); }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

interface FormProps {
  target: IndicatorKey;
  config: typeof DEFAULT_CONFIG;
  color: string;
  onColorChange: (c: string) => void;
  onSave: (patch: Partial<typeof DEFAULT_CONFIG>) => void;
  onReset: () => void;
}

function SettingsForm({ target, config, color, onColorChange, onSave, onReset }: FormProps) {
  const [draft, setDraft] = useState({ ...config });

  useEffect(() => {
    setDraft({ ...config });
  }, [config, target]);

  function save() {
    if (target === "ema20") onSave({ ema20: clamp(draft.ema20, 2, 500) });
    else if (target === "ema50") onSave({ ema50: clamp(draft.ema50, 2, 500) });
    else if (target === "ema200") onSave({ ema200: clamp(draft.ema200, 2, 500) });
    else if (target === "rsi") onSave({ rsi: clamp(draft.rsi, 2, 100) });
    else if (target === "macd")
      onSave({
        macdFast: clamp(draft.macdFast, 2, 100),
        macdSlow: clamp(draft.macdSlow, 2, 200),
        macdSignal: clamp(draft.macdSignal, 2, 100),
      });
    else if (target === "volume") onSave({});
    else onSave({});
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Color section */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-tv-text-muted">
          Color de línea
        </span>
        <ColorPicker value={color} onChange={onColorChange} />
      </div>

      {/* Period fields */}
      {(target === "ema20" || target === "ema50" || target === "ema200") && (
        <Field
          label="Período"
          value={draft[target]}
          onChange={(n) => setDraft((d) => ({ ...d, [target]: n }))}
        />
      )}
      {target === "rsi" && (
        <Field
          label="Período RSI"
          value={draft.rsi}
          onChange={(n) => setDraft((d) => ({ ...d, rsi: n }))}
        />
      )}
      {target === "macd" && (
        <div className="grid grid-cols-3 gap-2">
          <Field label="Rápida" value={draft.macdFast} onChange={(n) => setDraft((d) => ({ ...d, macdFast: n }))} />
          <Field label="Lenta" value={draft.macdSlow} onChange={(n) => setDraft((d) => ({ ...d, macdSlow: n }))} />
          <Field label="Señal" value={draft.macdSignal} onChange={(n) => setDraft((d) => ({ ...d, macdSignal: n }))} />
        </div>
      )}
      {target === "volume" && (
        <p className="text-xs text-tv-text-muted">El volumen no tiene parámetros adicionales.</p>
      )}

      <div className="mt-1 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onReset} className="text-tv-text-muted hover:text-tv-text">
          Restablecer
        </Button>
        <Button size="sm" onClick={save} className="bg-tv-blue hover:bg-tv-blue/90">
          Aplicar
        </Button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-tv-text-muted">{label}</span>
      <Input
        type="number"
        min={2}
        max={500}
        value={value}
        onChange={(e) => { const n = parseInt(e.target.value, 10); if (!isNaN(n)) onChange(n); }}
        className="bg-tv-bg tabular-nums"
      />
    </label>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
