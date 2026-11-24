import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, XAxis, YAxis } from "recharts";
import { useState } from "react";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { PageHeader } from "@/components/site/PageHeader";
import { DemoNotice, SampleBadge } from "@/components/site/SampleBadge";
import { INSTITUTIONS, type InstitutionKind, type Ownership } from "@/data/institutions";
import { hasPlacementData } from "@/lib/institutions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placement Insights & Academic Statistics — CampusCompare AI" },
      { name: "description", content: "Charts of sample placement packages, placement rates and academic statistics for Rajasthan institutions." },
      { property: "og:title", content: "Placement Insights — CampusCompare AI" },
      { property: "og:description", content: "Visual, clearly-labelled sample placement statistics for Rajasthan colleges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Placements,
});

const packageConfig = {
  avg: { label: "Average (LPA)", color: "var(--chart-1)" },
  highest: { label: "Highest (LPA)", color: "var(--chart-2)" },
} satisfies ChartConfig;
const rateConfig = { rate: { label: "Placement rate %", color: "var(--chart-2)" } } satisfies ChartConfig;
const trendConfig = {
  gov: { label: "Government avg (LPA)", color: "var(--chart-1)" },
  pvt: { label: "Private avg (LPA)", color: "var(--chart-2)" },
} satisfies ChartConfig;
const radarConfig = { score: { label: "Share of offers %", color: "var(--chart-2)" } } satisfies ChartConfig;

// Illustrative sector split and 5-year trend — sample data only.
const SECTORS = [
  { sector: "IT / Software", score: 42 },
  { sector: "Core Engg.", score: 18 },
  { sector: "Consulting", score: 10 },
  { sector: "Finance", score: 12 },
  { sector: "Analytics", score: 11 },
  { sector: "Govt / PSU", score: 7 },
];
const TREND = [
  { year: "2021", gov: 6.8, pvt: 4.6 },
  { year: "2022", gov: 7.6, pvt: 5.1 },
  { year: "2023", gov: 8.1, pvt: 5.4 },
  { year: "2024", gov: 8.4, pvt: 5.9 },
  { year: "2025", gov: 9.0, pvt: 6.3 },
];

function Placements() {
  const [ownership, setOwnership] = useState<Ownership | "All">("All");
  const [kind, setKind] = useState<InstitutionKind | "All">("All");

  const list = INSTITUTIONS.filter(hasPlacementData)
    .filter((i) => ownership === "All" || i.ownership === ownership)
    .filter((i) => kind === "All" || i.kind === kind)
    .sort((a, b) => b.sample.avgPackageLpa - a.sample.avgPackageLpa);

  const pkgData = list.map((i) => ({ name: i.shortName, avg: i.sample.avgPackageLpa, highest: i.sample.highestPackageLpa }));
  const rateData = [...list].sort((a, b) => b.sample.placementRate - a.sample.placementRate).map((i) => ({ name: i.shortName, rate: i.sample.placementRate }));

  const avg = (n: number[]) => (n.length ? n.reduce((a, b) => a + b, 0) / n.length : 0);
  const kpis = [
    { label: "Avg. package", value: `₹${avg(list.map((i) => i.sample.avgPackageLpa)).toFixed(1)} LPA` },
    { label: "Avg. placement rate", value: `${avg(list.map((i) => i.sample.placementRate)).toFixed(0)}%` },
    { label: "Top highest package", value: `₹${Math.max(0, ...list.map((i) => i.sample.highestPackageLpa))} LPA` },
    { label: "Avg. student–faculty", value: `${avg(list.map((i) => i.sample.studentFacultyRatio)).toFixed(0)} : 1` },
  ];

  const Seg = <T extends string>({ value, options, onChange, label }: { value: T; options: T[]; onChange: (v: T) => void; label: string }) => (
    <div role="group" aria-label={label} className="inline-flex rounded-xl border bg-card p-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={cn("rounded-lg px-3 py-1.5 text-sm font-medium transition", value === o ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {o}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <PageHeader
        eyebrow="Placements & statistics"
        title="Placement insights, visualised"
        description="Explore sample packages and placement rates across Rajasthan institutions. Every number here is illustrative."
      />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <DemoNotice>
          <strong>Illustrative sample data only.</strong> These charts are for demonstrating the platform and are not official placement
          reports. Refer to each institution's official placement report or NIRF data for real figures.
        </DemoNotice>

        <div className="flex flex-wrap gap-3">
          <Seg label="Ownership" value={ownership} options={["All", "Government", "Private"] as (Ownership | "All")[]} onChange={setOwnership} />
          <Seg label="Type" value={kind} options={["All", "University", "College"] as (InstitutionKind | "All")[]} onChange={setKind} />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border bg-card p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{k.label}</span>
                <SampleBadge label="Sample" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-gradient-ink">{k.value}</div>
            </div>
          ))}
        </div>

        <section className="rounded-2xl border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Average vs highest package</h2>
            <SampleBadge />
          </div>
          {pkgData.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">No institutions match these filters.</p>
          ) : (
            <ChartContainer config={packageConfig} className="mt-4 h-[360px] w-full">
              <BarChart data={pkgData} margin={{ left: 0, right: 8, bottom: 40 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} angle={-35} textAnchor="end" interval={0} height={70} fontSize={11} />
                <YAxis tickLine={false} axisLine={false} width={36} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} verticalAlign="top" />
                <Bar dataKey="avg" fill="var(--color-avg)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="highest" fill="var(--color-highest)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ChartContainer>
          )}
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Placement rate by institution</h2>
              <SampleBadge />
            </div>
            <ChartContainer config={rateConfig} className="mt-4 h-[420px] w-full">
              <BarChart data={rateData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={110} fontSize={11} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="rate" fill="var(--color-rate)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ChartContainer>
          </section>
          <div className="space-y-8">
            <section className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">5-year average package trend</h2>
                <SampleBadge />
              </div>
              <ChartContainer config={trendConfig} className="mt-4 h-[200px] w-full">
                <LineChart data={TREND} margin={{ left: 0, right: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="year" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={32} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line type="monotone" dataKey="gov" stroke="var(--color-gov)" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="pvt" stroke="var(--color-pvt)" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ChartContainer>
            </section>
            <section className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Offers by sector</h2>
                <SampleBadge />
              </div>
              <ChartContainer config={radarConfig} className="mx-auto mt-2 h-[220px] w-full">
                <RadarChart data={SECTORS}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="sector" fontSize={11} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Radar dataKey="score" fill="var(--color-score)" fillOpacity={0.35} stroke="var(--color-score)" strokeWidth={2} />
                </RadarChart>
              </ChartContainer>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
