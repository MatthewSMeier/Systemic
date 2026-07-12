import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#08101d]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

        <div>

          <h3 className="text-xl font-bold">
            Systemic
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Practice system design through interactive interview simulations.
          </p>

        </div>

        <div className="flex gap-8 text-sm text-slate-400">

          <Link href="#">
            About
          </Link>

          <Link href="#">
            Privacy
          </Link>

          <Link href="#">
            GitHub
          </Link>

        </div>
      </div>
    </footer>
  );
}