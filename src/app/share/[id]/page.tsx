import { Metadata } from "next";
import { decodeShareData } from "@/lib/share";
import { JOBS } from "@/data/jobs";
import { ANIMAL_DATA } from "@/data/animals";
import { NUMEROLOGY_DATA } from "@/data/numerology";
import { Shield, Swords } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const data = decodeShareData(id);
  if (!data) {
    return { title: "アビリティジョブ診断" };
  }

  const job = JOBS.find((j) => j.id === data.j);
  const title = job
    ? `私のジョブは「${job.name}」でした！ | アビリティジョブ診断`
    : "アビリティジョブ診断";

  const ogUrl = `/api/og?job=${encodeURIComponent(job?.name || "")}&title=${encodeURIComponent(job?.title || "")}&score=${data.s}&params=${data.p.join(",")}`;

  return {
    title,
    description: job?.description || "あなたのスキルをRPG風ジョブで可視化",
    openGraph: {
      title,
      description: job?.description || "あなたのスキルをRPG風ジョブで可視化",
      images: [ogUrl],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: job?.description || "あなたのスキルをRPG風ジョブで可視化",
      images: [ogUrl],
    },
  };
}

export default async function SharePage({ params }: PageProps) {
  const { id } = await params;
  const data = decodeShareData(id);

  if (!data) {
    return (
      <main className="min-h-dvh flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-text-secondary mb-4">
            診断結果が見つかりませんでした
          </p>
          <Link
            href="/"
            className="rpg-button inline-block px-6 py-3 rounded-lg font-bold"
          >
            自分も診断する
          </Link>
        </div>
      </main>
    );
  }

  const job = JOBS.find((j) => j.id === data.j);
  const animal = ANIMAL_DATA[data.a - 1];
  const numerology = NUMEROLOGY_DATA[data.n];
  const [comm, spec, mktg, ai] = data.p;

  return (
    <main className="min-h-dvh bg-background">
      <header className="bg-background/80 backdrop-blur-sm border-b border-border-rpg/30">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-2">
          <Swords className="w-5 h-5 text-gold" />
          <span className="text-gold text-sm font-bold">
            ABILITY JOB DIAGNOSIS
          </span>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-8">
        {job && (
          <>
            <div className="text-center mb-6">
              <p className="text-text-secondary text-sm mb-2">
                この人のジョブは…
              </p>
              <h1 className="text-3xl font-black text-gold text-glow mb-1">
                {job.name}
              </h1>
              <p className="text-fire font-bold">{job.title}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full border border-gold/20">
                マッチ度 {data.s}%
              </span>
            </div>

            <div className="rpg-frame rounded-lg p-6 mb-4 text-center">
              <div className="w-24 h-24 mx-auto mb-3 bg-bg-secondary rounded-lg border-2 border-border-rpg flex items-center justify-center">
                <Shield className="w-12 h-12 text-gold/40" />
              </div>
              <p className="text-foreground text-sm italic mb-2">
                &ldquo;{job.catchphrase}&rdquo;
              </p>
              <p className="text-text-secondary text-xs">
                {job.description}
              </p>
            </div>

            {/* パラメータ表示 */}
            <div className="rpg-frame rounded-lg p-4 mb-4">
              <h3 className="text-gold font-bold text-sm mb-3 text-center">
                パラメータ
              </h3>
              <div className="space-y-2">
                <BarParam label="コミュ力" value={comm} color="#4fc3f7" />
                <BarParam label="専門スキル" value={spec} color="#ff6b35" />
                <BarParam label="マーケ力" value={mktg} color="#66bb6a" />
                <BarParam label="AIスキル" value={ai} color="#ab47bc" />
              </div>
            </div>

            {animal && (
              <div className="rpg-frame rounded-lg p-4 mb-4 text-center">
                <p className="text-text-secondary text-xs">性質タイプ</p>
                <p className="text-foreground font-bold">
                  {animal.character}
                </p>
              </div>
            )}
          </>
        )}

        <div className="text-center mt-8">
          <Link
            href="/"
            className="rpg-button inline-block px-8 py-4 rounded-lg text-lg font-bold"
          >
            自分も診断する
          </Link>
          <p className="text-text-secondary text-xs mt-3">
            所要時間: 約3分 ・ 完全無料
          </p>
        </div>
      </div>
    </main>
  );
}

function BarParam({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-text-secondary">{label}</span>
        <span className="font-bold" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
