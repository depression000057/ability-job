import { AnimalResult } from "@/types/diagnosis";

// 12動物の基本情報
const ANIMAL_NAMES = [
  "チータ",
  "ひつじ",
  "ペガサス",
  "ゾウ",
  "ライオン",
  "こじか",
  "たぬき",
  "コアラ",
  "黒ひょう",
  "サル",
  "オオカミ",
  "虎",
] as const;

// 60パターンの動物キャラクター
// number → { animalIndex(0-11), character名, group, personality, strengths, careerHints, paramModifiers }
export const ANIMAL_DATA: AnimalResult[] = [
  // 1-5: チータ系
  {
    number: 1,
    animal: "チータ",
    character: "長距離ランナーのチータ",
    group: "SUN",
    personality:
      "超ポジティブで行動力抜群。思い立ったら即行動するタイプ。飽きっぽいけど新しいことへの好奇心は誰にも負けない。",
    strengths: ["瞬発力", "行動力", "ポジティブ思考", "チャレンジ精神"],
    careerHints: [
      "新規事業立ち上げ",
      "営業・プレゼン",
      "スピード重視のプロジェクト",
    ],
    paramModifiers: { communication: 5, specialist: -3, marketing: 5, ai: 0 },
  },
  {
    number: 2,
    animal: "チータ",
    character: "全力疾走のチータ",
    group: "EARTH",
    personality:
      "目標に向かって一直線。短期集中型で結果を出す天才。ただし長期戦はちょっと苦手。",
    strengths: ["目標達成力", "集中力", "スピード", "決断力"],
    careerHints: ["プロジェクトマネジメント", "短期集中案件", "コンサル"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 3, ai: 0 },
  },
  {
    number: 3,
    animal: "チータ",
    character: "瞬発力のあるチータ",
    group: "MOON",
    personality:
      "直感力が鋭く、チャンスを逃さない。人当たりがよく、自然と人が集まってくる。",
    strengths: ["直感力", "人脈構築", "チャンス感知", "コミュ力"],
    careerHints: ["マーケティング", "PR", "コミュニティ運営"],
    paramModifiers: { communication: 7, specialist: -3, marketing: 5, ai: -3 },
  },
  {
    number: 4,
    animal: "チータ",
    character: "足腰の強いチータ",
    group: "SUN",
    personality:
      "粘り強さと行動力を兼ね備えた実力派。着実に成果を積み上げていくタイプ。",
    strengths: ["粘り強さ", "行動力", "実行力", "安定感"],
    careerHints: ["事業運営", "マネジメント", "長期プロジェクト"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 0, ai: 0 },
  },
  {
    number: 5,
    animal: "チータ",
    character: "品格のあるチータ",
    group: "EARTH",
    personality:
      "プライドが高く、質にこだわる完璧主義者。周囲からの信頼が厚い。",
    strengths: ["品質意識", "リーダーシップ", "信頼感", "こだわり"],
    careerHints: ["ブランディング", "ディレクション", "品質管理"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 3, ai: -3 },
  },
  // 6-10: ひつじ系
  {
    number: 6,
    animal: "ひつじ",
    character: "協調性のないひつじ",
    group: "MOON",
    personality:
      "実は自分の世界を強く持つ個性派。独自の価値観で物事を判断する。名前に反して独立心旺盛。",
    strengths: ["独自性", "自分軸", "創造性", "独立心"],
    careerHints: ["クリエイター", "独立系フリーランス", "アーティスト"],
    paramModifiers: { communication: -3, specialist: 7, marketing: 0, ai: 0 },
  },
  {
    number: 7,
    animal: "ひつじ",
    character: "物静かなひつじ",
    group: "SUN",
    personality:
      "穏やかだけど芯が強い。観察力が鋭く、的確な判断ができる。縁の下の力持ち。",
    strengths: ["観察力", "判断力", "安定感", "サポート力"],
    careerHints: ["アナリスト", "サポート職", "研究開発"],
    paramModifiers: { communication: 0, specialist: 5, marketing: -3, ai: 3 },
  },
  {
    number: 8,
    animal: "ひつじ",
    character: "粘り強いひつじ",
    group: "EARTH",
    personality:
      "一度決めたことは最後までやり通す。コツコツ型の努力家で、確実に成果を出す。",
    strengths: ["継続力", "忍耐力", "確実性", "努力"],
    careerHints: ["専門職", "技術系", "品質保証"],
    paramModifiers: { communication: -3, specialist: 7, marketing: -3, ai: 3 },
  },
  {
    number: 9,
    animal: "ひつじ",
    character: "頼られると弱いひつじ",
    group: "MOON",
    personality:
      "面倒見がよく、人の役に立つことに喜びを感じる。チームのムードメーカー。",
    strengths: ["面倒見", "チームワーク", "共感力", "奉仕精神"],
    careerHints: ["教育", "カスタマーサクセス", "チームビルディング"],
    paramModifiers: { communication: 7, specialist: -3, marketing: 0, ai: 0 },
  },
  {
    number: 10,
    animal: "ひつじ",
    character: "無邪気なひつじ",
    group: "SUN",
    personality:
      "素直で飾らない人柄。周囲を和ませる癒し系。意外と大胆な一面も。",
    strengths: ["素直さ", "親しみやすさ", "大胆さ", "癒し力"],
    careerHints: ["接客", "コミュニティ", "ブランディング"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 5, ai: -3 },
  },
  // 11-15: ペガサス系
  {
    number: 11,
    animal: "ペガサス",
    character: "落ち着きのあるペガサス",
    group: "EARTH",
    personality:
      "自由奔放だけど地に足がついている。独自のセンスと安定感を兼ね備えた稀有な存在。",
    strengths: ["センス", "安定感", "独自性", "バランス感覚"],
    careerHints: ["デザイン", "プロデュース", "コンサル"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 3, ai: 0 },
  },
  {
    number: 12,
    animal: "ペガサス",
    character: "強靭な翼をもつペガサス",
    group: "MOON",
    personality:
      "どこまでも高く飛べるポテンシャルの持ち主。型にはまらない発想で周囲を驚かせる。",
    strengths: ["発想力", "ポテンシャル", "自由さ", "革新性"],
    careerHints: ["イノベーション", "新規事業", "クリエイティブ"],
    paramModifiers: { communication: 0, specialist: 3, marketing: 0, ai: 5 },
  },
  {
    number: 13,
    animal: "ペガサス",
    character: "波乱に満ちたペガサス",
    group: "SUN",
    personality:
      "ドラマチックな人生を歩む星の下に生まれた人。逆境を力に変える天才。",
    strengths: ["逆境力", "ドラマ性", "情熱", "突破力"],
    careerHints: ["起業家", "ストーリーテリング", "メディア"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 5, ai: 0 },
  },
  {
    number: 14,
    animal: "ペガサス",
    character: "優雅なペガサス",
    group: "EARTH",
    personality:
      "美意識が高く、エレガントな雰囲気を纏う。繊細な感性でクオリティの高い仕事をする。",
    strengths: ["美意識", "繊細さ", "品質", "エレガンス"],
    careerHints: ["デザイン", "ブランディング", "ラグジュアリー系"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 5, ai: -5 },
  },
  // 15-20: ゾウ系
  {
    number: 15,
    animal: "ゾウ",
    character: "リーダーとなるゾウ",
    group: "MOON",
    personality:
      "包容力と決断力を持つ天性のリーダー。大きな視野で物事を捉え、チームを導く。",
    strengths: ["リーダーシップ", "包容力", "決断力", "視野の広さ"],
    careerHints: ["経営", "ディレクション", "マネジメント"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 3, ai: 0 },
  },
  {
    number: 16,
    animal: "ゾウ",
    character: "まっしぐらに突き進むゾウ",
    group: "SUN",
    personality:
      "目標に向かって迷いなく進む。パワフルで周囲を巻き込む推進力がある。",
    strengths: ["推進力", "パワー", "巻き込み力", "ブレない軸"],
    careerHints: ["事業推進", "セールス", "プロジェクトリーダー"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 5, ai: -3 },
  },
  {
    number: 17,
    animal: "ゾウ",
    character: "デリケートなゾウ",
    group: "EARTH",
    personality:
      "繊細な感性の持ち主。周囲の空気を読む力に長け、細やかな配慮ができる。",
    strengths: ["繊細さ", "空気を読む力", "配慮", "感受性"],
    careerHints: ["UXデザイン", "カウンセラー", "ライティング"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 0, ai: 0 },
  },
  {
    number: 18,
    animal: "ゾウ",
    character: "人気者のゾウ",
    group: "MOON",
    personality:
      "天性の人たらし。愛嬌があり、どこに行っても人気者になる。ネットワーキングの達人。",
    strengths: ["人気", "愛嬌", "ネットワーク", "社交性"],
    careerHints: ["営業", "PR", "インフルエンサー", "コミュニティ"],
    paramModifiers: { communication: 7, specialist: -5, marketing: 5, ai: -3 },
  },
  {
    number: 19,
    animal: "ゾウ",
    character: "努力家のゾウ",
    group: "SUN",
    personality:
      "地道な努力を惜しまない。大器晩成型で、着実に実力をつけていく。",
    strengths: ["努力", "着実さ", "大器晩成", "忍耐"],
    careerHints: ["専門職", "研究", "技術開発"],
    paramModifiers: { communication: -3, specialist: 7, marketing: -3, ai: 3 },
  },
  // 20-25: ライオン系
  {
    number: 20,
    animal: "ライオン",
    character: "我が道を行くライオン",
    group: "EARTH",
    personality:
      "王者の風格。自分のスタイルを貫き、堂々とした存在感で周囲を圧倒する。",
    strengths: ["存在感", "自分軸", "カリスマ", "堂々さ"],
    careerHints: ["経営者", "ブランディング", "講演"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 5, ai: 0 },
  },
  {
    number: 21,
    animal: "ライオン",
    character: "統率力のあるライオン",
    group: "MOON",
    personality:
      "生まれながらのリーダー。組織を束ね、大きな目標へとチームを導く力がある。",
    strengths: ["統率力", "組織力", "目標設定", "カリスマ"],
    careerHints: ["CEO", "マネジメント", "組織コンサル"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 3, ai: 0 },
  },
  {
    number: 22,
    animal: "ライオン",
    character: "感情的なライオン",
    group: "SUN",
    personality:
      "情熱的で感情豊か。その熱量で周囲を巻き込み、大きなムーブメントを起こす。",
    strengths: ["情熱", "感情表現", "巻き込み力", "ムーブメント"],
    careerHints: ["マーケティング", "イベント", "コミュニティ"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 7, ai: -5 },
  },
  {
    number: 23,
    animal: "ライオン",
    character: "傷つきやすいライオン",
    group: "EARTH",
    personality:
      "外見は強そうだけど繊細な内面を持つ。その繊細さが、質の高いアウトプットを生む。",
    strengths: ["繊細さ", "品質", "深い洞察", "共感力"],
    careerHints: ["クリエイティブ", "ライティング", "デザイン"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 3, ai: 0 },
  },
  // 24-30: こじか系・たぬき系
  {
    number: 24,
    animal: "こじか",
    character: "正直なこじか",
    group: "MOON",
    personality:
      "嘘がつけない素直さが最大の武器。信頼を自然と勝ち取り、長期的な関係を築く。",
    strengths: ["正直さ", "信頼感", "素直さ", "長期関係"],
    careerHints: ["カスタマーサクセス", "信頼ベース営業", "教育"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 0, ai: 0 },
  },
  {
    number: 25,
    animal: "こじか",
    character: "しっかり者のこじか",
    group: "SUN",
    personality:
      "見た目は可愛らしいが中身はしっかり者。計画的で責任感が強い。",
    strengths: ["計画性", "責任感", "堅実さ", "信頼性"],
    careerHints: ["プロジェクト管理", "経理・管理", "品質保証"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 0, ai: 0 },
  },
  {
    number: 26,
    animal: "こじか",
    character: "華やかなこじか",
    group: "EARTH",
    personality:
      "キラキラしたオーラの持ち主。場を明るくし、人を惹きつける天性の魅力がある。",
    strengths: ["魅力", "華やかさ", "人を惹きつける力", "明るさ"],
    careerHints: ["PR", "ブランディング", "SNSマーケ"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 5, ai: 0 },
  },
  {
    number: 27,
    animal: "こじか",
    character: "強い意志をもったこじか",
    group: "MOON",
    personality:
      "見た目の柔らかさとは裏腹に、鋼の意志を持つ。目標達成への執念がすごい。",
    strengths: ["意志力", "執念", "ギャップ力", "目標達成"],
    careerHints: ["起業", "営業", "交渉"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 3, ai: -3 },
  },
  {
    number: 28,
    animal: "たぬき",
    character: "大きな志を持ったたぬき",
    group: "SUN",
    personality:
      "愛嬌たっぷりだけど志は大きい。人懐っこさで仲間を集め、大きなビジョンを実現する。",
    strengths: ["ビジョン", "人懐っこさ", "仲間集め", "大局観"],
    careerHints: ["経営", "コミュニティ運営", "ビジョナリー"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 5, ai: 0 },
  },
  {
    number: 29,
    animal: "たぬき",
    character: "社交家のたぬき",
    group: "EARTH",
    personality:
      "誰とでもすぐに打ち解けられる天性の社交家。情報通で、人脈を使ったビジネスが得意。",
    strengths: ["社交性", "情報収集", "人脈", "適応力"],
    careerHints: ["営業", "PR", "マーケティング", "メディア"],
    paramModifiers: { communication: 7, specialist: -5, marketing: 5, ai: 0 },
  },
  {
    number: 30,
    animal: "たぬき",
    character: "磨き上げられたたぬき",
    group: "MOON",
    personality:
      "自己研鑽を怠らない努力家。ナチュラルに見せかけて実は相当な準備をしている。",
    strengths: ["自己研鑽", "準備力", "見せ方", "努力"],
    careerHints: ["コンサル", "トレーナー", "スキル特化型"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 3, ai: 0 },
  },
  // 31-35: コアラ系
  {
    number: 31,
    animal: "コアラ",
    character: "夢とロマンのコアラ",
    group: "SUN",
    personality:
      "ロマンチストで理想主義。独自の世界観を持ち、それを形にする力がある。",
    strengths: ["理想主義", "世界観", "創造力", "ロマン"],
    careerHints: ["クリエイター", "ストーリーテリング", "ブランド構築"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 3, ai: 0 },
  },
  {
    number: 32,
    animal: "コアラ",
    character: "サービス精神旺盛のコアラ",
    group: "EARTH",
    personality:
      "人を喜ばせることが生きがい。ホスピタリティ精神が高く、顧客満足度を最大化する。",
    strengths: ["サービス精神", "ホスピタリティ", "顧客思考", "気配り"],
    careerHints: ["CS", "ホスピタリティ", "サービスデザイン"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 0, ai: 0 },
  },
  {
    number: 33,
    animal: "コアラ",
    character: "フランクなコアラ",
    group: "MOON",
    personality:
      "気取らないフレンドリーな性格。誰とでも対等に付き合い、壁を作らない。",
    strengths: ["フランクさ", "対等さ", "壁のなさ", "親近感"],
    careerHints: ["ファシリテーション", "チームビルディング", "カジュアル営業"],
    paramModifiers: { communication: 7, specialist: -5, marketing: 3, ai: 0 },
  },
  {
    number: 34,
    animal: "コアラ",
    character: "コアラの中のコアラ",
    group: "SUN",
    personality:
      "のんびりしているように見えて、実は効率主義。最小の労力で最大の成果を出す達人。",
    strengths: ["効率性", "省エネ", "最適化", "マイペース"],
    careerHints: ["自動化", "効率化コンサル", "AI活用"],
    paramModifiers: { communication: -3, specialist: 3, marketing: 0, ai: 7 },
  },
  {
    number: 35,
    animal: "コアラ",
    character: "活動的なコアラ",
    group: "EARTH",
    personality:
      "コアラらしからぬアクティブさ。じっとしていられない性格で、常に新しいことに挑戦。",
    strengths: ["行動力", "挑戦心", "活発さ", "好奇心"],
    careerHints: ["新規開拓", "スタートアップ", "マルチプロジェクト"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 3, ai: 0 },
  },
  // 36-40: 黒ひょう系
  {
    number: 36,
    animal: "黒ひょう",
    character: "感情豊かな黒ひょう",
    group: "MOON",
    personality:
      "クールな外見と熱い内面のギャップ。感情の振れ幅が大きく、それがクリエイティビティの源泉。",
    strengths: ["感情力", "クリエイティビティ", "ギャップ", "深さ"],
    careerHints: ["クリエイティブディレクション", "アート", "表現系"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 3, ai: 0 },
  },
  {
    number: 37,
    animal: "黒ひょう",
    character: "面倒見のいい黒ひょう",
    group: "SUN",
    personality:
      "スタイリッシュだけど温かい。後輩や仲間の面倒をよく見る頼れる兄貴・姉御肌。",
    strengths: ["面倒見", "スタイリッシュ", "頼れる感", "メンタリング"],
    careerHints: ["メンター", "チームリーダー", "教育"],
    paramModifiers: { communication: 5, specialist: 3, marketing: 0, ai: 0 },
  },
  {
    number: 38,
    animal: "黒ひょう",
    character: "落ち着きのある黒ひょう",
    group: "EARTH",
    personality:
      "冷静沈着で判断力に優れる。プレッシャーに強く、修羅場でこそ力を発揮する。",
    strengths: ["冷静さ", "判断力", "プレッシャー耐性", "修羅場力"],
    careerHints: ["危機管理", "ディレクション", "コンサル"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 0, ai: 3 },
  },
  {
    number: 39,
    animal: "黒ひょう",
    character: "情熱的な黒ひょう",
    group: "MOON",
    personality:
      "美学を持ち、妥協しない。こだわりが強く、プロ意識が非常に高い。",
    strengths: ["美学", "プロ意識", "こだわり", "妥協しない"],
    careerHints: ["デザイン", "ブランディング", "職人系"],
    paramModifiers: { communication: -3, specialist: 7, marketing: 3, ai: 0 },
  },
  {
    number: 40,
    animal: "黒ひょう",
    character: "気取らない黒ひょう",
    group: "SUN",
    personality:
      "実力はあるのに謙虚。自然体でいることが最大の魅力。背伸びしない強さ。",
    strengths: ["謙虚さ", "自然体", "実力", "信頼感"],
    careerHints: ["バックエンド", "技術リード", "堅実系"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 0, ai: 3 },
  },
  // 41-45: サル系
  {
    number: 41,
    animal: "サル",
    character: "落ち着きのないサル",
    group: "EARTH",
    personality:
      "好奇心旺盛でマルチタスクの天才。同時に複数のことをこなし、常に何かに取り組んでいる。",
    strengths: ["マルチタスク", "好奇心", "器用さ", "スピード"],
    careerHints: ["マルチポテンシャライト", "ゼネラリスト", "マルチ案件"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 3, ai: 3 },
  },
  {
    number: 42,
    animal: "サル",
    character: "大きな志をもったサル",
    group: "MOON",
    personality:
      "頭の回転が速く、野心家。大きな目標を掲げ、知恵を使って達成していく。",
    strengths: ["知恵", "野心", "頭の回転", "戦略性"],
    careerHints: ["戦略コンサル", "経営", "事業開発"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 5, ai: 3 },
  },
  {
    number: 43,
    animal: "サル",
    character: "守りの堅いサル",
    group: "SUN",
    personality:
      "用心深く、リスク管理が上手い。手堅い進め方で確実に成果を積み上げる。",
    strengths: ["リスク管理", "用心深さ", "確実性", "手堅さ"],
    careerHints: ["リスクマネジメント", "セキュリティ", "運用管理"],
    paramModifiers: { communication: 0, specialist: 5, marketing: -3, ai: 5 },
  },
  {
    number: 44,
    animal: "サル",
    character: "尽くすサル",
    group: "EARTH",
    personality:
      "仲間思いで義理堅い。人のためなら労力を惜しまず、その姿勢が信頼と人脈を生む。",
    strengths: ["義理堅さ", "仲間思い", "信頼構築", "奉仕"],
    careerHints: ["CS", "パートナーシップ", "チームビルディング"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 0, ai: 0 },
  },
  {
    number: 45,
    animal: "サル",
    character: "どっしりしたサル",
    group: "MOON",
    personality:
      "サルなのに落ち着いている。安定感があり、周囲からの信頼が厚い重鎮タイプ。",
    strengths: ["安定感", "信頼", "重厚感", "落ち着き"],
    careerHints: ["シニアコンサル", "アドバイザー", "重鎮ポジション"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 0, ai: 3 },
  },
  // 46-50: オオカミ系
  {
    number: 46,
    animal: "オオカミ",
    character: "ネアカのオオカミ",
    group: "SUN",
    personality:
      "一匹狼だけど明るい性格。独自路線を突き進みながらも、周囲を楽しませるユーモアがある。",
    strengths: ["独自路線", "ユーモア", "明るさ", "独立心"],
    careerHints: ["独立系", "ユニーク路線", "エンタメ"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 3, ai: 0 },
  },
  {
    number: 47,
    animal: "オオカミ",
    character: "放浪のオオカミ",
    group: "EARTH",
    personality:
      "自由を愛し、型にはまらない。様々な経験を経て独自の価値観と専門性を築く。",
    strengths: ["自由さ", "多様な経験", "独自価値観", "適応力"],
    careerHints: ["フリーランス", "ノマド", "多角的事業"],
    paramModifiers: { communication: 0, specialist: 3, marketing: 0, ai: 5 },
  },
  {
    number: 48,
    animal: "オオカミ",
    character: "穏やかなオオカミ",
    group: "MOON",
    personality:
      "独立心は強いが穏やか。一人の時間を大切にしつつ、深い人間関係を築く。",
    strengths: ["穏やかさ", "深い関係性", "独立心", "内省力"],
    careerHints: ["専門特化", "コーチング", "ライティング"],
    paramModifiers: { communication: 0, specialist: 5, marketing: 0, ai: 3 },
  },
  {
    number: 49,
    animal: "オオカミ",
    character: "好感の持たれるオオカミ",
    group: "SUN",
    personality:
      "クールだけど親しみやすい。人との距離感が絶妙で、信頼関係を築くのが上手い。",
    strengths: ["距離感", "親しみやすさ", "クール", "信頼構築"],
    careerHints: ["コンサル", "営業", "パートナーシップ"],
    paramModifiers: { communication: 5, specialist: 3, marketing: 0, ai: 0 },
  },
  {
    number: 50,
    animal: "オオカミ",
    character: "順応性のあるオオカミ",
    group: "EARTH",
    personality:
      "環境に合わせて柔軟に動ける。変化を恐れず、新しい環境でも素早く適応する。",
    strengths: ["順応性", "柔軟性", "変化対応", "素早い適応"],
    careerHints: ["スタートアップ", "変革期の組織", "マルチ環境"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 3, ai: 3 },
  },
  // 51-55: 虎系(前半)
  {
    number: 51,
    animal: "虎",
    character: "動きまわる虎",
    group: "MOON",
    personality:
      "エネルギッシュで行動範囲が広い。フットワークの軽さで次々とチャンスを掴む。",
    strengths: ["フットワーク", "エネルギー", "行動範囲", "チャンス獲得"],
    careerHints: ["事業開発", "営業", "マーケティング"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 5, ai: 0 },
  },
  {
    number: 52,
    animal: "虎",
    character: "ゆったりとした悠然の虎",
    group: "SUN",
    personality:
      "器の大きさが魅力。焦らず大局を見て動く。存在感だけで周囲を安心させる。",
    strengths: ["器の大きさ", "大局観", "存在感", "安心感"],
    careerHints: ["経営", "メンタリング", "アドバイザー"],
    paramModifiers: { communication: 3, specialist: 3, marketing: 0, ai: 0 },
  },
  {
    number: 53,
    animal: "虎",
    character: "愛情あふれる虎",
    group: "EARTH",
    personality:
      "パワフルだけど愛情深い。厳しさと優しさのバランスが絶妙で、人を育てる力がある。",
    strengths: ["愛情", "育成力", "バランス", "パワフル"],
    careerHints: ["教育", "マネジメント", "コーチング"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 0, ai: 0 },
  },
  {
    number: 54,
    animal: "虎",
    character: "楽天的な虎",
    group: "MOON",
    personality:
      "どんな状況でもポジティブ。その楽天性が周囲を勇気づけ、チームの士気を上げる。",
    strengths: ["楽天性", "勇気づけ", "士気向上", "ポジティブ"],
    careerHints: ["モチベーター", "チームリーダー", "エヴァンジェリスト"],
    paramModifiers: { communication: 5, specialist: -3, marketing: 3, ai: 0 },
  },
  {
    number: 55,
    animal: "虎",
    character: "慈悲深い虎",
    group: "SUN",
    personality:
      "人の痛みがわかる優しい強者。その共感力と包容力で、多くの人から慕われる。",
    strengths: ["共感力", "包容力", "優しさ", "慕われ力"],
    careerHints: ["カウンセラー", "CS", "コミュニティリーダー"],
    paramModifiers: { communication: 7, specialist: -3, marketing: 0, ai: 0 },
  },
  // 56-60: 混合（残り）
  {
    number: 56,
    animal: "たぬき",
    character: "状況対応型のたぬき",
    group: "EARTH",
    personality:
      "どんな状況にも柔軟に対応できる万能型。空気を読んで最適な立ち回りができる。",
    strengths: ["柔軟性", "万能性", "空気を読む力", "立ち回り"],
    careerHints: ["ゼネラリスト", "調整役", "マルチロール"],
    paramModifiers: { communication: 3, specialist: 0, marketing: 3, ai: 3 },
  },
  {
    number: 57,
    animal: "コアラ",
    character: "母性豊かなコアラ",
    group: "MOON",
    personality:
      "包容力があり、人を包み込む温かさがある。安心感を与え、チームの精神的支柱になる。",
    strengths: ["包容力", "温かさ", "安心感", "精神的支柱"],
    careerHints: ["サポート", "カウンセリング", "チームケア"],
    paramModifiers: { communication: 5, specialist: 0, marketing: 0, ai: 0 },
  },
  {
    number: 58,
    animal: "黒ひょう",
    character: "束縛を嫌う黒ひょう",
    group: "SUN",
    personality:
      "自由を何より大切にする。独自のスタイルを貫き、型にはまらないクリエイティブな仕事をする。",
    strengths: ["自由", "独自スタイル", "クリエイティブ", "型破り"],
    careerHints: ["フリーランス", "クリエイター", "独立系"],
    paramModifiers: { communication: -3, specialist: 5, marketing: 3, ai: 3 },
  },
  {
    number: 59,
    animal: "サル",
    character: "チャレンジ精神のあるサル",
    group: "EARTH",
    personality:
      "新しいことへの挑戦を恐れない。失敗を恐れず、常に成長し続ける向上心の塊。",
    strengths: ["チャレンジ精神", "向上心", "失敗を恐れない", "成長力"],
    careerHints: ["スタートアップ", "新規事業", "R&D"],
    paramModifiers: { communication: 0, specialist: 3, marketing: 0, ai: 5 },
  },
  {
    number: 60,
    animal: "オオカミ",
    character: "クリエイティブなオオカミ",
    group: "MOON",
    personality:
      "独自の感性を持つクリエイター気質。一人で黙々と作品を生み出し、その質で勝負する。",
    strengths: ["創造性", "独自感性", "集中力", "品質"],
    careerHints: ["クリエイター", "技術職", "職人系フリーランス"],
    paramModifiers: { communication: -5, specialist: 7, marketing: 0, ai: 5 },
  },
];

export function getAnimalByNumber(num: number): AnimalResult {
  return ANIMAL_DATA[num - 1];
}
