"use client";

import { JobMatchResult, AnimalResult, NumerologyResult, CoreParams } from "@/types/diagnosis";
import { JOB_TIER_LABELS } from "@/data/jobs";
import { calculateJobGap } from "@/lib/diagnosis/job-matcher";
import { RadarChart } from "@/components/chart/RadarChart";
import { ShareButtons } from "@/components/share/ShareButtons";
import {
  Shield,
  Star,
  TrendingUp,
  Swords,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

interface JobResultProps {
  jobResult: JobMatchResult;
  animalResult: AnimalResult;
  numerologyResult: NumerologyResult;
  onReset: () => void;
}

const SUB_PARAM_LABELS: Record<string, string> = {
  selfBranding: "セルフブランディング",
  execution: "実行力・スピード",
  learning: "学習・適応力",
  trust: "人間力・信頼構築",
  monetize: "マネタイズ力",
  direction: "ディレクション力",
};

export function JobResult({
  jobResult,
  animalResult,
  numerologyResult,
  onReset,
}: JobResultProps) {
  const { primaryJob, matchScore, runnerUp, advancedJobs, coreParams, subParams } =
    jobResult;

  return (
    <div className="animate-fade-in-up max-w-lg mx-auto">
      {/* メインジョブ表示 */}
      <div className="text-center mb-6">
        <Swords className="w-8 h-8 text-gold mx-auto mb-3" />
        <p className="text-text-secondary text-sm mb-2">あなたのジョブは…</p>
        <h2 className="text-3xl md:text-4xl font-black text-gold text-glow mb-1">
          {primaryJob.name}
        </h2>
        <p className="text-fire font-bold text-lg">{primaryJob.title}</p>
        <span className="inline-block mt-2 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full border border-gold/20">
          {JOB_TIER_LABELS[primaryJob.tier]} ・ マッチ度 {matchScore}%
        </span>
      </div>

      {/* ジョブプレースホルダー画像 */}
      <div className="rpg-frame rounded-lg p-6 mb-4 text-center">
        <div className="w-32 h-32 mx-auto mb-4 bg-bg-secondary rounded-lg border-2 border-border-rpg flex items-center justify-center">
          <Shield className="w-16 h-16 text-gold/40" />
        </div>
        <p className="text-foreground text-sm leading-relaxed italic">
          &ldquo;{primaryJob.catchphrase}&rdquo;
        </p>
        <p className="text-text-secondary text-sm mt-3">
          {primaryJob.description}
        </p>
      </div>

      {/* レーダーチャート */}
      <div className="rpg-frame rounded-lg p-4 mb-4">
        <h3 className="text-gold font-bold text-center mb-2">
          スキルパラメータ
        </h3>
        <RadarChart params={coreParams} />
        <div className="grid grid-cols-2 gap-2 mt-2">
          <ParamDisplay label="コミュ力" value={coreParams.communication} color="#4fc3f7" />
          <ParamDisplay label="専門スキル" value={coreParams.specialist} color="#ff6b35" />
          <ParamDisplay label="マーケ力" value={coreParams.marketing} color="#66bb6a" />
          <ParamDisplay label="AIスキル" value={coreParams.ai} color="#ab47bc" />
        </div>
      </div>

      {/* サブパラメータ */}
      <div className="rpg-frame rounded-lg p-4 mb-4">
        <h3 className="text-gold font-bold mb-3">サブパラメータ</h3>
        <div className="space-y-2">
          {(Object.keys(SUB_PARAM_LABELS) as (keyof typeof subParams)[]).map(
            (key) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-secondary">
                    {SUB_PARAM_LABELS[key]}
                  </span>
                  <span className="text-foreground font-bold">
                    {subParams[key]}
                  </span>
                </div>
                <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-gold/40 to-gold rounded-full transition-all duration-700"
                    style={{ width: `${subParams[key]}%` }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 上級ジョブへの道 */}
      {advancedJobs.length > 0 && (
        <div className="rpg-frame rounded-lg p-4 mb-4">
          <h3 className="text-gold font-bold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            上級ジョブへの道
          </h3>
          {advancedJobs.map((advJob) => {
            const gap = calculateJobGap(coreParams, advJob);
            return (
              <div
                key={advJob.id}
                className="bg-bg-secondary rounded-lg p-3 mb-2 last:mb-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <ChevronRight className="w-4 h-4 text-gold" />
                  <span className="text-gold font-bold">{advJob.name}</span>
                  <span className="text-text-secondary text-xs">
                    ({advJob.title})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1 text-xs">
                  {gap.communication > 0 && (
                    <span className="text-ice">
                      コミュ力 +{gap.communication}
                    </span>
                  )}
                  {gap.specialist > 0 && (
                    <span className="text-fire">
                      専門 +{gap.specialist}
                    </span>
                  )}
                  {gap.marketing > 0 && (
                    <span className="text-nature">
                      マーケ +{gap.marketing}
                    </span>
                  )}
                  {gap.ai > 0 && (
                    <span className="text-thunder">AI +{gap.ai}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* アクションプラン */}
      <div className="rpg-frame rounded-lg p-4 mb-4">
        <h3 className="text-gold font-bold mb-3 flex items-center gap-2">
          <Star className="w-5 h-5" />
          アクションプラン
        </h3>
        <ul className="space-y-2">
          {primaryJob.actionPlan.map((plan, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="w-5 h-5 bg-gold/20 text-gold text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="text-foreground">{plan}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 次点ジョブ */}
      <div className="rpg-frame rounded-lg p-4 mb-6">
        <h3 className="text-text-secondary font-bold text-sm mb-2">
          次に近いジョブ
        </h3>
        <p className="text-foreground font-bold">
          {runnerUp.name}{" "}
          <span className="text-text-secondary text-sm">
            ({runnerUp.title})
          </span>
        </p>
      </div>

      {/* シェアボタン */}
      <ShareButtons
        jobResult={jobResult}
        animalNumber={animalResult.number}
        lifePathNumber={numerologyResult.lifePath}
      />

      {/* もう一度診断 */}
      <div className="text-center mt-6">
        <Button variant="ghost" onClick={onReset} size="sm">
          <RotateCcw className="inline w-4 h-4 mr-1" />
          もう一度診断する
        </Button>
      </div>
    </div>
  );
}

function ParamDisplay({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <div
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-text-secondary">{label}</span>
      <span className="text-foreground font-bold ml-auto">{value}</span>
    </div>
  );
}
