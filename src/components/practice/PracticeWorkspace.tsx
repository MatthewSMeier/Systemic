"use client";

import { useState } from "react";

import { Challenge } from "@/types/challenge";
import {
  PracticeSession,
} from "@/types/practice";

import {
  practiceSections,
} from "@/constants/practiceSections";

import {
  createPracticeSession,
} from "@/utils/createPracticeSession";

import SectionProgress from "@/components/practice/SectionProgress";
import AnswerEditor from "@/components/practice/AnswerEditor";
import CapacityEstimator from "@/components/practice/CapacityEstimator";


interface Props {
  challenge: Challenge;
}


export default function PracticeWorkspace({
  challenge,
}: Props) {


  const [session, setSession] =
    useState<PracticeSession>(
      () => createPracticeSession(challenge.id)
    );


  const currentSection =
    practiceSections[session.currentSection];


  const progress =
    Math.round(
      ((session.currentSection + 1) /
        practiceSections.length) *
        100
    );


  function updateRequirements(
    answer: string
  ) {

    setSession((previous) => ({

      ...previous,

      requirements: {

        ...previous.requirements,

        answer,

      },

    }));

  }


  function updateCapacity(
    assumptions: PracticeSession["capacity"]["assumptions"]
  ) {

    setSession((previous) => ({

      ...previous,

      capacity: {

        ...previous.capacity,

        assumptions,

      },

    }));

  }


  function markCurrentSectionComplete() {

    setSession((previous) => {

      const updated = {
        ...previous,
      };


      switch (
        currentSection.id
      ) {

        case "requirements":

          updated.requirements = {
            ...previous.requirements,
            completed: true,
          };

          break;


        case "capacity":

          updated.capacity = {
            ...previous.capacity,
            completed: true,
          };

          break;


        case "api":

          updated.api = {
            ...previous.api,
            completed: true,
          };

          break;


        case "database":

          updated.database = {
            ...previous.database,
            completed: true,
          };

          break;


        case "architecture":

          updated.architecture = {
            ...previous.architecture,
            completed: true,
          };

          break;


        case "bottlenecks":

          updated.bottlenecks = {
            ...previous.bottlenecks,
            completed: true,
          };

          break;

      }


      return updated;

    });

  }


  function handleNext() {

    markCurrentSectionComplete();


    if (
      session.currentSection <
      practiceSections.length - 1
    ) {

      setSession((previous) => ({

        ...previous,

        currentSection:
          previous.currentSection + 1,

      }));

    }

  }


  function handlePrevious() {

    if (
      session.currentSection > 0
    ) {

      setSession((previous) => ({

        ...previous,

        currentSection:
          previous.currentSection - 1,

      }));

    }

  }


  function handleSectionClick(
    index: number
  ) {

    setSession((previous) => ({

      ...previous,

      currentSection: index,

    }));

  }


  return (

    <div className="
      mx-auto
      max-w-7xl
      px-6
      py-10
    ">


      {/* PROGRESS */}

      <div className="mb-8">


        <div className="
          flex
          items-center
          justify-between
        ">


          <div>

            <p className="
              text-sm
              text-slate-400
            ">

              Interview Progress

            </p>


            <p className="
              mt-1
              text-lg
              font-semibold
            ">

              Step{" "}

              {session.currentSection + 1}

              {" "}of{" "}

              {practiceSections.length}

            </p>

          </div>


          <p className="
            text-sm
            font-medium
            text-blue-400
          ">

            {progress}%

          </p>


        </div>


        <div className="
          mt-4
          h-2
          overflow-hidden
          rounded-full
          bg-slate-800
        ">


          <div
  className="
    h-full
    rounded-full
    transition-all
    duration-300
  "
  style={{
    width: `${progress}%`,
    backgroundColor:
      "var(--challenge-primary)",
  }}
/>

        </div>

      </div>



      {/* WORKSPACE */}

      <div className="
        grid
        gap-8
        lg:grid-cols-[300px_1fr]
      ">


        {/* SIDEBAR */}

        <SectionProgress

          challenge={challenge}

          current={
            session.currentSection
          }

          onSectionClick={
            handleSectionClick
          }

          session={session}

        />


        {/* MAIN CONTENT */}

        <div>


          {/* REQUIREMENTS */}

          {currentSection.id ===
            "requirements" && (

            <AnswerEditor

              title={
                currentSection.title
              }

              description={
                currentSection.description
              }

              value={
                session.requirements.answer
              }

              onChange={
                updateRequirements
              }

            />

          )}



          {/* CAPACITY */}

          {currentSection.id ===
            "capacity" && (

            <CapacityEstimator

              assumptions={
                session.capacity.assumptions
              }

              onChange={
                updateCapacity
              }

            />

          )}



          {/* FUTURE SECTIONS */}

          {currentSection.id !==
            "requirements" &&
            currentSection.id !==
            "capacity" && (

            <AnswerEditor

              title={
                currentSection.title
              }

              description={
                currentSection.description
              }

              value=""
              onChange={() => {}}

            />

          )}



          {/* NAVIGATION */}

          <div className="
            mt-6
            flex
            items-center
            justify-between
          ">


            <button

              type="button"

              onClick={
                handlePrevious
              }

              disabled={
                session.currentSection === 0
              }

            className="
  cursor-pointer
  rounded-xl
  px-6
  py-3
  font-semibold
  text-white
  transition
  hover:brightness-110
"
style={{
  backgroundColor:
    "var(--challenge-primary)",
}}
            >

              ← Previous

            </button>



            <button

              type="button"

              onClick={
                markCurrentSectionComplete
              }

              className="
  cursor-pointer
  rounded-xl
  px-6
  py-3
  font-semibold
  text-white
  transition
  hover:brightness-110
"
style={{
  backgroundColor:
    "var(--challenge-primary)",
}}
            >

              Save Answer

            </button>



            <button

              type="button"

              onClick={
                handleNext
              }

              disabled={
                session.currentSection ===
                practiceSections.length - 1
              }

            className="
  cursor-pointer
  rounded-xl
  px-6
  py-3
  font-semibold
  text-white
  transition
  hover:brightness-110
"
style={{
  backgroundColor:
    "var(--challenge-primary)",
}}
            >

              Next →

            </button>


          </div>


        </div>


      </div>


    </div>

  );

}