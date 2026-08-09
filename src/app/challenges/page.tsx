import SectionTitle from "@/components/ui/SectionTitle";
import ChallengeCard from "@/components/challenges/ChallengeCard";

import { challenges } from "@/constants/challenges";


export default function ChallengesPage() {

  return (

    <main className="
      min-h-screen
      bg-[#0B1120]
      px-6
      py-24
      text-white
    ">


      <div className="
        mx-auto
        max-w-7xl
      ">


        <SectionTitle

          title="System Design Challenges"

          subtitle="
          Practice real interview questions from companies like Google,
          Meta, Netflix, and Uber.
          "

        />


        <div className="
          mt-16
          grid
          gap-8
          md:grid-cols-2
          xl:grid-cols-3
        ">


          {
            challenges.map((challenge)=>(

              <ChallengeCard

                key={challenge.id}

                challenge={challenge}

              />

            ))
          }


        </div>


      </div>


    </main>

  );
}