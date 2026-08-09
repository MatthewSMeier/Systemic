interface Props {

  title: string;

  description: string;

  value: string;

  onChange: (value: string) => void;

}


export default function AnswerEditor({
  title,
  description,
  value,
  onChange,
}: Props) {


  return (

    <div className="
      rounded-2xl
      border
      border-slate-800
      bg-slate-900
      p-8
    ">


      <div>

        <p className="
          text-sm
          font-medium
          text-blue-400
        ">

          Interview Question

        </p>


        <h2 className="
          mt-2
          text-3xl
          font-bold
          text-white
        ">

          {title}

        </h2>


        <p className="
          mt-3
          leading-7
          text-slate-400
        ">

          {description}

        </p>

      </div>


      <textarea

        value={value}

        onChange={(event) =>
          onChange(event.target.value)
        }

        placeholder="
Explain your design decisions...
"

        className="
          mt-8
          h-64
          w-full
          resize-none
          rounded-xl
          border
          border-slate-700
          bg-slate-950
          p-5
          text-white
          outline-none
          transition
          placeholder:text-slate-600
          focus:border-blue-500
          focus:ring-1
          focus:ring-blue-500
        "

      />


      <div className="
        mt-4
        flex
        items-center
        justify-between
        text-sm
      ">


        <span className="text-slate-500">

          Think like you're in a real interview.

        </span>


        <span className="text-slate-500">

          {value.length} characters

        </span>


      </div>


    </div>

  );

}