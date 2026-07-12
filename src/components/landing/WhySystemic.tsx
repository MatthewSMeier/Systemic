import {
  BrainCircuit,
  Network,
  Trophy,
} from "lucide-react";

import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Interviewer",
    description:
      "Receive personalized feedback and interview-style follow-up questions after every challenge.",
  },
  {
    icon: Network,
    title: "Interactive Architecture",
    description:
      "Build scalable systems visually using an interactive architecture canvas instead of drawing on paper.",
  },
  {
    icon: Trophy,
    title: "Track Your Progress",
    description:
      "Improve over time with scores, achievements, streaks, and detailed analytics.",
  },
];

export default function WhySystemic() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">

      <SectionTitle
        title="Why Systemic?"
        subtitle="Everything is designed around helping you become better at system design interviews."
      />

      <div className="mt-16 grid gap-8 md:grid-cols-3">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Card key={feature.title}>

              <div className="mb-6 inline-flex rounded-xl bg-blue-500/10 p-4">

                <Icon
                  size={32}
                  className="text-blue-400"
                />

              </div>

              <h3 className="mb-4 text-2xl font-semibold">

                {feature.title}

              </h3>

              <p className="leading-7 text-slate-400">

                {feature.description}

              </p>

            </Card>
          );
        })}

      </div>

    </section>
  );
}