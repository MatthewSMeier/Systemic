import Link from "next/link";
import Button from "../ui/Button";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-[#0B1120]/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link
          href="/"
          className="text-2xl font-bold tracking-tight"
        >
          Systemic
        </Link>

        <div className="hidden items-center gap-8 md:flex">

          <Link
            href="#"
            className="text-slate-300 hover:text-white"
          >
            Problems
          </Link>

          <Link
            href="#"
            className="text-slate-300 hover:text-white"
          >
            Leaderboard
          </Link>

          <Link
            href="#"
            className="text-slate-300 hover:text-white"
          >
            About
          </Link>

        </div>

        <div className="flex gap-3">

          <Button variant="secondary">
            Login
          </Button>

          <Button>
            Get Started
          </Button>

        </div>
      </div>
    </nav>
  );
}