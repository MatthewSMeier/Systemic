import { Challenge } from "@/types/challenge";


interface Props {

  challenge: Challenge;

  current: number;

  onSectionClick: (index: number) => void;

}


export default function SectionProgress({
  challenge,
  current,
  onSectionClick,
}: Props) {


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
        text-white
      ">

        Interview Steps

      </h3>


      <div className="
        mt-6
        space-y-2
      ">


        {challenge.sections.map(
          (section, index) => (

            <button
              key={section}
              type="button"
              onClick={() => onSectionClick(index)}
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
                  index === current
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }
              `}
            >


              <div className={`
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                rounded-full
                text-sm
                ${
                  index === current
                    ? "bg-blue-500"
                    : "bg-slate-800"
                }
              `}>

                {index + 1}

              </div>


              <span>
                {section}
              </span>


            </button>

          )
        )}


      </div>


    </div>

  );

}