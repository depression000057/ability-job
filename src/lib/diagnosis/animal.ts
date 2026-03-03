import { AnimalResult } from "@/types/diagnosis";
import { ANIMAL_DATA, getAnimalByNumber } from "@/data/animals";

/**
 * 生年月日から動物占い60パターン番号を算出
 * シリアル値方式: Excelの日付シリアル値ベースの計算
 */
export function calculateAnimalNumber(
  year: number,
  month: number,
  day: number
): number {
  // 1900年1月1日からの経過日数（Excelシリアル値互換）
  // JavaScriptのDateはUTCベースなので注意
  const baseDate = new Date(Date.UTC(1900, 0, 1));
  const targetDate = new Date(Date.UTC(year, month - 1, day));
  const diffMs = targetDate.getTime() - baseDate.getTime();
  const daysDiff = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Excelシリアル値: 1900/1/1 = 1（+2はExcelの1900/2/29バグ補正含む）
  const serialValue = daysDiff + 2;

  // 60パターン番号算出
  let animalNumber = ((serialValue + 8) % 60) + 1;
  if (animalNumber <= 0) animalNumber += 60;

  return animalNumber;
}

/**
 * 動物占い結果を取得
 */
export function getAnimalResult(
  year: number,
  month: number,
  day: number
): AnimalResult {
  const number = calculateAnimalNumber(year, month, day);
  return getAnimalByNumber(number);
}

/**
 * 12動物の一覧
 */
export const ANIMAL_TYPES = [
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

/**
 * グループの説明
 */
export const GROUP_DESCRIPTIONS = {
  SUN: {
    name: "太陽グループ",
    description: "自分の意志で道を切り開く。直感と行動力が武器。",
    color: "#ff6b35",
  },
  MOON: {
    name: "月グループ",
    description: "周囲との調和を大切にする。共感力と適応力が武器。",
    color: "#4fc3f7",
  },
  EARTH: {
    name: "地球グループ",
    description: "現実的で堅実。計画性と実行力が武器。",
    color: "#66bb6a",
  },
};
