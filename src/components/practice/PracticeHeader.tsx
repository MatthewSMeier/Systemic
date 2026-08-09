import Link from "next/link";

import {
  ArrowLeft,
  Clock,
} from "lucide-react";

import { Challenge } from "@/types/challenge";


interface Props {
  challenge: Challenge;
}


export default function PracticeHeader({
  challenge,
}: Props) {

  return (
    <section className="
      border-b
      border-slate-800
      bg-[#0B1120]
      px-6
      py-8
    ">

      <div className="
        mx-auto
        max-w-7xl
      ">

        {/* BACK TO CHALLENGES */}

        <Link
          href="/challenges"
          className="
            inline-flex
            cursor-pointer
            items-center
            gap-2
            text-sm
            text-slate-400
            transition
            hover:text-white
          "
        >

          <ArrowLeft size={16} />

          Back to Challenges

        </Link>


        {/* TITLE */}

        <div className="mt-6">

          <p
            className="text-sm font-medium"
            style={{
              color:
                "var(--challenge-text)",
            }}
          >

            {challenge.company}

          </p>


          <h1 className="
            mt-2
            text-4xl
            font-bold
            tracking-tight
          ">

            {challenge.title}

          </h1>


          <div className="
            mt-4
            flex
            flex-wrap
            items-center
            gap-5
            text-sm
            text-slate-400
          ">

            <span>

              Difficulty:{" "}

              <span className="text-slate-200">

                {challenge.difficulty}

              </span>

            </span>


            <span className="
              flex
              items-center
              gap-2
            ">

              <Clock size={15} />

              {challenge.duration}

            </span>

          </div>

        </div>

      </div>

    </section>
  );
}