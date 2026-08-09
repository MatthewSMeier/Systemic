import { Check } from "lucide-react";

import { Challenge } from "@/types/challenge";
import { PracticeSession } from "@/types/practice";


interface Props {
  challenge: Challenge;

  current: number;

  onSectionClick: (
    index: number
  ) => void;

  session: PracticeSession;
}


export default function SectionProgress({
  challenge,
  current,
  onSectionClick,
  session,
}: Props) {


  function isCompleted(
    index: number
  ): boolean {

    switch (index) {

      case 0:
        return session.requirements.completed;

      case 1:
        return session.capacity.completed;

      case 2:
        return session.api.completed;

      case 3:
        return session.database.completed;

      case 4:
        return session.architecture.completed;

      case 5:
        return session.bottlenecks.completed;

      default:
        return false;

    }

  }


  return (

    <div className="
      rounded-2xl
      border
      border-slate-800
      bg-slate-900
      p-6
    ">


      <h3 className="
        font-semibold
      ">

        Interview Steps

      </h3>


      <div className="
        mt-6
        space-y-2
      ">


        {challenge.sections.map(
          (section, index) => {

            const completed =
              isCompleted(index);

            const isCurrent =
              index === current;


            return (

              <button

                key={section}

                type="button"

                onClick={() =>
                  onSectionClick(index)
                }

                style={
                  isCurrent
                    ? {
                        backgroundColor:
                          "var(--challenge-primary)",
                      }
                    : undefined
                }

                className={`
                  flex
                  w-full
                  cursor-pointer
                  items-center
                  gap-3
                  rounded-lg
                  p-3
                  text-left
                  transition

                  ${
                    isCurrent
                      ? "text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }
                `}

              >


                {/* STEP NUMBER / CHECK */}

                <div

                  className={`
                    flex
                    h-7
                    w-7
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    text-sm
                    font-medium

                    ${
                      completed
                        ? "bg-green-500 text-white"
                        : isCurrent
                          ? "bg-white/20 text-white"
                          : "bg-slate-800 text-slate-400"
                    }
                  `}

                >

                  {completed ? (

                    <Check size={15} />

                  ) : (

                    index + 1

                  )}

                </div>


                {/* SECTION NAME */}

                <span className="
                  truncate
                ">

                  {section}

                </span>


              </button>

            );

          }
        )}


      </div>


    </div>

  );

}