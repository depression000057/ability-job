"use client";

import { useDiagnosis } from "@/hooks/useDiagnosis";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { BirthdayInput } from "@/components/diagnosis/BirthdayInput";
import { NatureResult } from "@/components/diagnosis/NatureResult";
import { SkillInventory } from "@/components/diagnosis/SkillInventory";
import { JobResult } from "@/components/diagnosis/JobResult";
import { Swords } from "lucide-react";
import Link from "next/link";

export default function DiagnosisPage() {
  const {
    state,
    submitBirthday,
    goToStep2,
    setOccupation,
    setSkillAnswer,
    submitSkills,
    reset,
  } = useDiagnosis();

  const showNatureResult =
    state.currentStep === 1 && state.animalResult && state.numerologyResult;

  return (
    <main className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border-rpg/30">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gold text-sm font-bold">
            <Swords className="w-5 h-5" />
            ABILITY JOB
          </Link>
          <div className="flex-1 max-w-[200px] ml-4">
            <ProgressBar
              currentStep={state.currentStep}
              totalSteps={3}
              labels={["性質", "スキル", "ジョブ"]}
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* STEP 1: 生年月日入力 */}
        {state.currentStep === 1 && !state.animalResult && (
          <BirthdayInput onSubmit={submitBirthday} />
        )}

        {/* STEP 1: 性質診断結果 */}
        {showNatureResult && (
          <NatureResult
            animalResult={state.animalResult!}
            numerologyResult={state.numerologyResult!}
            onNext={goToStep2}
          />
        )}

        {/* STEP 2: スキル棚卸し */}
        {state.currentStep === 2 && (
          <SkillInventory
            skillAnswers={state.skillAnswers}
            occupation={state.occupation}
            onSetOccupation={setOccupation}
            onSetSkillAnswer={setSkillAnswer}
            onSubmit={submitSkills}
          />
        )}

        {/* STEP 3: ジョブ診断結果 */}
        {state.currentStep === 3 && state.jobResult && (
          <JobResult
            jobResult={state.jobResult}
            animalResult={state.animalResult!}
            numerologyResult={state.numerologyResult!}
            onReset={reset}
          />
        )}
      </div>
    </main>
  );
}
