import { challenges } from "@/constants/challenges";

import PracticeHeader from "@/components/practice/PracticeHeader";
import PracticeWorkspace from "@/components/practice/PracticeWorkspace";


interface Props {

  params: Promise<{
    id: string;
  }>;

}


export default async function PracticePage({
  params,
}: Props) {


  const { id } = await params;


  const challenge = challenges.find(
    (item) => item.id === id
  );


  if (!challenge) {

    return (

      <div className="
        min-h-screen
        bg-[#0B1120]
        p-20
        text-white
      ">

        Challenge not found

      </div>

    );

  }


  return (

    <main className="
      min-h-screen
      bg-[#0B1120]
      text-white
    ">


      <PracticeHeader
        challenge={challenge}
      />


      <PracticeWorkspace
        challenge={challenge}
      />


    </main>

  );

}