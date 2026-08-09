"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import GridBackground from "../ui/GridBackground";
import Button from "../ui/Button";

import {
  ArrowRight,
  Play,
  Server,
  Database,
  Globe,
  Cpu,
  Network,
} from "lucide-react";


export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      <GridBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B1120] to-[#0B1120]" />

      <div className="absolute left-1/2 top-40 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />


      <div className="
        relative
        mx-auto
        flex
        max-w-7xl
        flex-col
        gap-16
        px-6
        py-28
        lg:flex-row
        lg:items-center
      ">


        {/* LEFT SIDE */}

        <motion.div
          className="w-full flex-1"
          initial={{
            opacity: 0,
            x: -40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
        >

          <div className="
            mb-6
            inline-flex
            items-center
            rounded-full
            border
            border-blue-500/30
            bg-blue-500/10
            px-4
            py-2
            text-sm
            text-blue-300
          ">
            Interactive System Design Interview Practice
          </div>


          <h1 className="
            text-5xl
            font-extrabold
            leading-tight
            tracking-tight
            text-white
            md:text-7xl
          ">

            Master

            <span className="
              block
              bg-gradient-to-r
              from-blue-400
              to-cyan-300
              bg-clip-text
              text-transparent
            ">
              System Design
            </span>

            Through Practice

          </h1>


          <p className="
            mt-8
            max-w-xl
            text-lg
            leading-8
            text-slate-400
          ">
            Practice real software engineering interviews with interactive
            architecture builders, AI feedback, and realistic scalability
            challenges.
          </p>


          <div className="mt-10 flex flex-wrap gap-4">

            <Link href="/challenges">

  <Button className="flex items-center gap-2">

    Start Practicing

    <ArrowRight size={18} />

  </Button>

</Link>


            <Link href="/challenges">

  <Button
    variant="secondary"
    className="flex items-center gap-2"
  >

    <Play size={18} />

    View Demo

  </Button>

</Link>

          </div>



          <div className="
            mt-12
            flex
            flex-wrap
            gap-8
            text-sm
            text-slate-400
          ">


            <Stat
              number="50+"
              label="Interview Challenges"
            />


            <Stat
              number="AI"
              label="Personalized Feedback"
            />


            <Stat
              number="Real"
              label="FAANG-style Practice"
            />

          </div>


        </motion.div>





        {/* RIGHT SIDE */}

        <motion.div
          className="
            flex
            w-full
            flex-1
            justify-center
          "
          initial={{
            opacity:0,
            x:40,
          }}
          animate={{
            opacity:1,
            x:0,
          }}
          transition={{
            duration:0.7,
          }}
        >


          <motion.div

            animate={{
              y:[0,-10,0],
            }}

            transition={{
              duration:5,
              repeat:Infinity,
              ease:"easeInOut",
            }}

            className="
              w-full
              max-w-lg
              rounded-3xl
              border
              border-slate-700
              bg-slate-900/70
              p-8
              shadow-2xl
              backdrop-blur
            "

          >


            <h3 className="
              mb-8
              text-center
              text-xl
              font-semibold
              text-white
            ">
              Example Architecture
            </h3>


            <ArchitectureNode
              icon={<Globe size={18}/>}
              title="Client"
            />


            <Connector />


            <ArchitectureNode
              icon={<Network size={18}/>}
              title="Load Balancer"
            />


            <Connector />


            <ArchitectureNode
              icon={<Server size={18}/>}
              title="API Gateway"
            />


            <Connector />


            <div className="grid grid-cols-2 gap-6">


              <ArchitectureNode
                icon={<Cpu size={18}/>}
                title="Video Service"
              />


              <ArchitectureNode
                icon={<Database size={18}/>}
                title="Redis Cache"
              />


            </div>


            <Connector />


            <ArchitectureNode
              icon={<Database size={18}/>}
              title="PostgreSQL"
            />


          </motion.div>


        </motion.div>


      </div>

    </section>
  );
}



function Stat({
  number,
  label,
}:{
  number:string;
  label:string;
}){

return (

<div>

<p className="
text-3xl
font-bold
text-white
">
{number}
</p>

<p>
{label}
</p>

</div>

);

}




function Connector(){

return (

<div className="
my-3
flex
justify-center
">

<div className="
h-10
w-[2px]
bg-gradient-to-b
from-blue-400
to-slate-700
"/>

</div>

);

}





interface NodeProps {

title:string;

icon:ReactNode;

}


function ArchitectureNode({
title,
icon,
}:NodeProps){

return (

<div className="
flex
items-center
gap-3
rounded-xl
border
border-slate-700
bg-slate-800/80
p-4
transition-all
hover:border-blue-500
">

<div className="
rounded-lg
bg-blue-500/20
p-2
text-blue-300
">

{icon}

</div>


<span className="font-medium text-white">

{title}

</span>


</div>

);

}