import Link from "next/link";
import { Swords, Sparkles, Target, Share2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-dvh flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/50 via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Swords className="w-8 h-8 text-gold" />
            <span className="text-gold text-sm font-bold tracking-widest uppercase">
              Ability Job Diagnosis
            </span>
            <Swords className="w-8 h-8 text-gold" />
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-4 text-glow text-gold leading-tight">
            アビリティ
            <br />
            ジョブ診断
          </h1>

          <p className="text-text-secondary text-lg md:text-xl mb-8 leading-relaxed">
            あなたのスキルと才能を
            <br className="sm:hidden" />
            RPG風ジョブで可視化。
            <br />
            生年月日とスキルから、
            <br className="sm:hidden" />
            あなただけの
            <span className="text-gold font-bold">ジョブ</span>を診断します。
          </p>

          <Link
            href="/diagnosis"
            className="rpg-button inline-block px-10 py-4 rounded-lg text-lg font-bold"
          >
            冒険を始める
          </Link>

          <p className="text-text-secondary text-sm mt-4">
            所要時間: 約3分 ・ 完全無料
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rpg-frame rounded-lg p-6 text-center">
            <Sparkles className="w-10 h-10 text-gold mx-auto mb-4" />
            <h3 className="text-gold font-bold text-lg mb-2">性質診断</h3>
            <p className="text-text-secondary text-sm">
              生年月日から個性心理学と数秘術であなたの生まれ持った才能を分析
            </p>
          </div>
          <div className="rpg-frame rounded-lg p-6 text-center">
            <Target className="w-10 h-10 text-fire mx-auto mb-4" />
            <h3 className="text-fire font-bold text-lg mb-2">ジョブ診断</h3>
            <p className="text-text-secondary text-sm">
              スキルの掛け合わせからRPG風ジョブを判定。レーダーチャートで可視化
            </p>
          </div>
          <div className="rpg-frame rounded-lg p-6 text-center">
            <Share2 className="w-10 h-10 text-ice mx-auto mb-4" />
            <h3 className="text-ice font-bold text-lg mb-2">シェア</h3>
            <p className="text-text-secondary text-sm">
              診断結果をSNSでシェア。友達のジョブと比べてみよう
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-text-secondary text-xs border-t border-border-rpg/30">
        <p>&copy; 2026 ABILITY JOB DIAGNOSIS</p>
      </footer>
    </main>
  );
}
