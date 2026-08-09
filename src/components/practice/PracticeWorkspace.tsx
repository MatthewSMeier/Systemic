"use client";

import { useState } from "react";

import { Challenge } from "@/types/challenge";
import { practiceSections } from "@/constants/practiceSections";

import SectionProgress from "@/components/practice/SectionProgress";
import AnswerEditor from "@/components/practice/AnswerEditor";
import CapacityEstimator from "@/components/practice/CapacityEstimator";


interface Props {
  challenge: Challenge;
}


export default function PracticeWorkspace({
  challenge,
}: Props) {

  const [currentSection, setCurrentSection] = useState(0);

  const [answers, setAnswers] = useState<Record<string, string>>({});


  const currentSectionData = practiceSections[currentSection];


  const currentAnswer =
    answers[currentSectionData.id] || "";


  function handleAnswerChange(answer: string) {

    setAnswers((previous) => ({
      ...previous,
      [currentSectionData.id]: answer,
    }));

  }


  function handleSaveAnswer() {

    setAnswers((previous) => ({
      ...previous,
      [currentSectionData.id]: currentAnswer,
    }));

  }


  function handleNext() {

    if (currentSection < practiceSections.length - 1) {

      setCurrentSection((previous) => previous + 1);

    }

  }


  function handlePrevious() {

    if (currentSection > 0) {

      setCurrentSection((previous) => previous - 1);

    }

  }


  function handleSectionClick(index: number) {

    setCurrentSection(index);

  }


  const progress = Math.round(
    ((currentSection + 1) / practiceSections.length) * 100
  );


  return (

    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Progress Header */}

      <div className="mb-8">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-400">
              Interview Progress
            </p>

            <p className="mt-1 text-lg font-semibold">
              Step {currentSection + 1} of{" "}
              {practiceSections.length}
            </p>

          </div>


          <p className="text-sm font-medium text-blue-400">
            {progress}%
          </p>

        </div>


        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">

          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-300"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>


      {/* Main Workspace */}

      <div className="
        grid
        gap-8
        lg:grid-cols-[300px_1fr]
      ">


        {/* Sidebar */}

        <SectionProgress
          challenge={challenge}
          current={currentSection}
          onSectionClick={handleSectionClick}
        />


        {/* Main Content */}

        <div>

          {currentSectionData.id === "requirements" && (

            <AnswerEditor
              title={currentSectionData.title}
              description={currentSectionData.description}
              value={currentAnswer}
              onChange={handleAnswerChange}
            />

          )}


          {currentSectionData.id === "capacity" && (

            <CapacityEstimator />

          )}


          {currentSectionData.id !== "requirements" &&
            currentSectionData.id !== "capacity" && (

              <AnswerEditor
                title={currentSectionData.title}
                description={currentSectionData.description}
                value={currentAnswer}
                onChange={handleAnswerChange}
              />

          )}


          {/* Navigation */}

          <div className="
            mt-6
            flex
            items-center
            justify-between
          ">


            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentSection === 0}
              className="
                cursor-pointer
                rounded-xl
                border
                border-slate-700
                px-5
                py-3
                font-medium
                text-slate-300
                transition
                hover:border-slate-500
                hover:bg-slate-800
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >

              ← Previous

            </button>


            <button
              type="button"
              onClick={handleSaveAnswer}
              className="
                cursor-pointer
                rounded-xl
                border
                border-blue-500/40
                bg-blue-500/10
                px-5
                py-3
                font-medium
                text-blue-300
                transition
                hover:border-blue-400
                hover:bg-blue-500/20
              "
            >

              Save Answer

            </button>


            <button
              type="button"
              onClick={handleNext}
              disabled={
                currentSection ===
                practiceSections.length - 1
              }
              className="
                cursor-pointer
                rounded-xl
                bg-blue-600
                px-6
                py-3
                font-semibold
                text-white
                transition
                hover:bg-blue-500
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >

              Next →

            </button>


          </div>

        </div>

      </div>

    </div>

  );

}