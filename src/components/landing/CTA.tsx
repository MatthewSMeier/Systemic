import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-32">

      <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 p-16 text-center">

        <h2 className="text-5xl font-bold">

          Ready to Master
          <br />
          System Design?

        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">

          Join developers preparing for software engineering interviews through
          hands-on practice instead of reading endless articles.

        </p>

        <div className="mt-10 flex justify-center">

          <Button>

            Get Started Free

          </Button>

        </div>

      </div>

    </section>
  );
}