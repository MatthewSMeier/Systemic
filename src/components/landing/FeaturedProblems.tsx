import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

import { featuredProblems } from "@/constants/problems";

export default function FeaturedProblems() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">

      <SectionTitle
        title="Featured Interview Problems"
        subtitle="Start practicing with some of the most common system design interview questions."
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        {featuredProblems.map((problem) => (

          <Card key={problem.id} className="flex flex-col">

            <div className="mb-4 flex items-center justify-between">

              <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-300">

                {problem.difficulty}

              </span>

              <span className="text-sm text-slate-400">

                {problem.duration}

              </span>

            </div>

            <h3 className="mb-3 text-2xl font-semibold">

              {problem.title}

            </h3>

            <p className="flex-grow leading-7 text-slate-400">

              {problem.description}

            </p>

            <button className="mt-8 rounded-xl border border-blue-500 py-3 font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white">

              Start Challenge →

            </button>

          </Card>

        ))}

      </div>

    </section>
  );
}