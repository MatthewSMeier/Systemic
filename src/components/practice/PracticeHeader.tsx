import { Challenge } from "@/types/challenge";


interface Props {

challenge: Challenge;

}



export default function PracticeHeader({
challenge
}:Props){


return (

<section className="
border-b
border-slate-800
px-6
py-10
">


<div className="
mx-auto
max-w-7xl
">


<p className="
text-blue-300
">

{challenge.company}

</p>



<h1 className="
mt-2
text-4xl
font-bold
">

{challenge.title}

</h1>



<div className="
mt-4
flex
gap-4
text-sm
text-slate-400
">


<span>

Difficulty:
{challenge.difficulty}

</span>


<span>

Time:
{challenge.duration}

</span>


</div>


</div>


</section>

);

}