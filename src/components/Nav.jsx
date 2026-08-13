import { useEffect, useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { id: "background", label: "Brand" },
    { id: "philosophy", label: "Philosophy" },
    { id: "runway", label: "Runway" },
    { id: "collection", label: "Collection" },
    { id: "closing", label: "Waitlist" },
  ];

  return (
    <>
      <nav
        id="topnav"
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-5 sm:px-8 py-4 bg-ink/55 backdrop-blur-md text-paper"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("hero");
          }}
          className="flex items-baseline gap-2.5"
        >
          <span className="font-display text-base opacity-80">写し</span>
          <span className="hidden sm:inline font-display font-black tracking-[0.12em] text-base">
            UTSUSHI
          </span>
        </a>

        <div className="flex items-center gap-3">
          <button
            className="font-utility text-[0.72rem] tracking-[0.1em] uppercase bg-transparent border border-gold text-paper px-4 py-2 rounded-sm cursor-pointer transition-colors hover:bg-gold/20"
            onClick={() => handleNav("collection")}
          >
            The Collection
          </button>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex flex-col justify-center gap-[5px] w-8 h-8 sm:hidden shrink-0"
          >
            <span
              className={`block h-[1.5px] w-6 bg-paper transition-transform duration-300 ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-paper transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-paper transition-transform duration-300 ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[99] bg-ink/97 backdrop-blur-sm flex flex-col items-center justify-center gap-8 transition-opacity duration-300 sm:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => handleNav(l.id)}
            className="font-display uppercase text-2xl font-black tracking-wide text-paper"
          >
            {l.label}
          </button>
        ))}
      </div>
    </>
  );
}
