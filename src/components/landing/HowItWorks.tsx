import {
  ClipboardList,
  PencilRuler,
  BrainCircuit,
} from "lucide-react";

import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const steps = [
  {
    icon: ClipboardList,
    title: "Choose a Challenge",
    description:
      "Pick from real interview questions like YouTube, Instagram, Uber, Netflix, and more.",
  },
  {
    icon: PencilRuler,
    title: "Design the System",
    description:
      "Work through requirements, APIs, databases, architecture, and scalability step by step.",
  },
  {
    icon: BrainCircuit,
    title: "Receive AI Feedback",
    description:
      "Get detailed feedback, interview scores, bottlenecks, and suggestions for improvement.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">

      <SectionTitle
        title="How It Works"
        subtitle="Practice system design the same way you'll experience it during real software engineering interviews."
      />

      <div className="mt-16 grid gap-8 md:grid-cols-3">

        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <Card key={step.title}>

              <div className="mb-6 inline-flex rounded-xl bg-blue-500/10 p-4">

                <Icon
                  className="text-blue-400"
                  size={32}
                />

              </div>

              <h3 className="mb-3 text-2xl font-semibold">

                {step.title}

              </h3>

              <p className="leading-7 text-slate-400">

                {step.description}

              </p>

            </Card>
          );
        })}

      </div>

    </section>
  );
}