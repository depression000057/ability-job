import { Metadata } from "next";
import { notFound } from "next/navigation";
import { JOBS, JOB_TIER_LABELS } from "@/data/jobs";
import { Swords, TrendingUp, ChevronRight, Target, Zap, BookOpen, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BackButton } from "@/components/ui/BackButton";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return JOBS.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === id);
  if (!job) return { title: "ジョブが見つかりません" };
  return {
    title: `${job.name}（${job.title}）| アビリティジョブ診断`,
    description: job.description,
  };
}

// ティア色
const TIER_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  basic: { bg: "bg-gray-500/10", text: "text-gray-400", border: "border-gray-500/30" },
  standard: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30" },
  expert: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30" },
  legend: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30" },
};

const PARAM_CONFIG = [
  { key: "communication" as const, label: "コミュニケーション力", color: "#4fc3f7", colorClass: "text-ice" },
  { key: "specialist" as const, label: "専門スキル", color: "#ff6b35", colorClass: "text-fire" },
  { key: "marketing" as const, label: "マーケティング力", color: "#66bb6a", colorClass: "text-nature" },
  { key: "ai" as const, label: "AIスキル", color: "#ab47bc", colorClass: "text-thunder" },
];

const SUB_PARAM_LABELS: Record<string, string> = {
  selfBranding: "セルフブランディング",
  execution: "実行力・スピード",
  learning: "学習・適応力",
  trust: "人間力・信頼構築",
  monetize: "マネタイズ力",
  direction: "ディレクション力",
};

export default async function JobDetailPage({ params }: PageProps) {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === id);

  if (!job) notFound();

  const tierColor = TIER_COLORS[job.tier];
  const advancedJobs = job.advancedJobs
    .map((advId) => JOBS.find((j) => j.id === advId))
    .filter((j): j is (typeof JOBS)[number] => !!j);

  // このジョブを上級ジョブとして持つジョブ（前提ジョブ）
  const prerequisiteJobs = JOBS.filter((j) => j.advancedJobs.includes(job.id));

  // パラメータの中で最も高いもの上位2つ
  const sortedParams = PARAM_CONFIG.map((p) => ({
    ...p,
    value: job.requiredParams[p.key],
  })).sort((a, b) => b.value - a.value);

  const topParams = sortedParams.slice(0, 2);

  return (
    <main className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border-rpg/30">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gold text-sm font-bold">
            <Swords className="w-5 h-5" />
            ABILITY JOB
          </Link>
          <BackButton />
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-8">

        {/* ジョブヘッダー */}
        <div className="text-center mb-6">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${tierColor.bg} ${tierColor.text} ${tierColor.border} mb-3`}>
            {JOB_TIER_LABELS[job.tier]}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-gold text-glow mb-1">
            {job.name}
          </h1>
          <p className="text-fire font-bold text-lg">{job.title}</p>
        </div>

        {/* マスコット */}
        <div className="rpg-frame rounded-lg p-6 mb-4 text-center">
          <div className="w-48 h-48 mx-auto mb-4 relative">
            <Image
              src={job.imageUrl}
              alt={job.mascot.name}
              fill
              className="object-contain pixelated"
              sizes="192px"
              priority
            />
          </div>
          <div className="mb-3">
            <span className="text-gold font-bold text-xl">{job.mascot.name}</span>
            <span className="text-text-secondary text-sm ml-2">
              {job.mascot.animalMotif}モチーフ
            </span>
          </div>
          <p className="text-text-secondary text-sm mb-3">{job.mascot.description}</p>
          <p className="text-foreground text-sm leading-relaxed italic">
            &ldquo;{job.catchphrase}&rdquo;
          </p>
        </div>

        {/* ジョブ解説 */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            ジョブ解説
          </h2>
          <p className="text-foreground text-sm leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* 必要パラメータ */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            必要パラメータ
          </h2>

          {/* 特に重要な軸 */}
          <div className="bg-bg-secondary rounded-lg p-3 mb-4">
            <p className="text-text-secondary text-xs mb-2">このジョブで特に重要な軸</p>
            <div className="flex gap-2">
              {topParams.map((p) => (
                <span key={p.key} className={`px-3 py-1 rounded-full text-xs font-bold border`} style={{ color: p.color, borderColor: `${p.color}40`, backgroundColor: `${p.color}15` }}>
                  {p.label}: {p.value}
                </span>
              ))}
            </div>
          </div>

          {/* 4軸バー */}
          <div className="space-y-3">
            {PARAM_CONFIG.map((p) => {
              const value = job.requiredParams[p.key];
              return (
                <div key={p.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">{p.label}</span>
                    <span className="font-bold" style={{ color: p.color }}>{value}</span>
                  </div>
                  <div className="h-3 bg-bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${value}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* サブパラメータ目安 */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-3">サブパラメータ目安</h2>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(SUB_PARAM_LABELS).map(([key, label]) => {
              const value = job.subParams[key as keyof typeof job.subParams];
              return (
                <div key={key} className="bg-bg-secondary rounded-lg p-2.5">
                  <p className="text-text-secondary text-xs mb-1">{label}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold/40 to-gold rounded-full"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <span className="text-gold font-bold text-xs">{value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ロードマップ: このジョブに到達するには */}
        {prerequisiteJobs.length > 0 && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3 flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              このジョブに到達するまでの道のり
            </h2>
            <p className="text-text-secondary text-xs mb-4">
              以下のジョブからステップアップできます
            </p>
            {prerequisiteJobs.map((preJob) => {
              const gaps = PARAM_CONFIG.map((p) => ({
                ...p,
                gap: Math.max(0, job.requiredParams[p.key] - preJob.requiredParams[p.key]),
              })).filter((g) => g.gap > 0);

              return (
                <div key={preJob.id} className="bg-bg-secondary rounded-lg p-4 mb-3 last:mb-0">
                  <Link href={`/jobs/${preJob.id}`} className="flex items-center gap-3 mb-3 group">
                    <div className="w-14 h-14 relative shrink-0">
                      <Image src={preJob.imageUrl} alt={preJob.name} fill className="object-contain pixelated" sizes="56px" />
                    </div>
                    <div>
                      <p className="text-foreground font-bold group-hover:text-gold transition-colors">
                        {preJob.name}
                        <span className="text-text-secondary text-xs ml-2">({preJob.title})</span>
                      </p>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${TIER_COLORS[preJob.tier].bg} ${TIER_COLORS[preJob.tier].text} ${TIER_COLORS[preJob.tier].border}`}>
                        {JOB_TIER_LABELS[preJob.tier]}
                      </span>
                    </div>
                  </Link>

                  {/* ステップアップに必要なパラメータ */}
                  {gaps.length > 0 && (
                    <div>
                      <p className="text-text-secondary text-xs mb-2">ステップアップに必要なパラメータ上昇</p>
                      <div className="grid grid-cols-2 gap-2">
                        {gaps.map((g) => (
                          <div key={g.key} className="flex items-center gap-1.5 text-xs">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: g.color }} />
                            <span className={g.colorClass}>{g.label}</span>
                            <span className="font-bold ml-auto" style={{ color: g.color }}>+{g.gap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* アクションプラン */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            アクションプラン
          </h2>
          <p className="text-text-secondary text-xs mb-3">
            このジョブの力を最大限に引き出すためのステップ
          </p>
          <ul className="space-y-3">
            {job.actionPlan.map((plan, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-7 h-7 bg-gold/20 text-gold text-sm font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-foreground text-sm leading-relaxed">{plan}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 上級ジョブへの道 */}
        {advancedJobs.length > 0 && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              さらなる上級ジョブ
            </h2>
            <p className="text-text-secondary text-xs mb-4">
              このジョブをマスターした先にある、より高みのジョブ
            </p>
            {advancedJobs.map((advJob) => {
              const gaps = PARAM_CONFIG.map((p) => ({
                ...p,
                gap: Math.max(0, advJob.requiredParams[p.key] - job.requiredParams[p.key]),
              })).filter((g) => g.gap > 0);

              return (
                <Link
                  key={advJob.id}
                  href={`/jobs/${advJob.id}`}
                  className="block bg-bg-secondary rounded-lg p-4 mb-3 last:mb-0 group hover:border-gold/30 border border-transparent transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-16 h-16 relative shrink-0">
                      <Image src={advJob.imageUrl} alt={advJob.name} fill className="object-contain pixelated" sizes="64px" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <ChevronRight className="w-4 h-4 text-gold" />
                        <span className="text-gold font-bold group-hover:text-glow transition-all">{advJob.name}</span>
                      </div>
                      <p className="text-fire text-xs font-bold">{advJob.title}</p>
                      <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full border ${TIER_COLORS[advJob.tier].bg} ${TIER_COLORS[advJob.tier].text} ${TIER_COLORS[advJob.tier].border}`}>
                        {JOB_TIER_LABELS[advJob.tier]}
                      </span>
                    </div>
                  </div>

                  <p className="text-text-secondary text-xs italic mb-2">
                    &ldquo;{advJob.catchphrase}&rdquo;
                  </p>
                  <p className="text-text-secondary text-xs mb-3 leading-relaxed">
                    {advJob.description}
                  </p>

                  {/* 必要なパラメータ上昇 */}
                  {gaps.length > 0 && (
                    <div className="bg-background/50 rounded-lg p-3">
                      <p className="text-text-secondary text-xs mb-2 font-bold">到達に必要なパラメータ上昇</p>
                      <div className="space-y-2">
                        {gaps.map((g) => (
                          <div key={g.key}>
                            <div className="flex justify-between text-xs mb-0.5">
                              <span className={g.colorClass}>{g.label}</span>
                              <span className="font-bold" style={{ color: g.color }}>+{g.gap}</span>
                            </div>
                            <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${Math.min(100, (g.gap / 30) * 100)}%`,
                                  backgroundColor: g.color,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ロードマップヒント */}
                  <div className="mt-3 bg-gold/5 rounded-lg p-3 border border-gold/10">
                    <p className="text-gold text-xs font-bold mb-1">到達へのロードマップ</p>
                    <ul className="space-y-1">
                      {advJob.actionPlan.map((plan, i) => (
                        <li key={i} className="text-text-secondary text-xs flex items-start gap-1.5">
                          <span className="text-gold shrink-0">{i + 1}.</span>
                          {plan}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-8">
          <Link
            href="/diagnosis"
            className="rpg-button inline-block px-8 py-4 rounded-lg text-lg font-bold"
          >
            自分のジョブを診断する
          </Link>
          <p className="text-text-secondary text-xs mt-3">
            所要時間: 約3分 ・ 完全無料
          </p>
        </div>
      </div>
    </main>
  );
}
