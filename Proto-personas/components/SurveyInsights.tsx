"use client";

import React from "react";
import { Info } from "lucide-react";
import survey from "@/data/research_basis/survey.json";

type Row = { label: string; n: number };

const pct = (n: number, total: number) => Math.round((n / total) * 100);

/**
 * One measure, one hue: horizontal bars in the accent indigo on a sand track, the count and share
 * written at the end in text ink. Hover a row for the exact figure.
 */
function Bars({ rows, total, unit = "pessoas" }: { rows: Row[]; total: number; unit?: string }) {
  const max = Math.max(...rows.map((r) => r.n), 1);
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li
          key={r.label}
          title={`${r.label}: ${r.n} de ${total} ${unit} (${pct(r.n, total)}%)`}
          className="group grid grid-cols-[minmax(0,15rem)_1fr_auto] items-center gap-3 text-xs"
        >
          <span className="leading-tight text-slate-600">{r.label}</span>
          <span className="h-3 rounded-full bg-slate-100">
            <span
              className="block h-3 rounded-full bg-accent transition-colors group-hover:bg-teal-700"
              style={{ width: `${Math.max((r.n / max) * 100, r.n ? 3 : 0)}%` }}
            />
          </span>
          <span className="w-16 text-right font-semibold tabular-nums text-ink">
            {r.n} <span className="font-normal text-slate-500">({pct(r.n, total)}%)</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Mean of a 1–5 scale per group, on a fixed 0–5 axis so groups compare honestly. */
function MeanBars({ rows }: { rows: { label: string; n: number; mean: number }[] }) {
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li
          key={r.label}
          title={`${r.label}: média ${r.mean.toFixed(1).replace(".", ",")} em 5 (${r.n} pessoas)`}
          className="group grid grid-cols-[minmax(0,15rem)_1fr_auto] items-center gap-3 text-xs"
        >
          <span className="leading-tight text-slate-600">
            {r.label} <span className="text-slate-400">· {r.n}</span>
          </span>
          <span className="h-3 rounded-full bg-slate-100">
            <span
              className="block h-3 rounded-full bg-accent transition-colors group-hover:bg-teal-700"
              style={{ width: `${(r.mean / 5) * 100}%` }}
            />
          </span>
          <span className="w-16 text-right font-semibold tabular-nums text-ink">{r.mean.toFixed(1).replace(".", ",")} / 5</span>
        </li>
      ))}
    </ul>
  );
}

function Stat({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 space-y-1">
      <div className="text-3xl font-bold tracking-tight text-accent tabular-nums">{value}</div>
      <div className="text-sm font-semibold text-ink">{label}</div>
      {sub && <div className="text-xs text-slate-500">{sub}</div>}
    </div>
  );
}

function ChartCard({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 space-y-4">
      <div>
        <h3 className="text-base font-bold text-ink">{title}</h3>
        {sub && <p className="text-xs text-slate-500">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

const fmt = (x: number) => x.toFixed(1).replace(".", ",");

/** Survey tab: who answered, the key findings, the charts behind them and what they mean for PULSE. */
export function SurveyInsights() {
  const s = survey;
  const N = s.complete;
  const c = s.concept;
  const rightWhen = c.whenActive.find((r) => r.label === "Quando confirmo a proposta")?.n ?? 0;
  const price = c.hesitations.find((r) => r.label === "O preço")?.n ?? 0;

  return (
    <div className="space-y-8">
      {/* Headline numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat value={`${N}`} label="respostas completas" sub={`${s.started} começaram; ${s.started - N} sem atividade principal`} />
        <Stat value={`${fmt(c.interest.mean)} / 5`} label="interesse na ideia" sub={`${c.interest.top2} de ${N} dão 4 ou 5`} />
        <Stat value={`${pct(rightWhen, N)}%`} label="percebem quando fica ativo" sub={`${rightWhen} de ${N}: quando confirmo a proposta`} />
        <Stat value={`${price} de ${N}`} label="hesitariam pelo preço" sub="a primeira razão para hesitar" />
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-amber-100 p-4 text-xs text-ink">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          <strong>Leitura com cuidado.</strong> {s.note} Fonte: {s.source}.
        </p>
      </div>

      {/* Findings */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-ink">
          O que aprendemos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {s.insights.map((i) => (
            <article key={i.title} className="rounded-2xl bg-white p-5 space-y-2">
              <h3 className="text-base font-bold text-ink">{i.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{i.body}</p>
              <p className="text-xs font-semibold text-teal-700">{i.evidence}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Charts */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-ink">
          Os números
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <ChartCard title="Atividade que faz mais vezes" sub={`${N} pessoas`}>
            <Bars rows={s.activity.main} total={N} />
          </ChartCard>
          <ChartCard title="Que proteção tem hoje" sub="Podia escolher várias">
            <Bars rows={s.protection.today} total={N} />
          </ChartCard>
          <ChartCard title="O que a faria hesitar" sub="Podia escolher várias">
            <Bars rows={c.hesitations} total={N} />
          </ChartCard>
          <ChartCard title="Preço razoável por um dia de cobertura" sub="Para a atividade principal">
            <Bars rows={c.pricePerDay} total={N} />
          </ChartCard>
          <ChartCard title="Interesse na ideia por idade" sub="Média de 1 a 5; o número ao lado da idade é quantas pessoas">
            <MeanBars rows={c.interestByAge} />
          </ChartCard>
          <ChartCard title="Idade de quem respondeu" sub={`${N} pessoas`}>
            <Bars rows={s.profile.age} total={N} />
          </ChartCard>
        </div>
      </section>

      {/* Implications */}
      <section className="rounded-3xl bg-ink p-6 sm:p-8 space-y-4 text-white">
        <h2 className="text-xl font-bold">
          O que isto muda no PULSE
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {s.implications.map((t, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl bg-slate-800 p-4 text-sm">
              <span className="flex w-6 h-6 shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-slate-100">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Open answers */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-ink">
          Nas palavras de quem respondeu
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {s.comments.map((q) => (
            <blockquote key={q} className="rounded-2xl bg-white p-5 text-sm italic text-slate-600">
              «{q}»
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
