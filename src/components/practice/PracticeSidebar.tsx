import { Challenge } from "@/types/challenge";


interface Props{

challenge:Challenge;

}



export default function PracticeSidebar({
challenge
}:Props){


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

Progress

</h3>


<div className="
mt-6
space-y-3
">


{
challenge.sections.map((section,index)=>(

<div
key={section}
className="
flex
items-center
gap-3
rounded-lg
bg-slate-800
p-3
"
>


<div className="
flex
h-7
w-7
items-center
justify-center
rounded-full
bg-blue-600
text-sm
">

{index+1}

</div>


<span>

{section}

</span>


</div>

))
}


</div>


</div>

);

}