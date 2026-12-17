import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/60 backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="h-8 w-8 transition duration-300 ease-spring group-hover:scale-110 group-hover:-rotate-6" />
          <span className="text-lg font-semibold tracking-tight">Dhoopchaon</span>
        </Link>
      </div>
    </header>
  );
}
