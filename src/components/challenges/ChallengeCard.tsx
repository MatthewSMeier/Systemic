import Link from "next/link";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import { Challenge } from "@/types/challenge";


interface Props {

  challenge: Challenge;

}



export default function ChallengeCard({
  challenge
}: Props) {


  return (

    <Card>


      <div className="
        flex
        items-center
        justify-between
      ">


        <span className="
          rounded-full
          bg-blue-500/10
          px-3
          py-1
          text-sm
          text-blue-300
        ">

          {challenge.difficulty}

        </span>


        <span className="
          text-sm
          text-slate-400
        ">

          {challenge.duration}

        </span>


      </div>



      <h3 className="
        mt-6
        text-2xl
        font-semibold
      ">

        {challenge.title}

      </h3>



      <p className="
        mt-2
        text-blue-300
      ">

        {challenge.company}

      </p>



      <p className="
        mt-4
        leading-7
        text-slate-400
      ">

        {challenge.description}

      </p>



      <div className="mt-6">


        <Link href={`/practice/${challenge.id}`}>

          <Button className="w-full">

            Start Challenge →

          </Button>


        </Link>


      </div>



    </Card>

  );

}