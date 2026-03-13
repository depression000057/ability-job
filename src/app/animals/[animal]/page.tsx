import { Metadata } from "next";
import { ANIMAL_TRAITS } from "@/data/animals";
import { ANIMAL_TYPES, GROUP_DESCRIPTIONS } from "@/lib/diagnosis/animal";
import { Swords, ArrowLeft } from "lucide-react";
import Link from "next/link";

const GROUP3_MAP: Record<string, "MOON" | "EARTH" | "SUN"> = {
  こじか: "MOON",
  たぬき: "MOON",
  ひつじ: "MOON",
  黒ひょう: "MOON",
  コアラ: "EARTH",
  狼: "EARTH",
  猿: "EARTH",
  虎: "EARTH",
  ゾウ: "SUN",
  チータ: "SUN",
  ペガサス: "SUN",
  ライオン: "SUN",
};

const ANIMAL_EMOJI: Record<string, string> = {
  チータ: "🐆",
  ひつじ: "🐏",
  ペガサス: "🦄",
  ゾウ: "🐘",
  ライオン: "🦁",
  こじか: "🦌",
  たぬき: "🦝",
  コアラ: "🐨",
  黒ひょう: "🐈‍⬛",
  猿: "🐵",
  狼: "🐺",
  虎: "🐯",
};

interface PageProps {
  params: Promise<{ animal: string }>;
}

export async function generateStaticParams() {
  return ANIMAL_TYPES.map((animal) => ({
    animal: encodeURIComponent(animal),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { animal } = await params;
  const decodedAnimal = decodeURIComponent(animal);
  const traits = ANIMAL_TRAITS[decodedAnimal];

  if (!traits) {
    return { title: "動物タイプ | アビリティジョブ診断" };
  }

  return {
    title: `${decodedAnimal}タイプの詳細 | アビリティジョブ診断`,
    description: traits.overview || `${decodedAnimal}タイプの性格・仕事の傾向・相性`,
  };
}

export default async function AnimalDetailPage({ params }: PageProps) {
  const { animal } = await params;
  const decodedAnimal = decodeURIComponent(animal);
  const traits = ANIMAL_TRAITS[decodedAnimal];
  const group = GROUP3_MAP[decodedAnimal];
  const groupInfo = group ? GROUP_DESCRIPTIONS[group] : null;
  const emoji = ANIMAL_EMOJI[decodedAnimal] || "✨";

  if (!traits) {
    return (
      <main className="min-h-dvh flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-text-secondary mb-4">
            動物タイプが見つかりませんでした
          </p>
          <Link
            href="/"
            className="rpg-button inline-block px-6 py-3 rounded-lg font-bold"
          >
            トップに戻る
          </Link>
        </div>
      </main>
    );
  }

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
        <Link
          href="/diagnosis"
          className="inline-flex items-center gap-1 text-text-secondary text-sm mb-6 hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          診断に戻る
        </Link>

        {/* ヘッダー */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">{emoji}</div>
          <h1 className="text-3xl font-black text-gold text-glow mb-1">
            {decodedAnimal}
          </h1>
          {groupInfo && (
            <div
              className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor: `${groupInfo.color}20`,
                color: groupInfo.color,
                border: `1px solid ${groupInfo.color}40`,
              }}
            >
              {groupInfo.name}
            </div>
          )}
        </div>

        {/* 総合解説 */}
        {traits.overview && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3">
              {decodedAnimal}タイプとは
            </h2>
            <p className="text-foreground text-sm leading-relaxed">
              {traits.overview}
            </p>
          </div>
        )}

        {/* 強み */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-3">強み</h2>
          <div className="flex flex-wrap gap-2">
            {traits.strengths.map((s: string) => (
              <span
                key={s}
                className="px-3 py-1.5 bg-gold/10 text-gold text-sm rounded-full border border-gold/20"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* 仕事の傾向 */}
        {traits.workTendency && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3">仕事の傾向</h2>
            <p className="text-foreground text-sm leading-relaxed">
              {traits.workTendency}
            </p>
          </div>
        )}

        {/* キャリア適性 */}
        <div className="rpg-frame rounded-lg p-5 mb-4">
          <h2 className="text-gold font-bold mb-3">キャリア適性</h2>
          <div className="flex flex-wrap gap-2">
            {traits.careerHints.map((h: string) => (
              <span
                key={h}
                className="px-3 py-1.5 bg-bg-secondary text-foreground text-sm rounded-full border border-border-rpg/30"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* 対人関係 */}
        {traits.relationships && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3">対人関係の特徴</h2>
            <p className="text-foreground text-sm leading-relaxed">
              {traits.relationships}
            </p>
          </div>
        )}

        {/* 相性 */}
        {traits.compatibility && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3">相性</h2>
            <div className="space-y-3">
              <div>
                <h3 className="text-nature text-sm font-bold mb-1.5">
                  相性の良いタイプ
                </h3>
                <div className="flex flex-wrap gap-2">
                  {traits.compatibility.best.map((a: string) => (
                    <Link
                      key={a}
                      href={`/animals/${encodeURIComponent(a)}`}
                      className="px-3 py-1 bg-nature/10 text-nature text-sm rounded-full border border-nature/20 hover:bg-nature/20 transition-colors"
                    >
                      {ANIMAL_EMOJI[a] || ""} {a}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-fire text-sm font-bold mb-1.5">
                  相性に注意なタイプ
                </h3>
                <div className="flex flex-wrap gap-2">
                  {traits.compatibility.challenging.map((a: string) => (
                    <Link
                      key={a}
                      href={`/animals/${encodeURIComponent(a)}`}
                      className="px-3 py-1 bg-fire/10 text-fire text-sm rounded-full border border-fire/20 hover:bg-fire/20 transition-colors"
                    >
                      {ANIMAL_EMOJI[a] || ""} {a}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 成長のアドバイス */}
        {traits.growthPath && (
          <div className="rpg-frame rounded-lg p-5 mb-4">
            <h2 className="text-gold font-bold mb-3">成長のアドバイス</h2>
            <p className="text-foreground text-sm leading-relaxed">
              {traits.growthPath}
            </p>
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
        </div>
      </div>
    </main>
  );
}
